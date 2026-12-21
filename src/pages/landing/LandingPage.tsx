import Hero from './components/Hero'
import Navbar from './components/Navbar'
import './LandingPage.css'

const LandingPage = () => {
  return (
  <>
    <div className="landing-page">
      <Navbar/>
      <Hero/>
    </div>
  </>
  )
}

export default LandingPage