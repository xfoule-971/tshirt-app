const db = require("../config/db");

const ecoleModel = {

    /**
     * Toutes les écoles
     */
    getAll: async () => {

        const [rows] = await db.execute(`SELECT * FROM ecoles WHERE actif = 1`);
        return rows;

    },

    /**
     * Une école par son ID
     */
    getById: async (id) => {

        const [rows] = await db.execute(`SELECT * FROM ecoles WHERE actif = 1`, [id]);
        return rows[0] || null;

    },

    /**
     * Ajouter une école (Admin)
     */
    insert: async (data) => {

        const { nom } = data;

        const [result] = await db.execute(`
            INSERT INTO oeuvres (nom)
            VALUES (?)
        `, [nom]);

        return result.insertId;

    },

    /**
     * Modifier une œuvre (Admin)
     */
    update: async (id, data) => {

        const { nom } = data;

        const [result] = await db.execute(`
            UPDATE oeuvres 
            SET nom = ?
            WHERE id = ?
        `, [nom, id]);

        return result;
    },

    /**
     * Supprimer une école (Admin)
     */
    delete: async (id) => {

        const [result] = await db.execute(`
            DELETE FROM ecoles WHERE id = ?
        `, [id]);
        
        return result;
    }
};

module.exports = ecoleModel;