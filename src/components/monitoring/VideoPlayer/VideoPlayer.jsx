import React from 'react'

const VideoPlayer = () => {
  return (
    <div className="video-player">
      <div className="video-player__container">
        <div className="video-player__placeholder">
          <div className="video-player__icon">📹</div>
          <div className="video-player__text">
            ВИДЕОНАБЛЮДЕНИЕ АУДИТОРИИ
          </div>
          <div className="video-player__status">
            • Реальное время • Онлайн
          </div>
        </div>
        <div className="video-player__overlay">
          <div className="video-player__timestamp">
            {new Date().toLocaleTimeString()}
          </div>
          <div className="video-player__badge">
            МТУСИ
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoPlayer