
const currentUser = Session.getUser();
if (!currentUser || currentUser.type !== 'prof') {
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

async function loadDashboard() {
    try {
        const statsResult = await API.getStatistiques();
        const stats = statsResult.statistiques;
        
        document.getElementById('totalStudents').textContent = stats.totalEtudiants;
        document.getElementById('totalModules').textContent = stats.totalModules;
        document.getElementById('totalCours').textContent = stats.totalCours;
        
        await loadStudents();
        
    } catch (error) {
        console.error('Erreur lors du chargement du tableau de bord:', error);
        UI.showNotification('Erreur lors du chargement des données', 'error');
    }
}

async function loadStudents() {
    const studentsContainer = document.getElementById('studentsContainer');
    studentsContainer.innerHTML = '<div class="loading"></div>';
    
    try {
        const result = await API.getEtudiantsAbonnes();
        const etudiants = result.etudiants || [];
        
        if (etudiants.length === 0) {
            studentsContainer.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">👥</div>
                    <h3>Aucun étudiant</h3>
                    <p>Aucun étudiant n'est encore abonné à vos modules</p>
                </div>
            `;
            return;
        }
        
        etudiants.sort((a, b) => a.nom_complet.localeCompare(b.nom_complet));
        
        studentsContainer.innerHTML = `
            <table>
                <thead>
                    <tr>
                        <th>Nom de l'étudiant</th>
                        <th>Nom d'utilisateur</th>
                        <th>Filière</th>
                        <th>Module</th>
                    </tr>
                </thead>
                <tbody>
                    ${etudiants.map(etudiant => `
                        <tr>
                            <td class="student-name">${etudiant.nom_complet}</td>
                            <td>${etudiant.username}</td>
                            <td>${etudiant.nom_filiere}</td>
                            <td><span class="module-badge">${etudiant.nom_module}</span></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        
    } catch (error) {
        console.error('Erreur lors du chargement des étudiants:', error);
        studentsContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">❌</div>
                <h3>Erreur de chargement</h3>
                <p>${error.message}</p>
            </div>
        `;
    }
}

loadDashboard();