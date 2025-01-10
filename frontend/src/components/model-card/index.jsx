import React from "react";
import './style.scss';
import { useNavigate } from 'react-router-dom';

const ModelCard = ({ agentModel }) => {
    const navigate = useNavigate();
    const id = agentModel.id;

    const selectAgentModel = () => {
        navigate(`/model-detail/${id}`);
    }

    return (
        <>
            <div className="model-card" onClick={selectAgentModel} >
                <div>
                    <h1 className="model-title">{agentModel.name}</h1>
                    <img className='model-image' src='/images/card-img.jpg' alt='model-img' />
                </div>
                <ol className='assistor-name'>
                    {agentModel.assistors.map(assistor => <li>{assistor.name}</li>)}
                </ol>
            </div >
        </>
    )
}

export default ModelCard;