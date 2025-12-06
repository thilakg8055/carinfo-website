"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import "../styles/components/ModelCard.css"

export default function ModelCard({ model }) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="model-card card">
      <Link to={`/model/${model.id}`} className="model-link">
        <div className="model-image">
          <img
            src={
              imageError
                ? "/placeholder.svg?height=250&width=300&query=car"
                : model.images?.[0]
                  ? `/images/${model.images[0]}`
                  : "/classic-red-convertible.png"
            }
            alt={`${model.brand} ${model.model}`}
            onError={() => setImageError(true)}
          />
        </div>
        <h3>
          {model.brand} {model.model}
        </h3>
      </Link>

      <p className="variant">{model.body_type}</p>
      <p className="price">₹{model.ex_showroom_price.toLocaleString("en-IN")}</p>

      <div className="specs">
        <span className="spec">⛽ {model.fuel_type}</span>
        <span className="spec">🔧 {model.transmission}</span>
        <span className="spec">📊 {model.mileage} km/l</span>
      </div>

      <div className="actions">
        <Link to={`/model/${model.id}`} className="btn btn-primary btn-small">
          View Details
        </Link>
      </div>
    </div>
  )
}
