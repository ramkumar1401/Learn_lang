import React from 'react'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Quiz from './pages/Quiz.jsx'
import LevelComplete from './pages/LevelComplete.jsx'
import Roadmap from './pages/Roadmap.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import { useAuth } from './contexts/AuthContext.jsx'

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/*"
        element={
          <PrivateRoute>
            <MainApp />
          </PrivateRoute>
        }
      />
    </Routes>
  )
}

function MainApp() {
  return (
    <div className="app">
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/">Home</Link> | <Link to="/roadmap/Animals">Roadmap</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz/:category/:level" element={<Quiz />} />
        <Route path="/levelcomplete/:category/:level" element={<LevelComplete />} />
        <Route path="/roadmap/:category" element={<Roadmap />} />
      </Routes>
    </div>
  )
}
