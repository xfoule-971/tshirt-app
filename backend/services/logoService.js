const logoModel = require("../models/logoModel");

const logoService = {

    getAll: async () => {

        return await logoModel.getAllActifs();

    },

    /**
     * Logos par école
     */
    getByEcole: async (ecole_id) => {

        const logos = await logoModel.getByEcole(ecole_id);

        return logos;
        
    }

};

module.exports = logoService;