import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './Forget'
import Register from './Register'
import Forget from './Login/Forget'

const Auth = () => {
  return (
    <>
    <Routes>
        <Route path='login' element={<Login/>}/>
        <Route path='register' element={<Register/>}/>
        <Route path='forget' element={<Forget/>}/>

    </Routes>
    </>
  )
}

export default Auth