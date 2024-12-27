const workflowService = require("../services/workflow");

const workflowController = {
    getWorkflows: async (req, res) => {
        const { userAddress } = req.params;
        const workflows = await workflowService.getWorkflowByAddress(userAddress);
        // console.log('getWorkflows', workflows)
        res.json(workflows);
    },
    createWorkflow: async (req, res) => {
        const data = req.body;
        const workflow = await workflowService.add(data);
        res.json(workflow);
    },
    updateWorkflow: async (req, res) => {
        const { id, newWorkflow } = req.body
        const workflow = await workflowService.update(id, newWorkflow);
        res.json(workflow);
    },
    deleteWorkflow: async (req, res) => {
        const { id } = req.params;
        const workflow = await workflowService.delete(id);
        res.json(workflow);
    }
}

module.exports = workflowController;