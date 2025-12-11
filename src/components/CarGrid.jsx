import React from 'react'
import CarCard from './CarCard'

function CarGrid({ cars, totalCars }) {
  return (
    <section className="results-section">
      <div className="results-header">
        <h2>Resultados de búsqueda</h2>
        <span className="results-count">
          {cars.length === totalCars
            ? `Mostrando todos los autos (${totalCars})`
            : `Mostrando ${cars.length} de ${totalCars} autos`}
        </span>
      </div>

      {cars.length === 0 ? (
        <div className="no-results">
          <h3>No se encontraron autos</h3>
          <p>Intenta ajustar tus criterios de búsqueda</p>
        </div>
      ) : (
        <div className="cars-grid">
          {cars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </section>
  )
}

export default CarGrid

