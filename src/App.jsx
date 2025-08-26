import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import { useSelector, useDispatch } from "react-redux";
import {decrement, increment, incrementBy} from './store/slices/counter'

function App() {
  const  {counter}=useSelector(state=>state.counter);
  const dispatch=useDispatch()
  const amount=5
  return (
    <>
      <div>
          <img src={viteLogo} className="logo" alt="Vite logo" />
          <img src={reactLogo} className="logo react" alt="React logo" />
       </div>
      <h1>Vite + React</h1>
      <div>
        count is {counter}
      </div>
      <div className="card">
        <button onClick={()=>dispatch(increment())}>
          increment
        </button>
      </div>
      <div className="card">
        <button onClick={()=>dispatch(decrement())}>
          decrement
        </button>
      </div>
      <div className="card">
        <button onClick={()=>dispatch(incrementBy(5))}>
          incrementBy
        </button>
      </div>
      
    </>
  )
}

export default App
