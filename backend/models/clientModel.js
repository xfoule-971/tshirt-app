const db = require("../config/db");

const clientModel = {

    findByTelephone: async (telephone) => {

        const [rows] = await db.execute(
            "SELECT * FROM clients WHERE telephone = ?", 
            [telephone]
        );

        return rows[0];

    },

    findByEmail: async (email) => {

        const [rows] = await db.execute(
            "SELECT * FROM clients WHERE email = ?", 
            [email]
        );

        return rows[0];

    },

    insert: async ({ nom, email, telephone }) => {

        const [result] = await db.execute(
            "INSERT INTO clients (nom, email, telephone) VALUES (?, ?, ?)",
            [nom, email, telephone]
        );

        return result.insertId;

    }
    
};

module.exports = clientModel;