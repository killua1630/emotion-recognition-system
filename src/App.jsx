
import { useEffect, useState } from 'react'
import {
  initializeEmotionModel,
  analyzeExpression
} from './services/humanService'
import './App.css'

function App() {
  const [language, setLanguage] = useState('bg')
  const [theme, setTheme] = useState('light')

  const [modelStatus, setModelStatus] = useState('loading')
  const [selectedImage, setSelectedImage] = useState(null)

  const [analysisStatus, setAnalysisStatus] = useState('idle')
  const [emotionResults, setEmotionResults] = useState([])
  const [analysisError, setAnalysisError] = useState('')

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
      dominant: 'Най-силно разпознато изражение',
      allEmotions: 'Резултати за всички изражения',
      score: 'Оценка на модела',
      theme: 'Смени темата'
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
      dominant: 'Most prominent detected expression',
      allEmotions: 'Results for all expressions',
      score: 'Model score',
      theme: 'Change Theme'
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

  function handleImageChange(event) {
    const file = event.target.files?.[0]

    event.target.value = ''

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setAnalysisError('Моля, избери валиден файл с изображение.')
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
    } catch (error) {
      console.error('Image analysis error:', error)
      setAnalysisError(t.analysisError)
      setAnalysisStatus('error')
    }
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

          {analysisStatus === 'idle' && (
            <p>{t.waiting}</p>
          )}

          {analysisStatus === 'analyzing' && (
            <p>{t.analyzing}</p>
          )}

          {analysisStatus === 'no-face' && (
            <p>{t.noFace}</p>
          )}

          {analysisStatus === 'error' && (
            <p>{analysisError}</p>
          )}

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
                {t.score}: {language === 'bg'
                  ? 'Това е оценка на модела за лицевото изражение, а не сигурно доказателство за действителните чувства на човека.'
                  : 'This is the model score for the facial expression, not proof of the person’s actual feelings.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
