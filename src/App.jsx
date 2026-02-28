import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<ProtectedRoute>
          <Home />
        </ProtectedRoute>
        } />
        <Route path='/login' element={<Login />} />
      </Routes>
    </div>
  )
}

export default App