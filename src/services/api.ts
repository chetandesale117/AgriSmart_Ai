import axios from "axios";

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Crop Prediction API
export interface CropPredictionInput {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
}

export interface CropPredictionOutput {
  crop: string;
  confidence: number;
  season: string;
  tips: string[];
}

export const predictCrop = async (data: CropPredictionInput): Promise<CropPredictionOutput> => {
  const response = await api.post<CropPredictionOutput>("/predict-crop", data);
  return response.data;
};

// Soil Moisture Prediction API
export interface SoilMoistureInput {
  soilType: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  previousMoisture?: number;
}

export interface SoilMoistureOutput {
  moistureLevel: "Low" | "Medium" | "High";
  moisturePercentage: number;
  irrigationNeeded: boolean;
  recommendation: string;
  waterAmount: string;
}

export const predictSoilMoisture = async (data: SoilMoistureInput): Promise<SoilMoistureOutput> => {
  const response = await api.post<SoilMoistureOutput>("/predict-soil-moisture", data);
  return response.data;
};

export default api;
