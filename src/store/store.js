import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from "./slices/counter";
import { pokemonSlice } from './slices/Pokemon';
import { todosApi } from './apis';
export default configureStore({
    reducer: {
        counter:counterSlice.reducer,
        pokemons:pokemonSlice.reducer,
        // este es el espacio del RTK delso queries del componente todos
        [todosApi.reducerPath]:todosApi.reducer,
    },
    // segun fernando un middleware es una funcion que se ejecuta entes que otra 
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware()
    .concat( todosApi.middleware )
})