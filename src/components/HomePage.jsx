import React from 'react'

export default function HomePage({ onStart, language = 'bg' }) {
  const isBg = language === 'bg'

  const content = {
    bg: {
      badge: 'AI ТЕХНОЛОГИЯ ЗА РАЗПОЗНАВАНЕ',
      title: 'Разбери езика на',
      highlight: 'лицевите изражения.',
      description:
        'Интелигентна система, която анализира лицевите изражения чрез изкуствен интелект и ги визуализира в реално време.',
      start: 'Започни анализ',
      secondary: 'Открий възможностите',
      featuresTitle: 'Технология, която вижда повече.',
      featuresDescription: 'Всичко необходимо за анализ на лицеви изражения на едно място.',
      features: [
        {
          icon: '📷',
          title: 'Анализ на снимки',
          description: 'Качи изображение и получи анализ на разпознатите лицеви изражения.'
        },
        {
          icon: '🎥',
          title: 'Камера в реално време',
          description: 'Наблюдавай как AI моделът анализира израженията пред камерата.'
        },
        {
          icon: '📊',
          title: 'История и статистики',
          description: 'Следи резултатите от предишните анализи и тяхното разпределение.'
        }
      ],
      footer: 'Създадена с React и изкуствен интелект.',
      note: 'Резултатите представляват прогнозирани лицеви изражения, а не доказателство за действителните чувства на човека.'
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
      featuresDescription: 'Everything you need for facial expression analysis in one place.',
      features: [
        {
          icon: '📷',
          title: 'Photo Analysis',
          description: 'Upload an image and receive an analysis of the detected facial expressions.'
        },
        {
          icon: '🎥',
          title: 'Real-time Camera',
          description: 'Watch the AI model analyze facial expressions through your camera.'
        },
        {
          icon: '📊',
          title: 'History & Statistics',
          description: 'Track previous analyses and explore their distribution.'
        }
      ],
      footer: 'Built with React and artificial intelligence.',
      note: 'Results represent predicted facial expressions, not proof of a person’s actual feelings.'
    }
  }

  const t = content[isBg ? 'bg' : 'en']

  return (
    <div className="home-page">
      <style>{`
        .home-page {
          min-height: 100vh;
          padding: 35px 7%;
          color: #ffffff;
          background:
            radial-gradient(ellipse at 15% 15%, #7139b955, transparent 38%),
            radial-gradient(ellipse at 85% 30%, #dc4cae30, transparent 35%),
            linear-gradient(135deg, #17132d 0%, #21183d 50%, #17132d 100%);
          overflow: hidden;
          font-family: inherit;
        }

        .home-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1250px;
          margin: 0 auto;
        }

        .home-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 19px;
          font-weight: 800;
          letter-spacing: -0.5px;
        }

        .home-logo-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          background: linear-gradient(135deg, #7955ed, #e05bb6);
          box-shadow: 0 7px 25px #a24de955;
          font-size: 23px;
        }

        .home-version {
          color: #c8b7f5;
          font-size: 12px;
          border: 1px solid #ffffff25;
          padding: 8px 13px;
          border-radius: 30px;
          background: #ffffff08;
        }

        .home-hero {
          max-width: 1100px;
          margin: 105px auto 110px;
          text-align: center;
          animation: homeAppear 0.8s ease both;
        }

        .home-badge {
          display: inline-block;
          padding: 10px 17px;
          border: 1px solid #b68bff55;
          border-radius: 30px;
          color: #d7baff;
          background: #9c64ff17;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .home-hero h1 {
          margin: 30px auto 20px;
          max-width: 950px;
          font-size: clamp(42px, 7vw, 78px);
          line-height: 1.12;
          letter-spacing: -3px;
          font-weight: 850;
        }

        .home-gradient-text {
          display: block;
          background: linear-gradient(90deg, #a88aff, #ed78c7, #ffb1d5);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .home-description {
          max-width: 670px;
          margin: 0 auto;
          color: #c1bad6;
          font-size: 17px;
          line-height: 1.8;
        }

        .home-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-top: 37px;
        }

        .home-primary-button,
        .home-secondary-button {
          border-radius: 13px;
          padding: 16px 27px;
          font-size: 15px;
          font-weight: 750;
          cursor: pointer;
          transition: 0.25s ease;
        }

        .home-primary-button {
          border: none;
          color: white;
          background: linear-gradient(110deg, #7654e8, #d951b4);
          box-shadow: 0 10px 30px #a34ce94c;
        }

        .home-primary-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 35px #a34ce96b;
        }

        .home-secondary-button {
          color: white;
          background: #ffffff0b;
          border: 1px solid #ffffff35;
        }

        .home-secondary-button:hover {
          background: #ffffff18;
          transform: translateY(-3px);
        }

        .home-visual {
          max-width: 780px;
          margin: 65px auto 0;
          padding: 25px;
          border: 1px solid #ffffff20;
          border-radius: 25px;
          background: linear-gradient(145deg, #ffffff12, #ffffff04);
          box-shadow: 0 25px 80px #08061570;
          backdrop-filter: blur(15px);
        }

        .home-visual-inner {
          min-height: 160px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 35px;
          flex-wrap: wrap;
        }

        .home-face {
          width: 105px;
          height: 105px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: linear-gradient(145deg, #805ce9, #df62b9);
          box-shadow: 0 0 45px #a55ce966;
          font-size: 55px;
          animation: homeFloat 3s ease-in-out infinite;
        }

        .home-visual-text {
          text-align: left;
        }

        .home-visual-text strong {
          display: block;
          font-size: 20px;
          margin-bottom: 9px;
        }

        .home-visual-text span {
          color: #c1bad6;
          font-size: 13px;
        }

        .home-live {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-top: 15px;
          padding: 7px 12px;
          border-radius: 20px;
          color: #9af0c1;
          background: #3bd58b18;
          font-size: 11px;
          font-weight: 800;
        }

        .home-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #55e69c;
          box-shadow: 0 0 10px #55e69c;
        }

        .home-features {
          max-width: 1150px;
          margin: 0 auto;
          padding-bottom: 55px;
        }

        .home-features-heading {
          text-align: center;
          margin-bottom: 40px;
        }

        .home-features-heading h2 {
          font-size: clamp(28px, 4vw, 40px);
          margin-bottom: 13px;
        }

        .home-features-heading p {
          color: #bcb3d3;
          font-size: 15px;
        }

        .home-feature-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .home-feature-card {
          padding: 30px 25px;
          border: 1px solid #ffffff18;
          border-radius: 20px;
          background: linear-gradient(145deg, #ffffff10, #ffffff05);
          transition: 0.3s ease;
        }

        .home-feature-card:hover {
          transform: translateY(-7px);
          border-color: #b68bff77;
          background: #ffffff12;
        }

        .home-feature-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          margin-bottom: 22px;
          border-radius: 16px;
          background: linear-gradient(135deg, #7955ed55, #e05bb655);
          font-size: 27px;
        }

        .home-feature-card h3 {
          font-size: 19px;
          margin-bottom: 12px;
        }

        .home-feature-card p {
          color: #bcb3d3;
          font-size: 14px;
          line-height: 1.8;
        }

        .home-footer {
          max-width: 1150px;
          margin: 0 auto;
          padding: 25px 0 10px;
          border-top: 1px solid #ffffff18;
          text-align: center;
          color: #9990b5;
          font-size: 12px;
          line-height: 1.8;
        }

        @keyframes homeAppear {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes homeFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @media (max-width: 750px) {
          .home-page {
            padding: 25px 5%;
          }

          .home-hero {
            margin: 75px auto;
          }

          .home-hero h1 {
            letter-spacing: -1.5px;
          }

          .home-feature-grid {
            grid-template-columns: 1fr;
          }

          .home-visual-inner {
            flex-direction: column;
            gap: 20px;
          }

          .home-visual-text {
            text-align: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .home-page *,
          .home-page *::before,
          .home-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <nav className="home-nav">
        <div className="home-logo">
          <div className="home-logo-icon">🧠</div>
          <span>Emotion AI</span>
        </div>

        <span className="home-version">AI POWERED SYSTEM</span>
      </nav>

      <section className="home-hero">
        <div className="home-badge">{t.badge}</div>

        <h1>
          {t.title}
          <span className="home-gradient-text">{t.highlight}</span>
        </h1>

        <p className="home-description">{t.description}</p>

        <div className="home-actions">
          <button className="home-primary-button" onClick={onStart}>
            {t.start} →
          </button>

          <button
            className="home-secondary-button"
            onClick={() =>
              document.getElementById('home-features')?.scrollIntoView({
                behavior: 'smooth'
              })
            }
          >
            {t.secondary} ↓
          </button>
        </div>

        <div className="home-visual">
          <div className="home-visual-inner">
            <div className="home-face">😊</div>

            <div className="home-visual-text">
              <strong>Emotion Recognition AI</strong>
              <span>
                {isBg
                  ? 'Интелигентен анализ на лицеви изражения'
                  : 'Intelligent facial expression analysis'}
              </span>

              <div className="home-live">
                <span className="home-live-dot" />
                {isBg ? 'СИСТЕМАТА Е ГОТОВА' : 'SYSTEM READY'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-features" id="home-features">
        <div className="home-features-heading">
          <h2>{t.featuresTitle}</h2>
          <p>{t.featuresDescription}</p>
        </div>

        <div className="home-feature-grid">
          {t.features.map((feature) => (
            <article className="home-feature-card" key={feature.title}>
              <div className="home-feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="home-footer">
        <p>{t.footer}</p>
        <p>{t.note}</p>
        <p>© {new Date().getFullYear()} Emotion AI</p>
      </footer>
    </div>
  )
}
