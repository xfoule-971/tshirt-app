const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const authValidator = require("../validators/authValidator");
const handleValidation = require("../middlewares/handleValidation");

router.post(

    "/login",
    authValidator.login,
    handleValidation,
    authController.login
    
);

module.exports = router;