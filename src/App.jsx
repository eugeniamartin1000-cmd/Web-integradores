import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/NavBar'
import './App.css'
import WebNavigation from './components/WebNavigation'
import SophiaShopPage from './pages/SophiaShopPage'


function App() {
  return (
    <>
      <Navbar className="navbar-fixed"/>
      <WebNavigation className='sidebar-fixed'/>
      <div className='main-content'>
        <Routes>
          <Route path="/" element={<Navigate to="/shop" />} />
          <Route path="/shop/*" element={<SophiaShopPage />} />
          <Route path="/category/:categoryId" element={<SophiaShopPage/>} />
        </Routes>
      </div>
    </>
  )
}

export default App
