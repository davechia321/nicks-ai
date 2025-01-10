import { useEffect, useState } from 'react';
import useAgents from '../../../../hooks/agents';
import './index.scss'
import { useNavigate } from 'react-router-dom';

const SideBar = () => {
    const { agentId, agents, changeAgent, deleteAgent } = useAgents();

    const navigate = useNavigate();

    const initChangeAgentId = () => {
        if (agentId !== undefined) return;
        changeAgent(agents[0].id);
    }

    useEffect(() => {
        if (!agents.length) return;
        initChangeAgentId();
    }, [])

    const toLibrary = () => {
        navigate('/model-library')
    }

    return (
        <aside className="sidebar">
            <button className='create-btn' onClick={toLibrary}>Create</button>
            {
                agents.map((agent, index) =>
                    <button
                        className="sidebar-btn"
                        data-selected={agentId === agent.id}
                        key={index}
                    >
                        <span onClick={() => changeAgent(agent.id)} >{agent.name}</span>
                        <span onClick={() => deleteAgent(agent.id)} className='remove-symbol'></span>
                    </button>
                )
            }
        </aside>
    )
}

export default SideBar;