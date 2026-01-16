
const currentUser = Session.getUser();
if (!currentUser || currentUser.type !== 'etudiant') {
    window.location.href = '/login.html';
}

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
        const profilResult = await API.getEtudiantProfil();
        const etudiant = profilResult.etudiant;
        
        document.getElementById('userName').textContent = etudiant.nom_complet;
        document.getElementById('userFiliere').textContent = `Filière: ${etudiant.nom_filiere}`;
        document.getElementById('username').textContent = etudiant.username;
        
        const createdDate = new Date(etudiant.created_at);
        document.getElementById('memberSince').textContent = createdDate.toLocaleDateString('fr-FR', {
            month: 'long',
            year: 'numeric'
        });
        
        await loadModules();
        
    } catch (error) {
        console.error('Erreur lors du chargement du profil:', error);
        UI.showNotification('Erreur lors du chargement du profil', 'error');
    }
}

async function loadModules() {
    const modulesList = document.getElementById('modulesList');
    modulesList.innerHTML = '<div class="loading"></div>';
    
    try {
        const result = await API.getEtudiantAbonnements();
        const abonnements = result.modules || [];
        
        document.getElementById('modulesCount').textContent = abonnements.length;
        
        if (abonnements.length === 0) {
            modulesList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📚</div>
                    <h3>Aucun module</h3>
                    <p>Vous n'êtes abonné à aucun module pour le moment</p>
                    <a href="/modules-etudiant.html" class="btn btn-primary" style="margin-top: 15px;">
                        Découvrir les modules
                    </a>
                </div>
            `;
            return;
        }
        
        modulesList.innerHTML = abonnements.map(module => {
            const date = UI.formatDateShort(module.subscribed_at);
            
            return `
                <div class="module-item">
                    <div class="module-info">
                        <div class="module-details">
                            <h3>${module.nom_module}</h3>
                            <p class="module-date">Abonné depuis le ${date}</p>
                        </div>
                    </div>
                    <button class="btn-unsubscribe" onclick="unsubscribe(${module.id_module})">
                        Se désabonner
                    </button>
                </div>
            `;
        }).join('');
        
    } catch (error) {
        console.error('Erreur lors du chargement des modules:', error);
        modulesList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">❌</div>
                <h3>Erreur de chargement</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
}

async function unsubscribe(moduleId) {
    if (!confirm('Êtes-vous sûr de vouloir vous désabonner de ce module ?')) {
        return;
    }
    
    try {
        await API.desabonner(moduleId);
        UI.showNotification('Désabonnement réussi', 'success');
        
        await loadModules();
        
    } catch (error) {
        console.error('Erreur lors du désabonnement:', error);
        UI.showNotification(error.message || 'Erreur lors du désabonnement', 'error');
    }
}

loadProfile();