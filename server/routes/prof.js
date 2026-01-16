
const express = require('express');
const router = express.Router();
const db = require('../../database/db');


const isProf = (req, res, next) => {
    if (req.session.userType !== 'prof') {
        return res.status(403).json({ error: 'Accès refusé' });
    }
    next();
};


router.get('/profil', isProf, async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM prof WHERE id_prof = ?',
            [req.session.userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Professeur non trouvé' });
        }

        res.json({ success: true, prof: rows[0] });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});


router.get('/mes-cours', isProf, async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT c.*, m.nom_module, f.nom_filiere
             FROM cours c
             JOIN module m ON c.id_module = m.id_module
             JOIN filiere f ON m.id_filiere = f.id_filiere
             WHERE c.id_prof = ?
             ORDER BY c.created_at DESC`,
            [req.session.userId]
        );

        res.json({ success: true, cours: rows });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});


router.post('/publier-cours', isProf, async (req, res) => {
    try {
        const { moduleId, titre, contenu, typeCours, lien } = req.body;

        if (!moduleId || !titre || !contenu) {
            return res.status(400).json({ error: 'Données incomplètes' });
        }

        const [result] = await db.query(
            'INSERT INTO cours (content_text, id_module, type_cours, lien, id_prof) VALUES (?, ?, ?, ?, ?)',
            [contenu, moduleId, typeCours || null, lien || null, req.session.userId]
        );

        res.status(201).json({
            success: true,
            message: 'Cours publié avec succès',
            coursId: result.insertId
        });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});


router.delete('/supprimer-cours/:coursId', isProf, async (req, res) => {
    try {
        const { coursId } = req.params;

        const [cours] = await db.query(
            'SELECT * FROM cours WHERE id_post = ? AND id_prof = ?',
            [coursId, req.session.userId]
        );

        if (cours.length === 0) {
            return res.status(404).json({ error: 'Cours non trouvé ou accès non autorisé' });
        }

        await db.query('DELETE FROM cours WHERE id_post = ?', [coursId]);

        res.json({ success: true, message: 'Cours supprimé avec succès' });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});


router.get('/etudiants-abonnes', isProf, async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT DISTINCT e.id_etudiant, e.nom_complet, e.username, 
                    f.nom_filiere, m.nom_module, m.id_module
             FROM etudiant e
             JOIN sabonner s ON e.id_etudiant = s.id_etudiant
             JOIN module m ON s.id_module = m.id_module
             JOIN filiere f ON e.id_filiere = f.id_filiere
             WHERE m.id_module IN (
                 SELECT DISTINCT id_module 
                 FROM cours 
                 WHERE id_prof = ?
             )
             ORDER BY e.nom_complet, m.nom_module`,
            [req.session.userId]
        );

        res.json({ success: true, etudiants: rows });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});


router.get('/statistiques', isProf, async (req, res) => {
    try {
        const [coursCount] = await db.query(
            'SELECT COUNT(*) as total FROM cours WHERE id_prof = ?',
            [req.session.userId]
        );

        const [modulesCount] = await db.query(
            'SELECT COUNT(DISTINCT id_module) as total FROM cours WHERE id_prof = ?',
            [req.session.userId]
        );

        const [etudiantsCount] = await db.query(
            `SELECT COUNT(DISTINCT s.id_etudiant) as total
             FROM sabonner s
             JOIN module m ON s.id_module = m.id_module
             WHERE m.id_module IN (
                 SELECT DISTINCT id_module FROM cours WHERE id_prof = ?
             )`,
            [req.session.userId]
        );

        res.json({
            success: true,
            statistiques: {
                totalCours: coursCount[0].total,
                totalModules: modulesCount[0].total,
                totalEtudiants: etudiantsCount[0].total
            }
        });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;