
const currentUser = Session.getUser();
if (!currentUser || currentUser.type !== 'prof') {
    window.location.href = '/login.html';
}

document.getElementById('profName').textContent = currentUser.nom;

document.getElementById('logoutBtn').addEventListener('click', async function(e) {
    e.preventDefault();
    try {
        await API.logout();
        Session.clearUser();
        UI.showNotification('Déconnexion réussie', 'success');
        setTimeout(() => {
            window.location.href = '/index.html';
        }, 500);
    } catch (error) {
        console.error('Erreur de déconnexion:', error);
    }
});

async function loadProfile() {
    try {
        const modulesResult = await API.getAllModules();
        const moduleSelect = document.getElementById('moduleSelect');
        moduleSelect.innerHTML = '<option value="">Sélectionnez un module</option>' +
            modulesResult.modules.map(m => 
                `<option value="${m.id_module}">${m.nom_module} (${m.nom_filiere})</option>`
            ).join('');
        
        await loadCourses();
        
    } catch (error) {
        console.error('Erreur lors du chargement du profil:', error);
        UI.showNotification('Erreur lors du chargement des données', 'error');
    }
}

async function loadCourses() {
    const coursesList = document.getElementById('coursesList');
    coursesList.innerHTML = '<div class="loading"></div>';
    
    try {
        const result = await API.getProfCours();
        const cours = result.cours || [];
        
        if (cours.length === 0) {
            coursesList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📝</div>
                    <h3>Aucun cours publié</h3>
                    <p>Commencez par ajouter votre premier cours</p>
                </div>
            `;
            return;
        }
        
        coursesList.innerHTML = cours.map(c => `
            <div class="course-item">
                <div class="course-header">
                    <div>
                        <div class="course-module">${c.nom_module}</div>
                        <h3 class="course-title">${c.content_text.substring(0, 60)}...</h3>
                        <p class="course-date">📅 Publié le ${UI.formatDate(c.created_at)}</p>
                    </div>
                    <button class="btn-delete" onclick="deleteCourse(${c.id_post})">
                        🗑️ Supprimer
                    </button>
                </div>
                <div class="course-content">${c.content_text}</div>
                ${c.type_cours ? `<p style="margin-top: 10px; color: #667eea; font-weight: 500;">Type: ${c.type_cours}</p>` : ''}
                ${c.lien ? `<p style="margin-top: 5px;"><a href="${c.lien}" target="_blank" style="color: #667eea;">🔗 Lien vers le cours</a></p>` : ''}
            </div>
        `).join('');
        
    } catch (error) {
        console.error('Erreur lors du chargement des cours:', error);
        coursesList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">❌</div>
                <h3>Erreur de chargement</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
}

function openModal() {
    document.getElementById('addCourseModal').classList.add('active');
}

function closeModal() {
    document.getElementById('addCourseModal').classList.remove('active');
    document.getElementById('addCourseForm').reset();
}

document.getElementById('addCourseForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const moduleId = document.getElementById('moduleSelect').value;
    const titre = document.getElementById('courseTitle').value;
    const contenu = document.getElementById('courseContent').value;
    const typeCours = document.getElementById('courseType').value;
    const lien = document.getElementById('courseLien').value;
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<div class="loading"></div>';
    
    try {
        const fullContent = `${titre}: ${contenu}`;
        
        await API.publierCours({
            moduleId: parseInt(moduleId),
            titre: titre,
            contenu: fullContent,
            typeCours: typeCours || null,
            lien: lien || null
        });
        
        UI.showNotification('Cours publié avec succès !', 'success');
        closeModal();
        await loadCourses();
        
    } catch (error) {
        console.error('Erreur lors de la publication:', error);
        UI.showNotification(error.message || 'Erreur lors de la publication', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Publier le cours';
    }
});

async function deleteCourse(coursId) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce cours ?')) {
        return;
    }
    
    try {
        await API.supprimerCours(coursId);
        UI.showNotification('Cours supprimé avec succès', 'success');
        await loadCourses();
        
    } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        UI.showNotification(error.message || 'Erreur lors de la suppression', 'error');
    }
}

document.getElementById('addCourseModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

loadProfile();