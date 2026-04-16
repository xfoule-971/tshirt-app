const clientModel = require("../models/clientModel");

const clientService = {
    findOrCreate: async ({ nom, email, telephone }) => {

        // On check si le client existe déjà
        let client = await clientModel.findByTelephone(telephone);
        if (!client && email) client = await clientModel.findByEmail(email);

        if (client) return client.id;

        // Sinon, création
        return await clientModel.insert({ nom, email, telephone });

    }
    
};

module.exports = clientService;