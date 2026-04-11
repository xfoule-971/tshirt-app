// src/routes/publicRoutes.js

const express = require("express");
const router = express.Router();

// Controllers
const produitController = require("../controllers/public/produitController");
const ecoleController = require("../controllers/public/ecoleController");
const logoController = require("../controllers/public/logoController");
const tailleController = require("../controllers/public/tailleController");
const commandeController = require("../controllers/public/commandeController");

// Validators
const commandeCreateValidator = require("../validators/commandeValidator").create;


const handleValidation = require("../middlewares/handleValidation");

// =========================
//  PRODUITS
// =========================

router.get("/produits", produitController.getAll);

// =========================
//  ECOLES
// =========================

router.get("/ecoles", ecoleController.getAll);

// =========================
//  LOGOS
// =========================

router.get("/logos/:ecole_id", logoController.getByEcole);

// =========================
//  TAILLES
// =========================

router.get("/tailles", tailleController.getAll);

// =========================
//  COMMANDE CLIENT
// =========================

router.post(
    "/commandes",
    commandeCreateValidator,
    handleValidation,
    commandeController.create
);

module.exports = router;