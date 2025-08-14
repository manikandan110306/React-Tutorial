import React from 'react';
import { useState } from 'react';

const IncreDecre = () => {

  const [count,setCount]=useState(1);

  function increment(){
    setCount(count+1);
  }
  function decrement(){
    setCount(count-1);
  }


  return (
    <div>
      <h1>Increment and Decrement</h1>
      <button onClick={decrement}>-</button>
      <span>{count}</span>
      <button onClick={increment}>+</button>
    </div>
  )
}

export default IncreDecre

