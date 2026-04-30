import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0); // State variable to keep track of the count
  const [task,seTask]=useState('');
  const ClickHandler = () => {
    setCount(count + 1);
    console.log(count);

  }

  return (
    <> 
      {count} <br /> <br />
      <input onChange={(e)=>{}} placeholder='Enter Task'/>
      <button onClick={ClickHandler}>Click me</button>
    </>
  )
}

export default App

// <>     </> is a React Fragment, used to group multiple elements without adding extra nodes to the DOM.