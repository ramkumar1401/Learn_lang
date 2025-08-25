import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './LevelComplete.css'

export default function LevelComplete() {
  const { category, level } = useParams()
  const navigate = useNavigate()
  const nextLevel = parseInt(level) + 1

  const handleNext = () => {
    if (nextLevel <= 3) {
      navigate(`/quiz/${category}/${nextLevel}`)
    } else {
      navigate(`/roadmap/${category}`)
    }
  }

  return (
    <div className="level-complete-container">
      <div className="trophy-container">&#127942;</div>
      <h2>Level {level} Complete!</h2>
      <div className="ribbons-container">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="ribbon"></div>
        ))}
      </div>
      <button onClick={handleNext}>
        {nextLevel <= 3 ? 'Next Level' : 'Back to Roadmap'}
      </button>
    </div>
  )
}
