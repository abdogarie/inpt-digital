
const currentUser = Session.getUser();
if (!currentUser || currentUser.type !== 'etudiant') {
    window.location.href = '/login.html';
}


let abonnements = [];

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

async function loadModules() {
    const modulesContainer = document.getElementById('modulesContainer');
    modulesContainer.innerHTML = '<div class="loading" style="grid-column: 1/-1;"></div>';
    
    try {
        const abonnementsResult = await API.getEtudiantAbonnements();
        abonnements = abonnementsResult.modules || [];
        
        const modulesResult = await API.getModulesByFiliere(currentUser.id_filiere);
        
        if (modulesResult.modules.length === 0) {
            modulesContainer.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1;">
                    <div class="empty-state-icon">📚</div>
                    <h3>Aucun module disponible</h3>
                    <p>Il n'y a pas encore de modules pour votre filière</p>
                </div>
            `;
            return;
        }
        
        modulesContainer.innerHTML = modulesResult.modules.map(module => {
            const isSubscribed = abonnements.some(ab => ab.id_module === module.id_module);
            
            return `
                <div class="module-card">
                    <h3 class="module-name">${module.nom_module}</h3>
                    <p class="module-profs" id="profs-${module.id_module}">
                        <span class="loading"></span>
                    </p>
                    <button 
                        class="btn-subscribe ${isSubscribed ? 'subscribed' : ''}" 
                        onclick="subscribe(${module.id_module})"
                        ${isSubscribed ? 'disabled' : ''}
                        id="btn-${module.id_module}"
                    >
                        ${isSubscribed ? '✓ Abonné' : 'S\'abonner'}
                    </button>
                </div>
            `;
        }).join('');
        
        modulesResult.modules.forEach(async (module) => {
            try {
                const profsResult = await API.getModuleProfs(module.id_module);
                const profsEl = document.getElementById(`profs-${module.id_module}`);
                
                if (profsResult.profs && profsResult.profs.length > 0) {
                    const profsNames = profsResult.profs.map(p => p.nom_complet).join(', ');
                    profsEl.innerHTML = `👨‍🏫 Professeurs: ${profsNames}`;
                } else {
                    profsEl.innerHTML = '👨‍🏫 Aucun professeur assigné';
                }
            } catch (error) {
                const profsEl = document.getElementById(`profs-${module.id_module}`);
                profsEl.innerHTML = '👨‍🏫 Aucun professeur assigné';
            }
        });
        
    } catch (error) {
        console.error('Erreur lors du chargement des modules:', error);
        modulesContainer.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <div class="empty-state-icon">❌</div>
                <h3>Erreur de chargement</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
}

async function subscribe(moduleId) {
    const btn = document.getElementById(`btn-${moduleId}`);
    const originalText = btn.textContent;
    
    btn.disabled = true;
    btn.innerHTML = '<div class="loading"></div>';
    
    try {
        await API.sabonner(moduleId);
        
        btn.textContent = '✓ Abonné';
        btn.classList.add('subscribed');
        
        UI.showNotification('Abonnement réussi !', 'success');
        
    } catch (error) {
        console.error('Erreur d\'abonnement:', error);
        UI.showNotification(error.message || 'Erreur lors de l\'abonnement', 'error');
        btn.disabled = false;
        btn.textContent = originalText;
    }
}
loadModules();