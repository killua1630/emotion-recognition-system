import { getEmotionStatistics } from '../services/statisticsService'

function StatisticsPanel({ history, language, theme, t, emotionNames, emotionEmojis }) {
  const statistics = getEmotionStatistics(history)

  const panelBackground = theme === 'dark' ? '#25213e' : '#ffffff'
  const panelColor = theme === 'dark' ? '#f8f6ff' : '#29234d'
  const innerBackground = theme === 'dark' ? '#373050' : '#f5f1ff'

  return (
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
  )
}

export default StatisticsPanel
