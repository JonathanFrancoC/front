import React from 'react'

function CarCard({ car }) {
  return (
    <div className="car-card">
      <div className="car-image">
        <img 
          src={car.image} 
          alt={`${car.brand} ${car.model}`}
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/500x300/3498db/ffffff?text=${car.brand}+${car.model}`
          }}
        />
        <div className="car-badge">{car.year}</div>
      </div>
      <div className="car-info">
        <div className="car-header">
          <div className="car-title">{car.brand} {car.model}</div>
          <div className="car-price">${car.price.toLocaleString()}</div>
        </div>
        <div className="car-description">{car.description}</div>
        <div className="car-specs">
          <div className="spec-item">
            <span className="spec-label">Motor:</span>
            <span className="spec-value">{car.engine}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Transmisión:</span>
            <span className="spec-value">{car.transmission}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Combustible:</span>
            <span className="spec-value">{car.fuelType}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Consumo:</span>
            <span className="spec-value">{car.mileage}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Potencia:</span>
            <span className="spec-value">{car.horsepower} HP</span>
          </div>
        </div>
        <div className="car-features">
          {car.features.map((feature, index) => (
            <span key={index} className="feature-tag">
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CarCard

