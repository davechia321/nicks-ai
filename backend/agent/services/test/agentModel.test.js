require("dotenv").config();
const mongoose = require("mongoose");
const dbConnect = require("../../../dbConnect");
const agentModelService = require("../agentModel");
const { AgentModel } = require("../../config");

describe('workflow', () => {
    beforeAll(async () => {
        await dbConnect("testdb-workflow-12-15");
    });
    afterAll(async () => {
        await mongoose.connection.dropDatabase();;
        await mongoose.connection.close();
    });

    it("should add workflow", async () => {
        await agentModelService.add(AgentModel);
    });

    it("should get workflow", async () => {
        const result = await agentModelService.gets();
        expect(result.length).toBe(1);
    });

    it("should get workflow by id", async () => {
        const result = await agentModelService.getById("1");
        expect(result.id).toBe("1");
    });
});