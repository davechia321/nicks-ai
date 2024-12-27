import React from 'react';
import './index.css'

import AgentModelLibrary from './component/agentmodel-library';

const Dashboard = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-4">
      {/* Main Section */}
      <section className="bg-white p-6 rounded shadow-md mt-4">
        <AgentModelLibrary />
      </section>
    </div>
  );
};

export default Dashboard;
