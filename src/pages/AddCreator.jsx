import React from 'react'
import { useState } from 'react'
import { supabase } from '../client'
import { useNavigate } from 'react-router-dom'
import '../css/AddCreator.css'

export default function AddCreator() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    url: '',
    imageURL: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { data, error: supabaseError } = await supabase
        .from('creators')
        .insert([
          {
            name: formData.name,
            description: formData.description,
            url: formData.url,
            imageURL: formData.imageURL,
            created_at: new Date().toISOString()
          }
        ])

      if (supabaseError) {
        throw supabaseError
      }

      // Navigate back to home on success
      navigate('/')
    } catch (err) {
      setError(err.message || 'Failed to create creator')
      setLoading(false)
    }
  }

  return (
    <div className="add-creator-modal">
      <div className="modal-content">
        <h2>Add a New Creator</h2>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="creator-form">
          <div className="form-group">
            <label htmlFor="name">Creator Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter creator name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter creator description"
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="url">Profile URL *</label>
            <input
              type="url"
              id="url"
              name="url"
              value={formData.url}
              onChange={handleChange}
              placeholder="https://example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="imageURL">Image URL *</label>
            <input
              type="url"
              id="imageURL"
              name="imageURL"
              value={formData.imageURL}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="btn-submit"
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add Creator'}
            </button>
            <button 
              type="button" 
              className="btn-cancel"
              onClick={() => navigate('/')}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
