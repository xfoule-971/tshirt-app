// src/services/public/ecoleService.js

const ecoleModel = require("../../models/ecoleModel");

const ecoleService = {

    getAll: async () => {
        return await ecoleModel.getAll();
    },

    getById: async (id) => {

        const ecole = await ecoleModel.getById(id);

        if (!ecole) {
            throw new Error("Ecole introuvable");
        }

        return ecole;
    }

};

module.exports = ecoleService;