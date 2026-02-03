import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import NoPage from './NoPage';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import Profile from './pages/profile';
import './App.css'
import Create from './pages/Create';
const App = () => {
  return (
    <div>
     <BrowserRouter>
     <Routehandler />
     </BrowserRouter> 
    </div>
  )
}
const Routehandler = () => {
  return (
  
      <Routes>
        <Route path="/" element={<Home/>} />
         <Route path="*" element={<NoPage />} />
         <Route path="/signup" element={<SignUp />} /> 
          <Route path="/login" element={<Login />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/create" element={<Create />} />

      </Routes>
  
  );
}
export default App
