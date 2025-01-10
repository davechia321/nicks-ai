import React from 'react';
import './style.scss'

import useAgentModel from '../../hooks/agentModel';
import ModelCard from '../../components/model-card';

const PublicAgentModelLibrary = () => {
  const { agentModels } = useAgentModel();
  
  return (
    <div>
      <h2 className="section-title">Public</h2>
      <hr />
      <div className="card-grid">
        {
          agentModels.map((agentModel, index) => (
            <ModelCard key={index} agentModel={agentModel} />
          ))
        }
      </div>
    </div>
  );
};

export default PublicAgentModelLibrary;
