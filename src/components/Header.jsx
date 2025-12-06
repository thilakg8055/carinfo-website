"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import "../styles/Header.css"

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
      setSearchQuery("")
    }
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-text">🚗 CarPortal</span>
        </Link>

        <nav className={`nav-menu ${mobileMenuOpen ? "active" : ""}`}>
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>
            Brands
          </Link>
          <Link to="/compare" onClick={() => setMobileMenuOpen(false)}>
            Compare
          </Link>
          <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
            Admin
          </Link>
        </nav>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search cars by brand, model..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-small">
            Search
          </button>
        </form>

        <button className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          ☰
        </button>
      </div>
    </header>
  )
}
