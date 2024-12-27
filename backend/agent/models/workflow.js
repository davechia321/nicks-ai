const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const NodeSchema = new Schema({
    id: String,
    type: String,
    position: { x: Number, y: Number },
    data: { name: String, instruction: String, resultInstruction: String },
})

const EdgeSchema = new Schema({
    id: String,
    source: String,
    sourceHandle: String,
    target: String,
    targetHandle: String,
})

const WorkflowsSchema = new Schema({
    id: String,
    userAddress: String,
    name: String,
    nodes: [NodeSchema],
    edges: [EdgeSchema],
})

const Workflows = mongoose.model("Workflows", WorkflowsSchema);

module.exports = Workflows;
