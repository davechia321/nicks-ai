import {
    Handle,
    Position,
    useReactFlow,
} from '@xyflow/react';

import './style.scss'

import useWorkflow from '../../../../hooks/workflow';

function AssistorNode(props) {
    const { id, data, isConnectable } = props
    const reactFlowInstance = useReactFlow();

    const { changeSelectedNodeId } = useWorkflow();

    const deleteNode = (id) => {
        let nodes = reactFlowInstance.getNodes();
        let edges = reactFlowInstance.getEdges();

        edges = edges.filter((edge) => edge.source !== id && edge.target !== id);
        reactFlowInstance.setEdges(edges);

        nodes = nodes.filter((node) => node.id !== id)
        reactFlowInstance.setNodes(nodes)
    }

    const updateNodeData = (id, data) => {
        reactFlowInstance.updateNodeData(id, data);
    }

    const changeName = (e) => {
        const newData = { ...data, name: e.target.value }
        updateNodeData(id, newData);
    }

    const changeInstruction = (e) => {
        const newData = { ...data, instruction: e.target.value }
        updateNodeData(id, newData);
    }

    const changeResultInstruction = (e) => {
        const newData = { ...data, resultInstruction: e.target.value }
        updateNodeData(id, newData);
    }

    const selecteNode = () => {
        if (id !== null && id !== undefined) {
            changeSelectedNodeId(id);
        }
    }

    const handleInput = (event) => {
        const textarea = event.target;
        textarea.style.height = 'auto'; // Reset height before recalculating
        textarea.style.height = `${textarea.scrollHeight}px`; // Set to scroll height
    };

    return (
        <div className="component-container" onClick={selecteNode}>
            <div className="component-header">
                <span
                    className='remove-btn'
                    onClick={() => {
                        deleteNode(id);
                    }}
                >
                    🗑
                </span>
            </div>
            <div className="component-body">
                <Handle
                    type="source"
                    position={Position.Right}
                    id="right"
                    isConnectable={isConnectable}
                />
                <Handle
                    type="target"
                    id='left'
                    position={Position.Left}
                    isConnectable={isConnectable}
                />
                <p>Name:</p>
                <input type="text" className="body-input" onInput={handleInput} value={data.name} onChange={changeName} placeholder="input name..." />
                <p>Instruction:</p>
                <textarea className="body-input" onInput={handleInput} value={data.instruction} onChange={changeInstruction} placeholder="Enter some text" />
                <p>Result-Instruction:</p>
                <textarea className="body-input" onInput={handleInput} value={data.resultInstruction} onChange={changeResultInstruction} placeholder="Enter some text" />
            </div>
        </div >
    );
}

export default AssistorNode;