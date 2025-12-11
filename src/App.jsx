import React, { useState, useMemo } from 'react'
import Header from './components/Header'
import SearchFilters from './components/SearchFilters'
import CarGrid from './components/CarGrid'
import Footer from './components/Footer'
import VideoHero from './components/VideoHero'
import { carsDatabase } from './data/carsData'

function App() {
  const [filters, setFilters] = useState({
    searchTerm: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'price-asc'
  })

  const filteredCars = useMemo(() => {
    let result = [...carsDatabase]

    // Filtrar por término de búsqueda
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase().trim()
      result = result.filter(car =>
        car.brand.toLowerCase().includes(term) ||
        car.model.toLowerCase().includes(term)
      )
    }

    // Filtrar por rango de precios
    const minPrice = parseFloat(filters.minPrice) || 0
    const maxPrice = parseFloat(filters.maxPrice) || Infinity
    result = result.filter(car => {
      return car.price >= minPrice && car.price <= maxPrice
    })

    // Ordenar
    const sortFunctions = {
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      'year-desc': (a, b) => b.year - a.year,
      'brand-asc': (a, b) => a.brand.localeCompare(b.brand),
      'horsepower-desc': (a, b) => b.horsepower - a.horsepower
    }

    const sortFunction = sortFunctions[filters.sortBy] || sortFunctions['price-asc']
    result.sort(sortFunction)

    return result
  }, [filters])

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  const handleClearFilters = () => {
    setFilters({
      searchTerm: '',
      minPrice: '',
      maxPrice: '',
      sortBy: 'price-asc'
    })
  }

  return (
    <div className="app">
      <Header />
      <VideoHero />
      <main className="main">
        <div className="container">
          <SearchFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
          <CarGrid cars={filteredCars} totalCars={carsDatabase.length} />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App

