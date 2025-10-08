import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n';
import App from './App.jsx'
// Supports weights 100-900
import '@fontsource-variable/roboto';
import MainContext from './context/MainContext.jsx';

createRoot(document.getElementById('root')).render( 
    <MainContext>
        <App />
    </MainContext>
);
