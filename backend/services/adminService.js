// src/services/adminService.js

const db = require("../config/db");

const adminService = {

    // =========================
    // 👕 PRODUITS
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
    // 🏫 ECOLES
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
    // 🖼️ LOGOS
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
    // 📏 TAILLES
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
    // 🛒 COMMANDES
    // =========================

    /**
     * Liste commandes (admin dashboard)
     */
    getAllCommandes: async () => {

        const [rows] = await db.execute(`
            SELECT 
                c.*,
                cl.nom AS client_nom,
                cl.telephone
            FROM commandes c
            LEFT JOIN clients cl ON c.client_id = cl.id
            ORDER BY c.id DESC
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