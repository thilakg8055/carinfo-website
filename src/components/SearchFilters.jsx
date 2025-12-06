"use client"

import { useState, useCallback } from "react"
import "../styles/components/SearchFilters.css"

export default function SearchFilters({ filters, onFilterChange }) {
  const [localFilters, setLocalFilters] = useState(filters)

  const brands = ["Maruti", "Hyundai", "Tata", "Mahindra", "Kia", "Honda", "Toyota", "BMW", "Audi", "Mercedes"]
  const fuelTypes = ["Petrol", "Diesel", "CNG", "Hybrid", "Electric"]
  const transmissions = ["Manual", "Automatic"]
  const bodyTypes = ["Hatchback", "Sedan", "SUV", "MPV", "Coupe"]

  const handleFilterChange = useCallback(
    (key, value) => {
      const updated = { ...localFilters, [key]: value }
      setLocalFilters(updated)
      onFilterChange(updated)
    },
    [localFilters, onFilterChange],
  )

  const handleReset = () => {
    const resetFilters = {
      search: "",
      brand: "",
      priceMin: 0,
      priceMax: 10000000,
      fuelType: "",
      transmission: "",
      bodyType: "",
    }
    setLocalFilters(resetFilters)
    onFilterChange(resetFilters)
  }

  return (
    <div className="search-filters">
      <div className="filter-header">
        <h3>Filters</h3>
        <button onClick={handleReset} className="reset-btn">
          Reset
        </button>
      </div>

      <div className="filter-group">
        <label>Search</label>
        <input
          type="text"
          placeholder="Brand, model..."
          value={localFilters.search}
          onChange={(e) => handleFilterChange("search", e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label>Brand</label>
        <select value={localFilters.brand} onChange={(e) => handleFilterChange("brand", e.target.value)}>
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Price Range</label>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            value={localFilters.priceMin}
            onChange={(e) => handleFilterChange("priceMin", Number.parseInt(e.target.value) || 0)}
          />
          <input
            type="number"
            placeholder="Max"
            value={localFilters.priceMax}
            onChange={(e) => handleFilterChange("priceMax", Number.parseInt(e.target.value) || 10000000)}
          />
        </div>
      </div>

      <div className="filter-group">
        <label>Fuel Type</label>
        <select value={localFilters.fuelType} onChange={(e) => handleFilterChange("fuelType", e.target.value)}>
          <option value="">All Types</option>
          {fuelTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Transmission</label>
        <select value={localFilters.transmission} onChange={(e) => handleFilterChange("transmission", e.target.value)}>
          <option value="">All Types</option>
          {transmissions.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Body Type</label>
        <select value={localFilters.bodyType} onChange={(e) => handleFilterChange("bodyType", e.target.value)}>
          <option value="">All Types</option>
          {bodyTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
