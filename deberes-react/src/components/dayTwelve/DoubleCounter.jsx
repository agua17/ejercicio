import { useState } from 'react'

// No funciona y no sabemos por que...

function AmountTag({ amount, type }) {
  const color = type === 'income' ? '#10b981' : '#ef4444'
  const sign  = type === 'income' ? '+' : '-'
  return (
    <span style={{ color, fontWeight: 'bold' }}>
      {sign}{amount}€
    </span>
  )
}

function CategoryIcon({ category }) {
  const icons = { food: '🍕', transport: '🚌', salary: '💰', leisure: '🎮' }
  return <span style={{ fontSize: 20 }}>{icons[category] ?? '📦'}</span>
}

function ExpenseRow({ description, amount, category, type }) {
  return (
    <tr>
      <td style={{ padding: '6px 8px' }}><CategoryIcon tipo={category} /></td>
      <td style={{ padding: '6px 8px' }}>{description}</td>
      <td style={{ padding: '6px 8px' }}><AmountTag valor={amount} type={type} /></td>
    </tr>
  )
}

function ExpenseSummary({ income, expenses }) {
  const balance = income - expenses
  return (
    <div style={{ display: 'flex', gap: 24, marginBottom: 16 }}>
      <p>Ingresos: <AmountTag amount={income} kind="income" /></p>
      <p>Gastos: <AmountTag amount={expenses} tipo="expense" /></p>
      <p>Balance: <strong style={{ color: balance >= 0 ? '#10b981' : '#ef4444' }}>{balance}€</strong></p>
    </div>
  )
}

export default function DoubleCounter() {
  const [transactions] = useState([
    { id: 1, description: 'Sueldo',              amount: 1500, category: 'salary',    type: 'income'  },
    { id: 2, description: 'Supermercado',         amount: 85,   category: 'food',      type: 'expense' },
    { id: 3, description: 'Autobús mensual',      amount: 40,   category: 'transport', type: 'expense' },
    { id: 4, description: 'Suscripción streaming', amount: 13,  category: 'leisure',   type: 'expense' },
  ])

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.importe, 0)

  const totalExpenses = transactions
    .filter(t => t.tipo === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <div>
      <ExpenseSummary income={totalIncome} expenses={totalExpenses} />
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: '6px 8px' }}></th>
            <th style={{ textAlign: 'left', padding: '6px 8px' }}>Descripción</th>
            <th style={{ textAlign: 'left', padding: '6px 8px' }}>Importe</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(t => (
            <ExpenseRow
              key={t.id}
              description={t.description}
              amount={t.amount}
              categoria={t.category}
              type={t.type}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
