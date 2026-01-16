

const express = require('express');
const router = express.Router();
const db = require('../../database/db');


router.post('/register', async (req, res) => {
    try {
        const { nom, username, password, type, filiere } = req.body;

        if (!nom || !username || !password || !type) {
            return res.status(400).json({ error: 'Tous les champs sont requis' });
        }

        if (type === 'etudiant') {
            if (!filiere) {
                return res.status(400).json({ error: 'La filière est requise pour un étudiant' });
            }

            const [existing] = await db.query(
                'SELECT * FROM etudiant WHERE username = ?',
                [username]
            );
            if (existing.length > 0) {
                return res.status(409).json({ error: 'Ce nom d\'utilisateur existe déjà' });
            }

            const [result] = await db.query(
                'INSERT INTO etudiant (nom_complet, username, password, id_filiere) VALUES (?, ?, ?, ?)',
                [nom, username, password, filiere]
            );

            res.status(201).json({
                success: true,
                message: 'Inscription réussie',
                userId: result.insertId,
                type: 'etudiant'
            });

        } else if (type === 'prof') {
            const [existing] = await db.query(
                'SELECT * FROM prof WHERE username = ?',
                [username]
            );
            if (existing.length > 0) {
                return res.status(409).json({ error: 'Ce nom d\'utilisateur existe déjà' });
            }

            const [result] = await db.query(
                'INSERT INTO prof (nom_complet, username, password) VALUES (?, ?, ?)',
                [nom, username, password]
            );

            res.status(201).json({
                success: true,
                message: 'Inscription réussie',
                userId: result.insertId,
                type: 'prof'
            });

        } else {
            return res.status(400).json({ error: 'Type d\'utilisateur invalide' });
        }

    } catch (error) {
        console.error('Erreur lors de l\'inscription:', error);
        res.status(500).json({ error: 'Erreur serveur lors de l\'inscription' });
    }
});


router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: 'Username et mot de passe requis' });
        }

        const [etudiants] = await db.query(
            'SELECT e.*, f.nom_filiere FROM etudiant e JOIN filiere f ON e.id_filiere = f.id_filiere WHERE e.username = ? AND e.password = ?',
            [username, password]
        );

        if (etudiants.length > 0) {
            const user = etudiants[0];
            req.session.userId = user.id_etudiant;
            req.session.userType = 'etudiant';
            
            return res.json({
                success: true,
                user: {
                    id: user.id_etudiant,
                    nom: user.nom_complet,
                    username: user.username,
                    type: 'etudiant',
                    filiere: user.nom_filiere,
                    id_filiere: user.id_filiere
                }
            });
        }

        const [profs] = await db.query(
            'SELECT * FROM prof WHERE username = ? AND password = ?',
            [username, password]
        );

        if (profs.length > 0) {
            const user = profs[0];
            req.session.userId = user.id_prof;
            req.session.userType = 'prof';
            
            return res.json({
                success: true,
                user: {
                    id: user.id_prof,
                    nom: user.nom_complet,
                    username: user.username,
                    type: 'prof'
                }
            });
        }

        res.status(401).json({ error: 'Identifiants incorrects' });

    } catch (error) {
        console.error('Erreur lors de la connexion:', error);
        res.status(500).json({ error: 'Erreur serveur lors de la connexion' });
    }
});

router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Erreur lors de la déconnexion' });
        }
        res.json({ success: true, message: 'Déconnexion réussie' });
    });
});

router.get('/check', (req, res) => {
    if (req.session.userId) {
        res.json({
            authenticated: true,
            userId: req.session.userId,
            userType: req.session.userType
        });
    } else {
        res.json({ authenticated: false });
    }
});

module.exports = router;