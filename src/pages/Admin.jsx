"use client"

import { useState, useEffect } from "react"
import { getAllModels, addModel, updateModel } from "../services/dataService"
import "../styles/pages/Admin.css"

const ADMIN_PASSWORD = "admin123"

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [models, setModels] = useState([])
  const [editingModel, setEditingModel] = useState(null)
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    variant: "",
    body_type: "",
    fuel_type: "Petrol",
    transmission: "Manual",
    ex_showroom_price: "",
    mileage: "",
    power: "",
    seating: 5,
    features: "",
    images: "car-image-1.jpg",
    year: new Date().getFullYear(),
  })

  useEffect(() => {
    if (authenticated) {
      loadModels()
    }
  }, [authenticated])

  const loadModels = async () => {
    const data = await getAllModels()
    setModels(data)
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true)
      setPassword("")
    } else {
      alert("Invalid password")
    }
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newModel = {
      ...formData,
      ex_showroom_price: Number.parseInt(formData.ex_showroom_price),
      mileage: Number.parseFloat(formData.mileage),
      power: Number.parseInt(formData.power),
      features: formData.features.split(",").map((f) => f.trim()),
      images: [formData.images],
      id: editingModel?.id || `model-${Date.now()}`,
    }

    if (editingModel) {
      await updateModel(editingModel.id, newModel)
    } else {
      await addModel(newModel)
    }

    setFormData({
      brand: "",
      model: "",
      variant: "",
      body_type: "",
      fuel_type: "Petrol",
      transmission: "Manual",
      ex_showroom_price: "",
      mileage: "",
      power: "",
      seating: 5,
      features: "",
      images: "car-image-1.jpg",
      year: new Date().getFullYear(),
    })
    setEditingModel(null)
    loadModels()
  }

  if (!authenticated) {
    return (
      <div className="admin-login">
        <div className="login-container">
          <h2>Admin Login</h2>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Login
            </button>
          </form>
          <p className="demo-hint">Demo password: {ADMIN_PASSWORD}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <h1>Admin Panel</h1>
          <button onClick={() => setAuthenticated(false)} className="btn btn-outline btn-small">
            Logout
          </button>
        </div>

        <div className="admin-grid">
          <div className="admin-form-section">
            <h2>{editingModel ? "Edit Model" : "Add New Model"}</h2>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Brand</label>
                  <input type="text" name="brand" value={formData.brand} onChange={handleFormChange} required />
                </div>
                <div className="form-group">
                  <label>Model</label>
                  <input type="text" name="model" value={formData.model} onChange={handleFormChange} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Variant</label>
                  <input type="text" name="variant" value={formData.variant} onChange={handleFormChange} />
                </div>
                <div className="form-group">
                  <label>Body Type</label>
                  <select name="body_type" value={formData.body_type} onChange={handleFormChange}>
                    <option value="">Select</option>
                    <option value="Hatchback">Hatchback</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="MPV">MPV</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Fuel Type</label>
                  <select name="fuel_type" value={formData.fuel_type} onChange={handleFormChange}>
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="CNG">CNG</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Transmission</label>
                  <select name="transmission" value={formData.transmission} onChange={handleFormChange}>
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Ex-Showroom Price (₹)</label>
                  <input
                    type="number"
                    name="ex_showroom_price"
                    value={formData.ex_showroom_price}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Mileage (km/l)</label>
                  <input type="number" step="0.1" name="mileage" value={formData.mileage} onChange={handleFormChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Power (bhp)</label>
                  <input type="number" name="power" value={formData.power} onChange={handleFormChange} />
                </div>
                <div className="form-group">
                  <label>Seating</label>
                  <input type="number" name="seating" value={formData.seating} onChange={handleFormChange} />
                </div>
              </div>

              <div className="form-group">
                <label>Features (comma-separated)</label>
                <textarea
                  name="features"
                  value={formData.features}
                  onChange={handleFormChange}
                  rows="3"
                  placeholder="Touchscreen, Cruise Control, Sunroof..."
                ></textarea>
              </div>

              <div className="form-group">
                <label>Primary Image Filename</label>
                <input
                  type="text"
                  name="images"
                  value={formData.images}
                  onChange={handleFormChange}
                  placeholder="car-image-1.jpg"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingModel ? "Update Model" : "Add Model"}
                </button>
                {editingModel && (
                  <button type="button" onClick={() => setEditingModel(null)} className="btn btn-outline">
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="admin-list-section">
            <h2>Models ({models.length})</h2>
            <div className="models-list">
              {models.slice(0, 10).map((model) => (
                <div key={model.id} className="list-item">
                  <div>
                    <h4>
                      {model.brand} {model.model}
                    </h4>
                    <p>₹{model.ex_showroom_price.toLocaleString("en-IN")}</p>
                  </div>
                  <div className="list-actions">
                    <button onClick={() => setEditingModel(model)} className="btn btn-small">
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {models.length > 10 && <p className="text-light">Showing 10 of {models.length} models</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
