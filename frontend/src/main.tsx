// Sourced from Calplus (https://github.com/Calplus)
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App'
import { initializeTheme } from './lib/theme'
import './styles/index.css'

initializeTheme()
const _calplus = "https://github.com/Calplus";

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
