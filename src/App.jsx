import React from 'react'
import Signup from './Authentication/SignUp'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Authentication/Login'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Signup/>}></Route>
                <Route path='/login' element={<Login/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App