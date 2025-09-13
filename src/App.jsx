import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Tabel from './pages/tabeltailwind';
import LOGIN from './pages/login';
import Register from './pages/Register';
import LeadingPage from './pages/LeadingPage';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<LeadingPage/>}/>
    </Routes>
  );
}

export default App

