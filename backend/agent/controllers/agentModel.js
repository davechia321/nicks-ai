const { AgentModels } = require("../config");
const { agentModelService } = require("../services");

const agentModelContoller = {
    initConfig: async () => {
        AgentModels.map(async (AgentModel) => await agentModelService.add(AgentModel));
        // await agentModelService.add(AgentModel);
    },
    getAgentModels: async (req, res) => {
        const result = await agentModelService.gets();
        res.json(result);
    },
    getAgentModelById: async (req, res) => {
        const { id } = req.params;
        const result = await agentModelService.getById(id);
        res.json(result);
    }
}

module.exports = agentModelContoller;