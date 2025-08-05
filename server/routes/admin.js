import express from 'express';
import Course from '../models/Course.js';
import Registration from '../models/Registration.js';
import multer from 'multer';
import csv from 'csv-parser';
import fs from 'fs';
import { verifyToken } from './auth.js';

const router = express.Router();

// Configure multer for file uploads
const upload = multer({ dest: 'uploads/' });

// Apply authentication middleware to all admin routes
router.use(verifyToken);

// Get all courses
router.get('/courses', async (req, res) => {
  try {
    const courses = await Course.find().sort({ semester: 1, code: 1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Add new course
router.post('/courses', async (req, res) => {
  try {
    const { code, name, semester, type } = req.body;
    
    if (!code || !name || !semester || !type) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if course code already exists
    const existingCourse = await Course.findOne({ code });
    if (existingCourse) {
      return res.status(400).json({ message: 'Course code already exists' });
    }

    const course = new Course({ code, name, semester, type });
    await course.save();
    res.status(201).json({ message: 'Course added successfully', course });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Update course
router.put('/courses/:id', async (req, res) => {
  try {
    const { code, name, semester, type } = req.body;
    
    if (!code || !name || !semester || !type) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if course code already exists (excluding current course)
    const existingCourse = await Course.findOne({ 
      code, 
      _id: { $ne: req.params.id } 
    });
    if (existingCourse) {
      return res.status(400).json({ message: 'Course code already exists' });
    }

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { code, name, semester, type },
      { new: true }
    );

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json({ message: 'Course updated successfully', course });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Delete course
router.delete('/courses/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json({ message: 'Course deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Import courses from CSV
router.post('/courses/import', upload.single('csvFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No CSV file uploaded' });
    }

    const courses = [];
    const duplicates = [];

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on('data', (data) => {
        courses.push({
          code: data.code?.trim(),
          name: data.name?.trim(),
          semester: parseInt(data.semester),
          type: data.type?.trim()
        });
      })
      .on('end', async () => {
        try {
          let importedCount = 0;
          
          for (const courseData of courses) {
            if (!courseData.code || !courseData.name || !courseData.semester || !courseData.type) {
              continue;
            }

            // Check if course already exists
            const existingCourse = await Course.findOne({ code: courseData.code });
            if (existingCourse) {
              duplicates.push(courseData.code);
              continue;
            }

            const course = new Course(courseData);
            await course.save();
            importedCount++;
          }

          // Clean up uploaded file
          fs.unlinkSync(req.file.path);

          res.json({
            message: 'Import completed',
            count: importedCount,
            duplicates: duplicates.length > 0 ? duplicates : undefined
          });
        } catch (err) {
          fs.unlinkSync(req.file.path);
          res.status(500).json({ message: 'Error processing CSV', error: err.message });
        }
      });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get all registrations
router.get('/registrations', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Export registrations to CSV
router.get('/registrations/export', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });
    
    // Create CSV content
    let csvContent = 'SAP ID,Name,Program,School,Semester,Theory Courses,Non-Theory Courses,Registration Date\n';
    
    registrations.forEach(reg => {
      const theoryCourses = reg.theoryCourses ? reg.theoryCourses.join(';') : '';
      const nonTheoryCourses = reg.nonTheoryCourses ? reg.nonTheoryCourses.join(';') : '';
      const date = new Date(reg.createdAt).toLocaleDateString();
      
      csvContent += `"${reg.sapId}","${reg.name}","${reg.program}","${reg.school}",${reg.semester},"${theoryCourses}","${nonTheoryCourses}","${date}"\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="registrations.csv"');
    res.send(csvContent);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get registration statistics
router.get('/stats', async (req, res) => {
  try {
    const totalRegistrations = await Registration.countDocuments();
    const totalCourses = await Course.countDocuments();
    
    const registrationsBySchool = await Registration.aggregate([
      { $group: { _id: '$school', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const registrationsBySemester = await Registration.aggregate([
      { $group: { _id: '$semester', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      totalRegistrations,
      totalCourses,
      registrationsBySchool,
      registrationsBySemester
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
