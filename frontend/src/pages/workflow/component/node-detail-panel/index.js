import React, { useEffect, useState } from "react";
import './style.scss'
import { useReactFlow } from "@xyflow/react";
import useWorkflow from "../../../../hooks/workflow";
import { useTimer } from "../../../../utils";
import useWorkflows from "../../../../hooks/workflows";

const NodeDetailPanel = () => {
    const reactFlowInstance = useReactFlow();
    const { selectedNodeId, changeSelectedNodeId } = useWorkflow();
    const { currentWorkflow } = useWorkflows()
    const [data, setData] = useState(null);
    const timer = useTimer(1);

    useEffect(() => {
        const currentNode = reactFlowInstance.getNodes().find((node) => node.id === selectedNodeId && selectedNodeId);
        setData({
            name: currentNode && currentNode.data.name,
            instruction: currentNode && currentNode.data.instruction,
            resultInstruction: currentNode && currentNode.data.resultInstruction,
        })
    }, [selectedNodeId])

    useEffect(() => {
        const currentNode = reactFlowInstance.getNodes().find((node) => node.id === selectedNodeId && selectedNodeId);
        setData({
            name: currentNode && currentNode.data.name,
            instruction: currentNode && currentNode.data.instruction,
            resultInstruction: currentNode && currentNode.data.resultInstruction,
        })
    }, [timer])

    const updateNodeData = (selectedNodeId, data) => {
        reactFlowInstance.updateNodeData(selectedNodeId, data);
    }

    const changeName = (e) => {
        const newData = { ...data, name: e.target.value }
        updateNodeData(selectedNodeId, newData);
        setData((prev) => ({ ...prev, name: e.target.value }));
    }

    const changeInstruction = (e) => {
        const newData = { ...data, instruction: e.target.value }
        updateNodeData(selectedNodeId, newData);
        setData((prev) => ({ ...prev, instruction: e.target.value }));
    }

    const changeResultInstruction = (e) => {
        const newData = { ...data, resultInstruction: e.target.value }
        updateNodeData(selectedNodeId, newData);
        setData((prev) => ({ ...prev, resultInstruction: e.target.value }));
    }

    const handleInput = (event) => {
        const textarea = event.target;
        textarea.style.height = 'auto'; // Reset height before recalculating
        textarea.style.height = `${textarea.scrollHeight}px`; // Set to scroll height
    };

    return (
        <div className="detail-panel">
            <div className="node-detail-panel">
                <p>Name:</p>
                <input type="text" className="body-input" onInput={handleInput} value={data && data.name} onChange={(e) => changeName(e)} placeholder="input name..." />
                <p>Instruction:</p>
                <textarea className="body-input" onInput={handleInput} value={data && data.instruction} onChange={(e) => changeInstruction(e)} placeholder="Enter some text" />
                <p>Result-Instruction:</p>
                <textarea className="body-input" onInput={handleInput} value={data && data.resultInstruction} onChange={(e) => changeResultInstruction(e)} placeholder="Enter some text" />
            </div>
        </div>
    )
}

export default NodeDetailPanel;
