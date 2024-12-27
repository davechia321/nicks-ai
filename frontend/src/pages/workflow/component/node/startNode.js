import {
    Handle,
    Position
} from '@xyflow/react';

import './style.scss'

function StartNode({ isConnectable }) {
    return (
        <div className="component-container start-end">
            <div className="component-header">&nbsp;</div>
            <div className="component-body">
                <Handle
                    type="source"
                    position={Position.Right}
                    id="left"
                    isConnectable={isConnectable}
                />
                <h1 className='label'>Start</h1>
            </div>
        </div >
    )
}

export default StartNode