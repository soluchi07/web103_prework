import React from 'react'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>Creatoverse</h1>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}