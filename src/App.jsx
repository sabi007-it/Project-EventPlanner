import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Register from './Pages/Register'
import Login from './Pages/Login'
import Verify from './Pages/Verify'
import Home from './Pages/Home'
import ProtectedRoute from './Pages/ProtectedRoute'
import ChatBot from './Pages/ChatBot'

function App() {
  return (
    <Routes>
      {/* Public Routes - No authentication required */}
      <Route path='/' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/verify' element={<Verify />} />
      
      {/* Protected Routes - Authentication required */}
      <Route 
        path='/dashboard' 
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path='/chatbot' 
        element={
          <ProtectedRoute>
            <ChatBot />
          </ProtectedRoute>
        } 
      />
      
      {/* Catch all route - Redirect to login for any undefined routes */}
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}

export default App