import Header  from './components/ComponenteUno/Header'
import Button from './components/ComponenteDos/Button'
import Box from './components/ComponenteTres/Box'
import './App.css'
function App() {
  return (
    <div className="app">
      <Header />

      <div className="contenido">
        <Box />
      </div>

      <Button />
    </div>
    
  )
}

export default App
