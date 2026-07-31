import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {CartProvider} from "./context/CartContext";
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "react-toastify/dist/ReactToastify.css"; 



createRoot(document.getElementById('root')).render(

  // <React.StrictMode>
 <CartProvider>
  <BrowserRouter>
     <App />
  </BrowserRouter>
</CartProvider>
// </React.StrictMode>
);
