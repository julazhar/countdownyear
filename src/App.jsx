import { useState, useEffect } from 'react'
import './index.css'

function App() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  function calculateTimeLeft() {
    const now = new Date()
    const currentYear = now.getFullYear()
    const nextYear = currentYear + 1
    const targetDate = new Date(`January 1, ${nextYear} 00:00:00`)
    const difference = targetDate - now

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Generate stars for background
  const stars = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 2 + 1}px`,
    duration: `${Math.random() * 3 + 2}s`
  }))

  return (
    <div className="app-container">
      <div className="cosmic-bg">
        {stars.map(star => (
          <div 
            key={star.id} 
            className="star" 
            style={{ 
              top: star.top, 
              left: star.left, 
              width: star.size, 
              height: star.size,
              '--duration': star.duration 
            }}
          />
        ))}
      </div>

      <div className="glass-card">
        <h1>Year Countdown</h1>
        
        <div className="countdown-grid">
          <div className="time-unit">
            <span className="time-value">{timeLeft.days}</span>
            <span className="time-label">Days</span>
          </div>
          <div className="time-unit">
            <span className="time-value">{timeLeft.hours.toString().padStart(2, '0')}</span>
            <span className="time-label">Hours</span>
          </div>
          <div className="time-unit">
            <span className="time-value">{timeLeft.minutes.toString().padStart(2, '0')}</span>
            <span className="time-label">Mins</span>
          </div>
          <div className="time-unit">
            <span className="time-value">{timeLeft.seconds.toString().padStart(2, '0')}</span>
            <span className="time-label">Secs</span>
          </div>
        </div>

        <div className="footer">
          Until {new Date().getFullYear() + 1} begins
        </div>
      </div>
    </div>
  )
}

export default App
