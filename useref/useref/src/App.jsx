import React from 'react'
import { useRef } from 'react'
function myfunction(){
  const box = useref(0);
  const update =()=>{
    box.current = 1000;
    console.log("update:", box.current);
  
  };
}
function App() {
  return (
    <div>
      <button onClick={update}>Update!</button>
    </div>
  )
}

export default App
