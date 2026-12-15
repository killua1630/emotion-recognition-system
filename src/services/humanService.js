
import Human from '@vladmandic/human'

const human = new Human({
  backend: 'webgl',

  modelBasePath:
    'https://vladmandic.github.io/human-models/models/',

  face: {
    enabled: true,

    detector: {
      maxDetected: 1
    },

    mesh: {
      enabled: false
    },

    iris: {
      enabled: false
    },

    description: {
      enabled: false
    },

    emotion: {
      enabled: true,
      modelPath: 'affectnet-mobilenet.json'
    }
  },

  body: {
    enabled: false
  },

  hand: {
    enabled: false
  },

  object: {
    enabled: false
  },

  gesture: {
    enabled: false
  },

  segmentation: {
    enabled: false
  }
})

let initializationPromise = null

export async function initializeEmotionModel() {
  if (!initializationPromise) {
    initializationPromise = (async () => {
      await human.load()
      await human.warmup()
    })()
  }

  try {
    await initializationPromise
    return human
  } catch (error) {
    initializationPromise = null
    throw error
  }
}

export async function analyzeExpression(input) {
  const model = await initializeEmotionModel()
  const result = await model.detect(input)

  return result.face?.[0]?.emotion ?? []
}
