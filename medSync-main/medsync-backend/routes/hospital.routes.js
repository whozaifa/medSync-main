// medsync-backend/routes/hospital.routes.js
import express from 'express';
import axios from 'axios';

const router = express.Router();

// Helper function to calculate the distance (in km) between two geographic coordinates using the Haversine formula
const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

router.get('/nearby-hospitals', async (req, res) => {
  try {
    const { latitude, longitude, radius } = req.query;
    if (!latitude || !longitude || !radius) {
      return res.status(400).json({
        message:
          'Latitude, longitude, and radius are required parameters.',
      });
    }
    
    // Convert the radius from kilometers to meters
    const radiusInMeters = parseFloat(radius) * 1000;
    
    // Build the Overpass API query.
    // We query for nodes, ways, and relations tagged as hospital within the radius.
    // "out tags center;" ensures that for ways/relations a center point is returned.
    const query = `
      [out:json];
      (
        node["amenity"="hospital"](around:${radiusInMeters},${latitude},${longitude});
        way["amenity"="hospital"](around:${radiusInMeters},${latitude},${longitude});
        relation["amenity"="hospital"](around:${radiusInMeters},${latitude},${longitude});
      );
      out tags center;
    `;
    
    const response = await axios.post(
      'https://overpass-api.de/api/interpreter',
      query,
      { headers: { 'Content-Type': 'text/plain' } }
    );
    
    const data = response.data;
    
    // Process the Overpass data and calculate the distance.
    const hospitals = data.elements.map((element) => {
      // For nodes, lat/lon are directly available.
      // For ways/relations, a "center" field is provided.
      const lat = element.lat || (element.center && element.center.lat);
      const lon = element.lon || (element.center && element.center.lon);
      
      // Calculate the distance from the user's location to the hospital.
      const distance = haversineDistance(
        parseFloat(latitude),
        parseFloat(longitude),
        parseFloat(lat),
        parseFloat(lon)
      );
      
      // Build a formatted address if possible.
      const address =
        element.tags['addr:full'] ||
        `${element.tags['addr:housenumber'] ? element.tags['addr:housenumber'] + ' ' : ''}${
          element.tags['addr:street'] || ''
        }${element.tags['addr:city'] ? ', ' + element.tags['addr:city'] : ''}`.trim();
      
      return {
        id: element.id,
        name: element.tags.name || 'Unnamed Hospital',
        address: address || 'Address not available',
        phone: element.tags['contact:phone'] || element.tags.phone || 'Not available',
        website: element.tags.website || 'Not available',
        opening_hours: element.tags.opening_hours || 'Not available',
        operator: element.tags.operator || 'Not available',
        capacity: element.tags.capacity || 'Not available',
        amenity: element.tags.amenity || 'hospital',
        latitude: lat,
        longitude: lon,
        distance: parseFloat(distance.toFixed(2)), // Distance in km
        // You can add additional tags here as needed.
      };
    });
    
    // Sort the hospitals by distance (ascending)
    hospitals.sort((a, b) => a.distance - b.distance);
    
    res.status(200).json(hospitals);
  } catch (error) {
    console.error('Error fetching hospitals from Overpass API:', error);
    res.status(500).json({
      message: 'Failed to fetch nearby hospitals.',
      error: error.message,
    });
  }
});

export default router;
