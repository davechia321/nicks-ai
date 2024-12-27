import { useContext, useMemo, } from "react";

import { GlobalContext } from "../context";

import serverProvider from "../service/server";
import { useAddress } from "@thirdweb-dev/react";

const { v4: uuidv4 } = require('uuid');

const useWorkflows = () => {
    const address = useAddress()
    const { state, update } = useContext(GlobalContext);

    const currentWorkflow = useMemo(() => {
        if (!state.currentWorkflowId || !state.workflows) return null;
        const currentWorkflow = state.workflows.find((workflow) => workflow.id === state.currentWorkflowId);
        if (!currentWorkflow) return { nodes: [], edges: [] };
        return currentWorkflow;
    }, [state.workflows, state.currentWorkflowId])

    const updateWorkflow = (workflowId, newWorkflow) => {
        if (!state.workflows) return null;
        const newWorkflows = state.workflows.map((workflow) => workflow.id === workflowId ? newWorkflow : workflow);
        update({ workflows: newWorkflows });
    }

    const deleteWorkflow = async (workflowId) => {
        if (!state.workflows) return null;
        const newWorkflows = state.workflows.filter((workflow) => workflow.id !== workflowId);
        update({ workflows: newWorkflows });
        await serverProvider.deleteWorkflow(workflowId);
    }

    const updateWorkflows = async (address) => {
        const workflows = await serverProvider.getWorkflows(address);
        update({ workflows });
    }

    const updateCurrentWorkflowId = (id) => {
        if (currentWorkflow && currentWorkflow.id === id) return
        update({ currentWorkflowId: id });
    }

    const updateCurrentWorkflowName = (workflwoId, name) => {
        const workflows = state.workflows.map((workflow) => workflow.id === workflwoId ? { ...workflow, name } : workflow);
        update({ workflows });
    }

    const createWorkflow = async (name) => {
        let uniqueId = uuidv4();
        const data = {
            userAddress: address,
            id: uniqueId,
            name,
            nodes: [{
                id: "1",
                type: "start",
                position: {
                    x: 50,
                    y: 300,
                },
                data: { label: "START" },
            }],
            edges: [],
        }
        await serverProvider.createWorkflow(data);
        update({ workflows: [...state.workflows, data], currentWorkflowId: uniqueId });
    }

    return {
        address: state.address,
        workflows: !state.workflows ? [] : state.workflows,
        currentWorkflow,
        currentWorkflowId: state.currentWorkflowId,
        createWorkflow,
        deleteWorkflow,
        updateWorkflow,
        updateWorkflows,
        updateCurrentWorkflowId,
        updateCurrentWorkflowName
    };
}

export default useWorkflows;