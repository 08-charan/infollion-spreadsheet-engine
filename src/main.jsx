import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { SpreadsheetProvider } from './store/SpreadsheetContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SpreadsheetProvider>
      <App />
    </SpreadsheetProvider>
  </React.StrictMode>,
)