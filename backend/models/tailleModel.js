const db = require("../config/db");

const tailleModel = {

    /**
     * Toutes les tailles
     */
    getAll: async () => {

        const [rows] = await db.execute(`SELECT * FROM tailles`);
        return rows;

    },

    /**
     * Une école par son ID
     */
    getById: async (id) => {

        const [rows] = await db.execute(`SELECT * FROM tailles`, [id]);
        return rows[0] || null;

    },

    /**
     * Ajouter une école (Admin)
     */
    insert: async (data) => {

        const { nom, prix_supplement } = data;

        const [result] = await db.execute(`
            INSERT INTO tailles (nom, prix_supplement)
            VALUES (?, ?)
        `, [nom, prix_supplement]);

        return result.insertId;

    },

    /**
     * Modifier une œuvre (Admin)
     */
    update: async (id, data) => {

        const { nom, prix_supplement } = data;

        const [result] = await db.execute(`
            UPDATE tailles 
            SET nom = ?, prix_supplement = ?
            WHERE id = ?
        `, [nom, prix_supplement, id]);

        return result;
    },

    /**
     * Supprimer une école (Admin)
     */
    delete: async (id) => {

        const [result] = await db.execute(`
            DELETE FROM tailles WHERE id = ?
        `, [id]);
        
        return result;
    }
};

module.exports = tailleModel;