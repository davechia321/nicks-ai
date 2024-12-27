const { agentModelsDA } = require("../data-access");

const agentModelService = {
    add: async (data) => {
        await agentModelsDA.create(data);
    },
    gets: async () => {
        const result = await agentModelsDA.find({});
        return result;
    },
    getById: async (id) => {
        const result = await agentModelsDA.findOne({ id: id });
        return result;
    },
    update: async (id, data) => {
        const result = await agentModelsDA.update({ id: id }, data);
        return result;
    },
    delete: async (id) => {
        const result = await agentModelsDA.delete({ id: id });
        return result;
    }
}

module.exports = agentModelService;