import { useState } from 'react'
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react'
import englishLessons from './englishLessons'
import './english-resource.css'

export default function EnglishResourcePage({ resource = 'library', navigate, canManageResources = false }) {
  const [dayIndex, setDayIndex] = useState(0)
  const lesson = englishLessons[dayIndex]
  const moveDay = offset => {
    setDayIndex(current => Math.max(0, Math.min(englishLessons.length - 1, current + offset)))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (resource === 'library') {
    return (
      <div className="content english-resource-page">
        <button className="back-library" onClick={() => navigate('library')}><ArrowLeft size={16} /> All subjects</button>
        <PageHeading eyebrow="ENGLISH · LEARNING MATERIALS" title="Textbooks and other resources" text="Choose a resource to start learning English." />
        <section className="english-resource-section">
          <h2><BookOpen size={19} /> Textbooks</h2>
          <article className="english-resource-card english-resource-unavailable">
            <div className="english-resource-icon"><BookOpen size={22} /></div>
            <div><h3>English textbook</h3><p>The textbook file will be added here when it is available.</p></div>
            <span className="english-resource-badge">COMING LATER</span>
          </article>
        </section>
        <section className="english-resource-section">
          <h2><GraduationCap size={19} /> Other resources</h2>
          <button className="english-resource-card english-resource-link" onClick={() => navigate('english-faster')}>
            <div className="english-resource-icon"><GraduationCap size={22} /></div>
            <div><h3>Faster English</h3><p>Explore 25 day-wise grammar lessons with original examples and practice answers.</p></div>
            <ChevronRight className="english-resource-chevron" size={20} />
          </button>
          <article className="english-resource-card english-resource-unavailable">
            <div className="english-resource-icon"><BookOpen size={22} /></div>
            <div><h3>More resources</h3><p>Additional English learning materials can be added later.</p></div>
            <span className="english-resource-badge">COMING LATER</span>
          </article>
        </section>
        <button className="secondary english-subject-resources" onClick={() => navigate('resources')}>
          <BookOpen size={16} /> Browse English subject resources
        </button>
      </div>
    )
  }

  return (
    <div className="content english-resource-page">
      <button className="back-library" onClick={() => navigate('english-resources')}><ArrowLeft size={16} /> All English resources</button>
      <PageHeading eyebrow="ENGLISH · FASTER ENGLISH" title="Day-wise grammar guide" text="Original explanations, examples, and practice to help you learn one concept at a time." />
      <button className="secondary english-document-open" onClick={() => navigate('english-faster-document')}>
        <BookOpen size={16} /> View original Faster.docx
      </button>
      {canManageResources && <button className="secondary english-document-open" onClick={() => navigate('resources')}>
        <BookOpen size={16} /> Manage Faster English document
      </button>}
      <div className="english-day-picker" aria-label="Choose a lesson day">
        {englishLessons.map((item, index) => (
          <button
            type="button"
            className={index === dayIndex ? 'active' : ''}
            key={item.title}
            aria-current={index === dayIndex ? 'step' : undefined}
            onClick={() => {
              setDayIndex(index)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            Day {index + 1}
          </button>
        ))}
      </div>
      <DayNavigation dayIndex={dayIndex} moveDay={moveDay} />
      <article className="english-lesson-card" aria-live="polite">
        <div className="english-lesson-heading">
          <span>DAY {dayIndex + 1} OF {englishLessons.length}</span>
          <h2>{lesson.title}</h2>
        </div>
        <section>
          <h3>Understand the concept</h3>
          <p>{lesson.concept}</p>
        </section>
        <section>
          <h3>When to use it</h3>
          <ul className="english-use-list">
            {lesson.useCases.map(useCase => <li key={useCase}>{useCase}</li>)}
          </ul>
        </section>
        <section className="english-hindi-note">
          <h3>सरल हिंदी में</h3>
          <p lang="hi">{lesson.hindiSummary}</p>
        </section>
        <section className="english-tip">
          <h3>Remember</h3>
          <p>{lesson.tip}</p>
        </section>
        <section className="english-pattern">
          <h3>Useful pattern</h3>
          <p>{lesson.pattern}</p>
        </section>
        <section>
          <h3>Sentence forms and model examples</h3>
          <div className="english-form-grid">
            {lesson.patterns.map(item => (
              <article className="english-form-card" key={item.label}>
                <strong>{item.label}</strong>
                <code>{item.pattern}</code>
                <p>{item.example}</p>
              </article>
            ))}
          </div>
        </section>
        <section>
          <h3>Examples</h3>
          <ol className="english-example-list">
            {lesson.examples.map(example => <li key={example}>{example}</li>)}
          </ol>
        </section>
        <section>
          <h3>Practice with answers</h3>
          <div className="english-practice-list">
            {lesson.practice.map((item, index) => (
              <details key={item.question}>
                <summary><span>Question {index + 1}</span> {item.question}</summary>
                <div className="english-answer"><strong>Answer</strong><p>{item.answer}</p><small>{item.explanation}</small></div>
              </details>
            ))}
          </div>
        </section>
      </article>
      <DayNavigation dayIndex={dayIndex} moveDay={moveDay} />
    </div>
  )
}

function DayNavigation({ dayIndex, moveDay }) {
  return (
    <nav className="english-day-navigation" aria-label="Lesson day navigation">
      <button type="button" onClick={() => moveDay(-1)} disabled={dayIndex === 0}>
        <ChevronLeft size={18} /><span>Previous day</span>
      </button>
      <span>Day {dayIndex + 1} / {englishLessons.length}</span>
      <button type="button" onClick={() => moveDay(1)} disabled={dayIndex === englishLessons.length - 1}>
        <span>Next day</span><ChevronRight size={18} />
      </button>
    </nav>
  )
}

function PageHeading({ eyebrow, title, text }) {
  return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div>
}
