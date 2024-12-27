const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const MessageSchema = new Schema({
    role: String,
    content: String
})

const StepSchema = new Schema({
    history: [MessageSchema],
    result: String
})

const AgentsSchema = new Schema({
    id: String,
    userAddress: String,
    name: String,
    agentModelId: String,
    steps: [StepSchema]
})

const Agents = mongoose.model("Agents", AgentsSchema);

module.exports = Agents;