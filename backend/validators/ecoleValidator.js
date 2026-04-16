const { body } = require("express-validator");

const baseRules = [

    body("nom")
        .notEmpty().withMessage("Nom requis")
        .isLength({ min: 2 })
        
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