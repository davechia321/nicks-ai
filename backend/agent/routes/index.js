const express = require("express");
const agentModelContoller = require("../controllers/agentModel");
const agentController = require("../controllers/agent");
const workflowController = require("../controllers/workflow");

const routers = express();

routers.get("/agent/:userAddress", agentController.getAgents);
routers.post("/agent", agentController.sendInitMessage);
routers.post("/agent/message", agentController.sendMessage);
routers.delete("/agent/:id", agentController.deleteAgent);

routers.post("/agent/save-result", agentController.saveResult);

routers.get("/agentModel", agentModelContoller.getAgentModels);
routers.get("/agentModel/:id", agentModelContoller.getAgentModelById);

routers.get("/workflows/:userAddress", workflowController.getWorkflows);
routers.post("/workflows", workflowController.createWorkflow);
routers.put("/workflow", workflowController.updateWorkflow);
// routers.put("/workflows", workflowController.updateWorkflow);
routers.delete("/workflows/:id", workflowController.deleteWorkflow);

module.exports = routers;
