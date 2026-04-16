const db = require("../config/db");

const commandeModel = {

    /**
     * =========================
     * INSERTION COMMANDE
     * =========================
     */
    insert: async ({ client_id, total, statut = "en_attente" }) => {

        const [result] = await db.execute(`
            INSERT INTO commandes (client_id, total, statut)
            VALUES (?, ?, ?)
        `, [client_id, total, statut]);

        return result.insertId;
    },

    /**
     * Récupère toutes les commandes avec les infos client ET le nom du produit
     */
    getAll: async () => {

        const [rows] = await db.execute(`
            SELECT 
                com.id,
                com.total,
                com.statut,
                com.created_at,

                cli.nom AS client_nom,
                cli.telephone AS client_tel,

                GROUP_CONCAT(
                    CONCAT(
                        IFNULL(p.nom,   'Produit supprimé'), '|',
                        IFNULL(p.image, 'no-image.jpg'),     '|',
                        ci.quantite,                         '|',
                        IFNULL(t.nom,   '?')
                    )
                    ORDER BY ci.id
                    SEPARATOR '||'
                ) AS items

            FROM commandes com
            LEFT JOIN clients cli       ON com.client_id  = cli.id
            LEFT JOIN commande_items ci ON ci.commande_id = com.id
            LEFT JOIN produits p        ON ci.produit_id  = p.id
            LEFT JOIN tailles t         ON ci.taille_id   = t.id

            GROUP BY com.id
            ORDER BY com.id DESC
        `);

        return rows;

    },

    /**
     * Détail d'une commande spécifique
     */
    getById: async (id) => {

        const [rows] = await db.execute(`
            SELECT 
                com.*, 
                cli.nom       AS client_nom, 
                cli.email     AS client_email, 
                cli.telephone AS client_tel
            FROM commandes com
            LEFT JOIN clients cli ON com.client_id = cli.id
            WHERE com.id = ?
        `, [id]);

        return rows[0] || null;

    },

    /**
     * Mise à jour du statut
     */
    update: async (id, data) => {

        const { statut } = data;

        const [result] = await db.execute(`
            UPDATE commandes 
            SET statut = ?
            WHERE id = ?
        `, [statut, id]);

        return result;
        
    },

    /**
     * Suppression (avec items)
     */
    delete: async (id) => {

        await db.execute(
            "DELETE FROM commande_items WHERE commande_id = ?",
            [id]
        );

        const [result] = await db.execute(
            "DELETE FROM commandes WHERE id = ?",
            [id]
        );

        return result;
    }
};

module.exports = commandeModel;