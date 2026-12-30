import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Titik awal aplikasi: tampilkan <App /> di dalam <div id="root"> pada index.html.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
