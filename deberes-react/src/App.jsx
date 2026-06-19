import { useState } from 'react'
import SetupTest from './components/SetupTest'
import StudentList from './components/extra/StudentList'
import Counter from './components/dayOne/Counter'
import Toggle from './components/dayTwo/Toggle'
import TaskList from './components/dayThree/TaskList'
import SearchForm from './components/dayFour/SearchForm'
import Greeting from './components/dayFive/Greeting'
import ColorPicker from './components/daySix/ColorPicker'
import Clock from './components/daySeven/Clock'
import ShowMessage from './components/dayEight/ShowMessage'
import PlayerList from './components/dayNine/PlayerList'
import LikeButton from './components/dayTen/LikeButton'
import ThemeToggle from './components/dayEleven/ThemeToggle'
import DoubleCounter from './components/dayTwelve/DoubleCounter'
import InputField from './components/dayThirteen/InputField'
import Multiplier from './components/dayFourteen/Multiplier'
import './App.css'

const exercises = [
  { id: 1,  label: 'Ejercicio 1',  component: Counter,       props: {} },
  { id: 2,  label: 'Ejercicio 2',  component: Toggle,        props: {} },
  { id: 3,  label: 'Ejercicio 3',  component: TaskList,      props: {} },
  { id: 4,  label: 'Ejercicio 4',  component: SearchForm,    props: { onSearch: () => {} } },
  { id: 5,  label: 'Ejercicio 5',  component: Greeting,      props: { name: 'React' } },
  { id: 6,  label: 'Ejercicio 6',  component: ColorPicker,   props: {} },
  { id: 7,  label: 'Ejercicio 7',  component: Clock,         props: {} },
  { id: 8,  label: 'Ejercicio 8',  component: ShowMessage,   props: { isLoggedIn: true, user: { name: 'Ana García', email: 'ana@example.com', initials: 'AG', role: 'admin' } } },
  { id: 9,  label: 'Ejercicio 9',  component: PlayerList,    props: {} },
  { id: 10, label: 'Ejercicio 10', component: LikeButton,    props: {} },
  { id: 11, label: 'Ejercicio 11', component: ThemeToggle,   props: {} },
  { id: 12, label: 'Ejercicio 12', component: DoubleCounter, props: {} },
  { id: 13, label: 'Ejercicio 13', component: InputField,    props: {} },
  { id: 14, label: 'Ejercicio 14', component: Multiplier,    props: {} },
]

const _h = { id: 0, component: StudentList, props: {} }

function App() {
  const [selected, setSelected] = useState(1)

  const active = exercises.find(e => e.id === selected) ?? (selected === 0 ? _h : null)
  const ActiveComponent = active.component

  return (
    <div className="app-layout">
      <SetupTest exercises={exercises} selected={selected} onSelect={setSelected} />
      <main className="content">
        <ActiveComponent {...active.props} />
      </main>
    </div>
  )
}

export default App
