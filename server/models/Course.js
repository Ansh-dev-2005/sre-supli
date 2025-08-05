import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  semester: { type: Number, required: true },
  type: { type: String, enum: ['Theory', 'Non-Theory'], required: true }
});

export default mongoose.model('Course', courseSchema);
