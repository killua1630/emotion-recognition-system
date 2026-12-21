import './HistoryPanel.css'

function HistoryPanel({
  history,
  language,
  emotionNames,
  emotionEmojis,
  t,
  onClearHistory
}) {
  const formatDate = (date) => {
    return new Date(date).toLocaleString(
      language === 'bg' ? 'bg-BG' : 'en-US',
      {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    )
  }

  return (
    <section className="history-panel">
      <div className="history-header">
        <h2>🕘 {t.history}</h2>

        {history.length > 0 && (
          <button type="button" onClick={onClearHistory}>
            {t.clearHistory}
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="history-empty">{t.emptyHistory}</p>
      ) : (
        <div className="history-list">
          {history.slice(0, 5).map((record) => (
            <article className="history-item" key={record.id}>
              <div className="history-item-icon">
                {emotionEmojis[record.dominantEmotion]}
              </div>

              <div className="history-item-info">
                <strong>
                  {emotionNames[language][record.dominantEmotion]}
                </strong>

                <span>{formatDate(record.date)}</span>
              </div>

              <strong className="history-item-score">
                {Math.round(record.dominantScore * 100)}%
              </strong>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default HistoryPanel
