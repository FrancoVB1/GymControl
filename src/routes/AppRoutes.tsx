import { Routes, Route } from 'react-router'

import LandingPage from '../pages/landing/LandingPage'
import LoginPage from '../pages/auth/login/LoginPage'

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<LoginPage />} />



      <Route path="*" element={<h1>404</h1>} />

    </Routes>
  )
}

export default AppRoutes