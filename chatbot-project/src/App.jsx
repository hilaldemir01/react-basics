import { useState} from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'

function App () {
      const [chatMessages, setChatMessages] = useState( [
          { message: "Hello Chatbot!", sender: "user" , id : "id1"},
          { message: "Hello! How can I help you?", sender: "robot" , id : "id2"},
          { message: "Can you get me today's date?", sender: "user" , id : "id3"},
          { message: "Today is September 27", sender: "robot" , id : "id4"}
      ]); // useState is a hook that allows you to add state to a functional component
      

      return (
          <div className="app-container">
              {/* components can be added like this as well:  {ChatInput()}*/ }

              <ChatMessages 
                  chatMessages = {chatMessages}
              />

              <ChatInput
                  chatMessages = {chatMessages}
                  setChatMessages = {setChatMessages}
              /> 
          </div>
      );
  }
export default App
