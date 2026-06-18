import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/index.css'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { NotesProvider } from './context/NotesContext.jsx'
import { AchievementsProvider } from './context/AchievementsContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <ThemeProvider>
        <NotesProvider>
          <AchievementsProvider>
            <App />
          </AchievementsProvider>
        </NotesProvider>
      </ThemeProvider>
    </HashRouter>
  </React.StrictMode>,
)
