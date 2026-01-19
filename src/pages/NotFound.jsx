import React from 'react'
import { Link } from 'react-router-dom'
import '../css/NotFound.css'

export default function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="not-found-code">404</div>
        <h2>Page Not Found</h2>
        <p className="not-found-message">I think you might be lost there bud</p>
        <p className="not-found-description">
          It looks like the creator you're searching for doesn't exist. 
          Maybe they're still waiting to be added to the CreatorVerse!
        </p>
        <Link to="/" className="btn-home">
          Return to Home
        </Link>
      </div>
    </div>
  )
}
