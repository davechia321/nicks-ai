import {
    BaseEdge,
    EdgeLabelRenderer,
    useReactFlow,
    getBezierPath
} from '@xyflow/react';

function CustomEdge({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition
}) {
    const [edgePath, labelX, labelY] = getBezierPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition
    });
    const reactFlowInstance = useReactFlow();

    const deleteEdge = (id) => {
        reactFlowInstance.setEdges((edges) => edges.filter((edge) => edge.id !== id));
    }

    return (
        <>
            <BaseEdge id={id} path={edgePath} />
            <EdgeLabelRenderer>
                <span
                    style={{
                        position: 'absolute',
                        transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
                        pointerEvents: 'all',
                        cursor: 'pointer',
                        fontSize: '20px'
                    }}
                    className="remove-edge-btn"
                    onClick={() => deleteEdge(id)}
                >
                    ✂
                </span>
            </EdgeLabelRenderer>
        </>
    );
}

export default CustomEdge