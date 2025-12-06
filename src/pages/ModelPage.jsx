"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { getModelById } from "../services/dataService"
import ImageCarousel from "../components/ImageCarousel"
import EMICalculator from "../components/EMICalculator"
import "../styles/pages/ModelPage.css"

export default function ModelPage() {
  const { modelId } = useParams()
  const navigate = useNavigate()
  const [model, setModel] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedVariant, setSelectedVariant] = useState(null)

  useEffect(() => {
    const loadModel = async () => {
      setLoading(true)
      try {
        const data = await getModelById(modelId)
        if (!data) {
          setError("Model not found.")
          return
        }
        setModel(data)
        setSelectedVariant(data.variants?.[0] || null)
      } catch (err) {
        setError("Failed to load model details.")
      } finally {
        setLoading(false)
      }
    }
    loadModel()
  }, [modelId])

  const handleCompare = () => {
    navigate(`/compare?model=${modelId}`)
  }

  const handleContact = () => {
    alert("Contact dealer functionality would be integrated here.")
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (error || !model) {
    return (
      <div className="empty-state">
        <h2>Error</h2>
        <p>{error || "Model not found"}</p>
      </div>
    )
  }

  return (
    <div className="model-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back
        </button>

        <div className="model-header">
          <h1>
            {model.brand} {model.model} {selectedVariant?.name}
          </h1>
          <p className="price">
            ₹{(selectedVariant?.ex_showroom_price || model.ex_showroom_price).toLocaleString("en-IN")}
          </p>
        </div>

        <div className="model-grid">
          <div className="model-images">
            <ImageCarousel images={model.images} modelName={`${model.brand} ${model.model}`} />
          </div>

          <div className="model-sidebar">
            <div className="card">
              <h3>Key Specifications</h3>
              <table className="specs-table">
                <tbody>
                  <tr>
                    <td>Body Type</td>
                    <td>{model.body_type}</td>
                  </tr>
                  <tr>
                    <td>Fuel Type</td>
                    <td>{model.fuel_type}</td>
                  </tr>
                  <tr>
                    <td>Transmission</td>
                    <td>{model.transmission}</td>
                  </tr>
                  <tr>
                    <td>Mileage</td>
                    <td>{model.mileage} km/l</td>
                  </tr>
                  <tr>
                    <td>Power</td>
                    <td>{model.power} bhp</td>
                  </tr>
                  <tr>
                    <td>Seating</td>
                    <td>{model.seating} persons</td>
                  </tr>
                </tbody>
              </table>

              {model.variants && model.variants.length > 0 && (
                <div className="form-group mt-20">
                  <label>Select Variant</label>
                  <select
                    value={selectedVariant?.name || ""}
                    onChange={(e) => {
                      const variant = model.variants.find((v) => v.name === e.target.value)
                      setSelectedVariant(variant)
                    }}
                  >
                    {model.variants.map((variant) => (
                      <option key={variant.name} value={variant.name}>
                        {variant.name} - ₹{variant.ex_showroom_price.toLocaleString("en-IN")}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="button-group mt-20">
                <button onClick={handleContact} className="btn btn-primary btn-block">
                  Contact Dealer
                </button>
                <button onClick={handleCompare} className="btn btn-outline btn-block">
                  Compare
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="model-details mt-30">
          <h2>Features</h2>
          <div className="features-grid grid-3">
            {model.features &&
              model.features.map((feature, idx) => (
                <div key={idx} className="feature-item">
                  <span>✓ {feature}</span>
                </div>
              ))}
          </div>
        </div>

        <div className="emi-section mt-30">
          <h2>Calculate EMI</h2>
          <EMICalculator
            principal={selectedVariant?.ex_showroom_price || model.ex_showroom_price}
            modelName={`${model.brand} ${model.model}`}
          />
        </div>
      </div>
    </div>
  )
}
