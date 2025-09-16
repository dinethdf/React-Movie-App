import {useState} from 'react'
import './App.css'
import { useReducer } from 'react';

function App() {

const Card = ({title}) =>{

  return(
    <div>
      <h2>
        {title}
      </h2>
    </div>
  )
}

const [count, setCount] = useReducer(0);



  return (

    <div className='card-container'>
        <p>Count : {count}</p>

        <button onClick={() => setCount(count + 1)}> + </button>
          <button onClick={() => setCount(count - 1)}> - </button>
          <button onClick={() => setCount(count * 2)}> * </button>
    </div>
  
  )
}

export default App
