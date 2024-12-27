const { workflowDA } = require("../data-access");
const agentModelService = require("./agentModel");
const agentService = require("./agent");
const { convertWorkflowToAgentModel } = require("../utils");

const workflowService = {
    add: async (data) => {
        const result = await workflowDA.create(data);
        return result;
    },
    gets: async () => {
        const result = await workflowDA.find({});
        return result;
    },
    getWorkflowByAddress: async (userAddress) => {
        const result = await workflowDA.find({ userAddress: userAddress });
        return result;
    },
    getById: async (id) => {
        const result = await workflowDA.findOne({ id: id });
        return result;
    },
    update: async (id, newWorkflow) => {
        const result = await workflowDA.update({ id: id }, newWorkflow);
        const workflow = await workflowDA.findOne({ id: id });
        await workflowService.convertToAgentModel(workflow);
        return result;
    },
    convertToAgentModel: async (workflow) => {
        if (!workflow) return;
        const agentModel = await convertWorkflowToAgentModel(workflow);
        await agentModelService.add(agentModel);
    },
    delete: async (id) => {
        const result1 = await workflowDA.delete({ id: id });
        const result2 = await agentModelService.delete(id);
        const result3 = await agentService.deleteAgentByAgentModelId(id)
        return result3;
    }

}

module.exports = workflowService;