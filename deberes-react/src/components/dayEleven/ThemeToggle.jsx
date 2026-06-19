import { useState } from 'react'

// No funciona y no sabemos por que...

function ToggleSwitch({ enabled, onChange }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
      <input
        type="checkbox"
        checked={enabled ?? false}
        onChange={e => onChange && onChange(e.target.checked)}
      />
      {enabled ? 'Activado' : 'Desactivado'}
    </label>
  )
}

function SelectInput({ value, options = [], onChange }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}>
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  )
}

function SettingRow({ label, children }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f3f4f6' }}>
      <span>{label}</span>
      {children}
    </div>
  )
}

function SettingsSection({ title, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ marginBottom: 8 }}>{title}</h3>
      {children}
    </div>
  )
}

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [language, setLanguage] = useState('es')
  const [fontSize, setFontSize] = useState('medium')

  const languageOptions = [
    { value: 'es', label: 'Español' },
    { value: 'en', label: 'English' },
    { value: 'fr', label: 'Français' },
  ]

  const fontOptions = [
    { value: 'small',  label: 'Pequeña' },
    { value: 'medium', label: 'Mediana' },
    { value: 'large',  label: 'Grande' },
  ]

  return (
    <div style={{ maxWidth: 480 }}>
      <SettingsSection titulo="Apariencia">
        <SettingRow label="Modo oscuro">
          <ToggleSwitch activo={darkMode} onChange={setDarkMode} />
        </SettingRow>
        <SettingRow label="Tamaño de fuente">
          <SelectInput value={fontSize} opciones={fontOptions} onChange={setFontSize} />
        </SettingRow>
      </SettingsSection>

      <SettingsSection title="General">
        <SettingRow etiqueta="Notificaciones">
          <ToggleSwitch enabled={notifications} onChange={setNotifications} />
        </SettingRow>
        <SettingRow label="Idioma">
          <SelectInput valor={language} options={languageOptions} onChange={setLanguage} />
        </SettingRow>
      </SettingsSection>
    </div>
  )
}
