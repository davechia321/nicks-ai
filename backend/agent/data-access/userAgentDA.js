const BaseDataAccess = require("./baseDataAccess");

class UserAgentDA extends BaseDataAccess {
    constructor(model) {
        super(model);
    }
    async addMessage(data) {
        const { _id, stepId, message } = data;
        const agent = await this.findOne({ _id: _id });
        agent.steps[stepId].history.push(message);
        const result = await this.update({ _id: _id }, agent);
        return result;
    }
    async saveResult(data) {
        const { _id, stepId, content } = data;
        const agent = await this.findOne({ _id: _id });

        agent.steps[stepId].result = content;

        // remove the next steps
        agent.steps = agent.steps.map((step, index) => (index <= stepId ? step : []))

        await this.update({ _id: _id }, agent);
        return content;
    }
}

module.exports = UserAgentDA;