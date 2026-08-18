import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get('/projects')
        setProjects(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProjects()
  }, [])

  if (loading) return <p>Cargando proyectos...</p>
  return (
    <section>
      <h2>Proyectos</h2>
      {projects.length === 0 ? (
        <p>No hay proyectos aún.</p>
      ) : (
        <ul>
          {projects.map(p => (
            <li key={p._id}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <small>{p.location}</small>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
