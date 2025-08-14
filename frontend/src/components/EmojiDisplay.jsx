import React from 'react';

const EmojiDisplay = ({ emojis, originalText }) => {
  if (!emojis || emojis.length === 0) {
    return null;
  }

  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(emojis.join(' '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="emoji-display-container">
      <h3>Result</h3>
      <div className="emoji-list">
        {emojis.map((emoji, index) => (
          <span 
            key={index} 
            className="emoji-item"
            onClick={handleCopy}
            title="Click to copy all"
          >
            {emoji}
          </span>
        ))}
      </div>
      {originalText && (
        <div className="original-text">
          <p><strong>Context:</strong> {originalText}</p>
        </div>
      )}
      <div className="copy-section">
        <button 
          className="copy-button"
          onClick={handleCopy}
        >
          {copied ? 'Copied!' : 'Copy All'}
        </button>
      </div>
    </div>
  );
};

export default EmojiDisplay;