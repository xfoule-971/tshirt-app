// src/services/public/tailleService.js

const tailleModel = require("../../models/tailleModel");

const tailleService = {

    getAll: async () => {
        return await tailleModel.getAll();
    }

};

module.exports = tailleService;