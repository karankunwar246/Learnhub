import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { EnrolmentProvider } from './context/EnrolmentContext';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <EnrolmentProvider>
        <App />
      </EnrolmentProvider>
    </BrowserRouter>
  </React.StrictMode>
);
