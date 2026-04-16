const ecoleService = require("../services/ecoleService");

const ecoleController = {

    getAll: async (req, res) => {

        try {

            const ecoles = await ecoleService.getAll();

            res.json(ecoles);

        } catch (err) {

            res.status(500).json({ message: err.message });
            
        }

    }

};

module.exports = ecoleController;