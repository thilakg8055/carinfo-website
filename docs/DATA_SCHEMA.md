# Data Schema Documentation

## Car Model Schema

\`\`\`typescript
interface CarModel {
  id: string                    // Unique identifier
  brand: string                 // Car brand (e.g., "Maruti", "Hyundai")
  model: string                 // Model name (e.g., "Swift")
  variant: string               // Variant name (e.g., "LXi")
  body_type: string            // Hatchback, Sedan, SUV, MPV, Coupe
  fuel_type: string            // Petrol, Diesel, CNG, Hybrid, Electric
  transmission: string         // Manual, Automatic
  ex_showroom_price: number    // Ex-showroom price in INR
  on_road_price: number        // On-road price in INR (optional)
  state: string                // State (e.g., "Maharashtra")
  city: string                 // City (e.g., "Mumbai")
  mileage: number              // Fuel efficiency in km/l
  power: number                // Engine power in bhp
  seating: number              // Number of seats
  year: number                 // Launch year
  features: string[]           // Array of features
  images: string[]             // Array of image filenames
  variants: Variant[]          // Array of variant options
}

interface Variant {
  name: string                 // Variant name
  ex_showroom_price: number   // Price for this variant
}
\`\`\`

## Sample CSV Format

\`\`\`
id,brand,model,variant,body_type,fuel_type,transmission,ex_showroom_price,mileage,power,seating,year,features,images
model-1,Maruti,Swift,LXi,Hatchback,Petrol,Manual,530000,23.2,83,5,2024,"Power Windows;Central Locking",swift-1.jpg
\`\`\`

## Database Structure (if using SQL)

\`\`\`sql
CREATE TABLE cars (
  id VARCHAR(50) PRIMARY KEY,
  brand VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  variant VARCHAR(100),
  body_type VARCHAR(50),
  fuel_type VARCHAR(50),
  transmission VARCHAR(50),
  ex_showroom_price INT,
  on_road_price INT,
  state VARCHAR(100),
  city VARCHAR(100),
  mileage DECIMAL(5,2),
  power INT,
  seating INT,
  year INT,
  features JSON,
  images JSON,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

CREATE TABLE variants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  car_id VARCHAR(50) REFERENCES cars(id),
  name VARCHAR(100),
  ex_showroom_price INT
);
