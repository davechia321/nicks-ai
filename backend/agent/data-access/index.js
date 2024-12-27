const BaseDataAccess = require("./baseDataAccess");
const UserAgentDA = require("./userAgentDA");
const { AgentModels, Agents, Workflows } = require("../models");

const agentModelsDA = new BaseDataAccess(AgentModels);
const agentsDA = new UserAgentDA(Agents);
const workflowDA = new BaseDataAccess(Workflows);

module.exports = {
    agentModelsDA,
    agentsDA,
    workflowDA,
}