import { useContext } from "react";
import { GlobalContext } from "../context";
import serverProvider from "../service/server";

const useAgentModel = () => {
    const { state, update } = useContext(GlobalContext);


    const updateAgentModel = async () => {
        let agentModels = await serverProvider.getAgentModels();
        update({ agentModels });
    }

    return {
        agentModels: state.agentModels,
        updateAgentModel,
    };
}

export default useAgentModel;