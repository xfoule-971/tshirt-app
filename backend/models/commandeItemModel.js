const db = require("../config/db");

const commandeItemModel = {

    /**
     * Récupérer les items d'une commande
     */
    getByCommandeId: async (commandeId) => {

        const [rows] = await db.execute(`
            SELECT 
                ci.*,
                p.nom AS produit_nom,
                l.nom AS logo_nom,
                l.image AS logo_fichier,
                t.nom AS taille_nom
            FROM commande_items ci
            LEFT JOIN produits p ON ci.produit_id = p.id
            LEFT JOIN logos l ON ci.logo_id = l.id
            LEFT JOIN tailles t ON ci.taille_id = t.id
            WHERE ci.commande_id = ?
        `, [commandeId]);

        return rows;

    },

    /**
     * Création
     */
    insert: async (data) => {

        const { commande_id, produit_id, logo_id, taille_id, quantite, prix_unitaire } = data;

        const [result] = await db.execute(`
            INSERT INTO commande_items 
            (commande_id, produit_id, logo_id, taille_id, quantite, prix_unitaire)
            VALUES (?, ?, ?, ?, ?, ?)
        `, [commande_id, produit_id, logo_id, taille_id, quantite, prix_unitaire]);

        return result.insertId;

    },

    /**
     * Mise à jour
     */
    update: async (id, data) => {

        const { produit_id, logo_id, taille_id, quantite, prix_unitaire } = data;

        const [result] = await db.execute(`
            UPDATE commande_items 
            SET produit_id = ?, logo_id = ?, taille_id = ?, quantite = ?, prix_unitaire = ?
            WHERE id = ?
        `, [produit_id, logo_id, taille_id, quantite, prix_unitaire, id]);

        return result;

    },

    /**
     * Suppression
     */
    delete: async (id) => {

        const [result] = await db.execute(`
            DELETE FROM commande_items WHERE id = ?
        `, [id]);

        return result;

    }
    
};

module.exports = commandeItemModel;