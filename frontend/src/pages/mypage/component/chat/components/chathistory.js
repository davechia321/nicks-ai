import { useContext, useEffect, useMemo, useRef } from "react";

import "./chathistory.scss";
import { GlobalContext } from "../../../../../context";
import ContentViewer from "../../../../../components/contentViewer";
import useAgentModel from "../../../../../hooks/agentModel";
import useAgent from "../../../../../hooks/agent";

const ChatHistory = () => {
    const { state } = useContext(GlobalContext)
    const { currentMessages } = useAgent();
    const contentRef = useRef(null);

    useEffect(() => {
        console.log("ChatHistory scrolled to bottom");
        if (contentRef.current) {
            contentRef.current.scrollTo({
                top: contentRef.current.scrollHeight,
                behavior: "smooth",
            });
        }
    }, [state.agents]);

    return (
        <div className="chat-history" ref={contentRef}>
            {currentMessages.history.map((msg, index) => (<ChatMessage key={index} message={msg} />))}
            <ApprovePanel />
        </div>
    );
}

const ChatMessage = ({ message }) => {
    return (
        <div className={`chat-message ${message.role === "user" ? "user-message" : "other-message"}`}>
            <div className="message-content" >
                <ContentViewer content={message.content} />
            </div>
        </div>
    );
}

const ApprovePanel = () => {
    const { state } = useContext(GlobalContext)
    const { stepId, currentMessages, approve } = useAgent();
    const { agentModels } = useAgentModel();

    const isAvailableToApprove = useMemo(() => {
        if (state.isLoading) return false

        const agent = state.agents.find(agent => agent.id === state.agentId);
        if (!agent) return;
        const agentModel = agentModels.find(model => model.id === agent.agentModelId);

        if (!agentModel) return false
        if (currentMessages.history.length === 0) return false;

        const assistor = agentModel.assistors[stepId];
        if (currentMessages.history.length >= assistor.minChatCount * 2) return true;
    }, [state.agents, currentMessages, stepId, state.isLoading])

    // useEffect(() => {
    //     alert(`${isAvailableToApprove}:${currentMessages.history.length}:${agentModels && agentModels.find(model => model.id === state.agentModelId)}`);
    // }, [state.agents, currentMessages, stepId, state.isLoading])

    return (
        <>
            {!isAvailableToApprove ?
                (<></>) :
                (<button className="approve-button" onClick={approve}>Approve</button>)
            }
        </>
    )
}
export default ChatHistory;