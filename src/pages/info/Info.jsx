import React from 'react'
import TodayOverview from '../../components/analytics/TodayOverview/TodayOverview'
import HistoricalTrends from '../../components/analytics/HistoricalTrends/HistoricalTrends'
import Button from '../../components/ui/Button/Button'
import styles from './Info.module.css';

const Info = ({ onNavigate }) => {
  const handleBackToMap = () => {
    onNavigate('map')
  }

  // Данные аудитории
  const classroomInfo = {
    number: '415',
    building: 'Главный корпус',
    floor: '4 этаж',
    capacity: '30 человек',
    equipment: ['Проектор', 'Компьютеры', 'Интерактивная доска', 'Wi-Fi'],
    status: 'Доступна',
    area: '45 м²',
    type: 'Лекционная'
  }

  return (
    // УБЕРИ ЭТОТ DIV СО СТИЛЯМИ ↓
    <div className="page active" style={{ height: '100vh', overflowY: 'auto', padding: '20px' }}>
      <div className="page-header">
        <h2>ИНФОРМАЦИЯ ОБ АУДИТОРИИ</h2>
        <p>Подробная аналитика и статистика использования</p>
      </div>
      
      <div className="info__container">
        {/* Блок 1: Основная информация об аудитории */}
        <div className="info__main-section">
          <div className="classroom-card">
            <div className="classroom-card__header">
              <h3 className="classroom-card__title">Аудитория {classroomInfo.number}</h3>
              <div className={`classroom-card__status ${classroomInfo.status === 'Доступна' ? 'available' : 'busy'}`}>
                {classroomInfo.status}
              </div>
            </div>
            
            <div className="classroom-card__details">
              <div className="detail-row">
                <span className="detail-label">Здание:</span>
                <span className="detail-value">{classroomInfo.building}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Этаж:</span>
                <span className="detail-value">{classroomInfo.floor}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Вместимость:</span>
                <span className="detail-value">{classroomInfo.capacity}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Площадь:</span>
                <span className="detail-value">{classroomInfo.area}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Тип:</span>
                <span className="detail-value">{classroomInfo.type}</span>
              </div>
            </div>

            <div className="classroom-card__equipment">
              <h4>Оборудование:</h4>
              <div className="equipment-list">
                {classroomInfo.equipment.map((item, index) => (
                  <div key={index} className="equipment-item">
                    <span className="equipment-icon">⚡</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Блок 2: История за сегодня */}
        <div className="info__analytics-section">
          <TodayOverview />
        </div>

        {/* Блок 3: Сравнительная аналитика */}
        <div className="info__analytics-section">
          <HistoricalTrends />
        </div>

        {/* Расписание на сегодня */}
        <div className="info__schedule-section">
          <div className="schedule-card">
            <h3 className="schedule-card__title">📅 Расписание на сегодня</h3>
            <div className="schedule-list">
              <div className="schedule-item">
                <div className="schedule-time">9:00 - 10:30</div>
                <div className="schedule-subject">Введение в программирование</div>
                <div className="schedule-teacher">Проф. Иванов А.С.</div>
              </div>
              <div className="schedule-item">
                <div className="schedule-time">11:00 - 12:30</div>
                <div className="schedule-subject">Базы данных</div>
                <div className="schedule-teacher">Доц. Петрова М.К.</div>
              </div>
              <div className="schedule-item available">
                <div className="schedule-time">13:00 - 14:30</div>
                <div className="schedule-subject">Свободна</div>
                <div className="schedule-teacher">—</div>
              </div>
              <div className="schedule-item">
                <div className="schedule-time">15:00 - 16:30</div>
                <div className="schedule-subject">Веб-разработка</div>
                <div className="schedule-teacher">Ст. преп. Сидоров В.П.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Кнопка возврата */}
        <div className="info__controls">
          <Button 
            variant="primary"
            onClick={handleBackToMap}
          >
            ← Вернуться к карте
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Info