import { useEffect, useState } from 'react'
import { NavLink, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import TasksPage from './pages/TasksPage.jsx'
import AssistantPage from './pages/AssistantPage.jsx'
import './App.css'

// Structura comuna a tuturor paginilor: meniul de sus + pagina curenta
function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <>
      <header className="header">
        <span className="logo">IS + IA</span>
        <nav>
          <NavLink to="/" end>Acasa</NavLink>
          <NavLink to="/sarcini">Sarcini</NavLink>
          <NavLink to="/asistent">Asistent IA</NavLink>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setDarkMode((prev) => !prev)}
        >
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      <main className="container">
        {/* Url nou pagina noua */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sarcini" element={<TasksPage />} />
          <Route path="/asistent" element={<AssistantPage />} />
          <Route path="*" element={<p>Pagina nu exista.</p>} />
        </Routes>
      </main>
    </>
  )
}

export default App