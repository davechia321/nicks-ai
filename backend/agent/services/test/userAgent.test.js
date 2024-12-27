require("dotenv").config();
const mongoose = require("mongoose");
const dbConnect = require("../../../dbConnect");
const agentModelService = require("../agentModel");
const { AgentModel } = require("../../config");

const agentService = require("../agent");
const { prettyJSON } = require("../../utils");

describe('agent test', () => {
    let agent;
    beforeAll(async () => {
        await dbConnect("testdb-agent-12-15");
        await agentModelService.add(AgentModel);
    });

    afterAll(async () => {
        await mongoose.connection.dropDatabase();
        await mongoose.connection.close();
    });

    it("should create user contract", async () => {
        const userAddress = "0x123";
        const initMessage = "I want to create a staking contract";

        console.log("create user contract")

        agent = await agentService.create({ userAddress, initMessage });

        const result = await agentService.get({ _id: agent._id });
        console.log("result", prettyJSON(result))
    });

    it("should add message", async () => {
        const _id = agent._id
        const stepId = 0;
        const content = "my crypto currency";

        const response = await agentService.addMessage({ _id, stepId, content });
        console.log("response", prettyJSON(response))

        const result = await agentService.get({ _id: agent._id });
        console.log("result", prettyJSON(result))
        // expect(result.content).toBe("my crypto currency");
    });

});