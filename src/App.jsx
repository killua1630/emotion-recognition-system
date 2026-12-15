
import { useEffect, useState } from 'react'
import {
  initializeEmotionModel,
  analyzeExpression
} from './services/humanService'
import {
  getAnalysisHistory,
  saveAnalysisHistory,
  clearAnalysisHistory
} from './services/historyService'
import { getEmotionStatistics } from './services/statisticsService'
import './App.css'

function App() {
  const [language, setLanguage] = useState('bg')
  const [theme, setTheme] = useState('light')

  const [modelStatus, setModelStatus] = useState('loading')
  const [selectedImage, setSelectedImage] = useState(null)

  const [analysisStatus, setAnalysisStatus] = useState('idle')
  const [emotionResults, setEmotionResults] = useState([])
  const [analysisError, setAnalysisError] = useState('')

  const [history, setHistory] = useState(() => getAnalysisHistory())

  useEffect(() => {
    let isMounted = true

    initializeEmotionModel()
      .then(() => {
        if (isMounted) {
          setModelStatus('ready')
        }
      })
      .catch((error) => {
        console.error('AI model loading error:', error)

        if (isMounted) {
          setModelStatus('error')
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (!selectedImage) return undefined

    return () => {
      URL.revokeObjectURL(selectedImage)
    }
  }, [selectedImage])

  const translations = {
    bg: {
      title: 'Разпознаване на емоции',
      subtitle: 'Система за анализ на лицеви изражения',
      camera: 'Анализ на снимка',
      uploadPrompt: 'Избери снимка, за да започнеш анализа',
      upload: '📁 Качи снимка',
      changeImage: 'Избери друга снимка',
      analyze: '✨ Анализирай снимката',
      result: 'Резултат от анализа',
      waiting: 'Резултатите ще се появят тук.',
      analyzing: 'AI моделът анализира снимката...',
      noFace: 'Не беше открито лице. Опитай с друга снимка.',
      modelLoading: '⏳ Зареждане на AI модела...',
      modelReady: '✅ AI моделът е зареден успешно!',
      modelError: '❌ Грешка при зареждане на AI модела.',
      analysisError: 'Възникна грешка при анализа.',
      invalidImage: 'Моля, избери валиден файл с изображение.',
      dominant: 'Най-силно разпознато изражение',
      allEmotions: 'Резултати за всички изражения',
      score: 'Оценка на модела',
      theme: 'Смени темата',
      history: 'История на анализите',
      emptyHistory: 'Все още нямаш запазени анализи.',
      clearHistory: 'Изчисти историята',
      historyDate: 'Дата и час',
      statistics: 'Статистики',
      totalAnalyses: 'Анализи в историята',
      mostCommon: 'Най-често изражение',
      averageScore: 'Средна оценка',
      distribution: 'Разпределение на израженията',
      noStatistics: 'Направи първия си анализ, за да се появят статистики.',
      statisticsNote: 'Статистиките се изчисляват въз основа на запазените анализи (до 50 записа).',
      historyNote: 'Показват се последните 5 анализа.'
    },

    en: {
      title: 'Emotion Recognition',
      subtitle: 'Facial Expression Analysis System',
      camera: 'Photo Analysis',
      uploadPrompt: 'Choose a photo to start the analysis',
      upload: '📁 Upload Photo',
      changeImage: 'Choose another photo',
      analyze: '✨ Analyze Photo',
      result: 'Analysis Result',
      waiting: 'Your results will appear here.',
      analyzing: 'The AI model is analyzing the photo...',
      noFace: 'No face was detected. Try another photo.',
      modelLoading: '⏳ Loading AI model...',
      modelReady: '✅ AI model loaded successfully!',
      modelError: '❌ Error loading AI model.',
      analysisError: 'An error occurred during analysis.',
      invalidImage: 'Please select a valid image file.',
      dominant: 'Most prominent detected expression',
      allEmotions: 'Results for all expressions',
      score: 'Model score',
      theme: 'Change Theme',
      history: 'Analysis History',
      emptyHistory: 'You do not have any saved analyses yet.',
      clearHistory: 'Clear History',
      historyDate: 'Date and time',
      statistics: 'Statistics',
      totalAnalyses: 'Analyses in history',
      mostCommon: 'Most common expression',
      averageScore: 'Average score',
      distribution: 'Expression distribution',
      noStatistics: 'Complete your first analysis to see statistics.',
      statisticsNote: 'Statistics are based on saved analyses (up to 50 records).',
      historyNote: 'Showing the latest 5 analyses.'
    }
  }

  const emotionNames = {
    bg: {
      angry: 'Гняв',
      disgust: 'Отвращение',
      fear: 'Страх',
      happy: 'Щастие',
      sad: 'Тъга',
      surprise: 'Изненада',
      neutral: 'Неутрално'
    },

    en: {
      angry: 'Anger',
      disgust: 'Disgust',
      fear: 'Fear',
      happy: 'Happiness',
      sad: 'Sadness',
      surprise: 'Surprise',
      neutral: 'Neutral'
    }
  }

  const emotionEmojis = {
    angry: '😠',
    disgust: '🤢',
    fear: '😨',
    happy: '😄',
    sad: '😢',
    surprise: '😮',
    neutral: '😐'
  }

  const t = translations[language]

  const statistics = getEmotionStatistics(history)

  const panelBackground =
    theme === 'dark' ? '#25213e' : '#ffffff'

  const panelColor =
    theme === 'dark' ? '#f8f6ff' : '#29234d'

  const innerBackground =
    theme === 'dark' ? '#373050' : '#f5f1ff'

  function handleImageChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setAnalysisError(t.invalidImage)
      setAnalysisStatus('error')
      return
    }

    setSelectedImage(URL.createObjectURL(file))
    setEmotionResults([])
    setAnalysisError('')
    setAnalysisStatus('idle')
  }

  async function handleAnalyzeImage() {
    if (!selectedImage || modelStatus !== 'ready') return

    setAnalysisStatus('analyzing')
    setEmotionResults([])
    setAnalysisError('')

    try {
      const image = new Image()

      const imageLoaded = new Promise((resolve, reject) => {
        image.onload = resolve
        image.onerror = () => {
          reject(new Error('The image could not be loaded.'))
        }
      })

      image.src = selectedImage
      await imageLoaded

      const results = await analyzeExpression(image)

      const sortedResults = [...results].sort(
        (a, b) => b.score - a.score
      )

      if (sortedResults.length === 0) {
        setAnalysisStatus('no-face')
        return
      }

      setEmotionResults(sortedResults)
      setAnalysisStatus('done')

      try {
        const updatedHistory = saveAnalysisHistory(sortedResults)
        setHistory(updatedHistory)
      } catch (historyError) {
        console.error('History saving error:', historyError)
      }
    } catch (error) {
      console.error('Image analysis error:', error)
      setAnalysisError(t.analysisError)
      setAnalysisStatus('error')
    }
  }

  function handleClearHistory() {
    const confirmed = window.confirm(
      language === 'bg'
        ? 'Сигурен ли си, че искаш да изтриеш цялата история?'
        : 'Are you sure you want to clear the entire history?'
    )

    if (!confirmed) return

    const cleared = clearAnalysisHistory()

    if (cleared) {
      setHistory([])
    }
  }

  function formatDate(date) {
    return new Date(date).toLocaleString(
      language === 'bg' ? 'bg-BG' : 'en-US',
      {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    )
  }

  const dominantEmotion = emotionResults[0]

  return (
    <main className={`app ${theme}`}>
      <header className="header">
        <h1>{t.title}</h1>

        <div className="header-controls">
          <button
            onClick={() =>
              setLanguage(language === 'bg' ? 'en' : 'bg')
            }
          >
            {language === 'bg' ? '🇬🇧 English' : '🇧🇬 Български'}
          </button>

          <button
            onClick={() =>
              setTheme(theme === 'light' ? 'dark' : 'light')
            }
            aria-label={t.theme}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      <p className="subtitle">{t.subtitle}</p>

      <section className="content">
        <div className="camera-panel">
          <h2>{t.camera}</h2>

          <div className="camera-placeholder">
            {selectedImage ? (
              <img
                src={selectedImage}
                alt="Selected for emotion analysis"
                style={{
                  maxWidth: '90%',
                  maxHeight: '280px',
                  objectFit: 'contain',
                  borderRadius: '14px'
                }}
              />
            ) : (
              <>
                <span>📷</span>
                <p>{t.uploadPrompt}</p>
              </>
            )}
          </div>

          <label
            className="start-button"
            style={{
              display: 'block',
              textAlign: 'center',
              marginBottom: '12px'
            }}
          >
            {selectedImage ? t.changeImage : t.upload}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />
          </label>

          <button
            className="start-button"
            onClick={handleAnalyzeImage}
            disabled={
              !selectedImage ||
              modelStatus !== 'ready' ||
              analysisStatus === 'analyzing'
            }
            style={{
              opacity:
                !selectedImage ||
                modelStatus !== 'ready' ||
                analysisStatus === 'analyzing'
                  ? 0.55
                  : 1,
              cursor:
                !selectedImage ||
                modelStatus !== 'ready' ||
                analysisStatus === 'analyzing'
                  ? 'not-allowed'
                  : 'pointer'
            }}
          >
            {analysisStatus === 'analyzing'
              ? t.analyzing
              : t.analyze}
          </button>
        </div>

        <div className="result-panel">
          <h2>{t.result}</h2>

          <p className="model-status" role="status">
            {modelStatus === 'loading' && t.modelLoading}
            {modelStatus === 'ready' && t.modelReady}
            {modelStatus === 'error' && t.modelError}
          </p>

          {analysisStatus === 'idle' && <p>{t.waiting}</p>}
          {analysisStatus === 'analyzing' && <p>{t.analyzing}</p>}
          {analysisStatus === 'no-face' && <p>{t.noFace}</p>}
          {analysisStatus === 'error' && <p>{analysisError}</p>}

          {analysisStatus === 'done' && dominantEmotion && (
            <div style={{ marginTop: '22px' }}>
              <h3>{t.dominant}</h3>

              <div
                style={{
                  padding: '20px',
                  margin: '15px 0',
                  borderRadius: '16px',
                  background: 'linear-gradient(120deg, #eee5ff, #ffe4f2)',
                  color: '#38235f',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '42px' }}>
                  {emotionEmojis[dominantEmotion.emotion]}
                </div>

                <h2 style={{ margin: '8px 0' }}>
                  {emotionNames[language][dominantEmotion.emotion]}
                </h2>

                <strong>
                  {Math.round(dominantEmotion.score * 100)}%
                </strong>
              </div>

              <h3>{t.allEmotions}</h3>

              {emotionResults.map((item) => (
                <div
                  key={item.emotion}
                  style={{ marginBottom: '13px' }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '5px'
                    }}
                  >
                    <span>
                      {emotionEmojis[item.emotion]}{' '}
                      {emotionNames[language][item.emotion]}
                    </span>

                    <strong>
                      {Math.round(item.score * 100)}%
                    </strong>
                  </div>

                  <div
                    style={{
                      height: '9px',
                      background: '#e9e3f3',
                      borderRadius: '10px',
                      overflow: 'hidden'
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.min(item.score * 100, 100)}%`,
                        height: '100%',
                        background:
                          'linear-gradient(90deg, #7655df, #d65baf)',
                        borderRadius: '10px'
                      }}
                    />
                  </div>
                </div>
              ))}

              <p style={{ marginTop: '18px', fontSize: '12px' }}>
                {t.score}:{' '}
                {language === 'bg'
                  ? 'Оценка на модела за лицевото изражение, а не сигурно доказателство за действителните чувства на човека.'
                  : 'Model score for the facial expression, not proof of the person’s actual feelings.'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Статистически модул */}
      <section
        style={{
          marginTop: '25px',
          padding: '28px',
          borderRadius: '22px',
          background: panelBackground,
          color: panelColor,
          boxShadow: '0 12px 35px #493b8012'
        }}
      >
        <h2 style={{ marginBottom: '22px' }}>
          📊 {t.statistics}
        </h2>

        {statistics.totalAnalyses === 0 ? (
          <p style={{ color: '#9289b5' }}>
            {t.noStatistics}
          </p>
        ) : (
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '16px',
                marginBottom: '26px'
              }}
            >
              <div
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  background: innerBackground
                }}
              >
                <div style={{ fontSize: '27px' }}>📁</div>
                <p style={{ color: '#9289b5', marginTop: '8px' }}>
                  {t.totalAnalyses}
                </p>
                <strong style={{ fontSize: '30px' }}>
                  {statistics.totalAnalyses}
                </strong>
              </div>

              <div
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  background: innerBackground
                }}
              >
                <div style={{ fontSize: '27px' }}>
                  {emotionEmojis[statistics.mostCommonEmotion]}
                </div>
                <p style={{ color: '#9289b5', marginTop: '8px' }}>
                  {t.mostCommon}
                </p>
                <strong style={{ fontSize: '20px' }}>
                  {emotionNames[language][statistics.mostCommonEmotion]}
                </strong>
              </div>

              <div
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  background: innerBackground
                }}
              >
                <div style={{ fontSize: '27px' }}>🎯</div>
                <p style={{ color: '#9289b5', marginTop: '8px' }}>
                  {t.averageScore}
                </p>
                <strong style={{ fontSize: '30px' }}>
                  {Math.round(statistics.averageScore * 100)}%
                </strong>
              </div>
            </div>

            <h3 style={{ marginBottom: '18px' }}>
              {t.distribution}
            </h3>

            {statistics.distribution.map((item) => (
              <div
                key={item.emotion}
                style={{ marginBottom: '18px' }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '10px',
                    marginBottom: '7px'
                  }}
                >
                  <strong>
                    {emotionEmojis[item.emotion]}{' '}
                    {emotionNames[language][item.emotion]}
                  </strong>

                  <span>
                    {item.count} ({item.percentage}%)
                  </span>
                </div>

                <div
                  style={{
                    height: '11px',
                    background: '#e9e3f3',
                    borderRadius: '10px',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      width: `${item.percentage}%`,
                      height: '100%',
                      background:
                        'linear-gradient(90deg, #7655df, #d65baf)',
                      borderRadius: '10px',
                      transition: 'width 0.5s ease'
                    }}
                  />
                </div>
              </div>
            ))}
          </>
        )}

        <p style={{ marginTop: '20px', fontSize: '12px', color: '#9289b5' }}>
          {t.statisticsNote}
        </p>
      </section>

      {/* История на анализите */}
      <section
        style={{
          marginTop: '25px',
          padding: '28px',
          borderRadius: '22px',
          background: panelBackground,
          color: panelColor,
          boxShadow: '0 12px 35px #493b8012'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '15px',
            marginBottom: '20px'
          }}
        >
          <h2>{t.history}</h2>

          {history.length > 0 && (
            <button
              onClick={handleClearHistory}
              style={{
                border: 'none',
                borderRadius: '10px',
                padding: '10px 15px',
                background: '#ffe5eb',
                color: '#a83258',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {t.clearHistory}
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p style={{ color: '#9289b5' }}>
            {t.emptyHistory}
          </p>
        ) : (
          <div style={{ display: 'grid', gap: '12px' }}>
            {history.slice(0, 5).map((record) => (
              <div
                key={record.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  padding: '16px',
                  borderRadius: '14px',
                  background: innerBackground
                }}
              >
                <div>
                  <strong>
                    {emotionEmojis[record.dominantEmotion]}{' '}
                    {emotionNames[language][record.dominantEmotion] ??
                      record.dominantEmotion}
                  </strong>

                  <p
                    style={{
                      marginTop: '5px',
                      fontSize: '13px',
                      color: '#9289b5'
                    }}
                  >
                    {formatDate(record.date)}
                  </p>
                </div>

                <strong>
                  {Math.round(record.dominantScore * 100)}%
                </strong>
              </div>
            ))}
          </div>
        )}

        {history.length > 0 && (
          <p style={{ marginTop: '16px', fontSize: '12px', color: '#9289b5' }}>
            {t.historyNote}
          </p>
        )}
      </section>
    </main>
  )
}

export default App
