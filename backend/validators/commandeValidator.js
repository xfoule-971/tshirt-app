const { body, param } = require("express-validator");

/**
 * Règles communes pour les items de commande
 */
const itemRules = [

    body("items")
        .isArray({ min: 1 })
        .withMessage("Au moins un produit est requis"),

    body("items.*.produit_id")
        .notEmpty().withMessage("Produit requis")
        .isInt().withMessage("Produit invalide"),

    body("items.*.logo_id")
        .notEmpty().withMessage("Logo requis")
        .isInt().withMessage("Logo invalide"),

    body("items.*.taille_id")
        .notEmpty().withMessage("Taille requise")
        .isInt().withMessage("Taille invalide"),

    body("items.*.quantite")
        .notEmpty().withMessage("Quantité requise")
        .isInt({ min: 1 }).withMessage("Quantité minimum = 1")
];

/**
 * Règles communes commande
 */
const baseRules = [

    body("client_id")
        .notEmpty().withMessage("Client requis")
        .isInt().withMessage("Client invalide")
];

/**
 * CREATE commande
 */
const create = [

    ...baseRules,
    ...itemRules

];

/**
 * UPDATE commande (admin)
 */
const update = [

    param("id")
        .isInt().withMessage("ID invalide"),

    body("statut")
        .optional()
        .isIn(["en_attente", "en_preparation", "pret", "livre"])
        .withMessage("Statut invalide"),

    body("total")
        .optional()
        .isFloat({ gt: 0 })
        .withMessage("Total invalide"),

    body("client_id")
        .optional()
        .isInt().withMessage("Client invalide")
];

module.exports = {
    create,
    update
};