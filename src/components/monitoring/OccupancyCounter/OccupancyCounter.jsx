import React, { useState, useEffect } from 'react'
import ProgressBar from '../../ui/ProgressBar/ProgressBar'

const OccupancyCounter = () => {
  const [occupancy, setOccupancy] = useState(0)
  const [capacity] = useState(30) // Вместимость аудитории

  // Имитация "живых" данных
  useEffect(() => {
    const interval = setInterval(() => {
      // Случайное число от 0 до capacity
      const randomOccupancy = Math.floor(Math.random() * (capacity + 1))
      setOccupancy(randomOccupancy)
    }, 3000) // Обновление каждые 3 секунды

    return () => clearInterval(interval)
  }, [capacity])

  // Определяем цвет индикатора
  const getOccupancyColor = () => {
    const percentage = (occupancy / capacity) * 100
    if (percentage < 50) return '#00ff00' // Зелёный
    if (percentage < 80) return '#ffff00' // Жёлтый
    return '#ff0000' // Красный
  }

  const getOccupancyStatus = () => {
    const percentage = (occupancy / capacity) * 100
    if (percentage < 30) return 'Свободно'
    if (percentage < 70) return 'Умеренная загрузка'
    return 'Заполнено'
  }

  return (
    <div className="occupancy-counter">
      <div className="occupancy-counter__header">
        <div className="occupancy-counter__icon">👥</div>
        <div className="occupancy-counter__title">ЛЮДЕЙ В АУДИТОРИИ</div>
      </div>
      
      <div className="occupancy-counter__main">
        <div className="occupancy-counter__number" style={{ color: getOccupancyColor() }}>
          {occupancy}
        </div>
        <div className="occupancy-counter__label">из {capacity}</div>
      </div>

      <ProgressBar 
  percentage={(occupancy / capacity) * 100}
  color={getOccupancyColor()}
  height={8}
/>

      <div className="occupancy-counter__status" style={{ color: getOccupancyColor() }}>
        {getOccupancyStatus()}
      </div>

      <div className="occupancy-counter__details">
        <div className="occupancy-counter__detail">
          <span>Заполненность:</span>
          <strong>{Math.round((occupancy / capacity) * 100)}%</strong>
        </div>
        <div className="occupancy-counter__detail">
          <span>Свободно:</span>
          <strong>{capacity - occupancy} мест</strong>
        </div>
      </div>
    </div>
  )
}

export default OccupancyCounter