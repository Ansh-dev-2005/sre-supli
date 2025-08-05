import express from 'express';
import Course from '../models/Course.js';

const router = express.Router();

// Get courses by semester and type (or all previous semesters)
router.get('/', async (req, res) => {
  try {
    const { semester, type } = req.query;
    if (!semester || !type) {
      return res.status(400).json({ message: 'Semester and type are required.' });
    }
    // Find all courses up to the selected semester and matching type
    const courses = await Course.find({
      semester: { $lte: Number(semester) },
      type
    });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
