import React from 'react';
import './style.scss'

import AgentModelLibrary from './component/agentmodel-library';

const Dashboard = () => {
  return (
    <div>
      <section className="bg-white p-6 rounded shadow-md mt-4">
        <AgentModelLibrary />
      </section>
    </div>
  );
};

export default Dashboard;