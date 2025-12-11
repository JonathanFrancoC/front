import React from 'react'

function VideoHero() {
  return (
    <section className="video-hero">
      <div className="video-container">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="hero-video"
        >
          <source 
            src="https://videos.pexels.com/video-files/3045163/3045163-hd_1920_1080_30fps.mp4" 
            type="video/mp4" 
          />
          Tu navegador no soporta videos HTML5.
        </video>
        <div className="video-overlay">
          <div className="container">
            <h2 className="hero-title">Bienvenido a AutoStore</h2>
            <p className="hero-subtitle">La mejor selección de vehículos al mejor precio</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VideoHero

