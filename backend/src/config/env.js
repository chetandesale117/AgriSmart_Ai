import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // MongoDB
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/agro-ai',
  
  // JWT
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  jwtExpire: process.env.JWT_EXPIRE || '7d',
  
  // ML Service
  mlServiceUrl: process.env.ML_SERVICE_URL || 'http://localhost:8000',
  cropPredictionEndpoint: process.env.CROP_PREDICTION_ENDPOINT || '/predict-crop',
  soilMoistureEndpoint: process.env.SOIL_MOISTURE_ENDPOINT || '/predict-soil-moisture',
  
  // External APIs
  weatherApiKey: process.env.WEATHER_API_KEY,
  weatherApiUrl: process.env.WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5/weather',
  diseaseDetectionApiUrl: process.env.DISEASE_DETECTION_API_URL,
  diseaseDetectionApiKey: process.env.DISEASE_DETECTION_API_KEY,
  
  // File Upload
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 5242880, // 5MB
  uploadPath: process.env.UPLOAD_PATH || './uploads',
  
  // CORS
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
};

