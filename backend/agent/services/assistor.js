const { gemini } = require("../utils");
const agentModelService = require("./agentModel");

const assistorService = {
    nameFromText: async (text) => {
        const prompt = `Summarize the following idea into a single, meaningful word. Provide only the word, without any additional text or explanation \n ${text} `
        const generatedName = await gemini.generateTextFromMessage(prompt);
        return generatedName;
    },
    generateText: async (data) => {
        const { agentModelId, stepId, history } = data;
        const assistor = await assistorService._getAssistor({ agentModelId, stepId });
        const result = await gemini.generateText({ contents: history, instruction: assistor.instruction });
        return result;
    },
    extractResult: async (data) => {
        const { agentModelId, stepId, history } = data;
        
        const assistor = await assistorService._getAssistor({ agentModelId, stepId });

        const extractMessage = {
            role: "user",
            content: assistor.result_instruction
        }

        const result = await gemini.generateText({ contents: [...history, extractMessage], instruction: assistor.instruction });
        return result;
    },
    _getAssistor: async (data) => {
        const { agentModelId, stepId } = data;
        const agentModel = await agentModelService.getById(agentModelId);
        return agentModel.assistors[stepId];
    }
}

module.exports = assistorService;