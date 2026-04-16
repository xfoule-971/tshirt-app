const { body } = require("express-validator");

const baseRules = [

    body("nom")
        .notEmpty().withMessage("Nom requis"),

    body("prix_base")
        .isFloat({ gt: 0 }).withMessage("Prix invalide"),

    body("image")
        .notEmpty().withMessage("Image requise")
        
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