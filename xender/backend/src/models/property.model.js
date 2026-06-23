import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const propertySchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    city: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    type: { type: String, enum: ['Apartment', 'House', 'Studio'], required: true },
    imageUrls: [{ type: String }],
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

propertySchema.index({ city: 'text' });
propertySchema.index({ price: 1 });

export default model('Property', propertySchema);
