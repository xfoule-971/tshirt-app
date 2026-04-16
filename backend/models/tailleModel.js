const db = require("../config/db");

const tailleModel = {

    /**
     * Toutes les tailles
     */
    getAll: async () => {

        const [rows] = await db.execute(`
            SELECT * FROM tailles
        `);

        return rows;

    },

    /**
     * Une taille
     */
    getById: async (id) => {

        const [rows] = await db.execute(`
            SELECT * FROM tailles WHERE id = ?
        `, [id]);

        return rows[0] || null;

    },

    /**
     * Création
     */
    insert: async ({ nom, prix_supplement }) => {

        const [result] = await db.execute(`
            INSERT INTO tailles (nom, prix_supplement)
            VALUES (?, ?)
        `, [nom, prix_supplement]);

        return result.insertId;

    },

    /**
     * Mise à jour
     */
    update: async (id, { nom, prix_supplement }) => {

        const [result] = await db.execute(`
            UPDATE tailles 
            SET nom = ?, prix_supplement = ?
            WHERE id = ?
        `, [nom, prix_supplement, id]);

        return result;

    },

    /**
     * Suppression
     */
    delete: async (id) => {

        const [result] = await db.execute(`
            DELETE FROM tailles WHERE id = ?
        `, [id]);

        return result;

    }
    
};

module.exports = tailleModel;