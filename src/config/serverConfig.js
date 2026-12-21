const dotenv = require('dotenv');

dotenv.config();

const serverConfig = {
    PORT: process.env.PORT || 3001,
};

module.exports = serverConfig;