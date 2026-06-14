

import User from './user.model.js';

const Seller = User.discriminator('Seller', User.schema); // Create a discriminator model for Seller

export default Seller;