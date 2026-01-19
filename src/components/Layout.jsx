import React from 'react'
import { Outlet } from 'react-router-dom'
import '../css/Layout.css'

export default function Layout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>* Creatorverse *</h1>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}