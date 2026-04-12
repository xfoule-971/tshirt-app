const db = require("../config/db");

const clientModel = {

    /**
     * Trouver client par son nom
     */
    findByNom: async (nom) => {
        const [rows] = await db.execute(
            "SELECT * FROM clients WHERE nom = ?",
            [nom]
        );
        return rows[0] || null;
    },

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
     * Trouver client par email
     */
    findByEmail: async (email) => {
        const [rows] = await db.execute(
            "SELECT * FROM clients WHERE email = ?",
            [email]
        );
        return rows[0] || null;
    },

    /**
     * Créer client
     */
    insert: async ({ nom, telephone }) => {
        const [result] = await db.execute(
            "INSERT INTO clients (nom, email,telephone) VALUES (?, ?, ?)",
            [nom, telephone]
        );
        return result.insertId;
    }

};

module.exports = clientModel;