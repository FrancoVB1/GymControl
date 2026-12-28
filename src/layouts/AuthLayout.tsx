import { Outlet } from 'react-router'
import AuthBrand from '../pages/auth/components/AuthBrand'

const AuthLayout = () => {
  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-[40%_60%]">
      
      <AuthBrand />


      <section className="bg-[#F8FAFC] flex items-center justify-center p-8">
        <Outlet />
      </section>

    </main>
  )
}

export default AuthLayout