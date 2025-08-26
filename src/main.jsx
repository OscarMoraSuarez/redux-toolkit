import React from 'react'
import ReactDOM from 'react-dom/client'
//import App from './App.jsx'
import  {PokemonApp}  from './PokemonApp.jsx';
import './index.css'
import store from './store/store.js'
import { Provider } from 'react-redux'
import { TodoApp } from './TodoApp.jsx';


ReactDOM.createRoot(document.getElementById('root')).render(
  
    <Provider store={store}>
      {/* <PokemonApp /> */}
      <TodoApp/>
    </Provider>
  
)
