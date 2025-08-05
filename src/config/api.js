// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const API_ENDPOINTS = {
  // Authentication
  LOGIN: `${API_BASE_URL}/api/admin/auth/login`,
  VERIFY: `${API_BASE_URL}/api/admin/auth/verify`,
  
  // Student Registration
  REGISTER: `${API_BASE_URL}/api/registration`,
  
  // Courses
  COURSES: `${API_BASE_URL}/api/courses`,
  
  // Admin Routes
  ADMIN_COURSES: `${API_BASE_URL}/api/admin/courses`,
  ADMIN_REGISTRATIONS: `${API_BASE_URL}/api/admin/registrations`,
  ADMIN_IMPORT_COURSES: `${API_BASE_URL}/api/admin/courses/import`,
  ADMIN_EXPORT_REGISTRATIONS: `${API_BASE_URL}/api/admin/registrations/export`,
}

export default API_BASE_URL
