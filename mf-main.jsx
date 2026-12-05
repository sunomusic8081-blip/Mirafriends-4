import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './mf-app.jsx';
import { AuthProvider } from './mf-auth-context.jsx';
import './mf-styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider><App/></AuthProvider>
  </React.StrictMode>
);
