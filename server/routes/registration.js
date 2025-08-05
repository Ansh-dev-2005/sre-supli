import express from 'express';
import Registration from '../models/Registration.js';

const router = express.Router();

// Register for supplementary exam
router.post('/', async (req, res) => {
  try {
    const { sapId, name, program, school, semester, courses, theoryCourses = [], nonTheoryCourses = [] } = req.body;
    
    if (!sapId || !name || !program || !school || !semester || !courses) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    
    if (theoryCourses.length > 4) {
      return res.status(400).json({ message: 'Maximum 4 theory courses allowed.' });
    }
    
    if (courses.length === 0) {
      return res.status(400).json({ message: 'At least one course must be selected.' });
    }
    
    const registration = new Registration({ 
      sapId, 
      name, 
      program, 
      school, 
      semester, 
      courses, 
      theoryCourses, 
      nonTheoryCourses 
    });
    
    await registration.save();
    res.status(201).json({ message: 'Registration successful.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
