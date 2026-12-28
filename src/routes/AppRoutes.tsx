import { Routes, Route } from 'react-router'
import LandingPage from '../pages/landing/LandingPage'
import LoginPage from '../pages/auth/login/LoginPage'
import AuthLayout from '../layouts/AuthLayout'
import RegisterPage from '../pages/auth/register/RegisterPage'
import ForgotPasswordPage from '../pages/auth/forgot-password/ForgotPasswordPage'
import ResetPasswordPage from '../pages/auth/reset-password/ResetPasswordPage'

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<LandingPage />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>


      <Route path="*" element={<h1>404</h1>} />

    </Routes>
  )
}

export default AppRoutes