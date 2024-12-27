import { useContext, useEffect, useState } from "react";
import "./chatinput.scss";

import LoadingButton from "../../../../../components/buttons";
import { GlobalContext } from "../../../../../context";
import useAgent from "../../../../../hooks/agent";

const ChatInput = () => {
    const { state } = useContext(GlobalContext);
    const { currentAgent, sendMessage } = useAgent();

    const [userInput, setUserInput] = useState("");

    const handleSendMessage = async () => {
        if (state.isLoading) return;
        if (!userInput.trim()) return;
        setUserInput("");
        await sendMessage(currentAgent._id, userInput);
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault(); // Prevents a new line from being added
            console.log("Enter key pressed");
            handleSendMessage();
        }
    };

    return (
        <div className="chat-input-panel">
            <textarea
                className="chat-input"
                placeholder="Type your message here..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <div className="input-actions">
                <LoadingButton className="send-button" onClick={handleSendMessage}>Send</LoadingButton>
            </div>
        </div>
    )
}

export default ChatInput;