const { body, param } = require("express-validator");

/**
 * ITEMS
 */
const itemRules = [

    body("items")
        .isArray({ min: 1 })
        .withMessage("Au moins un produit est requis"),

    body("items.*.produit_id")
        .isInt().withMessage("Produit invalide"),

    body("items.*.logo_id")
        .isInt().withMessage("Logo invalide"),

    body("items.*.taille_id")
        .isInt().withMessage("Taille invalide"),

    body("items.*.quantite")
        .isInt({ min: 1 }).withMessage("Quantité invalide")

];

/**
 * CLIENT (OBJET)
 */
const clientRules = [

    body("client")
        .exists().withMessage("Client requis")
        .isObject().withMessage("Client invalide"),

    body("client.nom")
        .notEmpty().withMessage("Nom requis"),

    body("client.telephone")
        .notEmpty().withMessage("Téléphone requis")
        .matches(/^[0-9]{10}$/).withMessage("Téléphone invalide"),

    body("client.email")
        .optional()
        .isEmail().withMessage("Email invalide")

];

/**
 * CREATE
 */
const create = [

    ...clientRules,
    ...itemRules

];

/**
 * UPDATE (ADMIN)
 */
const update = [

    param("id")
        .isInt().withMessage("ID invalide"),

    body("statut")
        .optional()
        .isIn(["en_attente", "en_preparation", "pret", "livre"])
        .withMessage("Statut invalide")

];

module.exports = {

    create,
    update
    
};