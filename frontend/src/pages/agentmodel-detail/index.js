import React, { useContext, useEffect } from "react";
import './style.scss'
import { useNavigate, useParams } from "react-router-dom";

import WorkflowSteps from "./component/workFlowSteps";
import { GlobalContext } from "../../context";

const AgentModelDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { state } = useContext(GlobalContext);
    const currentAgentModel = state.agentModels.find(agent => agent.id === id)

    const back = () => {
        navigate(-1);
    }


    return (
        <>
            <div className="back-btn" onClick={back}>Go back</div>
            <div className="detail-page">
                <div className="detail-board">
                    <div className="agentmodel-detail">
                        {
                            !currentAgentModel ? <p>Agent Model not found.</p> :
                                <>
                                    <h1>{currentAgentModel.name}</h1>
                                    <p>{currentAgentModel.description}</p>
                                    <br />
                                    {
                                        currentAgentModel.assistors.map(assistor =>
                                            <div key={assistor}>
                                                <p>{assistor.name} :</p>
                                                <p>{assistor.instruction}</p>
                                            </div>)
                                    }
                                </>
                        }
                    </div>
                    <div className="agentmodel-img">
                        <img src="/images/card-img.jpg" alt="" />
                    </div>
                </div>
                <WorkflowSteps id={id} />
            </div>
        </>
    )
}

export default AgentModelDetail