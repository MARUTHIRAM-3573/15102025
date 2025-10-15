import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Mainpage from './pages/Mainpage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h2>All Your Needs</h2> 
     <Mainpage/>
    </>
  )
}

export default App
