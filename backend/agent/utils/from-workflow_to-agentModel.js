
const convertWorkflowToAgentModel = async (workflow) => {
    // Find the starting node
    const startNode = workflow.nodes.find(node => node.type === "start");

    if (!startNode) {
        throw new Error("No starting node found.");
    }

    // Initialize the agent model
    const agentModel = {
        id: workflow.id,
        name: workflow.name, // No name from start node
        assistors: []
    };

    // Create a mapping of node IDs to nodes for easy access
    const nodeMap = {};
    workflow.nodes.forEach(node => {
        nodeMap[node.id] = node;
    });

    // Traverse edges starting from the start node
    const traverseEdges = (currentNodeId) => {
        const connectedEdges = workflow.edges.filter(edge => edge.source === currentNodeId);

        connectedEdges.forEach(edge => {
            const targetNode = nodeMap[edge.target];
            if (targetNode) {
                // Extract assistor information
                const assistor = {
                    name: targetNode.data.name,
                    instruction: targetNode.data.instruction || "",
                    result_instruction: targetNode.data.resultInstruction, // You can set this based on your logic
                    minChatCount: agentModel.assistors.length === 0 ? 4 : 0, // Set this based on your logic
                };
                agentModel.assistors.push(assistor);

                // Recursively traverse to the next node
                traverseEdges(targetNode.id);
            }
        });
    };

    // Start traversing from the start node
    traverseEdges(startNode.id);

    return agentModel;
}

// Example usage:
const workflow = {
    _id: "676dba3a3c09a578f4deaf2f",
    id: '7bef2d85-8cf9-4454-a48b-8b0b1209c63b',
    userAddress: '0x6a71BCAA6319AdF210bcC40df0758b0d9c875dE0',
    name: 'New Workflow',
    nodes: [
        {
            id: "node1",
            type: "start",
            position: { x: 50, y: 100 },
            data: { name: "Start Node", instruction: "This is the starting point." },
            _id: "node1_id"
        },
        {
            id: "node2",
            type: "process",
            position: { x: 200, y: 100 },
            data: { name: "Process Node1", instruction: "This node processes data." },
            _id: "node2_id"
        },
        {
            id: "node3",
            type: "process",
            position: { x: 200, y: 100 },
            data: { name: "Process Node2", instruction: "This node processes data." },
            _id: "node2_id"
        },
        {
            id: "node4",
            type: "process",
            position: { x: 200, y: 100 },
            data: { name: "Process Node3", instruction: "This node processes data." },
            _id: "node2_id"
        }
    ],
    edges: [
        {
            _id: "edge1_id",
            id: "edge1",
            source: "node1",
            sourceHandle: "output",
            target: "node2",
            targetHandle: "input"
        },
        {
            _id: "edge1_id",
            id: "edge1",
            source: "node2",
            sourceHandle: "output",
            target: "node3",
            targetHandle: "input"
        }
    ],
    __v: 0
};

// Convert workflow to agent model
// const agentModel = convertWorkflowToAgentModel(workflow);
// console.log(agentModel);

module.exports = convertWorkflowToAgentModel;