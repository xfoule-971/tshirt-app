const db = require("../config/db");

const logoModel = {

    /**
     * Toutes les logos (avec jointure ecole)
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
     * Un logo par ID
     */
    getById: async (id) => {

        const [rows] = await db.execute(`
            SELECT 
                l.*,
                e.nom AS ecole_nom
            FROM logos l
            LEFT JOIN ecoles e ON l.ecole_id = e.id
            WHERE l.id = ?
            AND l.actif = 1
        `, [id]);

        return rows[0] || null;

    },

    /**
     * Ajouter un logo (Admin)
     */
    insert: async (data) => {

        const { nom, image, ecole_id } = data;

        const [result] = await db.execute(`
            INSERT INTO logos 
            (nom, image, ecole_id, actif)
            VALUES (?, ?, ?, 1)
        `, [nom, image, ecole_id]);

        return result.insertId;

    },

    /**
     * Modifier une œuvre (Admin)
     */
    update: async (id, data) => {

        const { nom, image, ecole_id, actif } = data;

        const [result] = await db.execute(`
            UPDATE logos 
            SET nom = ?, image = ?, ecole_id = ?, actif= ?
            WHERE id = ?
        `, [nom, image, ecole_id, actif,id]);

        return result;
    },

    /**
     * Supprimer une œuvre (Admin)
     */
    delete: async (id) => {

        const [result] = await db.execute(`
            UPDATE logos SET actif = 0
            WHERE id = ?
        `, [id]);
        
        return result;
    }
};

module.exports = logoModel;