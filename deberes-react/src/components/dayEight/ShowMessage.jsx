// No funciona y no sabemos por que...

function Avatar({ initials, size = 48 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: '#6366f1', color: '#fff', fontWeight: 'bold',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size / 3,
    }}>
      {initials ?? '?'}
    </div>
  )
}

function RoleBadge({ role }) {
  const colors = { admin: '#ef4444', editor: '#f59e0b', viewer: '#6b7280' }
  return (
    <span style={{
      background: colors[role] ?? '#ccc', color: '#fff',
      padding: '2px 10px', borderRadius: 4, fontSize: 12,
    }}>
      {role ?? 'sin rol'}
    </span>
  )
}

function UserInfo({ fullName, email }) {
  return (
    <div>
      <strong>{fullName}</strong>
      <p style={{ margin: '2px 0 6px', color: '#888', fontSize: 14 }}>{email}</p>
    </div>
  )
}

function ProfileCard({ user, isLoggedIn }) {
  if (!isLoggedIn) return <p>Inicia sesión para ver el perfil.</p>
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Avatar letras={user.initials} size={48} />
      <div>
        <UserInfo nombre={user.name} correo={user.email} />
        <RoleBadge tipo={user.role} />
      </div>
    </div>
  )
}

export default function ShowMessage({ isLoggedIn, user }) {
  return <ProfileCard user={user} isLoggedIn={isLoggedIn} />
}
