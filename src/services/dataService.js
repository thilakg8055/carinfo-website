import carsData from "../data/cars.json"

const dataStore = JSON.parse(JSON.stringify(carsData))

export const getAllBrands = async () => {
  const brands = [...new Set(dataStore.map((car) => car.brand))]
  return brands.map((name, idx) => ({ id: name.toLowerCase(), name }))
}

export const getModelsByBrand = async (brandId) => {
  return dataStore.filter((car) => car.brand.toLowerCase() === brandId.toLowerCase())
}

export const getModelById = async (modelId) => {
  return dataStore.find((car) => car.id === modelId)
}

export const getAllModels = async () => {
  return dataStore
}

export const searchModels = async (filters) => {
  let results = dataStore

  if (filters.search) {
    const search = filters.search.toLowerCase()
    results = results.filter(
      (car) =>
        car.brand.toLowerCase().includes(search) ||
        car.model.toLowerCase().includes(search) ||
        car.variant?.toLowerCase().includes(search),
    )
  }

  if (filters.brand) {
    results = results.filter((car) => car.brand === filters.brand)
  }

  if (filters.fuelType) {
    results = results.filter((car) => car.fuel_type === filters.fuelType)
  }

  if (filters.transmission) {
    results = results.filter((car) => car.transmission === filters.transmission)
  }

  if (filters.bodyType) {
    results = results.filter((car) => car.body_type === filters.bodyType)
  }

  if (filters.priceMin || filters.priceMax) {
    results = results.filter(
      (car) =>
        car.ex_showroom_price >= (filters.priceMin || 0) && car.ex_showroom_price <= (filters.priceMax || 10000000),
    )
  }

  return results
}

export const addModel = async (model) => {
  dataStore.push(model)
  return model
}

export const updateModel = async (modelId, updatedModel) => {
  const index = dataStore.findIndex((car) => car.id === modelId)
  if (index !== -1) {
    dataStore[index] = { ...dataStore[index], ...updatedModel }
  }
  return dataStore[index]
}
