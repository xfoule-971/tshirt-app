const db = require("../config/db");

const logoModel = {

    /**
     * Toutes les logos
     */
    getAll: async () => {

        const [rows] = await db.execute(`
            SELECT 
                l.*,
                e.nom AS ecole_nom
            FROM logos l
            LEFT JOIN ecoles e ON l.ecole_id = e.id
            WHERE l.actif = 1
            ORDER BY l.id DESC
        `);

        return rows;

    },

    /**
     * Toutes les logos des écoles actives
     */
    getAllActifs: async () => {

        const [rows] = await db.execute(`
            SELECT 
                l.*,
                e.nom AS ecole_nom
            FROM logos l
            JOIN ecoles e ON l.ecole_id = e.id
            WHERE l.actif = 1
        `);

        return rows;

    },

    /**
     * Un logo par l'ID de l'école (Celle qui manquait)
     */
    getByEcole: async (ecole_id) => {

        const [rows] = await db.execute(`
            SELECT 
                l.*,
                e.nom AS ecole_nom
            FROM logos l
            LEFT JOIN ecoles e ON l.ecole_id = e.id
            WHERE l.ecole_id = ? AND l.actif = 1
        `, [ecole_id]);

        return rows[0] || null;

    },

    /**
     * Un logo
     */
    getById: async (id) => {

        const [rows] = await db.execute(`
            SELECT 
                l.*,
                e.nom AS ecole_nom
            FROM logos l
            LEFT JOIN ecoles e ON l.ecole_id = e.id
            WHERE l.id = ? AND l.actif = 1
        `, [id]);

        return rows[0] || null;

    },

    /**
     * Création
     */
    insert: async ({ nom, image, ecole_id }) => {

        const [result] = await db.execute(`
            INSERT INTO logos (nom, image, ecole_id, actif)
            VALUES (?, ?, ?, 1)
        `, [nom, image, ecole_id]);

        return result.insertId;

    },

    /**
     * Mise à jour
     */
    update: async (id, { nom, image, ecole_id, actif }) => {

        const [result] = await db.execute(`
            UPDATE logos 
            SET nom = ?, image = ?, ecole_id = ?, actif = ?
            WHERE id = ?
        `, [nom, image, ecole_id, actif, id]);

        return result;

    },

    /**
     * Suppression
     */
    delete: async (id) => {

        const [result] = await db.execute(`
            UPDATE logos SET actif = 0 WHERE id = ?
        `, [id]);

        return result;

    }
    
};

module.exports = logoModel;
