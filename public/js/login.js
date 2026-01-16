

document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    const submitBtn = e.target.querySelector('button[type="submit"]');
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<div class="loading"></div>';
    errorMessage.style.display = 'none';
    
    try {
        const result = await API.login(username, password);
        
        if (result.success) {
            Session.setUser(result.user);
            
            UI.showNotification('Connexion réussie !', 'success');
            
            setTimeout(() => {
                if (result.user.type === 'etudiant') {
                    window.location.href = '/home-etudiant.html';
                } else {
                    window.location.href = '/home-prof.html';
                }
            }, 500);
        }
    } catch (error) {
        console.error('Erreur de connexion:', error);
        errorMessage.textContent = error.message || 'Identifiants incorrects';
        errorMessage.style.display = 'block';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Se connecter';
    }
});