const db = require("../config/db");
const commandeModel = require("../models/commandeModel");
const commandeItemModel = require("../models/commandeItemModel");
const clientService = require("./clientService");

const commandeService = {

    create: async (data) => {

        const { client, items } = data;

        if (!client || !items || items.length === 0) {
            throw new Error("Données client ou articles manquantes");
        }

        // =========================
        // TRANSACTION
        // =========================
        const connection = await db.getConnection();

        try {

            await connection.beginTransaction();

            // =========================
            // CLIENT
            // =========================
            const client_id = await clientService.findOrCreate({
                nom: client.nom,
                email: client.email,
                telephone: client.telephone
            });

            let total = 0;

            // =========================
            // TRAITEMENT ITEMS
            // =========================
            for (let item of items) {

                if (item.quantite <= 0) {
                    throw new Error("Quantité invalide");
                }

                // PRODUIT
                const [produitRows] = await connection.execute(
                    "SELECT prix_base FROM produits WHERE id = ?",
                    [item.produit_id]
                );

                if (produitRows.length === 0) {
                    throw new Error(`Produit introuvable ID ${item.produit_id}`);
                }

                // TAILLE
                const [tailleRows] = await connection.execute(
                    "SELECT prix_supplement FROM tailles WHERE id = ?",
                    [item.taille_id]
                );

                if (tailleRows.length === 0) {
                    throw new Error(`Taille introuvable ID ${item.taille_id}`);
                }

                const prixUnitaire =
                    Number(produitRows[0].prix_base) +
                    Number(tailleRows[0].prix_supplement);

                item.prix_unitaire = prixUnitaire;

                total += prixUnitaire * item.quantite;
            }

            // =========================
            // COMMANDE
            // =========================
            const commandeId = await commandeModel.insert({
                client_id,
                total,
                statut: "en_attente"
            });

            // =========================
            // ITEMS
            // =========================
            for (let item of items) {

                await commandeItemModel.insert({
                    commande_id: commandeId,
                    produit_id: item.produit_id,
                    logo_id: item.logo_id,
                    taille_id: item.taille_id,
                    quantite: item.quantite,
                    prix_unitaire: item.prix_unitaire
                });

            }

            // =========================
            // COMMIT
            // =========================
            await connection.commit();

            return {
                commandeId,
                total
            };

        } catch (error) {

            await connection.rollback();
            console.error("Erreur commande:", error.message);

            throw error;

        } finally {

            connection.release();

        }
    }
};

module.exports = commandeService;