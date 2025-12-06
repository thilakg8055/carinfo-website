"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { getModelsByBrand } from "../services/dataService"
import ModelCard from "../components/ModelCard"
import "../styles/pages/BrandPage.css"

export default function BrandPage() {
  const { brandId } = useParams()
  const [models, setModels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadModels = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await getModelsByBrand(brandId)
        if (!data || data.length === 0) {
          setError("No models found for this brand.")
        }
        setModels(data)
      } catch (err) {
        setError("Failed to load models. Please try again.")
      } finally {
        setLoading(false)
      }
    }
    loadModels()
  }, [brandId])

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="empty-state">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    )
  }

  const brandName = models.length > 0 ? models[0].brand : brandId

  return (
    <div className="brand-page">
      <div className="container">
        <h1>{brandName}</h1>
        <p className="subtitle">Browse all {brandName} models</p>

        {models.length === 0 ? (
          <div className="empty-state">
            <h2>No Models Available</h2>
            <p>No models found for {brandName}.</p>
            <Link to="/" className="btn btn-primary mt-20">
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="models-grid grid-3">
            {models.map((model) => (
              <ModelCard key={model.id} model={model} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
