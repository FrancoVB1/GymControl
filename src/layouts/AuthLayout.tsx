import { Outlet } from 'react-router'

const AuthLayout = () => {
  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-[40%_60%]">
      
      <aside className="bg-[#E5892E] p-8">
        GymControl
      </aside>


      <section className="bg-[#F8FAFC] flex items-center justify-center p-8">
        <Outlet />
      </section>

    </main>
  )
}

export default AuthLayout