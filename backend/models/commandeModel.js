const db = require("../config/db");

const commandeModel = {

    /**
     * Toutes les commandes (avec jointure client)
     */
    getAll: async () => {
        const [rows] = await db.execute(`
            SELECT 
                com.*,
                cli.nom AS client_nom,
                cli.telephone AS client_tel
            FROM commandes com
            LEFT JOIN clients cli ON com.client_id = cli.id
            ORDER BY com.id DESC
        `);
        return rows;
    },

    /**
     * Une commande par ID
     */
    getById: async (id) => {
        const [rows] = await db.execute(`
            SELECT 
                com.*,
                cli.nom AS client_nom,
                cli.telephone AS client_tel
            FROM commandes com
            LEFT JOIN clients cli ON com.client_id = cli.id
            WHERE com.id = ?
        `, [id]);
        return rows[0] || null;
    },

    /**
     * Créer une commande (Formulaire)
     */
    insert: async (data) => {
        const { client_id, total, statut } = data;
        [span_1](start_span)// Le statut prend 'en_attente' par défaut
        const [result] = await db.execute(`
            INSERT INTO commandes 
            (client_id, total, statut)
            VALUES (?, ?, ?)
        `, [client_id, total, statut || 'en_attente']);

        return result.insertId;
    },

    /**
     * Modifier une commande (Admin)
     */
    update: async (id, data) => {
        const { statut, total, client_id } = data;
        const [result] = await db.execute(`
            UPDATE commandes 
            SET statut = ?, total = ?, client_id = ?
            WHERE id = ?
        `, [statut, total, client_id, id]);

        return result;
    },

    /**
     * Supprimer une commande (Admin)
     */
    delete: async (id) => {
        const [result] = await db.execute(`
            DELETE FROM commandes WHERE id = ?
        `, [id]);
        
        return result;
    }
};

module.exports = commandeModel;