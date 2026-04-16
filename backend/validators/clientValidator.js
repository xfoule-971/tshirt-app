const { body } = require("express-validator");

/**
 * =========================
 * RÈGLES TÉLÉPHONE
 * Accepte :
 *   - Format local FR  : 0612345678
 *   - Format local GP  : 0690123456
 *   - Format intl FR   : +33612345678
 *   - Format intl GP   : +590690123456
 * =========================
 */
const phoneRegex = /^(\+33\d{9}|\+590\d{9}|0\d{9})$/;

const baseRules = [

    body("nom")
        .trim()
        .notEmpty().withMessage("Le nom est requis")
        .isLength({ min: 2 }).withMessage("Minimum 2 caractères"),

    body("email")
        .trim()
        .notEmpty().withMessage("Email requis")
        .isEmail().withMessage("Email invalide")
        .normalizeEmail(),

    body("telephone")
        .trim()
        .notEmpty().withMessage("Téléphone requis")
        .matches(phoneRegex).withMessage(
            "Téléphone invalide. Formats acceptés : 0612345678, +33612345678, +590690123456"
        ),

    // Pays optionnel, FR par défaut
    body("pays")
        .optional()
        .isIn(["FR", "GP"]).withMessage("Pays invalide (FR ou GP)")

];

const create = [...baseRules];
const update = [...baseRules];

module.exports = {

    create,
    update
    
};