// src/services/clientService.js

const clientModel = require("../models/clientModel");

const clientService = {

    findOrCreate: async ({ nom, email, telephone }) => {

        const existingBynom = await clientModel.findByNom(nom);
        if (existingBynom) return existingBynom;

        const existingByemail = await clientModel.findByEmail(email);
        if (existingByemail) return existingByemail;

        const existingBytelephone = await clientModel.findByTelephone(telephone);
        if (existingBytelephone) return existingBytelephone;

        return await clientModel.insert({ nom, email, telephone });
    }

};

module.exports = clientService;