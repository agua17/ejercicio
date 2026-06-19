const students = [
  { name: 'Carlos',  code: 'b3' },
  { name: 'Alberto', code: 'f7' },
  { name: 'Beatriz', code: '2a' },
  { name: 'Diana',   code: '2a' },
  { name: 'Eduardo', code: 'c1' },
  { name: 'Ana',     code: '5e' },
]

const correctOrder = ['Beatriz', 'Diana', 'Ana', 'Carlos', 'Eduardo', 'Alberto']

export default function StudentList() {
  const sorted = [...students].sort((a, b) => a.name.localeCompare(b.name))

  const isCorrect =
    sorted.length === correctOrder.length &&
    sorted.every((s, i) => s.name === correctOrder[i])

  return (
    <div>
      {isCorrect && (
        <div className="order-status" role="status">
          El orden es correcto
        </div>
      )}
      <ul>
        {sorted.map(s => (
          <li key={s.name} data-testid="student-item">
            {s.name} — {s.code}
          </li>
        ))}
      </ul>
    </div>
  )
}
