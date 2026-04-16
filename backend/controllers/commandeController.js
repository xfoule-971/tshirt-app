const commandeService = require("../services/commandeService");

const commandeController = {

    /**
     * Création commande client
     */
    create: async (req, res) => {

        try {

            const result = await commandeService.create(req.body);

            res.status(201).json({

                message: "Commande créée",
                ...result

            });

        } catch (err) {

            res.status(400).json({

                message: err.message
                
            });

        }

    }

};

module.exports = commandeController;