import React from 'react'
import VideoPlayer from '../../components/monitoring/VideoPlayer/VideoPlayer'
import OccupancyCounter from '../../components/monitoring/OccupancyCounter/OccupancyCounter'
import Button from '../../components/ui/Button/Button'

const Monitoring = ({ onNavigate }) => {
  const handleInfo = () => {
    onNavigate('info')
  }

  const handleBack = () => {
    onNavigate('map')
  }

  return (
    <div className="page active">
      <div className="page-header">
        <h2>МОНИТОРИНГ АУДИТОРИИ</h2>
        <p>Реальное время • Видеонаблюдение • Статистика</p>
      </div>
      
      <div className="monitoring__container">
        <div className="monitoring__content">
          {/* Левая колонка - видео */}
          <div className="monitoring__video-section">
            <VideoPlayer />
          </div>
          
          {/* Правая колонка - статистика */}
          <div className="monitoring__stats-section">
            <OccupancyCounter />
            
            <div className="monitoring__additional-info">
              <div className="info-card">
                <div className="info-card__icon">📊</div>
                <div className="info-card__content">
                  <div className="info-card__title">СТАТИСТИКА</div>
                  <div className="info-card__items">
                    <div className="info-card__item">
                      <span>Средняя заполненность:</span>
                      <strong>65%</strong>
                    </div>
                    <div className="info-card__item">
                      <span>Пиковая нагрузка:</span>
                      <strong>90%</strong>
                    </div>
                    <div className="info-card__item">
                      <span>Время мониторинга:</span>
                      <strong>24/7</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Кнопки управления */}
        <div className="monitoring__controls">
          <Button 
            variant="secondary"
            onClick={handleBack}
          >
            ← Назад к карте
          </Button>
          
          <Button 
            variant="primary"
            onClick={handleInfo}
          >
            Подробная информация →
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Monitoring