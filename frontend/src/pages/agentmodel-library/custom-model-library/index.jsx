import React from 'react';
import './style.scss';

import useAgentModel from '../../../hooks/agentModel';
import AgentModelCard from '../../../components/model-card';

const CustomModelLibrary = () => {
    const { agentModels } = useAgentModel();
    
    return (
        <div>
            <h2 className="section-title">Custom</h2>
            <hr />
            <div className="card-grid">
                {
                    agentModels.map((agentModel, index) => (
                        <AgentModelCard key={index} agentModel={agentModel} />
                    ))
                }
            </div>
        </div>
    )
}

export default CustomModelLibrary;