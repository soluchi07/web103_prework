import React from 'react'
import '../css/CreatorCard.css'
import { Link } from 'react-router-dom';

export default function CreatorCard({ id, name, description, url, imageURL }) {
  return (
    <div className="creator-card">
      <img src={imageURL} alt={name} className="creator-image" />
      <div className="creator-info">
        <Link 
            key={id} 
            to={`/creator/${id}`}
            className="creator-card-link"
        >
            <h3 className="creator-name">{name}</h3>
        </Link>

        <p className="creator-description">{description}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="creator-url">
          Visit Profile
        </a>
      </div>
    </div>
  )
}
