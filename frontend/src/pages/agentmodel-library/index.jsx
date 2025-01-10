import React from "react";
import './style.scss'
import PublicAgentModelLibrary from '../public-agentmodel-library'
import CustomModelLibrary from './custom-model-library';

const AgentModelLibrary = () => {
    return (
        <div className='board'>
            <div className="library-container">
                <PublicAgentModelLibrary />
                <br /><br />
                <CustomModelLibrary />
            </div>
        </div >
    )
}

export default AgentModelLibrary;