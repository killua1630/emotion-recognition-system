import { useEffect, useRef, useState } from 'react'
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
  const [analysisMode, setAnalysisMode] = useState('photo')

  const [selectedImage, setSelectedImage] = useState(null)
  const [analysisStatus, setAnalysisStatus] = useState('idle')
  const [emotionResults, setEmotionResults] = useState([])
  const [analysisError, setAnalysisError] = useState('')

  const [cameraActive, setCameraActive] = useState(false)
  const [cameraStatus, setCameraStatus] = useState('idle')
  const [cameraResults, setCameraResults] = useState([])
  const [cameraError, setCameraError] = useState('')

  const [history, setHistory] = useState(() => getAnalysisHistory())

  const videoRef = useRef(null)
  const cameraStreamRef = useRef(null)
  const analysisInProgressRef = useRef(false)
  const latestCameraResultsRef = useRef([])
  const cameraIntervalRef = useRef(null)
  const cameraSessionRef = useRef(0)

  useEffect(() => {
    let isMounted = true

    initializeEmotionModel()
      .then(() => {
        if (isMounted) setModelStatus('ready')
      })
      .catch((error) => {
        console.error('AI model loading error:', error)
        if (isMounted) setModelStatus('error')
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
      photoMode: 'Анализ на снимка',
      cameraMode: 'Камера в реално време',
      uploadPrompt: 'Избери снимка, за да започнеш анализа',
      upload: '📁 Качи снимка',
      changeImage: 'Избери друга снимка',
      analyze: '✨ Анализирай снимката',
      result: 'Резултат от анализа',
      waiting: 'Резултатите ще се появят тук.',
      analyzing: 'AI моделът анализира...',
      noFace: 'Не беше открито лице. Опитай отново.',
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
      statistics: 'Статистики',
      totalAnalyses: 'Анализи в историята',
      mostCommon: 'Най-често изражение',
      averageScore: 'Средна оценка',
      distribution: 'Разпределение на израженията',
      noStatistics: 'Направи първия си анализ, за да се появят статистики.',
      statisticsNote: 'Статистиките се изчисляват въз основа на запазените анализи (до 50 записа).',
      historyNote: 'Показват се последните 5 анализа.',
      startCamera: '▶ Стартирай камерата',
      stopCamera: '■ Спри камерата',
      cameraStarting: 'Стартиране на камерата...',
      cameraWaiting: 'Постави лицето си пред камерата.',
      cameraAnalyzing: 'AI моделът анализира видео потока...',
      cameraError: 'Камерата не може да бъде стартирана.',
      cameraPermission: 'Разреши достъп до камерата от настройките на браузъра.',
      cameraUnavailable: 'Не е открита камера или тя се използва от друго приложение.',
      live: 'LIVE ANALYSIS',
      liveNote: 'Резултатът се обновява автоматично на всеки няколко момента.',
      cameraNoFace: 'Не е открито лице. Погледни към камерата.',
      savedSession: 'Резултатът от камерата беше добавен в историята.'
    },

    en: {
      title: 'Emotion Recognition',
      subtitle: 'Facial Expression Analysis System',
      photoMode: 'Photo Analysis',
      cameraMode: 'Real-time Camera',
      uploadPrompt: 'Choose a photo to start the analysis',
      upload: '📁 Upload Photo',
      changeImage: 'Choose another photo',
      analyze: '✨ Analyze Photo',
      result: 'Analysis Result',
      waiting: 'Your results will appear here.',
      analyzing: 'The AI model is analyzing...',
      noFace: 'No face was detected. Try again.',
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
      statistics: 'Statistics',
      totalAnalyses: 'Analyses in history',
      mostCommon: 'Most common expression',
      averageScore: 'Average score',
      distribution: 'Expression distribution',
      noStatistics: 'Complete your first analysis to see statistics.',
      statisticsNote: 'Statistics are based on saved analyses (up to 50 records).',
      historyNote: 'Showing the latest 5 analyses.',
      startCamera: '▶ Start Camera',
      stopCamera: '■ Stop Camera',
      cameraStarting: 'Starting camera...',
      cameraWaiting: 'Position your face in front of the camera.',
      cameraAnalyzing: 'The AI model is analyzing the video stream...',
      cameraError: 'The camera could not be started.',
      cameraPermission: 'Allow camera access in your browser settings.',
      cameraUnavailable: 'No camera was found or it is being used by another application.',
      live: 'LIVE ANALYSIS',
      liveNote: 'The result updates automatically every few moments.',
      cameraNoFace: 'No face detected. Look towards the camera.',
      savedSession: 'The camera result was added to history.'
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

  const panelBackground = theme === 'dark' ? '#25213e' : '#ffffff'
  const panelColor = theme === 'dark' ? '#f8f6ff' : '#29234d'
  const innerBackground = theme === 'dark' ? '#373050' : '#f5f1ff'

  function sortResults(results) {
    return [...results].sort((a, b) => b.score - a.score)
  }

  function updateHistory(results) {
    if (!results || results.length === 0) return

    try {
      const updatedHistory = saveAnalysisHistory(results)
      setHistory(updatedHistory)
    } catch (error) {
      console.error('History saving error:', error)
    }
  }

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
        image.onerror = () => reject(new Error('The image could not be loaded.'))
      })

      image.src = selectedImage
      await imageLoaded

      const results = sortResults(await analyzeExpression(image))

      if (results.length === 0) {
        setAnalysisStatus('no-face')
        return
      }

      setEmotionResults(results)
      setAnalysisStatus('done')
      updateHistory(results)
    } catch (error) {
      console.error('Image analysis error:', error)
      setAnalysisError(t.analysisError)
      setAnalysisStatus('error')
    }
  }

  function stopCameraTracks() {
    // Invalidate every asynchronous operation started by the previous session.
    cameraSessionRef.current += 1

    if (cameraIntervalRef.current) {
      clearInterval(cameraIntervalRef.current)
      cameraIntervalRef.current = null
    }

    const stream = cameraStreamRef.current
    cameraStreamRef.current = null

    if (stream) {
      stream.getTracks().forEach((track) => {
        track.onended = null
        track.stop()
      })
    }

    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.srcObject = null
    }
  }

  function handleStopCamera() {
    const lastResults = latestCameraResultsRef.current

    stopCameraTracks()
    setCameraActive(false)
    setCameraStatus('idle')
    setCameraError('')
    setCameraResults([])
    latestCameraResultsRef.current = []

    if (lastResults.length > 0) {
      updateHistory(lastResults)
    }
  }

  async function handleStartCamera() {
    if (modelStatus !== 'ready' || cameraActive || cameraStatus === 'starting') return

    // This identifier lets us detect if the user stopped/switched modes
    // while the browser was still requesting camera permission.
    const sessionId = ++cameraSessionRef.current

    setCameraError('')
    setCameraResults([])
    latestCameraResultsRef.current = []
    setCameraStatus('starting')

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError(t.cameraError)
      setCameraStatus('error')
      return
    }

    let stream = null

    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 }
        },
        audio: false
      })

      // The request may have completed after the user cancelled it.
      if (sessionId !== cameraSessionRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }

      cameraStreamRef.current = stream

      const video = videoRef.current
      if (!video) {
        stream.getTracks().forEach((track) => track.stop())
        cameraStreamRef.current = null
        setCameraStatus('error')
        setCameraError(t.cameraError)
        return
      }

      video.srcObject = stream
      await video.play()

      // The session could have been cancelled while video.play() was pending.
      if (sessionId !== cameraSessionRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        if (cameraStreamRef.current === stream) cameraStreamRef.current = null
        video.pause()
        video.srcObject = null
        return
      }

      stream.getVideoTracks().forEach((track) => {
        track.onended = () => {
          if (sessionId !== cameraSessionRef.current) return

          const lastResults = latestCameraResultsRef.current
          stopCameraTracks()
          setCameraActive(false)
          setCameraStatus('error')
          setCameraError(t.cameraUnavailable)
          setCameraResults([])
          latestCameraResultsRef.current = []

          if (lastResults.length > 0) updateHistory(lastResults)
        }
      })

      setCameraActive(true)
      setCameraStatus('running')
    } catch (error) {
      // Ignore errors from a session that has already been stopped.
      if (sessionId !== cameraSessionRef.current) {
        if (stream) stream.getTracks().forEach((track) => track.stop())
        return
      }

      console.error('Camera error:', error)

      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        setCameraError(t.cameraPermission)
      } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
        setCameraError(t.cameraUnavailable)
      } else {
        setCameraError(t.cameraError)
      }

      stopCameraTracks()
      setCameraActive(false)
      setCameraStatus('error')
    }
  }

  useEffect(() => {
    if (!cameraActive || !videoRef.current) return undefined

    const sessionId = cameraSessionRef.current

    cameraIntervalRef.current = setInterval(async () => {
      const video = videoRef.current

      if (
        sessionId !== cameraSessionRef.current ||
        !video ||
        video.readyState < 2 ||
        analysisInProgressRef.current
      ) {
        return
      }

      analysisInProgressRef.current = true

      try {
        const results = sortResults(await analyzeExpression(video))

        // Never allow a late result from an old session to update the UI.
        if (sessionId !== cameraSessionRef.current) return

        if (results.length === 0) {
          setCameraResults([])
          setCameraStatus('no-face')
          latestCameraResultsRef.current = []
        } else {
          setCameraResults(results)
          setCameraStatus('running')
          latestCameraResultsRef.current = results
        }
      } catch (error) {
        if (sessionId !== cameraSessionRef.current) return

        console.error('Live analysis error:', error)
        setCameraError(t.analysisError)
        setCameraStatus('error')

        // Stop the stream after a fatal analysis error instead of retrying
        // the same failing operation every 700 milliseconds.
        stopCameraTracks()
        setCameraActive(false)
      } finally {
        analysisInProgressRef.current = false
      }
    }, 700)

    return () => {
      if (cameraIntervalRef.current) {
        clearInterval(cameraIntervalRef.current)
        cameraIntervalRef.current = null
      }
    }
  }, [cameraActive])

  useEffect(() => {
    return () => {
      stopCameraTracks()
    }
  }, [])

  function switchToPhotoMode() {
    if (cameraActive || cameraStatus === 'starting' || cameraStreamRef.current) {
      handleStopCamera()
    } else {
      stopCameraTracks()
      setCameraStatus('idle')
      setCameraError('')
      setCameraResults([])
      latestCameraResultsRef.current = []
    }

    setAnalysisMode('photo')
  }

  function switchToCameraMode() {
    setEmotionResults([])
    setAnalysisError('')
    setAnalysisStatus('idle')
    setCameraError('')
    setCameraResults([])
    latestCameraResultsRef.current = []
    setCameraStatus('idle')
    setAnalysisMode('camera')
  }

  function handleClearHistory() {
    const confirmed = window.confirm(
      language === 'bg'
        ? 'Сигурен ли си, че искаш да изтриеш цялата история?'
        : 'Are you sure you want to clear the entire history?'
    )

    if (!confirmed) return

    const cleared = clearAnalysisHistory()

    if (cleared) setHistory([])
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

  function renderEmotionResults(results) {
    if (!results || results.length === 0) return null

    return (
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
            {emotionEmojis[results[0].emotion]}
          </div>

          <h2 style={{ margin: '8px 0' }}>
            {emotionNames[language][results[0].emotion]}
          </h2>

          <strong>{Math.round(results[0].score * 100)}%</strong>
        </div>

        <h3>{t.allEmotions}</h3>

        {results.map((item) => (
          <div key={item.emotion} style={{ marginBottom: '13px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '5px'
              }}
            >
              <span>
                {emotionEmojis[item.emotion]} {emotionNames[language][item.emotion]}
              </span>

              <strong>{Math.round(item.score * 100)}%</strong>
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
                  background: 'linear-gradient(90deg, #7655df, #d65baf)',
                  borderRadius: '10px',
                  transition: 'width 0.3s ease'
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
    )
  }

  return (
    <main className={`app ${theme}`}>
      <header className="header">
        <h1>{t.title}</h1>

        <div className="header-controls">
          <button
            onClick={() => setLanguage(language === 'bg' ? 'en' : 'bg')}
          >
            {language === 'bg' ? '🇬🇧 English' : '🇧🇬 Български'}
          </button>

          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={t.theme}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      <p className="subtitle">{t.subtitle}</p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          margin: '25px 0'
        }}
      >
        <button
          className="start-button"
          onClick={switchToPhotoMode}
          style={{
            opacity: analysisMode === 'photo' ? 1 : 0.65
          }}
        >
          📷 {t.photoMode}
        </button>

        <button
          className="start-button"
          onClick={switchToCameraMode}
          style={{
            opacity: analysisMode === 'camera' ? 1 : 0.65
          }}
        >
          🎥 {t.cameraMode}
        </button>
      </div>

      <section className="content">
        <div className="camera-panel">
          <h2>
            {analysisMode === 'photo' ? t.photoMode : t.cameraMode}
          </h2>

          <div className="camera-placeholder">
            {analysisMode === 'photo' ? (
              selectedImage ? (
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
              )
            ) : (
              <div style={{ width: '100%' }}>
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  style={{
                    display: cameraActive ? 'block' : 'none',
                    width: '100%',
                    maxHeight: '360px',
                    objectFit: 'cover',
                    borderRadius: '14px',
                    transform: 'scaleX(-1)'
                  }}
                />

                {!cameraActive && (
                  <div style={{ padding: '35px 10px' }}>
                    <div style={{ fontSize: '55px' }}>🎥</div>
                    <p>{t.cameraWaiting}</p>
                  </div>
                )}

                {cameraActive && (
                  <div
                    style={{
                      display: 'inline-block',
                      marginTop: '12px',
                      padding: '7px 13px',
                      borderRadius: '20px',
                      background: '#ffe5eb',
                      color: '#b32655',
                      fontWeight: '700',
                      fontSize: '12px'
                    }}
                  >
                    ● {t.live}
                  </div>
                )}
              </div>
            )}
          </div>

          {analysisMode === 'photo' ? (
            <>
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
                      : 1
                }}
              >
                {analysisStatus === 'analyzing' ? t.analyzing : t.analyze}
              </button>
            </>
          ) : (
            <>
              {!cameraActive ? (
                <button
                  className="start-button"
                  onClick={cameraStatus === 'starting' ? handleStopCamera : handleStartCamera}
                  disabled={modelStatus !== 'ready' && cameraStatus !== 'starting'}
                  style={{
                    opacity: modelStatus !== 'ready' && cameraStatus !== 'starting'
                      ? 0.55
                      : 1,
                    background: cameraStatus === 'starting' ? '#d94b70' : undefined
                  }}
                >
                  {cameraStatus === 'starting' ? t.stopCamera : t.startCamera}
                </button>
              ) : (
                <button
                  className="start-button"
                  onClick={handleStopCamera}
                  style={{ background: '#d94b70' }}
                >
                  {t.stopCamera}
                </button>
              )}

              <p style={{ fontSize: '12px', marginTop: '12px', opacity: 0.75 }}>
                {t.liveNote}
              </p>

              {cameraError && (
                <p role="alert" style={{ color: '#d94b70', marginTop: '12px' }}>
                  {cameraError}
                </p>
              )}
            </>
          )}
        </div>

        <div className="result-panel">
          <h2>{t.result}</h2>

          <p className="model-status" role="status">
            {modelStatus === 'loading' && t.modelLoading}
            {modelStatus === 'ready' && t.modelReady}
            {modelStatus === 'error' && t.modelError}
          </p>

          {analysisMode === 'photo' ? (
            <>
              {analysisStatus === 'idle' && <p>{t.waiting}</p>}
              {analysisStatus === 'analyzing' && <p>{t.analyzing}</p>}
              {analysisStatus === 'no-face' && <p>{t.noFace}</p>}
              {analysisStatus === 'error' && <p>{analysisError}</p>}
              {analysisStatus === 'done' && renderEmotionResults(emotionResults)}
            </>
          ) : (
            <>
              {!cameraActive && !cameraError && <p>{t.cameraWaiting}</p>}
              {cameraStatus === 'starting' && <p>{t.cameraStarting}</p>}
              {cameraStatus === 'running' && cameraResults.length === 0 && (
                <p>{t.cameraAnalyzing}</p>
              )}
              {cameraStatus === 'no-face' && <p>{t.cameraNoFace}</p>}
              {cameraStatus === 'error' && <p>{cameraError || t.analysisError}</p>}
              {cameraResults.length > 0 && renderEmotionResults(cameraResults)}
            </>
          )}
        </div>
      </section>

      {/* Statistics */}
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
        <h2 style={{ marginBottom: '22px' }}>📊 {t.statistics}</h2>

        {statistics.totalAnalyses === 0 ? (
          <p style={{ color: '#9289b5' }}>{t.noStatistics}</p>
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
              <div style={{ padding: '22px', borderRadius: '16px', background: innerBackground }}>
                <div style={{ fontSize: '27px' }}>📁</div>
                <p style={{ color: '#9289b5', marginTop: '8px' }}>{t.totalAnalyses}</p>
                <strong style={{ fontSize: '30px' }}>{statistics.totalAnalyses}</strong>
              </div>

              <div style={{ padding: '22px', borderRadius: '16px', background: innerBackground }}>
                <div style={{ fontSize: '27px' }}>
                  {emotionEmojis[statistics.mostCommonEmotion]}
                </div>
                <p style={{ color: '#9289b5', marginTop: '8px' }}>{t.mostCommon}</p>
                <strong style={{ fontSize: '20px' }}>
                  {emotionNames[language][statistics.mostCommonEmotion]}
                </strong>
              </div>

              <div style={{ padding: '22px', borderRadius: '16px', background: innerBackground }}>
                <div style={{ fontSize: '27px' }}>🎯</div>
                <p style={{ color: '#9289b5', marginTop: '8px' }}>{t.averageScore}</p>
                <strong style={{ fontSize: '30px' }}>
                  {Math.round(statistics.averageScore * 100)}%
                </strong>
              </div>
            </div>

            <h3 style={{ marginBottom: '18px' }}>{t.distribution}</h3>

            {statistics.distribution.map((item) => (
              <div key={item.emotion} style={{ marginBottom: '18px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '10px',
                    marginBottom: '7px'
                  }}
                >
                  <strong>
                    {emotionEmojis[item.emotion]} {emotionNames[language][item.emotion]}
                  </strong>
                  <span>{item.count} ({item.percentage}%)</span>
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
                      background: 'linear-gradient(90deg, #7655df, #d65baf)',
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

      {/* Analysis History */}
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
          <p style={{ color: '#9289b5' }}>{t.emptyHistory}</p>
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

                  <p style={{ marginTop: '5px', fontSize: '13px', color: '#9289b5' }}>
                    {formatDate(record.date)}
                  </p>
                </div>

                <strong>{Math.round(record.dominantScore * 100)}%</strong>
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