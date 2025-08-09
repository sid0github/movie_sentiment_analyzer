import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const icons = {
  positive: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sentiment-icon">
      <path d="M7 10v12h4.5a3.5 3.5 0 0 0 3.5-3.5V10h-8Z" />
      <path d="M18 10h1.5a2 2 0 0 1 0 4H18l-1.64 2.87a1 1 0 0 1-1.28.23L12 11V2l3-2 4 4v7a2 2 0 0 1-2 2Z" />
    </svg>
  ),
  negative: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sentiment-icon">
      <path d="M17 14V2H12.5a3.5 3.5 0 0 0-3.5 3.5V14h8Z" />
      <path d="M6 14H4.5a2 2 0 0 1 0-4H6l1.64-2.87a1 1 0 0 1 1.28-.23L12 13v9l-3 2-4-4V14a2 2 0 0 1 2-2Z" />
    </svg>
  ),
  neutral: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sentiment-icon">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  loading: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sentiment-icon loading-spinner">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
};

const getSentimentClass = (sentiment) => {
  switch (sentiment) {
    case 'Positive':
      return 'sentiment-positive';
    case 'Negative':
      return 'sentiment-negative';
    case 'Neutral':
      return 'sentiment-neutral';
    default:
      return '';
  }
};

const getSentimentIcon = (sentiment) => {
  switch (sentiment) {
    case 'Positive':
      return icons.positive;
    case 'Negative':
      return icons.negative;
    case 'Neutral':
      return icons.neutral;
    default:
      return null;
  }
};

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyzeSentiment = async () => {
    setIsLoading(true);
    setError(null);
    try {
      if (text.trim() === '') {
        setError('Please enter some text to analyze.');
        setIsLoading(false);
        return;
      }
      
      const response = await axios.post('http://127.0.0.1:8000/predict', {
        text: text,
      });
      setResult(response.data);
    } catch (err) {
      console.error('Error fetching prediction', err);
      setError('Failed to analyze sentiment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="main-card">
        <h1 className="app-title"> Movie Review Sentiment Analyzer</h1>
        <p className="app-subtitle">
          Paste a movie review below and I'll tell you if it's positive or negative.
        </p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your movie review here..."
          className="input-area"
        />
        <button
          onClick={analyzeSentiment}
          disabled={isLoading}
          className="analyze-button"
        >
          {isLoading ? (
            <span className="button-content">
              {icons.loading}
              <span className="loading-text">Analyzing...</span>
            </span>
          ) : (
            'Analyze Sentiment'
          )}
        </button>

        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {result && !isLoading && (
          <div className="result-card">
            <h2 className="result-title">Analysis Result</h2>
            <div className="sentiment-container">
              <p className="sentiment-label">Sentiment:</p>
              <div className="sentiment-result-wrapper">
                <span className={`sentiment-result ${getSentimentClass(result.sentiment)}`}>
                  {result.sentiment}
                </span>
                <span className={`sentiment-icon-wrapper ${getSentimentClass(result.sentiment)}`}>
                  {getSentimentIcon(result.sentiment)}
                </span>
              </div>
            </div>
            <p className="original-text">
              <span className="original-text-label">Original Text:</span> {result.text}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

