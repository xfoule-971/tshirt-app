// src/controllers/adminController.js

const adminService = require("../services/adminService");

const adminController = {

    // =========================
    //  PRODUITS
    // =========================

    createProduit: async (req, res) => {

        try {

            const id = await adminService.createProduit(req.body);

            res.status(201).json({
                message: "Produit créé",
                id
            });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    updateProduit: async (req, res) => {

        try {

            await adminService.updateProduit(req.params.id, req.body);

            res.json({ message: "Produit modifié" });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    deleteProduit: async (req, res) => {

        try {

            await adminService.deleteProduit(req.params.id);

            res.json({ message: "Produit supprimé" });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    // =========================
    //  ECOLES
    // =========================

    createEcole: async (req, res) => {

        try {

            const id = await adminService.createEcole(req.body);

            res.status(201).json({ message: "Ecole créée", id });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    updateEcole: async (req, res) => {

        try {

            await adminService.updateEcole(req.params.id, req.body);

            res.json({ message: "Ecole modifiée" });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    deleteEcole: async (req, res) => {

        try {

            await adminService.deleteEcole(req.params.id);

            res.json({ message: "Ecole supprimée" });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    // =========================
    //  LOGOS
    // =========================

    createLogo: async (req, res) => {

        try {

            const id = await adminService.createLogo(req.body);

            res.status(201).json({ message: "Logo créé", id });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    updateLogo: async (req, res) => {

        try {

            await adminService.updateLogo(req.params.id, req.body);

            res.json({ message: "Logo modifié" });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    deleteLogo: async (req, res) => {

        try {

            await adminService.deleteLogo(req.params.id);

            res.json({ message: "Logo supprimé" });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    // =========================
    //  TAILLES
    // =========================

    createTaille: async (req, res) => {

        try {

            const id = await adminService.createTaille(req.body);

            res.status(201).json({ message: "Taille créée", id });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    updateTaille: async (req, res) => {

        try {

            await adminService.updateTaille(req.params.id, req.body);

            res.json({ message: "Taille modifiée" });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    deleteTaille: async (req, res) => {

        try {

            await adminService.deleteTaille(req.params.id);

            res.json({ message: "Taille supprimée" });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    // =========================
    //  COMMANDES
    // =========================

    getCommandes: async (req, res) => {

        try {

            const commandes = await adminService.getAllCommandes();

            res.json(commandes);

        } catch (err) {
            res.status(500).json({ message: err.message });
        }

    },

    updateCommandeStatut: async (req, res) => {

        try {

            await adminService.updateCommandeStatut(
                req.params.id,
                req.body.statut
            );

            res.json({ message: "Statut mis à jour" });

        } catch (err) {
            res.status(400).json({ message: err.message });
        }

    },

    deleteCommande: async (req, res) => {

        try {

            await adminService.deleteCommande(req.params.id);

            res.json({
                success: true,
                message: "Commande supprimée"
            });

        } catch (err) {

            res.status(400).json({
                success: false,
                message: err.message
            });

        }

    }

};

module.exports = adminController;