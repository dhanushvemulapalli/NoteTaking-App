// import React from 'react'
import { Routes, Route } from 'react-router';
import homePage from './pages/home.jsx';
import createPage from './pages/createPage.jsx';
import noteDetailPage from './pages/noteDetailPage.jsx';
const App = () => {
  return (
    <div>
      
      <Routes>
        <Route path="/" element={<homePage />} />
        <Route path="/create" element={<createPage/>} />
        <Route path="/note/:id" element={<noteDetailPage />} />
      </Routes>
    </div>
  )
}

export default App