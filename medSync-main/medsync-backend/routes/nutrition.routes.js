import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

const NUTRITION_COLLECTION_NAME = 'nutrition_data';
const FOOD_NAME_FIELD = 'name';

// Helper function to escape regex special characters
const escapeRegex = (text) => {
  return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
};

// GET nutrition info based on full or partial name
router.get('/nutrition', async (req, res) => {
  try {
    const query = req.query.q;

    if (!query || !query.trim()) {
      return res.status(400).json({ message: 'Search query parameter "q" is required.' });
    }

    const trimmedQuery = query.trim();

    // 1. Try exact match first
    let nutritionResult = await mongoose.connection
      .collection(NUTRITION_COLLECTION_NAME)
      .findOne({ [FOOD_NAME_FIELD]: trimmedQuery });

    // 2. If not found, try case-insensitive partial match using escaped regex
    if (!nutritionResult) {
      const escaped = escapeRegex(trimmedQuery);
      const searchQuery = {
        [FOOD_NAME_FIELD]: { $regex: escaped, $options: 'i' },
      };

      nutritionResult = await mongoose.connection
        .collection(NUTRITION_COLLECTION_NAME)
        .findOne(searchQuery);
    }

    if (nutritionResult) {
      return res.status(200).json(nutritionResult);
    } else {
      return res.status(404).json({ message: `Nutrition information not found for: "${query}"` });
    }
  } catch (error) {
    console.error('Error fetching nutrition information:', error);
    res.status(500).json({ message: 'Failed to fetch nutrition information.', error: error.message });
  }
});

// GET food name suggestions for autocomplete
router.get('/suggestions', async (req, res) => {
  try {
    const prefix = req.query.prefix;

    if (!prefix || !prefix.trim()) {
      return res.status(400).json({ message: 'Prefix query parameter is required.' });
    }

    const searchTerm = escapeRegex(prefix.trim().toLowerCase());
    const suggestionQuery = {
      [FOOD_NAME_FIELD]: { $regex: `^${searchTerm}`, $options: 'i' },
    };

    const suggestions = await mongoose.connection
      .collection(NUTRITION_COLLECTION_NAME)
      .find(suggestionQuery)
      .limit(10)
      .sort({ [FOOD_NAME_FIELD]: 1 })
      .project({ _id: 0, [FOOD_NAME_FIELD]: 1 })
      .toArray();

    const suggestionNames = suggestions.map((item) => item[FOOD_NAME_FIELD]);

    res.status(200).json(suggestionNames);
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    res.status(500).json({ message: 'Failed to fetch suggestions.', error: error.message });
  }
});

export default router;
