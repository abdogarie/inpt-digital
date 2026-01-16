
const typeRadios = document.querySelectorAll('input[name="type"]');
const filiereGroup = document.getElementById('filiereGroup');
const filiereSelect = document.getElementById('filiere');


typeRadios.forEach(radio => {
    radio.addEventListener('change', function() {
        if (this.value === 'etudiant') {
            filiereGroup.style.display = 'block';
            filiereSelect.required = true;
        } else {
            filiereGroup.style.display = 'none';
            filiereSelect.required = false;
        }
    });
});

filiereGroup.style.display = 'block';
filiereSelect.required = true;


document.getElementById('signupForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const nom = document.getElementById('nom').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const type = document.querySelector('input[name="type"]:checked').value;
    const filiere = type === 'etudiant' ? document.getElementById('filiere').value : null;
    
    const errorMessage = document.getElementById('errorMessage');
    const submitBtn = e.target.querySelector('button[type="submit"]');
    

    if (type === 'etudiant' && !filiere) {
        errorMessage.textContent = 'Veuillez sélectionner une filière';
        errorMessage.style.display = 'block';
        return;
    }
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<div class="loading"></div>';
    errorMessage.style.display = 'none';
    
    try {
        const userData = {
            nom,
            username,
            password,
            type,
            filiere
        };
        
        const result = await API.register(userData);
        
        if (result.success) {
            UI.showNotification('Inscription réussie ! Redirection...', 'success');
            
            setTimeout(() => {
                window.location.href = '/login.html';
            }, 1500);
        }
    } catch (error) {
        console.error('Erreur d\'inscription:', error);
        errorMessage.textContent = error.message || 'Erreur lors de l\'inscription';
        errorMessage.style.display = 'block';
        submitBtn.disabled = false;
        submitBtn.textContent = 'S\'inscrire';
    }
});