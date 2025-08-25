import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const translations = {
  Tamil: {
    1: [
      { word: 'நாய்', options: ['Dog', 'Cat', 'Horse'], answer: 'Dog' },
      { word: 'பூனை', options: ['Mouse', 'Cat', 'Cow'], answer: 'Cat' },
      { word: 'குதிரை', options: ['Horse', 'Cow', 'Goat'], answer: 'Horse' },
      { word: 'பசு', options: ['Dog', 'Cow', 'Cat'], answer: 'Cow' },
      { word: 'ஆடு', options: ['Goat', 'Mouse', 'Horse'], answer: 'Goat' },
    ],
  },
  Hindi: {
    1: [
      { word: 'कुत्ता', options: ['Dog', 'Cat', 'Horse'], answer: 'Dog' },
      { word: 'बिल्ली', options: ['Cat', 'Horse', 'Cow'], answer: 'Cat' },
      { word: 'घोड़ा', options: ['Horse', 'Goat', 'Dog'], answer: 'Horse' },
      { word: 'गाय', options: ['Goat', 'Cow', 'Cat'], answer: 'Cow' },
      { word: 'बकरी', options: ['Horse', 'Goat', 'Dog'], answer: 'Goat' },
    ],
  },
  Telugu: {
    1: [
      { word: 'కుక్క', options: ['Dog', 'Cat', 'Horse'], answer: 'Dog' },
      { word: 'పిల్లి', options: ['Cat', 'Horse', 'Cow'], answer: 'Cat' },
      { word: 'గుర్రం', options: ['Horse', 'Goat', 'Dog'], answer: 'Horse' },
      { word: 'ఆవు', options: ['Goat', 'Cow', 'Cat'], answer: 'Cow' },
      { word: 'ఆడు', options: ['Horse', 'Goat', 'Dog'], answer: 'Goat' },
    ],
  },
  Malayalam: {
    1: [
      { word: 'നായ', options: ['Dog', 'Cat', 'Horse'], answer: 'Dog' },
      { word: 'പൂച്ച', options: ['Cat', 'Horse', 'Cow'], answer: 'Cat' },
      { word: 'കുതിര', options: ['Horse', 'Goat', 'Dog'], answer: 'Horse' },
      { word: 'പശു', options: ['Goat', 'Cow', 'Cat'], answer: 'Cow' },
      { word: 'ആട്', options: ['Horse', 'Goat', 'Dog'], answer: 'Goat' },
    ],
  },
}

export default function Quiz() {
  const navigate = useNavigate()
  const params = useParams()

  const [language, setLanguage] = useState(params.language || 'Tamil')
  const [level, setLevel] = useState(parseInt(params.level) || 1)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [score, setScore] = useState(0)

  const questions = translations[language]?.[level] || []
  const currentQuestion = questions[currentIndex]

  useEffect(() => {
    setCurrentIndex(0)
    setSelectedOption(null)
    setScore(0)
  }, [language, level])

  const progressKey = `progress_${language}`
  const currentProgress = parseInt(localStorage.getItem(progressKey)) || 1

  const handleOptionClick = (option) => {
    if (selectedOption) return
    setSelectedOption(option)
    if (option === currentQuestion.answer) {
      setScore((s) => s + 1)
    }
  }

  const handleNext = () => {
    setSelectedOption(null)
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1)
    } else {
      // Unlock next level
      const nextLevel = level + 1
      if (nextLevel > currentProgress) {
        localStorage.setItem(progressKey, nextLevel)
      }
      navigate(`/quiz/${language}/${nextLevel}`)
    }
  }

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value)
    setLevel(1)
    navigate(`/quiz/${e.target.value}/1`)
  }

  if (!questions.length)
    return <p>No questions available for {language} level {level}.</p>

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20, textAlign: 'center' }}>
      <h2>Translate the word from {language} to English</h2>

      <label>
        Select Language:{' '}
        <select value={language} onChange={handleLanguageChange}>
          {Object.keys(translations).map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </label>

      <h3 style={{ margin: '20px 0' }}>
        Word:{' '}
        <span style={{ fontWeight: 'bold', fontSize: '1.5em' }}>
          {currentQuestion.word}
        </span>
      </h3>

      <div>
        {currentQuestion.options.map((option) => (
          <button
            key={option}
            onClick={() => handleOptionClick(option)}
            disabled={!!selectedOption}
            style={{
              padding: '10px 20px',
              margin: '5px',
              backgroundColor: selectedOption === option ? '#6c63ff' : 'white',
              color: selectedOption === option ? 'white' : 'black',
              border: '1px solid #6c63ff',
              borderRadius: '6px',
              cursor: selectedOption ? 'not-allowed' : 'pointer',
            }}
          >
            {option}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <button onClick={handleNext} disabled={!selectedOption}>
          {currentIndex + 1 === questions.length
            ? 'Finish Level & Next Level'
            : 'Next Question'}
        </button>
      </div>

      <p style={{ marginTop: 20 }}>
        Score: {score} / {questions.length}
      </p>
    </div>
  )
}
