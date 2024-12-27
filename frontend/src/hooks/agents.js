import { useContext } from "react";
import { GlobalContext } from "../context";
import serverProvider from "../service/server";

const useAgents = () => {
    const { state, update } = useContext(GlobalContext);

    const updateAgents = async (address) => {
        if (!address) return;
        const agents = await serverProvider.getAgents(address);
        update({ agents, isLoading: false });
    }

    const changeAgent = (id) => {
        update({ agentId: id, stepId: 0, isFinalStep: false })
    }

    const deleteAgent = async (id) => {
        const agents = state.agents.filter(agent => agent.id !== id);
        update({ agents, isLoading: false });
        await serverProvider.deleteAgent(id);
    }

    return {
        agentId: state.agentId,
        agents: state.agents,
        updateAgents,
        changeAgent,
        deleteAgent,
    };
}

export default useAgents;