import { useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css'

function ChatMessages({chatMessages}) {
  //   const chatMessages = array[0]; // current data
  //   const setChatMessages = array[1]; // setChatMessages is a function that allows you to update the state of chatMessages  
                                      // updater function
    const chatMessagesRef = useRef(null); // useRef is a hook that allows you to create a reference to a DOM element

    useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if (containerElem) {
        containerElem.scrollTop = containerElem.scrollHeight;
    }
    }, [chatMessages]);             

    return (
        <div className="chat-messages-container" 
        ref = { chatMessagesRef}>
            
        { 
            chatMessages .map((chatMessage) => {
                return <ChatMessage key={chatMessage.id} message={chatMessage.message} sender={chatMessage.sender}/>
            }) 
        }
        </div>
    );
}
export default ChatMessages;