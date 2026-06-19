import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Registration from './Pages/Registration'
import Login from './Pages/Login'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './Pages/Dashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Registration /> */}
      {/* <Login /> */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registration" element={<Registration />} />
        <Route  path='/dashboard' element={<Dashboard />} />
      </Routes>
    </>
  )
}

export default App
