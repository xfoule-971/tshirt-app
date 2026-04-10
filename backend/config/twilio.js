const twilio = require('twilio');

// Via .env
const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_TOKEN

// Création instance client Twilio
const twilioClient = twilio(accountSid, authToken);

module.exports = twilioClient;