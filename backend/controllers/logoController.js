const logoService = require("../services/logoService");

const logoController = {

    getAll: async (req, res) => {

        try {

            const logos = await logoService.getAll();

            res.json(logos);

        } catch (err) {

            res.status(500).json({ message: err.message });

        }
    },

    getByEcole: async (req, res) => {

        try {

            const logos = await logoService.getByEcole(req.params.ecole_id);

            res.json(logos);

        } catch (err) {

            res.status(500).json({ message: err.message });
            
        }

    }

};

module.exports = logoController;