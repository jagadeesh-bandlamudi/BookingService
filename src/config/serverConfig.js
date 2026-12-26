const dotenv = require('dotenv');

dotenv.config();

const serverConfig = {
    PORT: process.env.PORT || 3001,
    FLIGHT_SERVICE_PATH:process.env.FLIGHT_SERVICE_PATH,
     MESSAGE_BROKER_URL: process.env.MESSAGE_BROKER_URL,
    EXCHANGE_NAME: process.env.EXCHANGE_NAME,
    REMINDER_BINDING_KEY: process.env.REMINDER_BINDING_KEY
};

module.exports = serverConfig;