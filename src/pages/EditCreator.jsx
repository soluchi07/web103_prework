import React from 'react'
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../client'
import './EditCreator.css'

export default function EditCreator() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    url: '',
    imageURL: ''
  })
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [deleting, setDeleting] = useState(false)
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

        if (data) {
          setFormData({
            name: data.name || '',
            description: data.description || '',
            url: data.url || '',
            imageURL: data.imageURL || ''
          })
        }
      } catch (err) {
        setError(err.message || 'Failed to load creator')
      } finally {
        setLoading(false)
      }
    }

    fetchCreator()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setUpdating(true)
    setError(null)

    try {
      const { error: supabaseError } = await supabase
        .from('creators')
        .update({
          name: formData.name,
          description: formData.description,
          url: formData.url,
          imageURL: formData.imageURL
        })
        .eq('id', id)

      if (supabaseError) {
        throw supabaseError
      }

      // Navigate to creator detail page on success
      navigate(`/creator/${id}`)
    } catch (err) {
      setError(err.message || 'Failed to update creator')
      setUpdating(false)
    }
  }

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this creator? This action cannot be undone.'
    )

    if (!confirmDelete) return

    setDeleting(true)
    setError(null)

    try {
      const { error: supabaseError } = await supabase
        .from('creators')
        .delete()
        .eq('id', id)

      if (supabaseError) {
        throw supabaseError
      }

      // Navigate to home page on success
      navigate('/')
    } catch (err) {
      setError(err.message || 'Failed to delete creator')
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="edit-creator-modal">
        <div className="modal-content">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading creator...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="edit-creator-modal">
      <div className="modal-content">
        <h2>Edit Creator</h2>
        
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
              disabled={updating || deleting}
            >
              {updating ? 'Updating...' : 'Update Creator'}
            </button>
            <button 
              type="button" 
              className="btn-cancel"
              onClick={() => navigate(`/creator/${id}`)}
              disabled={updating || deleting}
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="delete-section">
          <h3>Danger Zone</h3>
          <p>Once you delete a creator, there is no going back. Please be certain.</p>
          <button 
            type="button"
            className="btn-delete"
            onClick={handleDelete}
            disabled={deleting || updating}
          >
            {deleting ? 'Deleting...' : 'Delete Creator'}
          </button>
        </div>
      </div>
    </div>
  )
}
