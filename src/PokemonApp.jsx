import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getPokemons, pokemonSlice } from './store/slices/Pokemon';



export const PokemonApp = () => {
  const {pokemons,isLoading,page}= useSelector(state=>state.pokemons);
  //este dispatch dispara o despacha cualquier accion sin importar la seccion del store 
  const dispatch=useDispatch();
  useEffect(() => {
  dispatch(getPokemons());
  }, [])
  
  
  return (
    <>
        <h1>PokemonApp</h1>
        <hr />
        {(isLoading?<span>Loading</span>:null)}
        <ul>
        {pokemons.map((pokemon) => (
          <li key={pokemon.name}>{pokemon.name}</li>
        ))}
        </ul>
        <button
         disabled={isLoading} 
         onClick={()=>dispatch(getPokemons(page))}
        >
          Next
        </button>
    </>
  )
}

