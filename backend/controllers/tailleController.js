const tailleService = require("../services/tailleService");

const tailleController = {

    getAll: async (req, res) => {

        try {

            const tailles = await tailleService.getAll();

            res.json(tailles);

        } catch (err) {

            res.status(500).json({ message: err.message });
            
        }

    }

};

module.exports = tailleController;