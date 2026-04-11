// src/controllers/public/produitController.js

const produitService = require("../services/produitService");

const produitController = {

    getAll: async (req, res) => {

        try {

            const produits = await produitService.getAll();

            res.json(produits);

        } catch (err) {
            res.status(500).json({ message: err.message });
        }

    }

};

module.exports = produitController;