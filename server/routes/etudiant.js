

const express = require('express');
const router = express.Router();
const db = require('../../database/db');


const isEtudiant = (req, res, next) => {
    if (req.session.userType !== 'etudiant') {
        return res.status(403).json({ error: 'Accès refusé' });
    }
    next();
};


router.get('/profil', isEtudiant, async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT e.*, f.nom_filiere FROM etudiant e JOIN filiere f ON e.id_filiere = f.id_filiere WHERE e.id_etudiant = ?',
            [req.session.userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Étudiant non trouvé' });
        }

        res.json({ success: true, etudiant: rows[0] });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});


router.get('/abonnements', isEtudiant, async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT m.*, s.subscribed_at 
             FROM sabonner s 
             JOIN module m ON s.id_module = m.id_module 
             WHERE s.id_etudiant = ?
             ORDER BY s.subscribed_at DESC`,
            [req.session.userId]
        );

        res.json({ success: true, modules: rows });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

router.post('/sabonner', isEtudiant, async (req, res) => {
    try {
        const { moduleId } = req.body;

        if (!moduleId) {
            return res.status(400).json({ error: 'ID du module requis' });
        }

        const [existing] = await db.query(
            'SELECT * FROM sabonner WHERE id_etudiant = ? AND id_module = ?',
            [req.session.userId, moduleId]
        );

        if (existing.length > 0) {
            return res.status(409).json({ error: 'Déjà abonné à ce module' });
        }

        await db.query(
            'INSERT INTO sabonner (id_etudiant, id_module) VALUES (?, ?)',
            [req.session.userId, moduleId]
        );

        res.json({ success: true, message: 'Abonnement réussi' });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

router.delete('/desabonner/:moduleId', isEtudiant, async (req, res) => {
    try {
        const { moduleId } = req.params;

        await db.query(
            'DELETE FROM sabonner WHERE id_etudiant = ? AND id_module = ?',
            [req.session.userId, moduleId]
        );

        res.json({ success: true, message: 'Désabonnement réussi' });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

router.get('/mes-cours', isEtudiant, async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT c.*, m.nom_module, p.nom_complet as prof_nom
             FROM cours c
             JOIN module m ON c.id_module = m.id_module
             JOIN prof p ON c.id_prof = p.id_prof
             JOIN sabonner s ON s.id_module = m.id_module
             WHERE s.id_etudiant = ?
             ORDER BY c.created_at DESC`,
            [req.session.userId]
        );

        res.json({ success: true, cours: rows });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;