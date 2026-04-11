// src/services/public/produitService.js

const produitModel = require("../../models/produitModel");

const produitService = {

    /**
     * Liste des produits actifs
     */
    getAll: async () => {
        return await produitModel.getAll();
    },

    /**
     * Détail produit
     */
    getById: async (id) => {

        const produit = await produitModel.getById(id);

        if (!produit) {
            throw new Error("Produit introuvable");
        }

        return produit;
    }

};

module.exports = produitService;