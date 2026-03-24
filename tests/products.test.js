const assert = require("assert");
const apiClient = require("../utils/apiClient");

describe("Products API", () => {

    it("GET /objects should return 200", async () => {

        const response = await apiClient.get("/objects");

        assert.strictEqual(response.status, 200);

    });

    it("Response should contain product list", async () => {

        const response = await apiClient.get("/objects");

        assert.ok(Array.isArray(response.data));

    });

    it("Each product should have id and name", async () => {

        const response = await apiClient.get("/objects");

        response.data.forEach(product => {

            assert.ok(product.id);
            assert.ok(product.name);

        });

    });

});