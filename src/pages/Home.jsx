import React from 'react'
import { useNavigate } from 'react-router-dom'

const categories = ['Animals', 'Food', 'Vehicles']

export default function Home() {
  const navigate = useNavigate()

  const selectCategory = (category) => {
    navigate(`/roadmap/${category}`)
  }

  return (
    <div>
      <h1>Select Category</h1>
      <div className="category-buttons">
        {categories.map((cat) => (
          <button key={cat} onClick={() => selectCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}
