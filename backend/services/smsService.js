const twilio = require("twilio");

/**
 * =========================
 * CONFIGURATION TWILIO
 * =========================
 */
const client = twilio(
    process.env.TWILIO_SID,
    process.env.TWILIO_TOKEN
);

/**
 * =========================
 * FORMAT NUMERO TELEPHONE
 * GERE +33 (FR) ET +590 (GP)
 *
 * Formats acceptés :
 *   - Déjà international : +33612345678 / +590690123456
 *   - Local FR  : 0612345678  → +33612345678
 *   - Local GP  : 0690123456  → +590690123456
 * =========================
 */
const formatPhone = (phone, pays = "FR") => {

    if (!phone) return null;

    // Supprime tous les espaces, tirets, points
    phone = phone.replace(/[\s\-\.]/g, "");

    /**
     * =========================
     * DÉJÀ FORMAT INTERNATIONAL
     * =========================
     */
    if (phone.startsWith("+")) {
        // Validation basique : + suivi de 7 à 15 chiffres
        if (/^\+\d{7,15}$/.test(phone)) {
            return phone;
        }
        console.error("Numéro international invalide :", phone);
        return null;
    }

    /**
     * =========================
     * FORMAT LOCAL (0XXXXXXXXX)
     * Doit faire exactement 10 chiffres
     * =========================
     */
    if (!/^0\d{9}$/.test(phone)) {
        console.error("Numéro invalide :", phone);
        return null;
    }

    /**
     * =========================
     * GUADELOUPE → +590 6XX XX XX XX
     * Ex : 0690728278 → +590690728278
     * =========================
     */
    if (pays === "GP") {
        return "+590" + phone.slice(1); // retire le 0 initial
    }

    /**
     * =========================
     * FRANCE (PAR DÉFAUT) → +33 6XX XX XX XX
     * Ex : 0612345678 → +33612345678
     * =========================
     */
    return "+33" + phone.slice(1); // retire le 0 initial
};

/**
 * =========================
 * ENVOI SMS
 * =========================
 */
const sendSMS = async (to, message, pays = "FR") => {

    const formatted = formatPhone(to, pays);

    if (!formatted) {

        console.error("SMS non envoyé : numéro invalide pour", to);
        return;
    
    }

    try {

        await client.messages.create({

            body: message,
            from: process.env.TWILIO_PHONE,
            to: formatted
        
        });

        console.log("SMS envoyé à", formatted);

    } catch (err) {

        console.error("Erreur SMS :", err.message);

    }
};

module.exports = {

    sendSMS,
    formatPhone // exporté pour les tests unitaires

};