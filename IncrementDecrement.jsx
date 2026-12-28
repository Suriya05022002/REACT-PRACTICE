// Next Task: Increment + Decrement + Reset
// இப்போது மூன்று buttons உருவாக்கு.
// - Folder: 05-USESTATE
// File: IncrementDecrement.jsx
// - File: .jsx
// Requirements:
// - Increment → count + 1
// - Decrement → count - 1
// - Reset → count = 0
import React, { useState } from 'react'

const IncrementDecrement = () => {
    const[Count,setCount]=useState(0);
   

const Increment=()=>
{
setCount(Count+1);
}
const decrement=()=>
{
setCount(Count-1);
}
const reset=()=>
{
    setCount(0);
}
  return (
    <div>
        <h1>INCREMENT:{Count}</h1>
       
    <button onClick={Increment} >INCREMENT</button>
     <button onClick={decrement} >DECREMENT</button>
     <button onClick={reset}>RESET</button>
    </div>
  )
}

export default IncrementDecrement
