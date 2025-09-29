import React, { useContext, useEffect } from 'react'
import PokeContext from '../Context/pokeContext'
import { fetchPokemon } from '../Context/PokeService'

const Card = () => {

    const { pokemon , dispatch, visibility , score, chances} = useContext(PokeContext) 

    const getPokemon = async () => {
    const data = await fetchPokemon()
    setTimeout(() => {
        dispatch({
            type: "GET_POKEMON",
            payload: data 
        })

        dispatch({
            type : "TOGGLE_VISIBILITY" 
        })
    }, 3000);    
    }
 
    

    useEffect(() => {
        getPokemon()

    }, [score, chances])

      if (score === 1000) {
          return (
             <div className="border border-gray-300 rounded-md p-4 flex justify-center">
                <h1 className="text-center font-bold text-green-500 text-4xl">You Won The Game!</h1>
            </div> 
          )
        }
        if (chances === 0) {
          return (
             <div className="border border-gray-300 rounded-md p-4 flex justify-center">
                <h1 className="text-center font-bold text-red-500 text-4xl">You Loose The Game!</h1>
         </div> 
          )
        }

    if(!pokemon){ 
        return(
           <div className="border border-gray-300 rounded-md p-4 flex justify-center">
          <img className='h-52' src='https://cdn.pixabay.com/animation/2023/11/01/09/27/09-27-12-411_512.gif' alt="" />
         </div> 
        )
    }

  return (
   <div className="border border-gray-300 rounded-md p-4 flex justify-center">
          <img className={!visibility ? 'h-52 brightness-0' :'h-52'} src={pokemon?.imageURL} alt="" />
         </div>
  )
}

export default Card
