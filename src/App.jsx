import { Route, Routes } from 'react-router-dom'
import './App.css'
import Register from './pages/Register'
import Landingpage from './pages/Landingpage'
import Home from './pages/Home'
import Login from './pages/Login'



function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Landingpage />} />
        <Route path='/home' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />


      </Routes>
    </>
  )
}

export default App
