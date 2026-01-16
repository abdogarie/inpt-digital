
const currentUser = Session.getUser();
if (!currentUser || currentUser.type !== 'etudiant') {
    window.location.href = '/login.html';
}

document.getElementById('welcomeText').textContent = `Bienvenue, ${currentUser.nom}`;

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

async function loadCourses() {
    const coursesContainer = document.getElementById('coursesContainer');
    coursesContainer.innerHTML = '<div class="loading" style="grid-column: 1/-1;"></div>';
    
    try {
        const result = await API.getMesCours();
        
        if (result.cours.length === 0) {
            coursesContainer.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1;">
                    <div class="empty-state-icon">📚</div>
                    <h3>Aucun cours disponible</h3>
                    <p>Vous n'êtes abonné à aucun module ou les professeurs n'ont pas encore publié de cours</p>
                    <a href="/modules-etudiant.html" class="btn btn-primary" style="margin-top: 15px;">
                        Découvrir les modules
                    </a>
                </div>
            `;
            return;
        }
        
        coursesContainer.innerHTML = result.cours.map(cours => `
            <div class="course-card">
                <div class="course-module">${cours.nom_module}</div>
                <h3 class="course-title">${cours.content_text.substring(0, 50)}...</h3>
                <p class="course-prof">👨‍🏫 ${cours.prof_nom}</p>
                <p class="course-date">📅 ${UI.formatDate(cours.created_at)}</p>
                <div class="course-content">${cours.content_text}</div>
                <a class="cours-url" href="${cours.lien}">${cours.lien}</a>
            </div>
        `).join('');
        
    } catch (error) {
        console.error('Erreur lors du chargement des cours:', error);
        coursesContainer.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <div class="empty-state-icon">❌</div>
                <h3>Erreur de chargement</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
}

loadCourses();