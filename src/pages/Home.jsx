import React from 'react'
import { supabase } from '../client';
import { Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react'
import CreatorCard from '../components/CreatorCard'
import '../css/Home.css'


export default function Home() {

    const [numCreator, setNumCreator] = useState(0)
    const [creators, setCreators] = useState([])
    const [loading, setLoading] = useState(true)
  
    useEffect(() => {
    const fetchPost = async () => {
        setLoading(true)
        const {data} = await supabase
        .from('creators')
        .select()
        .order('created_at', { ascending: false })

        // set state of posts
        setCreators(data)
        setLoading(false)
        // console.log(data)
    }

        fetchPost();
    }, [])

    return (
        <div className="home-container">
            <div className="home-header">
                <h2>Featured Creators</h2>
                <Link to="/new" className="btn-new-creator">
                    Add Creator
                </Link>
            </div>

            {loading ? (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading creators...</p>
                </div>
            ) : !creators || creators.length === 0 ? (
                <div className="empty-state">
                    <p>No creators found. Be the first to add one!</p>
                    <Link to="/new" className="btn-empty-state">
                        Create a Creator
                    </Link>
                </div>
            ) : (
                <div className="creators-grid">
                    {creators.map((creator) => (
                        
                        <CreatorCard
                            name={creator.name}
                            description={creator.description}
                            url={creator.url}
                            imageURL={creator.imageURL}
                            id = {creator.id}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
