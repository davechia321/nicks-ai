import React, { useMemo, useState } from "react";
import './index.scss'

import ContentViewer from "../../../../components/contentViewer";
import Modal from "../../../../components/modal";
import useAgent from "../../../../hooks/agent";
import useAgentModel from "../../../../hooks/agentModel";

const ResultPage = () => {
    const { currentAgent } = useAgent();
    const { agentModels } = useAgentModel();
    const [showModal, setShowModal] = useState(-1);

    const handleCardClick = (index) => {
        setShowModal(index);
    };

    const closeModal = () => {
        setShowModal(-1);
    };

    const results = useMemo(() => {
        if (!currentAgent) return [];
        const agentModel = agentModels.find(model => model.id === currentAgent.agentModelId)
        if (!agentModel) return [];
        console.log(currentAgent, agentModel)
        return currentAgent.steps.map((step, index) => ({
            name: agentModel.assistors[index].name,
            content: step.result
        }));
    }, [currentAgent, agentModels]);

    console.log("results", results);

    return (
        <div className="cards-container">
            {
                results.map((result, index) => <ResultCard result={result} key={index} onClick={() => handleCardClick(index)} />)
            }
            {showModal !== -1 && <Modal onClose={closeModal}>
                <h2 className="card-name">{results[showModal].name}</h2>
                <ContentViewer content={results[showModal].content} />
            </Modal>}
        </div>
    )
}

const ResultCard = ({ result, onClick }) => {
    return (
        <div className="card" onClick={onClick}>
            <div className="card-content-wrapper">
                <h2 className="card-name">{result.name}</h2>
                <ContentViewer content={result.content} />
            </div>
        </div>
    )
}

export default ResultPage