import { useState } from 'react'

// No funciona y no sabemos por que...

function Medal({ position }) {
  const medals = { 1: '🥇', 2: '🥈', 3: '🥉' }
  return <span>{medals[position] ?? position}</span>
}

function Score({ value, total }) {
  return <span>{value} / {total} pts</span>
}

function PlayerRow({ rank, name, points, maxScore }) {
  return (
    <tr>
      <td><Medal puesto={rank} /></td>
      <td>{name}</td>
      <td><Score value={points} maximo={maxScore} /></td>
    </tr>
  )
}

function Leaderboard({ players = [], topScore }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={{ textAlign: 'left' }}>#</th>
          <th style={{ textAlign: 'left' }}>Jugador</th>
          <th style={{ textAlign: 'left' }}>Puntos</th>
        </tr>
      </thead>
      <tbody>
        {players.map((p, i) => (
          <PlayerRow
            key={p.id}
            rank={i + 1}
            nombre={p.name}
            score={p.score}
            maxScore={topScore}
          />
        ))}
      </tbody>
    </table>
  )
}

export default function PlayerList() {
  const [players] = useState([
    { id: 1, name: 'Ana',    score: 980 },
    { id: 2, name: 'Bob',    score: 870 },
    { id: 3, name: 'Carlos', score: 760 },
    { id: 4, name: 'Diana',  score: 650 },
  ])

  const topScore = players[0].score

  return <Leaderboard lista={players} topScore={topScore} />
}
