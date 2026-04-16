const { body } = require("express-validator");

const baseRules = [

    body("nom")
        .isIn(["S", "M", "L", "XL", "XXL"])
        .withMessage("Taille invalide"),

    body("prix_supplement")
        .isFloat({ min: 0 })
        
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