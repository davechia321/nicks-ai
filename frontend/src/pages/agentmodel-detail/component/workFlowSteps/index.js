import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import './style.scss'

import LoadingButton from '../../../../components/buttons';
import useAgent from '../../../../hooks/agent';
import useAgents from '../../../../hooks/agents';

const WorkflowSteps = ({ id }) => {
  const navigate = useNavigate();
  const [idea, setIdea] = useState("");
  const { createAgent, changeCurrentAgentId } = useAgent();
  const { changeAgent } = useAgents();

  const createIdea = async () => {
    if (!idea.trim()) {
      return;
    }
    const agentModelId = id;
    const agent = await createAgent(idea, agentModelId);
    changeAgent(agent.id);
    navigate(`/mypage`)
  }

  const createWorkflow = (id) => {
    changeCurrentAgentId(id);
    createIdea();
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Prevents a new line from being added
      console.log("Enter key pressed");
      createWorkflow(id);
    }
  };

  return (
    <div className="workflow-container">
      <textarea
        className="workflow-input"
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Input new idea..."
      />
      <div className="text-center">
        <LoadingButton className={'create-btn'} onClick={createWorkflow} >Create</LoadingButton>
      </div>
    </div>
  );
};

export default WorkflowSteps;