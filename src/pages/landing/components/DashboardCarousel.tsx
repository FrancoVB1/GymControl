import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft,ChevronRight, Pause, Play } from "lucide-react"
import './DashboardCarousel.css'

import dashboardOverview from '../../../assets/images/landing/dashboard-solution-1.webp'
import dashboardClients from '../../../assets/images/landing/dashboard-solution-2.webp'
import dashboardAttendance from '../../../assets/images/landing/dashboard-solution-3.webp'

const slides = [
  {
    image: dashboardOverview,
    alt: 'Panel general de GymControl',
  },
  {
    image: dashboardClients,
    alt: 'Gestión de clientes',
  },
  {
    image: dashboardAttendance,
    alt: 'Control de asistencias',
  },
]

const AUTOPLAY_DELAY = 25000

const DashboardCarousel = () => {

    const [currentIndex, setCurrentIndex] = useState(0)
    const [isPlaying, setIsPlaying] = useState(true)

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % slides.length)},
    [])


    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
    }

    useEffect(() => {
        if (!isPlaying) return

        const timer = setTimeout(() => {nextSlide()}, AUTOPLAY_DELAY)
        
        return () => clearTimeout(timer)

    }, [currentIndex, isPlaying, nextSlide])





return (
    <div className="dashboard-carousel">

      <div className="relative">

            {/* Imagen actual */}
            <img
            key={currentIndex}
            src={slides[currentIndex].image}
            alt={slides[currentIndex].alt}
            className="dashboard-preview w-full aspect-video object-contain"
            loading="lazy"
            />

            <div className="carousel-progress">
                  <div
                    key={currentIndex}
                    className="carousel-progress-bar"
                    style={{
                      animationDuration: `${AUTOPLAY_DELAY}ms`,
                      animationPlayState: isPlaying ? 'running' : 'paused',
                    }}
                  />
            </div>

            {/* Botón anterior */}
            <button
            type="button"
            onClick={prevSlide}
            className="carousel-button absolute left-0 lg:-left-14 top-1/2 -translate-y-1/2"
            aria-label="Imagen anterior"
            >
            <ChevronLeft size={24} />
            </button>

            {/* Botón siguiente */}
            <button
            type="button"
            onClick={nextSlide}
            className="carousel-button absolute right-0 lg:-right-14 top-1/2 -translate-y-1/2"
            aria-label="Imagen siguiente"
            >
            <ChevronRight size={24} />
            </button>

      </div>
      

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4 mt-4">
          {/*Boton Pausar-Reproducir*/}
           <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="carousel-playback flex items-center justify-center gap-3 justify-self-center sm:justify-self-start order-2 sm:order-1"
          >
              {isPlaying ? (<Pause size={22} fill="currentColor" strokeWidth={0} aria-hidden="true" />) :
                            (<Play size={22} fill="currentColor" strokeWidth={0} aria-hidden="true"/>)}

              <span>
                {isPlaying ? 'Pausar' : 'Reproducir'}
              </span>
          </button>
          


          {/* Indicadores */}
          <div className="flex items-center justify-center gap-2
                order-1 sm:order-2">

            {slides.map((slide, index) => (
              <button
                key={slide.alt}
                type="button"
                onClick={() => setCurrentIndex(index)}
                className={`carousel-dot ${currentIndex === index ? 'active' : ''}`}
                aria-label={`Mostrar imagen ${index + 1}`}
                aria-current={currentIndex === index}
              />
            ))}

          </div>

    </div>
      

    </div>
  )
}

export default DashboardCarousel