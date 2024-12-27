const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const AssistorSchema = new Schema({
    name: String,
    instruction: String,
    result_instruction: String,
    minChatCount: {
        type: Number,
        default: 0
    },
})

const AgentModelsSchema = new Schema({
    id: String,
    name: String,
    descrition: String,
    assistors: [AssistorSchema],
})


const AgentModels = mongoose.model("AgentModels", AgentModelsSchema);

module.exports = AgentModels;
