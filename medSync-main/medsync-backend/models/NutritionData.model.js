// medsync-backend/models/nutritionData.model.js
import mongoose from 'mongoose';

const nutritionDataSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, index: true }, // Index for search and autocomplete
  category: { type: String, trim: true },
  serving_size: { type: String, trim: true },
  calories: { type: Number },
  protein: { type: Number },
  carbohydrates: { type: Number },
  fat: { type: Number },
  fiber: { type: Number },
  sugars: { type: Number },
  sodium: { type: Number },
  calcium: { type: Number },
  iron: { type: Number },
  vitamin_c: { type: Number },
  potassium: { type: Number },
  // Add more nutrition fields as needed based on your data source
}, {
  timestamps: false // No timestamps for nutrition data (usually static data)
});

// Create a text index for searching by name, category, etc. (Optional, but recommended for text search)
nutritionDataSchema.index({ name: 'text', category: 'text' });


const NutritionData = mongoose.model('NutritionData', nutritionDataSchema, 'nutrition_data'); // 'nutrition_data' is the MongoDB collection name

export default NutritionData;