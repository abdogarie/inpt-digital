
const API_BASE_URL = 'http://localhost:3000/api';

class API {
    static async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                credentials: 'include' 
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Une erreur est survenue');
            }

            return data;
        } catch (error) {
            console.error('Erreur API:', error);
            throw error;
        }
    }

    static async login(username, password) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        });
    }

    static async register(userData) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    }

    static async logout() {
        return this.request('/auth/logout', {
            method: 'POST'
        });
    }

    static async checkAuth() {
        return this.request('/auth/check');
    }

    static async getEtudiantProfil() {
        return this.request('/etudiant/profil');
    }

    static async getEtudiantAbonnements() {
        return this.request('/etudiant/abonnements');
    }

    static async sabonner(moduleId) {
        return this.request('/etudiant/sabonner', {
            method: 'POST',
            body: JSON.stringify({ moduleId })
        });
    }

    static async desabonner(moduleId) {
        return this.request(`/etudiant/desabonner/${moduleId}`, {
            method: 'DELETE'
        });
    }

    static async getMesCours() {
        return this.request('/etudiant/mes-cours');
    }

    static async getProfProfil() {
        return this.request('/prof/profil');
    }

    static async getProfCours() {
        return this.request('/prof/mes-cours');
    }

    static async publierCours(coursData) {
        return this.request('/prof/publier-cours', {
            method: 'POST',
            body: JSON.stringify(coursData)
        });
    }

    static async supprimerCours(coursId) {
        return this.request(`/prof/supprimer-cours/${coursId}`, {
            method: 'DELETE'
        });
    }

    static async getEtudiantsAbonnes() {
        return this.request('/prof/etudiants-abonnes');
    }

    static async getStatistiques() {
        return this.request('/prof/statistiques');
    }

    static async getAllModules() {
        return this.request('/modules');
    }

    static async getModulesByFiliere(filiereId) {
        return this.request(`/modules/filiere/${filiereId}`);
    }

    static async getModule(moduleId) {
        return this.request(`/modules/${moduleId}`);
    }

    static async getModuleProfs(moduleId) {
        return this.request(`/modules/${moduleId}/profs`);
    }

    static async getAllCours(limit = 50, offset = 0) {
        return this.request(`/cours?limit=${limit}&offset=${offset}`);
    }

    static async getCours(coursId) {
        return this.request(`/cours/${coursId}`);
    }

    static async getCoursByModule(moduleId) {
        return this.request(`/cours/module/${moduleId}`);
    }
}

class UI {
    static showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    static showLoading(element) {
        element.innerHTML = '<div class="loading"></div>';
    }

    static formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    static formatDateShort(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }
}

class Session {
    static setUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    static getUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    static clearUser() {
        localStorage.removeItem('currentUser');
    }

    static isAuthenticated() {
        return this.getUser() !== null;
    }

    static getUserType() {
        const user = this.getUser();
        return user ? user.type : null;
    }
}