// src/services/clientService.js

const clientModel = require("../models/clientModel");

const clientService = {

    findOrCreate: async ({ nom, telephone }) => {

        const existing = await clientModel.findByTelephone(telephone);

        if (existing) return existing.id;

        return await clientModel.insert({ nom, telephone });
    }

};

module.exports = clientService;