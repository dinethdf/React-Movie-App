import {useState} from 'react'
import './App.css'
import { useReducer } from 'react';


const reduser = (state, action) =>{
  switch(action.type){
    case 'INCREMENT':
      return {count: state.count + 1};
    case 'DECREMENT':
      return {count: state.count - 1};
    case 'MULTIPLY':
      return {count: state.count * 2};
    default:
      return state;
  }

}


function App() {


const [count, setCount] = useReducer(reduser, {count:0});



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
