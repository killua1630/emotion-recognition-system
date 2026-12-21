
import './EmotionResults.css'

function EmotionResults({ results, language, emotionNames, emotionEmojis, t }) {
  if (!results || results.length === 0) return null

  return (
    <div className="emotion-results">
      <h3>{t.dominant}</h3>

      <div className="dominant-emotion">
        <div className="dominant-emoji">
          {emotionEmojis[results[0].emotion]}
        </div>

        <h2>{emotionNames[language][results[0].emotion]}</h2>

        <strong>{Math.round(results[0].score * 100)}%</strong>
      </div>

      <h3>{t.allEmotions}</h3>

      <div className="emotion-list">
        {results.map((item) => (
          <div className="emotion-item" key={item.emotion}>
            <div className="emotion-item-header">
              <span>
                {emotionEmojis[item.emotion]}{" "}
                {emotionNames[language][item.emotion]}
              </span>

              <strong>{Math.round(item.score * 100)}%</strong>
            </div>

            <div className="emotion-progress">
              <div
                className="emotion-progress-fill"
                style={{
                  width: `${Math.min(item.score * 100, 100)}%`
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="emotion-disclaimer">
        {t.score}:{" "}
        {language === 'bg'
          ? 'Оценка на модела за лицевото изражение, а не сигурно доказателство за действителните чувства на човека.'
          : "Model score for the facial expression, not proof of the person's actual feelings."}
      </p>
    </div>
  )
}

export default EmotionResults
