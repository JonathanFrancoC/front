import React from 'react'

function SearchFilters({ filters, onFilterChange, onClearFilters }) {
  const handleInputChange = (field, value) => {
    onFilterChange({ [field]: value })
  }

  return (
    <section className="filters-section">
      <div className="search-container">
        <div className="search-group">
          <label htmlFor="search-input">Buscar por marca o modelo:</label>
          <input
            type="text"
            id="search-input"
            placeholder="Ej: Toyota, Corolla, BMW..."
            value={filters.searchTerm}
            onChange={(e) => handleInputChange('searchTerm', e.target.value)}
          />
        </div>

        <div className="price-filter">
          <label htmlFor="price-min">Precio mínimo:</label>
          <input
            type="number"
            id="price-min"
            placeholder="0"
            min="0"
            value={filters.minPrice}
            onChange={(e) => handleInputChange('minPrice', e.target.value)}
          />

          <label htmlFor="price-max">Precio máximo:</label>
          <input
            type="number"
            id="price-max"
            placeholder="Sin límite"
            min="0"
            value={filters.maxPrice}
            onChange={(e) => handleInputChange('maxPrice', e.target.value)}
          />
        </div>

        <div className="sort-group">
          <label htmlFor="sort-select">Ordenar por:</label>
          <select
            id="sort-select"
            value={filters.sortBy}
            onChange={(e) => handleInputChange('sortBy', e.target.value)}
          >
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="year-desc">Año: Más Reciente</option>
            <option value="brand-asc">Marca: A-Z</option>
            <option value="horsepower-desc">Potencia: Mayor</option>
          </select>
        </div>

        <button className="search-btn" onClick={() => onFilterChange(filters)}>
          Buscar
        </button>
        <button className="clear-btn" onClick={onClearFilters}>
          Limpiar
        </button>
      </div>
    </section>
  )
}

export default SearchFilters

