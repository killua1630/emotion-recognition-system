
import './HomePage.css'

function HomePage({ onStart, language = 'bg' }) {
  const isBg = language === 'bg'

  const content = {
    bg: {
      badge: 'AI ТЕХНОЛОГИЯ ЗА РАЗПОЗНАВАНЕ',
      title: 'Разбери езика на',
      highlight: 'лицевите изражения.',
      description:
        'Интелигентна система, която анализира лицевите изражения чрез изкуствен интелект и визуализира резултатите в реално време.',
      start: 'Започни анализ',
      secondary: 'Открий възможностите',
      featuresTitle: 'Технология, която вижда повече.',
      featuresDescription:
        'Всичко необходимо за анализ на лицеви изражения на едно място.',
      features: [
        {
          icon: '📷',
          title: 'Анализ на снимки',
          description:
            'Качи изображение и получи анализ на разпознатите лицеви изражения.'
        },
        {
          icon: '🎥',
          title: 'Камера в реално време',
          description:
            'Наблюдавай как AI моделът анализира израженията пред камерата.'
        },
        {
          icon: '📊',
          title: 'История и статистики',
          description:
            'Следи резултатите от предишните анализи и тяхното разпределение.'
        }
      ],
      visualTitle: 'Emotion Recognition AI',
      visualDescription: 'Интелигентен анализ на лицеви изражения',
      ready: 'СИСТЕМАТА Е ГОТОВА',
      footer: 'Създадена с React и изкуствен интелект.',
      note:
        'Резултатите представляват прогнозирани лицеви изражения, а не доказателство за действителните чувства на човека.'
    },
    en: {
      badge: 'AI FACIAL EXPRESSION RECOGNITION',
      title: 'Understand the language of',
      highlight: 'facial expressions.',
      description:
        'An intelligent system that analyzes facial expressions using artificial intelligence and visualizes the results in real time.',
      start: 'Start Analysis',
      secondary: 'Explore Features',
      featuresTitle: 'Technology that sees more.',
      featuresDescription:
        'Everything you need for facial expression analysis in one place.',
      features: [
        {
          icon: '📷',
          title: 'Photo Analysis',
          description:
            'Upload an image and receive an analysis of the detected facial expressions.'
        },
        {
          icon: '🎥',
          title: 'Real-time Camera',
          description:
            'Watch the AI model analyze facial expressions through your camera.'
        },
        {
          icon: '📊',
          title: 'History & Statistics',
          description:
            'Track previous analyses and explore their distribution.'
        }
      ],
      visualTitle: 'Emotion Recognition AI',
      visualDescription: 'Intelligent facial expression analysis',
      ready: 'SYSTEM READY',
      footer: 'Built with React and artificial intelligence.',
      note:
        'Results represent predicted facial expressions, not proof of a person’s actual feelings.'
    }
  }

  const t = content[isBg ? 'bg' : 'en']

  const scrollToFeatures = () => {
    document.getElementById('home-features')?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <main className="home-page">
      <nav className="home-nav">
        <div className="home-logo">
          <div className="home-logo-icon">🧠</div>
          <span>Emotion AI</span>
        </div>

        <span className="home-version">
          AI POWERED SYSTEM
        </span>
      </nav>

      <section className="home-hero">
        <div className="home-badge">
          {t.badge}
        </div>

        <h1>
          {t.title}
          <span className="home-gradient-text">
            {t.highlight}
          </span>
        </h1>

        <p className="home-description">
          {t.description}
        </p>

        <div className="home-actions">
          <button
            className="home-primary-button"
            onClick={onStart}
            type="button"
          >
            {t.start} →
          </button>

          <button
            className="home-secondary-button"
            onClick={scrollToFeatures}
            type="button"
          >
            {t.secondary} ↓
          </button>
        </div>

        <div className="home-visual">
          <div className="home-visual-inner">
            <div className="home-face">
              😊
            </div>

            <div className="home-visual-text">
              <strong>{t.visualTitle}</strong>

              <span>{t.visualDescription}</span>

              <div className="home-live">
                <span className="home-live-dot" />
                {t.ready}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="home-features"
        id="home-features"
      >
        <div className="home-features-heading">
          <h2>{t.featuresTitle}</h2>
          <p>{t.featuresDescription}</p>
        </div>

        <div className="home-feature-grid">
          {t.features.map((feature) => (
            <article
              className="home-feature-card"
              key={feature.title}
            >
              <div className="home-feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="home-footer">
        <p>{t.footer}</p>
        <p>{t.note}</p>
        <p>
          © {new Date().getFullYear()} Emotion AI
        </p>
      </footer>
    </main>
  )
}

export default HomePage
