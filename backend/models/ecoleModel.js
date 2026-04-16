const db = require("../config/db");

const ecoleModel = {

    /**
     * Toutes les écoles
     */
    getAll: async () => {

        const [rows] = await db.execute(`
            SELECT * FROM ecoles WHERE actif = 1
        `);

        return rows;

    },

    /**
     * Une école
     */
    getById: async (id) => {

        const [rows] = await db.execute(`
            SELECT * FROM ecoles 
            WHERE id = ? AND actif = 1
        `, [id]);

        return rows[0] || null;

    },

    /**
     * Création
     */
    insert: async ({ nom }) => {

        const [result] = await db.execute(`
            INSERT INTO ecoles (nom) VALUES (?)
        `, [nom]);

        return result.insertId;

    },

    /**
     * Mise à jour
     */
    update: async (id, { nom }) => {

        const [result] = await db.execute(`
            UPDATE ecoles SET nom = ? WHERE id = ?
        `, [nom, id]);

        return result;

    },

    /**
     * Supression
     */
    delete: async (id) => {

        const [result] = await db.execute(`
            UPDATE ecoles SET actif = 0 WHERE id = ?
        `, [id]);

        return result;

    }
    
};

module.exports = ecoleModel;