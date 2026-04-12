const { body } = require("express-validator");

const baseRules = [

    body("nom")
        .notEmpty().withMessage("Le nom est requis")
        .isLength({ min: 2 }).withMessage("Minimum 2 caractères"),

    body("email")
            .trim()
            .notEmpty().withMessage("Email requis")
            .isEmail().withMessage("Email invalide")
            .normalizeEmail(),

    body("telephone")
        .notEmpty().withMessage("Téléphone requis")
        .matches(/^[0-9]{10}$/).withMessage("Téléphone invalide (10 chiffres)")
];

const create = [

    ...baseRules,

];

const update = [
    
    ...baseRules,

];

module.exports = {

    create,
    update
    
};