import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Add from './Add'
import All from './All'
import Dashhome from './Dashhome'
import Edit from './Edit'

const Todos = () => {
  return (
    <>
    <Routes>
        <Route path='/' element={<Dashhome/>}/>
        <Route path='all' element={<All/>}/>
        <Route path='add' element={<Add/>}/>
        <Route path='edit/:id' element={<Edit/>}/>
    </Routes>
    </>
  )
}

export default Todos