import CounterWithEffect from "./components/CounterWithEffect";
import Counter from './components/Counter'
import ToggleButton from './components/ToggleButton'
import NameForm from './components/NameForm'

import './App.css'

function App() {
  return (
    <>
      <h1>React Components</h1>
      <hr />
      <h2>Contador</h2>
      <Counter />
      <hr />
      <h2>ToggleButton</h2>
      <ToggleButton />
      <hr />
      <h2>Formulario de Nombre</h2>
      <NameForm />
      <hr />
      <h2>Counter With Effect</h2>
      <CounterWithEffect />
      <hr />
    </>
  )
}

export default App
