"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { getModelById, getAllModels } from "../services/dataService"
import "../styles/pages/Compare.css"

export default function Compare() {
  const [searchParams] = useSearchParams()
  const [models, setModels] = useState([])
  const [allModels, setAllModels] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedModels, setSelectedModels] = useState([])

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const all = await getAllModels()
        setAllModels(all)

        const initialModelId = searchParams.get("model")
        if (initialModelId) {
          const model = await getModelById(initialModelId)
          if (model) {
            setSelectedModels([model])
            setModels([model])
          }
        }
      } catch (err) {
        console.error("Failed to load models:", err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [searchParams])

  const handleAddModel = async (modelId) => {
    if (selectedModels.length >= 3) {
      alert("You can compare up to 3 models")
      return
    }
    if (selectedModels.find((m) => m.id === modelId)) {
      alert("Model already added")
      return
    }
    const model = await getModelById(modelId)
    if (model) {
      setModels([...models, model])
      setSelectedModels([...selectedModels, model])
    }
  }

  const handleRemoveModel = (modelId) => {
    setModels(models.filter((m) => m.id !== modelId))
    setSelectedModels(selectedModels.filter((m) => m.id !== modelId))
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  const specs = [
    "brand",
    "model",
    "body_type",
    "fuel_type",
    "transmission",
    "mileage",
    "power",
    "seating",
    "ex_showroom_price",
  ]

  return (
    <div className="compare-page">
      <div className="container">
        <h1>Compare Cars</h1>

        <div className="compare-selector">
          <label>Select cars to compare (max 3):</label>
          <select
            onChange={(e) => {
              if (e.target.value) {
                handleAddModel(e.target.value)
                e.target.value = ""
              }
            }}
          >
            <option value="">Add a car to compare...</option>
            {allModels.map((model) => (
              <option key={model.id} value={model.id}>
                {model.brand} {model.model}
              </option>
            ))}
          </select>
        </div>

        {models.length === 0 ? (
          <div className="empty-state mt-30">
            <h2>No Models Selected</h2>
            <p>Select at least one car to compare.</p>
          </div>
        ) : (
          <div className="compare-table-wrapper mt-30">
            <table className="compare-table">
              <tbody>
                {specs.map((spec) => (
                  <tr key={spec}>
                    <td className="spec-label">{spec.replace(/_/g, " ").toUpperCase()}</td>
                    {models.map((model) => (
                      <td key={`${model.id}-${spec}`} className="spec-value">
                        {model[spec] || "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {models.length > 0 && (
          <div className="compare-actions mt-30">
            {models.map((model) => (
              <div key={model.id} className="model-action">
                <p>
                  {model.brand} {model.model}
                </p>
                <button onClick={() => handleRemoveModel(model.id)} className="btn btn-small">
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
