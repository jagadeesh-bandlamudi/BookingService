const dotenv = require('dotenv');

dotenv.config();

const serverConfig = {
    PORT: process.env.PORT || 3001,
    FLIGHT_SERVICE_PATH:process.env.FLIGHT_SERVICE_PATH
};

module.exports = serverConfig;