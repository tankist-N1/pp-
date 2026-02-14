import React from 'react'
import TechBackground from '../../components/ui/TechBackground/TechBackground'

const Home = ({ onNavigate }) => {
  const handleStart = () => {
    onNavigate('map')
  }

  return (
    <div className="page active">
      <div className="main-container">
        <TechBackground />
        
        <div className="content">
          <h1 className="main-title">
            <span className="title-part">СИСТЕМА</span>
            <span className="title-part">МОНИТОРИНГА</span>
            <span className="title-part">АУДИТОРИЙ</span>
          </h1>
          <p className="subtitle">МТУСИ • Московский технический университет связи и информатики</p>
          
          <button onClick={handleStart} className="start-btn">
            <span className="btn-text">НАЧАТЬ РАБОТУ</span>
            <div className="btn-gradient"></div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home