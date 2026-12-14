import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ErrorBoundary, installChunkReloadHandler } from './ErrorScreens.jsx'
import './index.css'

// Piştî weşaneke nû, heke perçeyeke kevn nayê barkirin, rûpel carekê nû dibe.
installChunkReloadHandler()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary variant="page">
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
