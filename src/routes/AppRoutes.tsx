import { Routes, Route } from 'react-router'
import LandingPage from '../pages/landing/LandingPage'
import LoginPage from '../pages/auth/login/LoginPage'
import AuthLayout from '../layouts/AuthLayout'
import RegisterPage from '../pages/auth/register/RegisterPage'
import ForgotPasswordPage from '../pages/auth/forgot-password/ForgotPasswordPage'
import ResetPasswordPage from '../pages/auth/reset-password/ResetPasswordPage'
import ManagementLayout from '../layouts/ManagementLayout'
import ManagementHomePage from '../pages/management/home/ManagementHomePage'
import ManagementClientsPage from '../pages/management/clients/ManagementClientsPage'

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

      <Route path="/management" element={<ManagementLayout />}>
        <Route index element={<ManagementHomePage />} />
          <Route path="clients" element={<ManagementClientsPage />} />
          <Route path="dashboard" element={<h1>Dashboards</h1>} />
          <Route path="attendance" element={<h1>Código QR</h1>} />
          <Route path="settings" element={<h1>Configuración</h1>} />
          <Route path="clients/new" element={<h1>Agregar cliente</h1>} />
      </Route>


      <Route path="*" element={<h1>404</h1>} />

    </Routes>
  )
}

export default AppRoutes