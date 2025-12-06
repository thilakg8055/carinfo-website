"use client"

import { useState, useEffect, useCallback } from "react"
import { useSearchParams } from "react-router-dom"
import { searchModels } from "../services/dataService"
import ModelCard from "../components/ModelCard"
import SearchFilters from "../components/SearchFilters"
import "../styles/pages/SearchResults.css"

export default function SearchResults() {
  const [searchParams] = useSearchParams()
  const [models, setModels] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    search: searchParams.get("q") || "",
    brand: "",
    priceMin: 0,
    priceMax: 10000000,
    fuelType: "",
    transmission: "",
    bodyType: "",
  })

  const loadResults = useCallback(async () => {
    setLoading(true)
    try {
      const results = await searchModels(filters)
      setModels(results)
    } catch (err) {
      console.error("Search failed:", err)
      setModels([])
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    loadResults()
  }, [loadResults])

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="search-page">
      <div className="container">
        <h1>Search Results</h1>

        <div className="search-layout">
          <aside className="filters-sidebar">
            <SearchFilters filters={filters} onFilterChange={handleFilterChange} />
          </aside>

          <main className="search-results">
            {loading ? (
              <div className="loading">
                <div className="spinner"></div>
              </div>
            ) : models.length === 0 ? (
              <div className="empty-state">
                <h2>No Cars Found</h2>
                <p>Try adjusting your filters and search again.</p>
              </div>
            ) : (
              <>
                <p className="results-count">
                  Showing {models.length} car{models.length !== 1 ? "s" : ""}
                </p>
                <div className="models-grid grid-3">
                  {models.map((model) => (
                    <ModelCard key={model.id} model={model} />
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
