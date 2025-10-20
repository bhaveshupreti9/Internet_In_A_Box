import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app.jsx';
import './index.css';

// The main.jsx file should be this simple.
// It finds the 'root' div in your HTML and renders your main App component into it.
// It should NOT contain any <Router> or <Provider> tags.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);