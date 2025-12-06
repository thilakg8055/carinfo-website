"use client"

import { useState } from "react"
import "../styles/components/ImageCarousel.css"

export default function ImageCarousel({ images = [], modelName }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [imageError, setImageError] = useState(false)

  const totalImages = images?.length || 1
  const currentImage = images?.[currentIndex]

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalImages)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages)
  }

  return (
    <div className="carousel">
      <div className="carousel-main">
        {imageError ? (
          <img src={`/.jpg?height=500&width=600&query=${modelName}`} alt={modelName} />
        ) : (
          <img
            src={currentImage ? `/images/${currentImage}` : `/placeholder.svg?height=500&width=600&query=${modelName}`}
            alt={modelName}
            onError={() => setImageError(true)}
          />
        )}

        {totalImages > 1 && (
          <>
            <button onClick={handlePrev} className="carousel-btn carousel-btn-prev">
              ❮
            </button>
            <button onClick={handleNext} className="carousel-btn carousel-btn-next">
              ❯
            </button>
          </>
        )}
      </div>

      {totalImages > 1 && (
        <div className="carousel-thumbnails">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`thumbnail ${idx === currentIndex ? "active" : ""}`}
            >
              <img src={`/images/${img}`} alt={`View ${idx + 1}`} />
            </button>
          ))}
        </div>
      )}

      {totalImages > 1 && (
        <p className="carousel-counter">
          {currentIndex + 1} / {totalImages}
        </p>
      )}
    </div>
  )
}
