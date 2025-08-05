import mongoose from 'mongoose';
import Course from './models/Course.js';
import dotenv from 'dotenv';

dotenv.config();

const sampleCourses = [
  // Semester 1 - Theory
  { code: 'CS101', name: 'Introduction to Programming', semester: 1, type: 'Theory' },
  { code: 'MA101', name: 'Mathematics I', semester: 1, type: 'Theory' },
  { code: 'PH101', name: 'Physics I', semester: 1, type: 'Theory' },
  { code: 'CH101', name: 'Chemistry', semester: 1, type: 'Theory' },
  
  // Semester 1 - Non-Theory
  { code: 'CS101L', name: 'Programming Lab', semester: 1, type: 'Non-Theory' },
  { code: 'PH101L', name: 'Physics Lab', semester: 1, type: 'Non-Theory' },
  
  // Semester 2 - Theory
  { code: 'CS201', name: 'Data Structures', semester: 2, type: 'Theory' },
  { code: 'MA201', name: 'Mathematics II', semester: 2, type: 'Theory' },
  { code: 'EC201', name: 'Digital Electronics', semester: 2, type: 'Theory' },
  { code: 'EN201', name: 'Communication Skills', semester: 2, type: 'Theory' },
  
  // Semester 2 - Non-Theory
  { code: 'CS201L', name: 'Data Structures Lab', semester: 2, type: 'Non-Theory' },
  { code: 'EC201L', name: 'Digital Electronics Lab', semester: 2, type: 'Non-Theory' },
  
  // Semester 3 - Theory
  { code: 'CS301', name: 'Algorithms', semester: 3, type: 'Theory' },
  { code: 'CS302', name: 'Database Management Systems', semester: 3, type: 'Theory' },
  { code: 'CS303', name: 'Operating Systems', semester: 3, type: 'Theory' },
  { code: 'MA301', name: 'Discrete Mathematics', semester: 3, type: 'Theory' },
  
  // Semester 3 - Non-Theory
  { code: 'CS301L', name: 'Algorithms Lab', semester: 3, type: 'Non-Theory' },
  { code: 'CS302L', name: 'DBMS Lab', semester: 3, type: 'Non-Theory' },
  
  // Semester 4 - Theory
  { code: 'CS401', name: 'Computer Networks', semester: 4, type: 'Theory' },
  { code: 'CS402', name: 'Software Engineering', semester: 4, type: 'Theory' },
  { code: 'CS403', name: 'Computer Graphics', semester: 4, type: 'Theory' },
  { code: 'CS404', name: 'Theory of Computation', semester: 4, type: 'Theory' },
  
  // Semester 4 - Non-Theory
  { code: 'CS401L', name: 'Networks Lab', semester: 4, type: 'Non-Theory' },
  { code: 'CS402L', name: 'Software Engineering Lab', semester: 4, type: 'Non-Theory' },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing courses
    await Course.deleteMany({});
    console.log('Cleared existing courses');
    
    // Insert sample courses
    await Course.insertMany(sampleCourses);
    console.log('Sample courses inserted successfully');
    
    console.log(`Inserted ${sampleCourses.length} courses`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
