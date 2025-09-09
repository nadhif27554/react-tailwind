import './App.css'
import Header from './component/header'
import Footer from './component/Footer'
import Hero from './component/Hero'
import { Route, Routes } from 'react-router-dom'
import Tabel from './component/Tabel'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Tabel/>} />
      </Routes>
    </>
  )
}

export default App
