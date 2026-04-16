const db = require("../config/db");

const produitModel = {

    /**
     * Tous les produits
     */
    getAll: async () => {

        const [rows] = await db.execute(`
            SELECT * FROM produits WHERE actif = 1
        `);

        return rows;

    },

    /**
     * Un produit
     */
    getById: async (id) => {

        const [rows] = await db.execute(`
            SELECT * FROM produits 
            WHERE id = ? AND actif = 1
        `, [id]);

        return rows[0] || null;

    },

    /**
     * Création
     */
    insert: async ({ nom, prix_base, image }) => {

        const [result] = await db.execute(`
            INSERT INTO produits (nom, prix_base, image)
            VALUES (?, ?, ?)
        `, [nom, prix_base, image]);

        return result.insertId;

    },

    /**
     * Mise à jour
     */
    update: async (id, { nom, prix_base, image }) => {

        const [result] = await db.execute(`
            UPDATE produits 
            SET nom = ?, prix_base = ?, image = ?
            WHERE id = ?
        `, [nom, prix_base, image, id]);

        return result;

    },

    /**
     * Suppression
     */
    delete: async (id) => {

        const [result] = await db.execute(`
            UPDATE produits SET actif = 0 WHERE id = ?
        `, [id]);

        return result;

    }
    
};

module.exports = produitModel;