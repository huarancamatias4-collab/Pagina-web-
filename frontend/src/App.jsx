import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import Projects from './pages/Projects'

export default function App() {
  return (
    <div>
      <header>
        <h1>Constructora Matías</h1>
        <nav>
          <Link to="/">Home</Link> | <Link to="/projects">Proyectos</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </main>
    </div>
  )
}
