import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {default as App,} from './App.jsx' /* App3.jsx */
import { BrowserRouter } from "react-router-dom";
import '../src/style/variable.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
