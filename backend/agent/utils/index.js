const convertWorkflowToAgentModel = require("./from-workflow_to-agentModel");
const GEMINI = require("./gemini");

const gemini = new GEMINI(process.env.GEMINI_KEY)

const prettyJSON = (data) => JSON.stringify(data, null, 2);

module.exports = {
    gemini,
    prettyJSON,
    convertWorkflowToAgentModel,
};