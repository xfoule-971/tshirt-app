// src/services/adminService.js

const db = require("../config/db");

const adminService = {

    // =========================
    //  PRODUITS
    // =========================

    createProduit: async ({ nom, prix_base, image }) => {

        if (!nom || !prix_base) {
            throw new Error("Données produit invalides");
        }

        const [result] = await db.execute(`
            INSERT INTO produits (nom, prix_base, image)
            VALUES (?, ?, ?)
        `, [nom, prix_base, image]);

        return result.insertId;
    },

    updateProduit: async (id, data) => {

        const { nom, prix_base, image } = data;

        const [result] = await db.execute(`
            UPDATE produits 
            SET nom = ?, prix_base = ?, image = ?
            WHERE id = ?
        `, [nom, prix_base, image, id]);

        if (result.affectedRows === 0) {
            throw new Error("Produit introuvable");
        }

        return result;
    },

    deleteProduit: async (id) => {

        const [result] = await db.execute(`
            UPDATE produits SET actif = 0 WHERE id = ?
        `, [id]);

        return result;
    },

    // =========================
    //  ECOLES
    // =========================

    createEcole: async ({ nom }) => {

        if (!nom) throw new Error("Nom requis");

        const [result] = await db.execute(
            "INSERT INTO ecoles (nom) VALUES (?)",
            [nom]
        );

        return result.insertId;
    },

    updateEcole: async (id, { nom }) => {

        const [result] = await db.execute(
            "UPDATE ecoles SET nom = ? WHERE id = ?",
            [nom, id]
        );

        return result;
    },

    deleteEcole: async (id) => {

        return await db.execute(
            "UPDATE ecoles SET actif = 0 WHERE id = ?",
            [id]
        );
    },

    // =========================
    //  LOGOS
    // =========================

    createLogo: async ({ nom, image, ecole_id }) => {

        if (!nom || !ecole_id) {
            throw new Error("Données logo invalides");
        }

        const [result] = await db.execute(`
            INSERT INTO logos (nom, image, ecole_id, actif)
            VALUES (?, ?, ?, 1)
        `, [nom, image, ecole_id]);

        return result.insertId;
    },

    updateLogo: async (id, data) => {

        const { nom, image, ecole_id, actif } = data;

        const [result] = await db.execute(`
            UPDATE logos
            SET nom = ?, image = ?, ecole_id = ?, actif = ?
            WHERE id = ?
        `, [nom, image, ecole_id, actif, id]);

        return result;
    },

    deleteLogo: async (id) => {

        return await db.execute(`
            UPDATE logos SET actif = 0 WHERE id = ?
        `, [id]);
    },

    // =========================
    //  TAILLES
    // =========================

    createTaille: async ({ nom, prix_supplement }) => {

        const [result] = await db.execute(`
            INSERT INTO tailles (nom, prix_supplement)
            VALUES (?, ?)
        `, [nom, prix_supplement]);

        return result.insertId;
    },

    updateTaille: async (id, data) => {

        const { nom, prix_supplement } = data;

        return await db.execute(`
            UPDATE tailles 
            SET nom = ?, prix_supplement = ?
            WHERE id = ?
        `, [nom, prix_supplement, id]);
    },

    deleteTaille: async (id) => {

        return await db.execute(
            "DELETE FROM tailles WHERE id = ?",
            [id]
        );
    },

    // =========================
    //  COMMANDES
    // =========================

    getAllCommandes: async () => {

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
                        IFNULL(p.nom, 'Produit supprimé'), '|',
                        IFNULL(p.image, 'no-image.jpg'), '|',
                        ci.quantite, '|',
                        IFNULL(t.nom, '?')
                    )
                    SEPARATOR '||'
                ) AS items

            FROM commandes com

            LEFT JOIN clients cli ON com.client_id = cli.id

            LEFT JOIN commande_items ci ON ci.commande_id = com.id
            LEFT JOIN produits p ON ci.produit_id = p.id
            LEFT JOIN tailles t ON ci.taille_id = t.id

            GROUP BY com.id
            ORDER BY com.id DESC
        `);

        return rows;
    },



    /**
     * Changer statut commande
     */
    updateCommandeStatut: async (id, statut) => {

        const allowed = [
            "en_attente",
            "en_preparation",
            "pret",
            "livre"
        ];

        if (!allowed.includes(statut)) {
            throw new Error("Statut invalide");
        }

        return await db.execute(`
            UPDATE commandes SET statut = ?
            WHERE id = ?
        `, [statut, id]);
    }

};

module.exports = adminService;