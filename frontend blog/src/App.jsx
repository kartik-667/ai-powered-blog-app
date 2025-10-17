import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Login from './pages/Login'

function App() {
  return (
    <>
    <Routes>
    <Route path='/' element={<Home></Home>}></Route>
    <Route path='/blog' element={<Blog></Blog>}></Route>
    <Route path='/login' element={<Login></Login>}></Route>

    <Route path='/blog/:id' element={<Login></Login>}></Route>

    </Routes>
      

    </>
  )
}

export default App
