const authService = require("../services/authService");

const authController = {

    /**
     * Connexion admin
     */
    login: async (req, res) => {

        try {

            const { identifiant, password } = req.body;

            const result = await authService.login(identifiant, password);

            res.json(result);

        } catch (error) {

            res.status(400).json({
                message: error.message
            });

        }

    }

};

module.exports = authController;