import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import BrandPage from "./pages/BrandPage"
import ModelPage from "./pages/ModelPage"
import SearchResults from "./pages/SearchResults"
import Compare from "./pages/Compare"
import Admin from "./pages/Admin"
import NotFound from "./pages/NotFound"
import "./App.css"

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/brand/:brandId" element={<BrandPage />} />
          <Route path="/model/:modelId" element={<ModelPage />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
