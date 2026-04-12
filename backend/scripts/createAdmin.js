require("dotenv").config();

const bcrypt = require("bcryptjs");
const db = require("./config/db");

const createAdmin = async () => {

    try {

        console.log("Création de l'administrateur...");

        // =========================
        // PARAMÈTRES À MODIFIER
        // =========================

        const identifiant = "bacchus971";
        const password = "admin97170";

        // =========================
        // CHECK SI EXISTE DÉJÀ
        // =========================

        const [existing] = await db.execute(
            "SELECT * FROM admin WHERE identifiant = ?",
            [identifiant]
        );

        if (existing.length > 0) {

            console.log("Administrateur déjà existant !");
            process.exit();

        }

        // =========================
        // HASH PASSWORD
        // =========================

        const hashedPassword = await bcrypt.hash(password, 10);

        // =========================
        // INSERTION
        // =========================

        const [result] = await db.execute(`
            INSERT INTO admin (identifiant, password)
            VALUES (?, ?)
        `, [identifiant, hashedPassword]);

        console.log("Administrateur créé avec succès !");
        console.log("ID :", result.insertId);
        console.log("Identifiant :", identifiant);

        process.exit();

    } catch (error) {

        console.error("Erreur création admin :", error.message);
        process.exit(1);

    }

};

createAdmin();