import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../client'
import { useState, useEffect } from 'react'
import '../css/ViewCreator.css'

export default function ViewCreator() {
  const { id } = useParams()
  const [creator, setCreator] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCreator = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const { data, error: supabaseError } = await supabase
          .from('creators')
          .select()
          .eq('id', id)
          .single()

        if (supabaseError) {
          throw supabaseError
        }

        if (!data) {
          setError('Creator not found')
          setCreator(null)
        } else {
          setCreator(data)
        }
      } catch (err) {
        setError(err.message || 'Failed to load creator')
        setCreator(null)
      } finally {
        setLoading(false)
      }
    }

    fetchCreator()
  }, [id])

  if (loading) {
    return (
      <div className="view-creator-container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading creator...</p>
        </div>
      </div>
    )
  }

  if (error || !creator) {
    return (
      <div className="view-creator-container">
        <div className="error-container">
          <h2>Oops!</h2>
          <p>{error || 'Creator not found'}</p>
          <Link to="/" className="btn-back">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="view-creator-container">
      <Link to="/" className="btn-back-link">
        ← Back to Creators
      </Link>

      <div className="creator-detail-content">
        <div className="creator-image-section">
          <img 
            src={creator.imageURL} 
            alt={creator.name}
            className="creator-detail-image"
          />
        </div>

        <div className="creator-info-section">
          <h1 className="creator-title">{creator.name}</h1>
          
          <div className="creator-description-block">
            <h3>About</h3>
            <p>{creator.description}</p>
          </div>

          <div className="creator-actions">
            <a 
              href={creator.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-visit-profile"
            >
              Visit Profile
            </a>
            <Link 
              to={`/creator/${creator.id}/edit`}
              className="btn-edit"
            >
              Edit Creator
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
