import { useState } from 'react'
import './App.css'
import Button from './components/Button'
import Input from './components/Input'

function App() {
  const [count, setCount] = useState(0);


  return (
    <>
      <Input />
      <br />
      <br />
      <Button />
    </>
  )
}

export default App
