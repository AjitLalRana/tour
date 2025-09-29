import React from 'react'
import {Routes, Route} from 'react-router-dom'
import HomePage from '../pages/HomePage'
import HandicraftGrid from '../pages/HandicraftGrid'

const Mainroutes = () => {
  return (
    <Routes>
        
        <Route path='/' element={<HomePage />} />
        
    </Routes>
  )
}

export default Mainroutes
