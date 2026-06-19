import { useState } from 'react'

// No funciona y no sabemos por que...

function Star({ filled, onSelect }) {
  return (
    <span
      onClick={onSelect}
      style={{ cursor: 'pointer', fontSize: 28, color: filled ? '#f59e0b' : '#d1d5db' }}
    >
      ★
    </span>
  )
}

function StarRating({ value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <Star
          key={n}
          rellena={value >= n}
          onSelect={() => onChange(n)}
        />
      ))}
    </div>
  )
}

function ReviewCard({ author, rating, onRate }) {
  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 16, marginTop: 12 }}>
      <strong>{author}</strong>
      <StarRating value={rating} alCambiar={onRate} />
    </div>
  )
}

function ReviewSummary({ total, average }) {
  return (
    <p style={{ color: '#6b7280' }}>
      {total} reseñas · Media: {average} ⭐
    </p>
  )
}

export default function LikeButton() {
  const [myRating, setMyRating] = useState(0)
  const [reviews] = useState([
    { id: 1, author: 'Laura',  rating: 5 },
    { id: 2, author: 'Marcos', rating: 4 },
    { id: 3, author: 'Elena',  rating: 3 },
  ])

  const average = reviews.reduce((acc, r) => acc + r.score, 0) / reviews.length

  return (
    <div>
      <ReviewSummary cantidad={reviews.length} average={average} />
      <h3 style={{ marginBottom: 4 }}>Tu valoración</h3>
      <ReviewCard author="Tú" rating={myRating} onRate={setMyRating} />
    </div>
  )
}
