import React, { useState } from 'react';

const TextInput = ({ onSubmit, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSubmit(text);
    }
  };

  return (
    <div className="text-input-container">
      <form onSubmit={handleSubmit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share your thoughts, feelings, or any text..."
          className="text-input"
          rows={6}
          maxLength={5000}
          disabled={isLoading}
        />
        <div className="input-actions">
          <span className="char-count">{text.length.toLocaleString()} / 5,000</span>
          <button 
            type="submit" 
            className="submit-button"
            disabled={!text.trim() || isLoading}
          >
            {isLoading ? 'Analyzing...' : 'Generate'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TextInput;