import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './Home'
import Albumdisplay from './Albumdisplay'


const Show = () => {

  return (
    <div
      className="w-[100%] m-2 px-6 pt-4 rounded text-white overflow-auto lg:w-[75%] lg:ml-0 min-h-screen"
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/album/:id" element={<Albumdisplay />} />
      </Routes>
    </div>
  )
}

export default Show
