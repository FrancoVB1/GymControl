import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Problems from './components/Problems'
import './LandingPage.css'

const LandingPage = () => {
  return (
  <>
    <div className="landing-page">
      <Navbar/>
      <Hero/>
      <Problems/>
    </div>
  </>
  )
}

export default LandingPage