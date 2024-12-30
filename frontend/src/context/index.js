import React, { createContext, useState } from 'react';

export const GlobalContext = createContext({});

const initState = {
    address: "",
    stepId: 0,
    isFinalStep: false,
    agentId: "",
    agents: [],
    agentModels: [],
    isLoading: true,
    workflows: [],
    currentWorkflowId: "",
    selectedNodeId: "",
}

const ContextProvider = ({ children }) => {
    const [state, setState] = useState(initState)

    const update = (newState) => {
        setState(prevState => ({ ...prevState, ...newState }))
    }

    return (
        <GlobalContext.Provider value={{ state, update }}>
            {children}
        </GlobalContext.Provider>
    );
};

export default ContextProvider