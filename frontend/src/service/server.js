import axios from "axios";

const serverProvider = {
    serverUrl: "http://89.221.224.50/:9000/api",
    createAgent: async (data) => {
        const response = await axios.post(serverProvider.serverUrl + "/agent", data);
        return response.data;
    },
    getAgents: async (address) => {
        const response = await axios.get(serverProvider.serverUrl + "/agent/" + address);
        return response.data;
    },
    deleteAgent: async (id) => {
        const response = await axios.delete(serverProvider.serverUrl + "/agent/" + id);
        return response.data;
    },
    sendMessage: async (data) => {
        const response = await axios.post(serverProvider.serverUrl + "/agent/message", data);
        return response.data;
    },
    saveResult: async (data) => {
        const response = await axios.post(serverProvider.serverUrl + "/agent/save-result", data);
        return response.data;
    },
    getAgentModels: async () => {
        const response = await axios.get(serverProvider.serverUrl + "/agentModel");
        return response.data;
    },
    getWorkflows: async (address) => {
        const response = await axios.get(serverProvider.serverUrl + "/workflows/" + address);
        return response.data;
    },
    createWorkflow: async (data) => {
        const response = await axios.post(serverProvider.serverUrl + "/workflows", data);
        return response.data;
    },
    updateWorkflow: async (data) => {
        const response = await axios.put(serverProvider.serverUrl + "/workflow", data);
        return response.data;
    },
    updateWorkflows: async (data) => {
        const response = await axios.put(serverProvider.serverUrl + "/workflows", data);
        return response.data;
    },
    deleteWorkflow: async (id) => {
        const response = await axios.delete(serverProvider.serverUrl + "/workflows/" + id);
        return response.data;
    }
}

export default serverProvider;
