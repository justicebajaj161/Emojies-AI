import React from 'react';

const HistoryList = ({ history }) => {
  if (!history || history.length === 0) {
    return null;
  }

  return (
    <div className="history-container">
      <h3>Recent</h3>
      <div className="history-list">
        {history.slice(0, 5).map((item, index) => (
          <div key={index} className="history-item">
            <div className="history-text">
              {item.text.length > 60 
                ? `${item.text.substring(0, 60)}...` 
                : item.text}
            </div>
            <div className="history-emojis">
              {item.emojis.map((emoji, i) => (
                <span key={i}>{emoji}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryList;