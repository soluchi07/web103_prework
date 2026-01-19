import React from 'react'
import '../css/CreatorCard.css'

export default function CreatorCard({ name, description, url, imageURL }) {
  return (
    <div className="creator-card">
      <img src={imageURL} alt={name} className="creator-image" />
      <div className="creator-info">
        <h3 className="creator-name">{name}</h3>
        <p className="creator-description">{description}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="creator-url">
          Visit Profile
        </a>
      </div>
    </div>
  )
}
