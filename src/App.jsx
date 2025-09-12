import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Tabel from './pages/tabeltailwind';
import LOGIN from './pages/login';
import Register from './pages/Register';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Register/>}/>
    </Routes>
  );
}

export default App

