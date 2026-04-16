const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");
const handleValidation = require("../middlewares/handleValidation");
const adminController = require("../controllers/adminController");

// Validators
const produitCreateValidator = require("../validators/produitValidator").create;
const produitUpdateValidator = require("../validators/produitValidator").update;

const ecoleCreateValidator = require("../validators/ecoleValidator").create;
const ecoleUpdateValidator = require("../validators/ecoleValidator").update;

const logoCreateValidator = require("../validators/logoValidator").create;
const logoUpdateValidator = require("../validators/logoValidator").update;

const tailleCreateValidator = require("../validators/tailleValidator").create;
const tailleUpdateValidator = require("../validators/tailleValidator").update;

const commandeUpdateValidator = require("../validators/commandeValidator").update;

/**
 * Toutes les routes admin sont protégées
 */
router.use(auth);

// =========================
//  PRODUITS
// =========================

router.post(
    "/produits",
    auth,
    upload.single("image"),
    produitCreateValidator,
    handleValidation,
    adminController.createProduit
);

router.put(
    "/produits/:id",
    auth,
    upload.single("image"),
    produitUpdateValidator,
    handleValidation,
    adminController.updateProduit
);

router.delete(
    "/produits/:id",
    auth,
    adminController.deleteProduit
);

// =========================
//  ECOLES
// =========================

router.post(
    "/ecoles",
    auth,
    ecoleCreateValidator,
    handleValidation,
    adminController.createEcole
);

router.put(
    "/ecoles/:id",
    auth,
    ecoleUpdateValidator,
    handleValidation,
    adminController.updateEcole
);

router.delete(
    "/ecoles/:id",
    auth,
    adminController.deleteEcole
);

// =========================
//  LOGOS
// =========================

router.post(
    "/logos",
    auth,
    upload.single("image"),
    logoCreateValidator,
    handleValidation,
    adminController.createLogo
);

router.put(
    "/logos/:id",
    auth,
    upload.single("image"),
    logoUpdateValidator,
    handleValidation,
    adminController.updateLogo
);

router.delete(
    "/logos/:id",
    auth,
    adminController.deleteLogo
);

// =========================
//  TAILLES
// =========================

router.post(
    "/tailles",
    auth,
    tailleCreateValidator,
    handleValidation,
    adminController.createTaille
);

router.put(
    "/tailles/:id",
    auth,
    tailleUpdateValidator,
    handleValidation,
    adminController.updateTaille
);

router.delete(
    "/tailles/:id",
    auth,
    adminController.deleteTaille
);

// =========================
//  COMMANDES
// =========================

router.get(
    "/commandes",
    auth,
    adminController.getCommandes
);

router.put(
    "/commandes/:id",
    auth,
    commandeUpdateValidator,
    handleValidation,
    adminController.updateCommandeStatut
);

/**
 * =========================
 * DELETE COMMANDE
 * =========================
 */
router.delete(
    "/commandes/:id",
    auth,
    adminController.deleteCommande
);





module.exports = router;