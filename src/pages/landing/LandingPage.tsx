import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Problems from './components/Problems'
import Solution from './components/Solution'
import './LandingPage.css'

const LandingPage = () => {
  return (
  <>
    <div className="landing-page">
      <Navbar/>

      <main>
        <Hero/>
        <Problems/>
        <Solution/>
        <Contact/>
      </main>
      <Footer/>

    </div>
  </>
  )
}

export default LandingPage