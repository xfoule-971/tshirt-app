const db = require("../config/db");

const clientModel = {

    /**
     * Trouver client par téléphone
     */
    findByTelephone: async (telephone) => {
        const [rows] = await db.execute(
            "SELECT * FROM clients WHERE telephone = ?",
            [telephone]
        );
        return rows[0] || null;
    },

    /**
     * Créer client
     */
    insert: async ({ nom, telephone }) => {
        const [result] = await db.execute(
            "INSERT INTO clients (nom, telephone) VALUES (?, ?)",
            [nom, telephone]
        );
        return result.insertId;
    }

};

module.exports = clientModel;