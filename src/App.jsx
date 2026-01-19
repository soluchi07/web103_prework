import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AddCreator from './pages/AddCreator'
import Home from './pages/Home'
import ViewCreator from './pages/ViewCreator'
import EditCreator from './pages/EditCreator'
import Layout from './components/Layout'
import NotFound from './pages/NotFound'


function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/new" element={<AddCreator />} />
          <Route path="/creator/:id" element={<ViewCreator />} />
          <Route path="/creator/:id/edit" element={<EditCreator />} />
          <Route path="/*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
