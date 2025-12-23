import axios from "axios";

// Plant Disease Detection API configuration
// This would integrate with an external API like Plant.id or a custom ML backend
const DISEASE_API_URL = import.meta.env.VITE_DISEASE_API_URL || "https://api.plant.id/v3";
const DISEASE_API_KEY = import.meta.env.VITE_DISEASE_API_KEY || "demo";

export interface DiseaseDetectionInput {
  image: string; // Base64 encoded image
  cropType: string;
}

export interface DiseaseDetectionOutput {
  disease: string;
  probability: number;
  severity: "Low" | "Medium" | "High";
  treatment: string[];
  prevention: string[];
}

export const detectDisease = async (data: DiseaseDetectionInput): Promise<DiseaseDetectionOutput> => {
  try {
    // In production, this would call an actual plant disease detection API
    // Example with Plant.id API:
    // const response = await axios.post(
    //   `${DISEASE_API_URL}/health_assessment`,
    //   {
    //     images: [data.image],
    //     modifiers: ["crops_fast", "similar_images"],
    //     disease_details: ["cause", "description", "treatment"],
    //   },
    //   {
    //     headers: {
    //       "Api-Key": DISEASE_API_KEY,
    //       "Content-Type": "application/json",
    //     },
    //   }
    // );
    
    // For demo purposes, we'll use mock data
    // Replace this with actual API call in production
    throw new Error("API not configured - using mock data");
  } catch (error) {
    // Fallback to mock data for demo
    return mockDiseaseDetection(data);
  }
};

// Mock disease detection for demo purposes
const mockDiseaseDetection = async (data: DiseaseDetectionInput): Promise<DiseaseDetectionOutput> => {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const diseases: Record<string, DiseaseDetectionOutput[]> = {
    tomato: [
      {
        disease: "Early Blight",
        probability: 87 + Math.random() * 10,
        severity: "Medium",
        treatment: [
          "Apply copper-based fungicide",
          "Remove infected leaves immediately",
          "Improve air circulation between plants",
        ],
        prevention: [
          "Practice crop rotation every 2-3 years",
          "Apply mulch around plants",
          "Avoid overhead watering",
        ],
      },
      {
        disease: "Late Blight",
        probability: 92 + Math.random() * 5,
        severity: "High",
        treatment: [
          "Apply chlorothalonil fungicide",
          "Remove and destroy infected plants",
          "Ensure good drainage",
        ],
        prevention: [
          "Use resistant varieties",
          "Avoid planting near potatoes",
          "Monitor weather conditions",
        ],
      },
    ],
    potato: [
      {
        disease: "Potato Blight",
        probability: 89 + Math.random() * 8,
        severity: "High",
        treatment: [
          "Apply mancozeb fungicide",
          "Remove infected tubers",
          "Improve field drainage",
        ],
        prevention: [
          "Use certified seed potatoes",
          "Crop rotation every 3 years",
          "Destroy volunteer plants",
        ],
      },
    ],
    pepper: [
      {
        disease: "Bacterial Spot",
        probability: 78 + Math.random() * 15,
        severity: "Medium",
        treatment: [
          "Apply copper-based bactericide",
          "Remove infected plant parts",
          "Reduce humidity in greenhouse",
        ],
        prevention: [
          "Use disease-free seeds",
          "Avoid working with wet plants",
          "Ensure proper spacing",
        ],
      },
    ],
    corn: [
      {
        disease: "Gray Leaf Spot",
        probability: 81 + Math.random() * 12,
        severity: "Medium",
        treatment: [
          "Apply strobilurin fungicide",
          "Improve air circulation",
          "Remove crop debris after harvest",
        ],
        prevention: [
          "Use resistant hybrids",
          "Rotate with non-host crops",
          "Reduce tillage to bury residue",
        ],
      },
    ],
    default: [
      {
        disease: "Leaf Spot Disease",
        probability: 75 + Math.random() * 15,
        severity: "Low",
        treatment: [
          "Apply neem oil spray",
          "Remove affected leaves",
          "Increase plant spacing",
        ],
        prevention: [
          "Proper watering schedule",
          "Avoid leaf wetness",
          "Regular inspection",
        ],
      },
    ],
  };

  const cropDiseases = diseases[data.cropType] || diseases.default;
  return cropDiseases[Math.floor(Math.random() * cropDiseases.length)];
};

export default { detectDisease };
