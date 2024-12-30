const { v4: uuidv4 } = require('uuid');
const { agentsDA } = require("../data-access");
const assistorService = require("./assistor");
const agentModelService = require("./agentModel");

const agentService = {
    create: async (data) => {
        const { userAddress, initMessage, agentModelId } = data;
        const agentName = await assistorService.nameFromText(initMessage);
        const agentModel = await agentModelService.getById(agentModelId);
        const assistors = agentModel.assistors;

        const steps = assistors.map(assistor => ({ history: [] }));

        const uniqueId = uuidv4();
        let agent = {
            id: uniqueId,
            userAddress,
            agentModelId,
            name: agentName,
            steps: steps
        }
        
        agent = await agentsDA.create(agent);

        await agentService.addMessage({
            _id: agent._id,
            stepId: 0,
            content: initMessage
        });
        agent = await agentsDA.findOne({ _id: agent._id });
        return agent;
    },
    get: async (filter) => {
        const { _id } = filter;
        const agent = await agentsDA.findOne({ _id });
        return agent;
    },
    addMessage: async (data) => {
        const { _id, stepId, content } = data;
        const message = {
            role: "user",
            content
        }
        await agentsDA.addMessage({ _id, stepId, message });

        const userAgent = await agentsDA.findOne({ _id: _id });
        const response = await assistorService.generateText({
            agentModelId: userAgent.agentModelId,
            stepId,
            history: userAgent.steps[stepId].history
        });

        const responseMessage = {
            role: "model",
            content: response
        }
        await agentsDA.addMessage({ _id, stepId, message: responseMessage });
        return responseMessage;
    },
    getAgentsByUser: async (userAddress) => {
        const agents = await agentsDA.find({ userAddress: userAddress });
        return agents;
    },
    saveResult: async (filter) => {
        const { _id, stepId } = filter;
        const userAgent = await agentsDA.findOne({ _id });
        const response = await assistorService.extractResult({
            agentModelId: userAgent.agentModelId,
            stepId,
            history: userAgent.steps[stepId].history
        });

        await agentsDA.saveResult({ _id, stepId, content: response });
        return response;
    },
    deleteAgentById: async (filter) => {
        const { id } = filter;
        await agentsDA.delete({ id });
    },
    deleteAgentByAgentModelId: async (agentModelId) => {
        console.log("deleteAgentByAgentModelId", agentModelId);
        await agentsDA.delete({ agentModelId: agentModelId });
    }
}

module.exports = agentService;