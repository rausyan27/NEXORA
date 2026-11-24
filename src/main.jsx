import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './input.css'

const rootElement = document.getElementById('react-lab-root')

if (rootElement) {
  ReactDOM.createRoot(document.getElementById('react-lab-root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}