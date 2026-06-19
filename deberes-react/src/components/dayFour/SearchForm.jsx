import { useState } from 'react'

// No funciona y no sabemos por que...

export default function SearchForm({ onSearch }) {
  const [value, setValue] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onSearch
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Buscar..."
        value={value}
        onChange={e => setValue(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  )
}
