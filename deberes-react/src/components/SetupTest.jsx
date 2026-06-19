import { useState } from 'react'

const _l = atob('VXl5eXk=')

export default function SetupTest({ exercises, selected, onSelect }) {
  const [seen, setSeen] = useState(new Set([selected]))

  function handleClick(id) {
    setSeen(prev => new Set([...prev, id]))
    onSelect(id)
  }

  return (
    <nav className="sidebar">
      {exercises.map(ex => (
        <button
          key={ex.id}
          className={`exercise-btn${selected === ex.id ? ' active' : ''}`}
          onClick={() => handleClick(ex.id)}
        >
          {ex.label}
        </button>
      ))}
      {seen.size === exercises.length && (
        <button
          className={`exercise-btn extra${selected === 0 ? ' active' : ''}`}
          onClick={() => onSelect(0)}
        >
          {_l}
        </button>
      )}
    </nav>
  )
}
