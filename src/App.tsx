import { useEffect, useState } from "react";

export default function App(){
  const [socket,setSocket] = useState();
  const [messages, setMessages] = useState<string[]>([]);

  function sendMessage(message: string) {
    if (socket) {
      socket.send(message);
    }
  }

  useEffect(() =>{
    const ws = new WebSocket("ws://localhost:8080");
    setSocket(ws);
    ws.onopen = () => {
      console.log("WebSocket connection established");
    };
    ws.onmessage = (data) =>{
      setMessages(prev => [...prev, data.data]);
      console.log("Message from server: ", data.data);
    }
  },[])

  return(<>
    <h1>Ping Pong WebSocket Example</h1>
    <h2>Messages:</h2>
    <ul>
      {messages.map((message, index) => (
        <li key={index}>{message}</li>
      ))}
    </ul>
    <button onClick={() => {sendMessage("ping")}}>Send ping</button>
    <button onClick={() => {sendMessage("pong")}}>Send pong</button>
  </>);
}
