import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {

  const [counter , setCounter] = useState(0);

  const addVal = () => {
    console.log("after add value :" , counter)
    setCounter(counter+1)
  }


  const removeVal = () => {
    console.log("after remove value :",counter) 
    setCounter(counter-1)
  }

  let button
  if(counter !== 0)
  {
    button = (
      <>
      <button onClick={addVal}>addVal</button>
      <button onClick={removeVal}>remove val</button>
      </>
    )
  }
  else{
    <button onClick={removeVal}>remove val</button>
  }
  
  return (
    <>
      <h1>Counter : {counter}</h1>
    </>
  )
}

export default App