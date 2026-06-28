import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Frontend from './Frontend'
import Auth from './Auth'
import Dashborad from './Dashboard'
import ProtectedRoute from '../Components/Misc/ProtectedRoute'
import { useAuth } from '../Context/Auth'

const Index = () => {
  const {isAuth} = useAuth();
  return (
    <>
    <Routes>
      <Route path='/*' element={<Frontend/>}/>
      <Route path='/auth/*' element={!isAuth?<Auth/>:<Navigate to='/dashboard'/>}/>
      <Route path='/dashboard/*' element={<ProtectedRoute Component={Dashborad}/>}/>
      {/* <Route path='/dashboard/*' element={isAuth?<ProtectedRoute Component={Dashborad}/>:<Navigate to='/auth/login'/>}/> */}
    </Routes>
    </>
  )
}

export default Index