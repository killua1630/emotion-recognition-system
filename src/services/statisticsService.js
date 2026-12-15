
const EMOTIONS = [
  'angry',
  'disgust',
  'fear',
  'happy',
  'sad',
  'surprise',
  'neutral'
]

export function getEmotionStatistics(history) {
  const records = Array.isArray(history) ? history : []

  const validRecords = records.filter(
    (record) =>
      record &&
      EMOTIONS.includes(record.dominantEmotion)
  )

  const emotionCounts = Object.fromEntries(
    EMOTIONS.map((emotion) => [emotion, 0])
  )

  validRecords.forEach((record) => {
    emotionCounts[record.dominantEmotion] += 1
  })

  const totalAnalyses = validRecords.length

  const sortedEmotions = Object.entries(emotionCounts)
    .map(([emotion, count]) => ({
      emotion,
      count,
      percentage:
        totalAnalyses > 0
          ? Math.round((count / totalAnalyses) * 100)
          : 0
    }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count)

  const averageScore =
    totalAnalyses > 0
      ? validRecords.reduce(
          (sum, record) => {
            const score = Number(record.dominantScore)

            return sum + (
              Number.isFinite(score) ? score : 0
            )
          },
          0
        ) / totalAnalyses
      : 0

  return {
    totalAnalyses,
    mostCommonEmotion: sortedEmotions[0]?.emotion ?? null,
    mostCommonCount: sortedEmotions[0]?.count ?? 0,
    averageScore,
    distribution: sortedEmotions
  }
}
