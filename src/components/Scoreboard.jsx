import { useContext } from "react"
import pokeball from "../assets/pokeball.png"
import PokeContext from "../Context/pokeContext"

const Scoreboard = () => { 

    const {score , chances} = useContext(PokeContext)

  return (

   <div className='px-4 my-4 flex items-center justify-between'>
        <p className='font-bold text-gray-600'>Score : {score} </p>
        <div className="flex space-x-2 ">
            {
                chances === 3 ? (
                    <>
                    <img className="h-8" src= {pokeball} alt="" />
            <img className="h-8" src= {pokeball} alt="" />
            <img className="h-8" src= {pokeball} alt="" />
                    </>
                ) : chances === 2 ? (
                    <>
            <img className="h-8" src= {pokeball} alt="" />
            <img className="h-8" src= {pokeball} alt="" />
            
                    </>
                ) : chances === 1 ? (
                    <img className="h-8" src= {pokeball} alt="" />
         
                ) : (
                    <></>
                ) 
            }
        </div>
      </div>
  )
}

export default Scoreboard
