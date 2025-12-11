import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  composition: { type: String, required: true },
  description: { type: String, required: true },
  benefits: { type: String, required: true },
  indications: { type: String, required: true },
  imageUrl: { type: String, required: true },
  imagePublicId: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
