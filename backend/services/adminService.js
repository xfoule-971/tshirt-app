const db = require("../config/db");
const smsService = require("./smsService");

const adminService = {

    // =========================
    //  PRODUITS
    // =========================

    createProduit: async ({ nom, prix_base, image }) => {

        if (!nom || prix_base === undefined || prix_base === null) {
            throw new Error("Données produit invalides");
        }

        const [result] = await db.execute(`
            INSERT INTO produits (nom, prix_base, image, actif)
            VALUES (?, ?, ?, 1)
        `, [nom, prix_base, image || null]);

        return result.insertId;
    },

    updateProduit: async (id, data) => {

        const { nom, prix_base, image } = data;

        const [result] = await db.execute(`
            UPDATE produits 
            SET nom = ?, prix_base = ?, image = ?
            WHERE id = ?
        `, [nom, prix_base, image || null, id]);

        if (result.affectedRows === 0) {
            throw new Error("Produit introuvable");
        }

        return result;
    },

    deleteProduit: async (id) => {

        const [result] = await db.execute(
            "UPDATE produits SET actif = 0 WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            throw new Error("Produit introuvable");
        }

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

        if (!nom) throw new Error("Nom requis");

        const [result] = await db.execute(
            "UPDATE ecoles SET nom = ? WHERE id = ?",
            [nom, id]
        );

        if (result.affectedRows === 0) {
            throw new Error("École introuvable");
        }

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
        `, [nom, image || null, ecole_id]);

        return result.insertId;
    },

    updateLogo: async (id, data) => {

        const { nom, image, ecole_id, actif } = data;

        const [result] = await db.execute(`
            UPDATE logos
            SET nom = ?, image = ?, ecole_id = ?, actif = ?
            WHERE id = ?
        `, [nom, image || null, ecole_id, actif ? 1 : 0, id]);

        if (result.affectedRows === 0) {
            throw new Error("Logo introuvable");
        }

        return result;
    },

    deleteLogo: async (id) => {

        return await db.execute(
            "UPDATE logos SET actif = 0 WHERE id = ?",
            [id]
        );
    },

    // =========================
    //  TAILLES
    // =========================

    createTaille: async ({ nom, prix_supplement }) => {

        if (!nom || prix_supplement === undefined) {
            throw new Error("Données taille invalides");
        }

        const [result] = await db.execute(`
            INSERT INTO tailles (nom, prix_supplement)
            VALUES (?, ?)
        `, [nom, prix_supplement]);

        return result.insertId;
    },

    updateTaille: async (id, data) => {

        const { nom, prix_supplement } = data;

        const [result] = await db.execute(`
            UPDATE tailles 
            SET nom = ?, prix_supplement = ?
            WHERE id = ?
        `, [nom, prix_supplement, id]);

        if (result.affectedRows === 0) {
            throw new Error("Taille introuvable");
        }

        return result;
    },

    deleteTaille: async (id) => {

        const [result] = await db.execute(
            "DELETE FROM tailles WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            throw new Error("Taille introuvable");
        }

        return result;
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
                cli.pays AS client_pays,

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

    updateCommandeStatut: async (id, statut) => {

        const allowed = ["en_attente", "en_preparation", "pret", "livre"];

        if (!allowed.includes(statut)) {
            throw new Error("Statut invalide");
        }

        const [result] = await db.execute(
            "UPDATE commandes SET statut = ? WHERE id = ?",
            [statut, id]
        );

        if (result.affectedRows === 0) {
            throw new Error("Commande introuvable");
        }

        // SMS si commande prête
        if (statut === "pret") {

            const [rows] = await db.execute(`
                SELECT cli.nom, cli.telephone, cli.pays
                FROM commandes com
                JOIN clients cli ON com.client_id = cli.id
                WHERE com.id = ?
            `, [id]);

            if (rows.length > 0) {

                const { nom, telephone, pays } = rows[0];

                await smsService.sendSMS(
                    telephone,
                    `Bonjour ${nom}, votre commande #${id} est prête !`,
                    pays || "FR"
                );
            }
        }

        return true;
    },

        /**
     * =========================
     * DELETE COMMANDE
     * =========================
     */
    deleteCommande: async (id) => {

        // =========================
        // 1. Suppression des items liés
        // =========================
        await db.execute(
            "DELETE FROM commande_items WHERE commande_id = ?",
            [id]
        );

        // =========================
        // 2. Suppression de la commande
        // =========================
        const [result] = await db.execute(
            "DELETE FROM commandes WHERE id = ?",
            [id]
        );

        // Si aucune ligne supprimée → erreur
        if (result.affectedRows === 0) {
            throw new Error("Commande introuvable");
        }

        return true;
    }

};

module.exports = adminService;