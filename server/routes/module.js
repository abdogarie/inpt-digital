
const express = require('express');
const router = express.Router();
const db = require('../../database/db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT m.*, f.nom_filiere 
             FROM module m 
             JOIN filiere f ON m.id_filiere = f.id_filiere
             ORDER BY f.nom_filiere, m.nom_module`
        );

        res.json({ success: true, modules: rows });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

router.get('/filiere/:filiereId', async (req, res) => {
    try {
        const { filiereId } = req.params;

        const [rows] = await db.query(
            `SELECT m.*, f.nom_filiere 
             FROM module m 
             JOIN filiere f ON m.id_filiere = f.id_filiere
             WHERE m.id_filiere = ?
             ORDER BY m.nom_module`,
            [filiereId]
        );

        res.json({ success: true, modules: rows });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});


router.get('/:moduleId', async (req, res) => {
    try {
        const { moduleId } = req.params;

        const [rows] = await db.query(
            `SELECT m.*, f.nom_filiere 
             FROM module m 
             JOIN filiere f ON m.id_filiere = f.id_filiere
             WHERE m.id_module = ?`,
            [moduleId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Module non trouvé' });
        }

        res.json({ success: true, module: rows[0] });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});


router.get('/:moduleId/profs', async (req, res) => {
    try {
        const { moduleId } = req.params;

        const [rows] = await db.query(
            `SELECT DISTINCT p.id_prof, p.nom_complet, p.username
             FROM prof p
             JOIN cours c ON p.id_prof = c.id_prof
             WHERE c.id_module = ?`,
            [moduleId]
        );

        res.json({ success: true, profs: rows });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;