import React, { useMemo } from "react";
import './index.scss'

import useAgent from "../../../../hooks/agent";
import useAgentModel from "../../../../hooks/agentModel";

const Steps = () => {
    const { currentAgent } = useAgent();
    const { agentModels } = useAgentModel();

    const steps = useMemo(() => {
        if (!currentAgent) return [];
        if (!agentModels) return [];
        const agentModelId = currentAgent.agentModelId;
        const agentModel = agentModels.find(model => model.id === agentModelId);
        if (!agentModel) return [];

        return agentModel.assistors.map(assistor => assistor.name);
    }, [currentAgent, agentModels]);

    return (
        <div className="steps">
            {
                steps.map((step, index) => <Step step={step} index={index} key={index} />)
            }
            <FinalStep stepId={steps.length} />
        </div>
    );
};

const Step = ({ step, index }) => {
    const { stepId, isFinalStep, changeStepId } = useAgent();
    const isActive = useMemo(() => stepId === index && !isFinalStep, [stepId, isFinalStep, index]);

    return (
        <div className="circle" onClick={() => changeStepId(index)} >
            <div className="number" data-state={isActive} >{index + 1}</div>
            <span>{step}</span>
        </div>
    )
}

const FinalStep = ({ stepId }) => {
    const { isFinalStep, changeToFinalStep } = useAgent();
    return (
        <div className="circle" onClick={() => changeToFinalStep()} >
            <div className="number" data-state={isFinalStep} >{stepId + 1}</div>
            <span>Result</span>
        </div>
    )
}

export default Steps;
