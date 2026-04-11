// src/services/public/commandeService.js

const db = require("../../config/db");

const commandeModel = require("../../models/commandeModel");
const commandeItemModel = require("../../models/commandeItemModel");
const clientService = require("../clientService");

const commandeService = {

    /**
     * Création commande client
     */
    create: async (data) => {

        const { nom, telephone, items } = data;

        // 1. Client
        const client_id = await clientService.findOrCreate({
            nom,
            telephone
        });

        let total = 0;

        // 2. Calcul sécurisé
        for (let item of items) {

            const [[produit]] = await db.execute(
                "SELECT prix_base FROM produits WHERE id = ?",
                [item.produit_id]
            );

            const [[taille]] = await db.execute(
                "SELECT prix_supplement FROM tailles WHERE id = ?",
                [item.taille_id]
            );

            if (!produit || !taille) {
                throw new Error("Produit ou taille invalide");
            }

            const prix = produit.prix_base + taille.prix_supplement;

            item.prix_unitaire = prix;

            total += prix * item.quantite;
        }

        // 3. Création commande
        const commandeId = await commandeModel.insert({
            client_id,
            total,
            statut: "en_attente"
        });

        // 4. Ajout items
        for (let item of items) {
            await commandeItemModel.insert({
                commande_id: commandeId,
                ...item
            });
        }

        return {
            commandeId,
            total
        };
    }

};

module.exports = commandeService;