
const HISTORY_KEY = 'emotion-recognition-history'
const MAX_HISTORY_ITEMS = 50

export function getAnalysisHistory() {
  try {
    const savedHistory = localStorage.getItem(HISTORY_KEY)

    if (!savedHistory) {
      return []
    }

    const parsedHistory = JSON.parse(savedHistory)

    return Array.isArray(parsedHistory) ? parsedHistory : []
  } catch (error) {
    console.error('Error loading analysis history:', error)
    return []
  }
}

export function saveAnalysisHistory(emotions) {
  if (!Array.isArray(emotions) || emotions.length === 0) {
    return getAnalysisHistory()
  }

  const sortedEmotions = [...emotions].sort(
    (a, b) => b.score - a.score
  )

  const newRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date: new Date().toISOString(),

    dominantEmotion: sortedEmotions[0].emotion,
    dominantScore: sortedEmotions[0].score,

    emotions: sortedEmotions.map((item) => ({
      emotion: item.emotion,
      score: item.score
    }))
  }

  try {
    const currentHistory = getAnalysisHistory()

    const updatedHistory = [
      newRecord,
      ...currentHistory
    ].slice(0, MAX_HISTORY_ITEMS)

    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(updatedHistory)
    )

    return updatedHistory
  } catch (error) {
    console.error('Error saving analysis history:', error)
    throw new Error('Analysis history could not be saved.')
  }
}

export function clearAnalysisHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY)
    return true
  } catch (error) {
    console.error('Error clearing analysis history:', error)
    return false
  }
}
