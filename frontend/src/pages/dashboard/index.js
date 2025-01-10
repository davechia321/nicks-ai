import React from 'react';
import './style.scss';

import PublicAgentModelLibrary from '../public-agentmodel-library';

const Dashboard = () => {

  return (
      <div className='board'>
        <div className="library-container">
          <PublicAgentModelLibrary />
        </div>
      </div >
  );
};

export default Dashboard;