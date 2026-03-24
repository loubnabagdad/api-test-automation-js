const axios = require("axios");

const apiClient = axios.create({

    baseURL: "https://api.restful-api.dev",
    timeout: 5000

});

module.exports = apiClient;