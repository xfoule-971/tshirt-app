// scripts/generateQr.js

const QRCode = require("qrcode");
const path = require("path");
const fs = require("fs");

// =========================
// URL DE TON SITE
// =========================

const url = "http://localhost:3000"; // A MODIFIER

// =========================
// CHEMIN uploads
// =========================

const uploadDir = path.join(__dirname, "../uploads");

// Crée dossier si n'existe pas
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Nom du fichier
const filePath = path.join(uploadDir, "qrcode.png");

const generateQR = async () => {

    try {

        await QRCode.toFile(filePath, url, {
            width: 400,
            margin: 2
        });

        console.log("QR Code généré dans uploads/");

    } catch (err) {

        console.error("Erreur QR Code :", err);

    }

};

generateQR();