
import { useState } from 'react'
import './App.css'

function App() {
  const [language, setLanguage] = useState('bg')
  const [theme, setTheme] = useState('light')

  const translations = {
    bg: {
      title: 'Разпознаване на емоции',
      subtitle: 'Система за анализ на лицеви изражения',
      camera: 'Камера',
      start: 'Стартирай камерата',
      stop: 'Изключи камерата',
      result: 'Резултат от анализа',
      waiting: 'Очаква се засичане на лице...',
      theme: 'Смени темата'
    },
    en: {
      title: 'Emotion Recognition',
      subtitle: 'Facial Expression Analysis System',
      camera: 'Camera',
      start: 'Start Camera',
      stop: 'Stop Camera',
      result: 'Analysis Result',
      waiting: 'Waiting for face detection...',
      theme: 'Change Theme'
    }
  }

  const t = translations[language]

  return (
    <main className={`app ${theme}`}>
      <header className="header">
        <h1>{t.title}</h1>

        <div className="header-controls">
          <button onClick={() => setLanguage(language === 'bg' ? 'en' : 'bg')}>
            {language === 'bg' ? '🇬🇧 English' : '🇧🇬 Български'}
          </button>

          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      <p className="subtitle">{t.subtitle}</p>

      <section className="content">
        <div className="camera-panel">
          <h2>{t.camera}</h2>

          <div className="camera-placeholder">
            <span>📷</span>
            <p>{t.waiting}</p>
          </div>

          <button className="start-button">
            {t.start}
          </button>
        </div>

        <div className="result-panel">
          <h2>{t.result}</h2>
          <p>{t.waiting}</p>
        </div>
      </section>
    </main>
  )
}

export default App
