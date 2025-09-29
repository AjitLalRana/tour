import React from 'react'
import Mainroutes from './routes/Mainroutes'
import Navbar from './components/Navbar'
import Destinations from './pages/Destinations'
import TripPlanner from './components/TripPlanner'
import AISection from './pages/AiSection'
import Footer from './components/Footer'
import HandicraftGrid from './pages/HandicraftGrid'
import MesonaryGrid from './pages/MasonryGrid'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Mainroutes/>
      <Destinations/>
      <TripPlanner/>
      <AISection/>
      <HandicraftGrid/>
      <Footer/>
      
    </div>
  )
}

export default App
