import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const TOTAL_LEVELS = 3

export default function Roadmap() {
  const { category } = useParams()
  const navigate = useNavigate()
  const [unlockedLevel, setUnlockedLevel] = useState(1)

  useEffect(() => {
    const progress = localStorage.getItem(`progress_${category}`)
    if (progress) setUnlockedLevel(parseInt(progress))
  }, [category])

  const startLevel = (level) => {
    if (level <= unlockedLevel) {
      navigate(`/quiz/${category}/${level}`)
    }
  }

  return (
    <div>
      <h1>Roadmap for {category}</h1>
      <div className="roadmap-levels">
        {[...Array(TOTAL_LEVELS)].map((_, i) => {
          const level = i + 1
          const locked = level > unlockedLevel
          return (
            <button
              key={level}
              disabled={locked}
              className={locked ? 'locked' : 'unlocked'}
              onClick={() => startLevel(level)}
              style={{
                margin: '10px',
                padding: '10px 20px',
                cursor: locked ? 'not-allowed' : 'pointer',
              }}
            >
              Level {level} {locked && '🔒'}
            </button>
          )
        })}
      </div>
    </div>
  )
}
