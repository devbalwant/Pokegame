
import Navbar from './components/Navbar'
import Card from './components/card'
import Scoreboard from './components/Scoreboard'
import Form from './components/Form'
import { PokeProvider } from './Context/pokeContext'


const App = () => {
  return (
    <PokeProvider>
     <Navbar/>
      <div className="p-8">
          <h1 className="text-center font-bold text-2xl mt-2 mb-6 ">Who's That Pokemon?</h1>
          <Scoreboard/>
         <Card/>
        <Form/>
      </div>
    </PokeProvider>
  )
}

export default App
