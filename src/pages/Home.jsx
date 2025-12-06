"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { getAllBrands } from "../services/dataService"
import "../styles/pages/Home.css"
import brandLogos from "../data/brandLogos.js";

export default function Home() {
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadBrands = async () => {
      setLoading(true)
      const data = await getAllBrands()
      setBrands(data)
      setLoading(false)
    }
    loadBrands()
  }, [])

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Welcome to CarPortal</h1>
        <p>Discover, Compare, and Buy Your Dream Car</p>
        <Link to="/search" className="btn btn-primary">
          Browse Cars
        </Link>
      </section>

      <section className="container mt-30">
        <h2>Explore Top Brands</h2>
        <div className="brand-grid grid-4">
          {brands.map((brand) => (
            <Link key={brand.id} to={`/brand/${brand.id}`} className="brand-card">
              <div className="brand-image">
                
                  <img src={brandLogos[brand.id]} alt={brand.name} />

              </div>
              <h3>{brand.name}</h3>
              <p>{brand.models?.length || 0} models</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="features mt-30">
        <h2 className="text-center">Why Choose Us?</h2>
        <div className="feature-grid grid-3">
          <div className="feature-card card">
            <h3>🔍 Search & Filter</h3>
            <p>Advanced search with filters by price, fuel type, transmission, and more.</p>
          </div>
          <div className="feature-card card">
            <h3>📊 Compare Cars</h3>
            <p>Side-by-side comparison of specifications and features.</p>
          </div>
          <div className="feature-card card">
            <h3>💰 EMI Calculator</h3>
            <p>Calculate your monthly EMI with flexible tenure options.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
