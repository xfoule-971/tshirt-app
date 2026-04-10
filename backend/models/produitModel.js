const db = require("../config/db");

const produitModel = {

    /**
     * Toutes les produits
     */
    getAll: async () => {

        const [rows] = await db.execute(`SELECT * FROM produits WHERE actif = 1`);
        return rows;

    },

    /**
     * Un produit par son ID
     */
    getById: async (id) => {

        const [rows] = await db.execute(`SELECT * FROM produits WHERE actif = 1`, [id]);
        return rows[0] || null;

    },

    /**
     * Ajouter un produit (Admin)
     */
    insert: async (data) => {

        const { nom, prix_base, image } = data;

        const [result] = await db.execute(`
            INSERT INTO produits (nom, prix_base, image)
            VALUES (?, ?, ?)
        `, [nom, prix_base, image]);

        return result.insertId;

    },

    /**
     * Modifier un produit (Admin)
     */
    update: async (id, data) => {

        const { nom, prix_base, image } = data;

        const [result] = await db.execute(`
            UPDATE produits 
            SET nom = ?, prix_base =?, image = ?
            WHERE id = ?
        `, [nom, prix_base, image, id]);

        return result;
    },

    /**
     * Supprimer un produit (Admin)
     */
    delete: async (id) => {

        const [result] = await db.execute(`
            DELETE FROM produits WHERE id = ?
        `, [id]);
        
        return result;
    }
};

module.exports = produitModel;