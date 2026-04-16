const { body } = require("express-validator");

const baseRules = [
    
    body("nom")
        .notEmpty().withMessage("Nom requis"),

    body("image")
        .notEmpty().withMessage("Image requise"),

    body("ecole_id")
        .isInt().withMessage("Ecole invalide")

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