import { useState } from 'react';
import './App.css';
import ollamaApi from './api/ollamaApi';

function App() {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false); 

  const handlePrompt = async () => {
    if (!prompt.trim()) return;

    const newMessages = [...messages, { sender: 'user', text: prompt }];
    setMessages(newMessages);
    setPrompt('');
    setIsLoading(true); 

    try {
      const data = prompt 
      const result = await ollamaApi.askOllama(data);

      const answer =
        result.data.answer || 'Error en la respuesta del servidor.';

      setMessages([...newMessages, { sender: 'bot', text: answer }]);
    } catch (error) {
      console.error('Error al consultar Ollama:', error);
      setMessages([
        ...newMessages,
        { sender: 'bot', text: 'Error al conectar con el servidor.' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <h1>💬 Ollama Chat</h1>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === 'user' ? 'user' : 'bot'}`}
          >
            <p>{msg.text}</p>
          </div>
        ))}

        {isLoading && (
          <div className="message bot">
            <TypingIndicator />
          </div>
        )}
      </div>

      <div className="input-area">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Escribí tu pregunta..."
          onKeyDown={(e) => e.key === 'Enter' && handlePrompt()}
        />
        <button onClick={handlePrompt}>Enviar</button>
      </div>
    </div>
  );
}

export default App;


function TypingIndicator() {
  return (
    <div className="typing-indicator">
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
}