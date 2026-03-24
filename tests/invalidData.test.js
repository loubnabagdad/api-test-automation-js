const assert = require("assert");
const apiClient = require("../utils/apiClient");

describe("Invalid endpoint", () => {

    it("GET invalid endpoint should return 404", async () => {

        try {

            await apiClient.get("/invalid-endpoint");

        } catch (error) {

            assert.strictEqual(error.response.status, 404);

        }

    });

});