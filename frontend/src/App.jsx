import React, { useState, useEffect } from 'react';
import './App.css';
import TextInput from './components/TextInput';
import EmojiDisplay from './components/EmojiDisplay';
import HistoryList from './components/HistoryList';
import { emojiService } from './services/api';

function App() {
  const [emojis, setEmojis] = useState([]);
  const [originalText, setOriginalText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await emojiService.getHistory();
      setHistory(data.history);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    }
  };

  const handleTextSubmit = async (text) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await emojiService.generateEmoji(text);
      setEmojis(response.emojis);
      setOriginalText(text);
      fetchHistory();
    } catch (error) {
      setError('Failed to generate emojis. Please try again.');
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Emoji Intelligence</h1>
        <p>AI-powered context analysis for perfect emoji expression</p>
      </header>
      
      <main className="app-main">
        <div className="content-wrapper">
          <section className="input-section">
            <TextInput onSubmit={handleTextSubmit} isLoading={isLoading} />
            {error && <div className="error-message">{error}</div>}
          </section>
          
          <section className="output-section">
            <EmojiDisplay emojis={emojis} originalText={originalText} />
          </section>
          
          {history.length > 0 && (
            <section className="history-section">
              <HistoryList history={history} />
            </section>
          )}
        </div>
      </main>
      
      <footer className="app-footer">
        <p>Powered by OpenAI GPT-3.5</p>
      </footer>
    </div>
  );
}

export default App
