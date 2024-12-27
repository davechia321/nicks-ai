const agentService = require("../services/agent");

const agentController = {
    sendInitMessage: async (req, res) => {
        try {
            const { userAddress, initMessage, agentModelId } = req.body;
            const agent = await agentService.create({ userAddress, initMessage, agentModelId });
            res.json(agent);
        } catch (error) {
            console.log("sendInitMessage-error: ", error.message);
        }
    },
    sendMessage: async (req, res) => {
        try {
            const { _id, stepId, content } = req.body;
            const response = await agentService.addMessage({ _id, stepId, content });
            res.json(response);
        } catch (error) {
            console.log("send-message-error: ", error.message);
        }
    },
    getAgents: async (req, res) => {
        try {
            const { userAddress } = req.params;
            const agents = await agentService.getAgentsByUser(userAddress);
            res.json(agents);
        } catch (error) {
            console.log("get-agents-error: ", error.message);
        }
    },
    saveResult: async (req, res) => {
        try {
            const { _id, stepId } = req.body;
            const result = await agentService.saveResult({ _id, stepId });
            res.json(result);

        } catch (error) {
            console.log("save-result-error: ", error.message);
        }
    },
    deleteAgent: async (req, res) => {
        try {
            const { id } = req.params;
            await agentService.deleteAgentById({ id });
            res.json({});
        } catch (error) {
            console.log("delete-agent-error", error.message);
        }
    }
}

module.exports = agentController;