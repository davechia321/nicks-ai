import { useContext, useMemo } from 'react';
import { GlobalContext } from '../context';
import { useAddress } from '@thirdweb-dev/react';
import serverProvider from '../service/server';
import useAgents from './agents'

const useAgent = () => {
    const address = useAddress();
    const { state, update } = useContext(GlobalContext);
    const { updateAgents } = useAgents();

    const currentAgent = useMemo(() => {
        if (state.agents.length === 0) return;
        return state.agents.find(agent => agent.id === state.agentId);
    }, [state.agentId, state.agents])

    const currentMessages = useMemo(() => {
        if (!currentAgent) return { history: [] };
        return currentAgent.steps[state.stepId];
    }, [state.stepId, currentAgent])

    const createAgent = async (idea, agentModelId) => {
        update({ isLoading: true });
        let data = {
            userAddress: address,
            initMessage: idea,
            agentModelId
        }
        let agent = await serverProvider.createAgent(data);
        update({ agents: [...state.agents, agent] });
        update({ agentId: agent.id });

        update({ isLoading: false });
        return agent;
    }

    const sendMessage = async (_id, message, stepId) => {
        const data = {
            _id,
            stepId: !stepId ? state.stepId : stepId,
            content: message
        }
        update({ isLoading: true });
        _addMessage({ role: "user", content: message })

        const botResponse = await serverProvider.sendMessage(data);
        _addMessage(botResponse)
        update({ isLoading: false });
    }

    const _addMessage = (message) => {
        const agents = [...state.agents];
        agents.forEach(agent => {
            if (agent.id === state.agentId)
                agent.steps[state.stepId].history.push(message);
        })
        update({ agents: agents })
    }

    const approve = async () => {
        update({ isLoading: true });
        const result = await saveResult();

        if (state.stepId === currentAgent.steps.length - 1) {
            update({ isFinalStep: true });
            updateAgents(address);
            return;
        }

        update({ stepId: state.stepId + 1 });
        await sendMessage(currentAgent._id, result, state.stepId + 1);
        updateAgents(address);
    }

    const saveResult = async () => {
        const data = {
            _id: currentAgent._id,
            stepId: state.stepId
        }
        const result = await serverProvider.saveResult(data);
        return result;
    }

    const changeStepId = (id) => {
        update({ stepId: id, isFinalStep: false });
    }

    const changeToFinalStep = () => {
        update({ isFinalStep: true });
    }

    const changeCurrentAgentId = (id) => {
        update({ agentId: `${id}`, stepId: 0, isFinalStep: false });
    }

    return {
        currentMessages,
        currentAgent,
        stepId: state.stepId,
        isFinalStep: state.isFinalStep,
        createAgent,
        sendMessage,
        approve,
        changeStepId,
        changeToFinalStep,
        changeCurrentAgentId
    }
}
export default useAgent;