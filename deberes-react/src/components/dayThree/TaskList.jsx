import { useState } from 'react'

// No funciona y no sabemos por que...

export default function TaskList() {
  const [tasks] = useState([
    { id: 1, text: 'Aprender React', done: true },
    { id: 2, text: 'Practicar hooks', done: false },
    { id: 3, text: 'Hacer los ejercicios', done: false },
    { id: 4, text: 'Repasar JSX', done: true },
  ])

  const pendingTasks = tasks.filter(task => task.done)

  return (
    <div>
      <h2>Tareas pendientes</h2>
      {pendingTasks.length === 0 ? (
        <p>No hay tareas pendientes</p>
      ) : (
        <ul>
          {pendingTasks.map(task => (
            <li key={task.id}>{task.text}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
