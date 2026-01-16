

const express = require('express');
const router = express.Router();
const db = require('../../database/db');


router.get('/', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 50;
        const offset = parseInt(req.query.offset) || 0;

        const [rows] = await db.query(
            `SELECT c.*, m.nom_module, p.nom_complet as prof_nom, f.nom_filiere
             FROM cours c
             JOIN module m ON c.id_module = m.id_module
             JOIN prof p ON c.id_prof = p.id_prof
             JOIN filiere f ON m.id_filiere = f.id_filiere
             ORDER BY c.created_at DESC
             LIMIT ? OFFSET ?`,
            [limit, offset]
        );

        res.json({ success: true, cours: rows });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

router.get('/:coursId', async (req, res) => {
    try {
        const { coursId } = req.params;

        const [rows] = await db.query(
            `SELECT c.*, m.nom_module, p.nom_complet as prof_nom, f.nom_filiere
             FROM cours c
             JOIN module m ON c.id_module = m.id_module
             JOIN prof p ON c.id_prof = p.id_prof
             JOIN filiere f ON m.id_filiere = f.id_filiere
             WHERE c.id_post = ?`,
            [coursId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Cours non trouvé' });
        }

        res.json({ success: true, cours: rows[0] });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

router.get('/module/:moduleId', async (req, res) => {
    try {
        const { moduleId } = req.params;

        const [rows] = await db.query(
            `SELECT c.*, m.nom_module, p.nom_complet as prof_nom
             FROM cours c
             JOIN module m ON c.id_module = m.id_module
             JOIN prof p ON c.id_prof = p.id_prof
             WHERE c.id_module = ?
             ORDER BY c.created_at DESC`,
            [moduleId]
        );

        res.json({ success: true, cours: rows });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;