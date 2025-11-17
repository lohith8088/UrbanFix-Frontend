import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import 'leaflet/dist/leaflet.css';
import { AuthProvider } from "./context/AuthContext";


import './leafletConfig.js'; 
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify";

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(

    <BrowserRouter>
    <AuthProvider>
      <App />
      <ToastContainer position="top-right" autoClose={2500} />
      </AuthProvider>
    </BrowserRouter>

  
);
