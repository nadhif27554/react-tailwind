import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Tabel from './pages/tabeltailwind';
import LOGIN from './pages/login';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<LOGIN/>}/>
    </Routes>
  );
}

export default App

