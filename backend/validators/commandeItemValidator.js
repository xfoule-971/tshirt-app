const { body } = require("express-validator");

const commandeItemValidator = [

    body("produit_id")
        .isInt().withMessage("Produit invalide"),

    body("logo_id")
        .isInt().withMessage("Logo invalide"),

    body("taille_id")
        .isInt().withMessage("Taille invalide"),

    body("quantite")
        .isInt({ min: 1 })
        .withMessage("Quantité minimum = 1")
        
];

module.exports = commandeItemValidator;