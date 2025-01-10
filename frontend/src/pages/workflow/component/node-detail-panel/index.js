import React, { useEffect, useState, useRef } from "react";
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
    const instructionRef = useRef(null);
    const resultInstructionRef = useRef(null);

    useEffect(() => {
        if (instructionRef.current) {
            const instruction = instructionRef.current;
            instruction.style.height = "auto";
            instruction.style.height = `${instruction.scrollHeight}px`;
        }
        if (resultInstructionRef.current) {
            const resultInstruction = resultInstructionRef.current;
            resultInstruction.style.height = "auto";
            resultInstruction.style.height = `${resultInstruction.scrollHeight}px`;
        }
    }, [data]);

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

    return (
        <div className="detail-panel">
            <div className="node-detail-panel">
                <p>Name:</p>
                <input type="text" className="node-input" value={data && data.name} onChange={(e) => changeName(e)} placeholder="input name..." />
                <p>Instruction:</p>
                <textarea className="autosize-textarea" value={data && data.instruction} onChange={changeInstruction} placeholder="Enter some text" ref={instructionRef} />
                <p>Result-Instruction:</p>
                <textarea className="autosize-textarea" value={data && data.resultInstruction} onChange={changeResultInstruction} placeholder="Enter some text" ref={resultInstructionRef} />
            </div>
        </div>
    )
}

export default NodeDetailPanel;
