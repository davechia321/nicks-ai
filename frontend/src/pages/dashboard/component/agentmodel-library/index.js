import React from 'react';
import './style.scss'
import { useNavigate } from 'react-router-dom';

import useAgentModel from '../../../../hooks/agentModel';

const AgentModelLibrary = () => {
  const { agentModels } = useAgentModel();
  return (
    <div className='board'>
      <div className="agentmodellibrary-container">
        <h2 className="section-title">Public&nbsp;&nbsp;&nbsp;Agent Models</h2>
        <hr />
        <div className="agentmodel-card-grid">
          {
            agentModels.map((agentModel, index) => (
              <AgentModelCard key={index} agentModel={agentModel} />
            ))
          }
        </div>
      </div>
    </div >
  );
};

const AgentModelCard = ({ agentModel }) => {
  const navigate = useNavigate();
  const id = agentModel.id;

  const selectAgentModel = () => {
    navigate(`/agentmodel-detail/${id}`);
  }

  return (
    <>
      <div className="agentmodel-card" onClick={selectAgentModel} >
        <div>
          <h1 className="agentmodel-title">{agentModel.name}</h1>
          <img className='agentmodel-image' src='/images/card-img.jpg' alt='agentmodel-img' />
        </div>
        <ol className='assistor-name'>
          {agentModel.assistors.map(assistor => <li>{assistor.name}</li>)}
        </ol>
      </div >
    </>
  )
}

export default AgentModelLibrary;
