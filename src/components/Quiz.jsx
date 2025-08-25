import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const questionBank = {
  Animals: {
    1: [
      { question: "Translate 'Cat'", options: ['Chien', 'Chat', 'Cheval'], answer: 'Chat' },
      { question: "Translate 'Dog'", options: ['Chat', 'Chien', 'Oiseau'], answer: 'Chien' },
    ],
    2: [
      { question: "Translate 'Horse'", options: ['Cheval', 'Vache', 'Mouton'], answer: 'Cheval' },
      { question: "Translate 'Bird'", options: ['Mouton', 'Oiseau', 'Cheval'], answer: 'Oiseau' },
    ],
    3: [
      { question: "Translate 'Cow'", options: ['Vache', 'Chat', 'Chien'], answer: 'Vache' },
      { question: "Translate 'Sheep'", options: ['Mouton', 'Vache', 'Poisson'], answer: 'Mouton' },
    ],
  },
  Food: {
    1: [
      { question: "Translate 'Apple'", options: ['Pomme', 'Banane', 'Orange'], answer: 'Pomme' },
      { question: "Translate 'Bread'", options: ['Pain', 'Fromage', 'Beurre'], answer: 'Pain' },
    ],
    2: [
      { question: "Translate 'Cheese'", options: ['Lait', 'Fromage', 'Beurre'], answer: 'Fromage' },
      { question: "Translate 'Butter'", options: ['Beurre', 'Fromage', 'Pain'], answer: 'Beurre' },
    ],
    3: [
      { question: "Translate 'Milk'", options: ['Lait', 'Beurre', 'Pain'], answer: 'Lait' },
      { question: "Translate 'Egg'", options: ['Oeuf', 'Lait', 'Beurre'], answer: 'Oeuf' },
    ],
  },
  Vehicles: {
    1: [
      { question: "Translate 'Car'", options: ['Voiture', 'Avion', 'Bateau'], answer: 'Voiture' },
      { question: "Translate 'Boat'", options: ['Voiture', 'Bateau', 'Moto'], answer: 'Bateau' },
    ],
    2: [
      { question: "Translate 'Plane'", options: ['Avion', 'Train', 'Bus'], answer: 'Avion' },
      { question: "Translate 'Bus'", options: ['Bus', 'Train', 'Avion'], answer: 'Bus' },
    ],
    3: [
      { question: "Translate 'Motorcycle'", options: ['Moto', 'Train', 'Bus'], answer: 'Moto' },
      { question: "Translate 'Train'", options: ['Train', 'Bus', 'Voiture'], answer: 'Train' },
    ],
  },
}

export default function Quiz() {
  const { category, level } = useParams()
  const navigate = useNavigate()
  const questions = questionBank[category]?.[level] || []
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [score, setScore] = useState(0)

  const currentQuestion = questions[currentIndex]

  const handleOptionClick = (option) => {
    if (selectedOption) return
    setSelectedOption(option)
    if (option === currentQuestion.answer) {
      setScore((s) => s + 1)
    }
  }

  const handleNextClick = () => {
    setSelectedOption(null)
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1)
    } else {
      const nextLevel = parseInt(level) + 1
      const existing = parseInt(localStorage.getItem(`progress_${category}`)) || 1
      if (nextLevel > existing && nextLevel <= 3) {
        localStorage.setItem(`progress_${category}`, nextLevel)
      }
      navigate(`/levelcomplete/${category}/${level}`)
    }
  }

  if (!questions.length) return <p>Category or level not found</p>

  return (
    <div className="quiz">
      <h2>
        {category} - Level {level}
      </h2>
      <p>
        Question {currentIndex + 1} / {questions.length}
      </p>
      <p>{currentQuestion.question}</p>
      <div>
        {currentQuestion.options.map((option) => (
          <button
            key={option}
            onClick={() => handleOptionClick(option)}
            disabled={!!selectedOption}
            className={selectedOption === option ? 'selected' : ''}
          >
            {option}
          </button>
        ))}
      </div>
      <button onClick={handleNextClick} disabled={!selectedOption}>
        {currentIndex + 1 === questions.length ? 'Finish Level' : 'Next Question'}
      </button>
    </div>
  )
}
