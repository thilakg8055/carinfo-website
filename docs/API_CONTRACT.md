# API Contract Documentation

## Overview
This document describes the API endpoints expected by the CarPortal frontend.

## Base URL
- Development: `http://localhost:3000/api`
- Production: `https://api.carportal.example.com/api`

## Endpoints

### GET /cars
Fetch all cars

**Query Parameters:**
- `brand` (optional): Filter by brand
- `priceMin` (optional): Minimum price
- `priceMax` (optional): Maximum price
- `fuelType` (optional): Filter by fuel type
- `transmission` (optional): Filter by transmission
- `bodyType` (optional): Filter by body type

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "model-id",
      "brand": "Maruti",
      "model": "Swift",
      ...
    }
  ]
}
\`\`\`

### GET /cars/:id
Fetch single car details

**Response:**
\`\`\`json
{
  "success": true,
  "data": { ... }
}
\`\`\`

### POST /cars
Add new car (Admin only)

**Request Body:**
\`\`\`json
{
  "brand": "string",
  "model": "string",
  ...
}
\`\`\`

### PUT /cars/:id
Update car (Admin only)

### DELETE /cars/:id
Delete car (Admin only)

### GET /cars/search
Search cars

**Query:** `?q=keyword`

### GET /prices/:modelId
Get on-road pricing

**Query:** `?state=Maharashtra`

**Response:**
\`\`\`json
{
  "modelId": "id",
  "exShowroom": 530000,
  "onRoad": 612000,
  "state": "Maharashtra"
}
\`\`\`

### POST /admin/login
Admin authentication

**Request:**
\`\`\`json
{
  "username": "admin",
  "password": "password"
}
\`\`\`

## Error Responses

\`\`\`json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
\`\`\`

## Authentication
- Include `Authorization: Bearer <token>` header for admin endpoints
