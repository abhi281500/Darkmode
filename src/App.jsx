import React from 'react'
import { useState } from 'react'



function App() {
  const [state ,setstate]= useState(true)

  return (
    <>
 
   <div style={ state ? { backgroundColor: "black", color: "white" } : { backgroundColor: "white", color: "black" } }>
    <h1>Dark Mode </h1>
    <button onClick={() => setstate(!state)} >click me </button>
   </div>
    
      
    </>
  )
}

export default App
