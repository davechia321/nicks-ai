import {
    Handle,
    Position
} from '@xyflow/react';

import './style.scss'

function EndNode({ isConnectable }) {
    return (
        <div className="component-container start-end">
            <div className="component-header">&nbsp;</div>
            <div className="component-body">
                <Handle
                    type="target"
                    position={Position.Left}
                    id="left"
                    isConnectable={isConnectable}
                />
                <h1 className='label'>End</h1>
            </div>
        </div >
    )
}

export default EndNode