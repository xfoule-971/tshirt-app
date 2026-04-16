const express = require("express");
const router = express.Router();

// Controllers
const produitController = require("../controllers/produitController");
const ecoleController = require("../controllers/ecoleController");
const logoController = require("../controllers/logoController");
const tailleController = require("../controllers/tailleController");
const commandeController = require("../controllers/commandeController");

// Validators
const commandeCreateValidator = require("../validators/commandeValidator").create;


const handleValidation = require("../middlewares/handleValidation");

// =========================
//  PRODUITS
// =========================
router.get(
    "/produits", 
    produitController.getAll
);

// =========================
//  ECOLES
// =========================
router.get(
    "/ecoles", 
    ecoleController.getAll
);

// =========================
//  LOGOS
// =========================
router.get(
    "/logos", 
    logoController.getAll
);

router.get(
    "/logos/:ecole_id", 
    logoController.getByEcole
);

// =========================
//  TAILLES
// =========================
router.get(
    "/tailles", 
    tailleController.getAll
);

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