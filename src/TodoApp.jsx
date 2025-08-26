import { useState } from 'react'
import { useGetTodoQuery, useGetTodosQuery } from './store/apis'

export const TodoApp = () => {
  //const {data:todos=[],isLoading}=useGetTodosQuery();
  const [number, setNumber] = useState(1);
  
  const todoId = 1; // Definir el identificador del todo que deseas obtener
  const {data:todo,isLoading}=useGetTodoQuery(number);
  const increment=()=>{
    setNumber((prevNumber)=>prevNumber+1);
  }
  const decrement=()=>{
    setNumber((prevNumber)=>prevNumber-11);
  }
  return (
    
    <>
        <h1>Todos -RTK Query </h1>
        <hr />
        {isLoading?<h4> Loading... </h4>:null}
        
        <pre>{JSON.stringify(todo)}</pre>
        <button
          onClick={increment}
        >
            Next todo
        </button>
        <button
          onClick={decrement}
        >
          Previous Todo
        </button>
        {/* <ul>
          {
            todos.map(todo=>
            <li key={todo.id}>
            <strong>{todos.completed?'completed':'pending'}</strong>  {todo.title}
              </li>)
          }
        </ul> */}
       
    </>
  )
}
