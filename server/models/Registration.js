import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
  sapId: { type: String, required: true },
  name: { type: String, required: true },
  program: { type: String, required: true },
  school: { type: String, required: true },
  semester: { type: Number, required: true },
  courses: [{ type: String, required: true }],
  theoryCourses: [{ type: String }],
  nonTheoryCourses: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Registration', registrationSchema);
