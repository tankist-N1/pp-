import React, { useState } from 'react'
import Home from './pages/home/Home'
import MapPage from './pages/mappage/MapPage'
import Monitoring from './pages/monitoring/Monitoring'
import Info from './pages/info/Info'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />
      case 'map':
        return <MapPage onNavigate={setCurrentPage} />
      case 'monitoring':
        return <Monitoring onNavigate={setCurrentPage} />
      case 'info':
        return <Info onNavigate={setCurrentPage} />
      default:
        return <Home onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="app">
      {renderPage()}
    </div>
  )
}

export default App