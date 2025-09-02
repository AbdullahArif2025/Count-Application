import React, { useState } from 'react'

function App() {
 const [count, setCount] = useState(0); 

  return (
    <div style={{textAlign:'center'}}>
      <h1>Count Application!</h1>
      <hr/>
      <div style={{display:'flex', alignItems:'center', justifyContent: 'space-evenly'}}>
        <button onClick={()=>{setCount(count + 1)} } > + </button>
        <h1>{count}</h1>
        <button disabled = {count === 0} onClick={() =>{setCount(count -1)}}> - </button>
      </div>
    </div>
  )
}

export default App
