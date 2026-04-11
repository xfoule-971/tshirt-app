const { body } = require("express-validator");

const authValidator = {

    login: [

        body("identifiant")
            .notEmpty().withMessage("Le nom d'utilisateur est requis")
            .isString().withMessage("Format invalide")
            .trim()
            .escape(),

        body("password")
            .notEmpty().withMessage("Le mot de passe est requis")
            .isLength({ min: 6 }).withMessage("Minimum 6 caractères"),

    ]

};

module.exports = authValidator;