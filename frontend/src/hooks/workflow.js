import { useContext } from "react";
import serverProvider from "../service/server";
import { deepClone } from "../utils";

import useWorkflows from "./workflows";
import { useReactFlow } from "@xyflow/react";
import { GlobalContext } from "../context";
// const { v4: uuidv4 } = require('uuid');

const useWorkflow = () => {
    const { state, update } = useContext(GlobalContext);
    const { currentWorkflow, updateWorkflow } = useWorkflows();
    const reactFlowInstance = useReactFlow();

    const saveReactFlow = async () => {
        const nodes = reactFlowInstance.getNodes();
        const edges = reactFlowInstance.getEdges();
        if (nodes === undefined || nodes.length === 0) return;

        const newWorkflow = deepClone(currentWorkflow);
        newWorkflow.nodes = [...nodes];
        newWorkflow.edges = [...edges];

        await serverProvider.updateWorkflow({ id: newWorkflow.id, newWorkflow });

        updateWorkflow(newWorkflow.id, newWorkflow);
    }

    const setReactFlow = () => {
        if (!currentWorkflow) return;
        reactFlowInstance.setNodes([...currentWorkflow.nodes]);
        reactFlowInstance.setEdges([...currentWorkflow.edges]);
    }

    const addNode = () => {
        if (!currentWorkflow) return;
        let nodes = reactFlowInstance.getNodes();
        const lastId = nodes[nodes.length - 1]?.id || 0;
        const id = Number(lastId) + 1;

        const newNode = {
            id: id + "",
            type: 'assistor',
            position: {
                x: Math.random() * 500,
                y: Math.random() * 500,
            },
            data: {
                name: '',
                instruction: '',
                resultInstruction: '',
            },
        };
        reactFlowInstance.addNodes([newNode]);
    }

    const changeSelectedNodeId = async (nodeId) => {
        await update({ selectedNodeId: nodeId });
    }

    return {
        selectedNodeId: state.selectedNodeId,
        changeSelectedNodeId,
        saveReactFlow,
        setReactFlow,
        addNode
    };
}

export default useWorkflow;
