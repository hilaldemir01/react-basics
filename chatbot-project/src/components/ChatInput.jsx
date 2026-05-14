import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import "./ChatInput.css"

export function ChatInput({chatMessages, setChatMessages}) {
    const [inputText, setInputText] = useState(""); // useState is a hook that allows you to add state to a functional component

    function saveInputText(event) {
        setInputText(event.target.value);
    }

    function sendMessage() {
        const newChatMessages = [
            ...chatMessages, 
            {
            message: inputText,
            sender: "user",
            id: "id" + (crypto.randomUUID())
            }
        ]
        setChatMessages(newChatMessages);


        const response = Chatbot.getResponse(inputText);
        setChatMessages([
        ...newChatMessages,
        {
            message: response,
            sender: 'robot',
            id: crypto.randomUUID()
        }
        ]);

        setInputText('');
    }
    
    return (
        <div className="chat-input-container"> {/* React.Fragment */ }
            <input 
                placeholder="Send a message to Chatbot" 
                size="30"
                onChange={saveInputText}
                value={inputText} // controlled input
                className="chat-input"
            />
            <button
                onClick={sendMessage}
                className="send-button">
                Send
            </button>
        </div>
    );
}
