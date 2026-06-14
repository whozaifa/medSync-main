// medsync-backend/routes/medication.routes.js
import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

// **IMPORTANT: Set the correct collection name here based on your database info!**
const MEDICATION_COLLECTION_NAME = 'medicines'; // <-----  Set to 'medicines' based on your info!

// Field names - these seem to match your data structure, but double-check if needed
const BRAND_NAME_FIELD = 'brand_name';
const GENERIC_ALTERNATIVES_FIELD = 'generic_alternatives';
const DRUG_CLASS_FIELD = 'drug_class';
const INDICATION_FIELD = 'indication';


// GET medications search results from MongoDB
router.get('/search', async (req, res) => {
    try {
        const query = req.query.q;

        if (!query) {
            return res.status(400).json({ message: 'Search query parameter "q" is required.' });
        }

        const searchQuery = {
            $or: [
                { [BRAND_NAME_FIELD]: { $regex: query, $options: 'i' } },
                { [GENERIC_ALTERNATIVES_FIELD]: { $elemMatch: { $regex: query, $options: 'i' } } },
                { [DRUG_CLASS_FIELD]: { $regex: query, $options: 'i' } },
                { [INDICATION_FIELD]: { $regex: query, $options: 'i' } }
            ]
        };

        const cursor = mongoose.connection.collection(MEDICATION_COLLECTION_NAME)
            .find(searchQuery)
            .limit(50);
        const medications = await cursor.toArray();

        res.status(200).json(medications);

    } catch (error) {
        console.error('Error searching medications in MongoDB:', error);
        res.status(500).json({ message: 'Failed to perform medication search.', error: error.message });
    }
});


// GET medication name suggestions for autocomplete from MongoDB
router.get('/suggestions', async (req, res) => {
    try {
        const prefix = req.query.prefix;

        if (!prefix) {
            return res.status(400).json({ message: 'Prefix query parameter is required for suggestions.' });
        }

        const suggestionQuery = {
            $or: [
                { [BRAND_NAME_FIELD]: { $regex: prefix, $options: 'i' } },
                { [GENERIC_ALTERNATIVES_FIELD]: { $elemMatch: { $regex: prefix, $options: 'i' } } }
            ]
        };

        const cursor = mongoose.connection.collection(MEDICATION_COLLECTION_NAME)
            .find(suggestionQuery)
            .sort({ [BRAND_NAME_FIELD]: 1 })
            .limit(15);
        const suggestions = await cursor.toArray();

        const suggestionSet = new Set();
        suggestions.forEach(med => {
            if (med.brand_name && med.brand_name.toLowerCase().includes(prefix.toLowerCase())) {
                suggestionSet.add(med.brand_name);
            }
            if (Array.isArray(med.generic_alternatives)) {
                med.generic_alternatives.forEach(gen => {
                    if (gen.toLowerCase().includes(prefix.toLowerCase())) {
                        suggestionSet.add(gen);
                    }
                });
            }
        });

        res.status(200).json(Array.from(suggestionSet));
    } catch (error) {
        console.error('Error fetching medication name suggestions from MongoDB:', error);
        res.status(500).json({ message: 'Failed to fetch medication name suggestions.', error: error.message });
    }
});



export default router;