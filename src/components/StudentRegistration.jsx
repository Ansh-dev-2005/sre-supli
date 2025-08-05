import { useState, useEffect } from 'react'
import { CheckCircleIcon, ExclamationCircleIcon, AcademicCapIcon, BookOpenIcon, UserGroupIcon, Cog6ToothIcon } from '@heroicons/react/24/solid'
import { Link } from 'react-router-dom'
import { API_ENDPOINTS } from '../config/api'

function StudentRegistration() {
  const [formData, setFormData] = useState({
    sapId: '',
    name: '',
    program: '',
    school: '',
    semester: ''
  })
  const [theoryCourses, setTheoryCourses] = useState([])
  const [nonTheoryCourses, setNonTheoryCourses] = useState([])
  const [selectedTheoryCourses, setSelectedTheoryCourses] = useState([])
  const [selectedNonTheoryCourses, setSelectedNonTheoryCourses] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Reset courses when semester changes
    if (name === 'semester') {
      setSelectedTheoryCourses([])
      setSelectedNonTheoryCourses([])
      setTheoryCourses([])
      setNonTheoryCourses([])
    }
  }

  const fetchCourses = async () => {
    if (!formData.semester) return
    
    setLoading(true)
    try {
      // Fetch both theory and non-theory courses
      const [theoryResponse, nonTheoryResponse] = await Promise.all([
        fetch(`${API_ENDPOINTS.COURSES}?semester=${formData.semester}&type=Theory`),
        fetch(`${API_ENDPOINTS.COURSES}?semester=${formData.semester}&type=Non-Theory`)
      ])
      
      const theoryCourses = await theoryResponse.json()
      const nonTheoryCourses = await nonTheoryResponse.json()
      
      setTheoryCourses(theoryCourses)
      setNonTheoryCourses(nonTheoryCourses)
    } catch (error) {
      console.error('Error fetching courses:', error)
      setMessage('Error fetching courses')
    }
    setLoading(false)
  }

  useEffect(() => {
    if (formData.semester) {
      fetchCourses()
    }
  }, [formData.semester])

  const handleTheoryCourseSelection = (courseCode) => {
    setSelectedTheoryCourses(prev => {
      if (prev.includes(courseCode)) {
        return prev.filter(code => code !== courseCode)
      } else {
        if (prev.length >= 4) {
          setMessage('Maximum 4 theory courses allowed')
          return prev
        }
        setMessage('')
        return [...prev, courseCode]
      }
    })
  }

  const handleNonTheoryCourseSelection = (courseCode) => {
    setSelectedNonTheoryCourses(prev => {
      if (prev.includes(courseCode)) {
        return prev.filter(code => code !== courseCode)
      } else {
        setMessage('')
        return [...prev, courseCode]
      }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const allSelectedCourses = [...selectedTheoryCourses, ...selectedNonTheoryCourses]
    
    if (allSelectedCourses.length === 0) {
      setMessage('Please select at least one course')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(API_ENDPOINTS.REGISTER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          courses: allSelectedCourses,
          theoryCourses: selectedTheoryCourses,
          nonTheoryCourses: selectedNonTheoryCourses
        })
      })

      const result = await response.json()
      
      if (response.ok) {
        setMessage('Registration successful!')
        setFormData({
          sapId: '',
          name: '',
          program: '',
          school: '',
          semester: ''
        })
        setSelectedTheoryCourses([])
        setSelectedNonTheoryCourses([])
        setTheoryCourses([])
        setNonTheoryCourses([])
      } else {
        setMessage(result.message || 'Registration failed')
      }
    } catch (error) {
      setMessage('Error submitting registration')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between space-x-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <AcademicCapIcon className="h-8 w-8 text-orange-600" />
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900">UPES University</h1>
              <p className="text-lg text-gray-600">Supplementary Examination Registration</p>
              <p className="text-sm text-orange-600 font-semibold">Student Portal</p>
            </div>
            <Link
              to="/admin/login"
              className="bg-gray-100 hover:bg-gray-200 p-3 rounded-full transition-colors"
              title="Admin Panel"
            >
              <Cog6ToothIcon className="h-6 w-6 text-gray-600" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-orange-500 px-8 py-6">
            <h2 className="text-2xl font-bold text-white">Student Registration Form</h2>
            <p className="text-blue-100 mt-1">Please fill in all required information</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Student Information Section */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2 mb-6">
                <UserGroupIcon className="h-6 w-6 text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-900">Student Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="sapId" className="block text-sm font-medium text-gray-700 mb-2">
                    SAP ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="sapId"
                    name="sapId"
                    value={formData.sapId}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your SAP ID"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="program" className="block text-sm font-medium text-gray-700 mb-2">
                    Program <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="program"
                    name="program"
                    value={formData.program}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  >
                    <option value="">Select Program</option>
                    <option value="B.Tech">B.Tech</option>
                    <option value="M.Tech">M.Tech</option>
                    <option value="MBA">MBA</option>
                    <option value="BBA">BBA</option>
                    <option value="B.Sc">B.Sc</option>
                    <option value="M.Sc">M.Sc</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="school" className="block text-sm font-medium text-gray-700 mb-2">
                    School <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="school"
                    name="school"
                    value={formData.school}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  >
                    <option value="">Select School</option>
                    <option value="School of Advanced Engineering">School of Advanced Engineering</option>
                    <option value="School of Business">School of Business</option>
                    <option value="School of Computer Science">School of Computer Science</option>
                    <option value="School of Design">School of Design</option>
                    <option value="School of Health Sciences & Technology">School of Health Sciences & Technology</option>
                    <option value="School of Law">School of Law</option>
                    <option value="School of Liberal Studies & Media">School of Liberal Studies & Media</option>
                    <option value="School for Life">School for Life</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="semester" className="block text-sm font-medium text-gray-700 mb-2">
                    Current Semester <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="semester"
                    name="semester"
                    value={formData.semester}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  >
                    <option value="">Select Semester</option>
                    {[1,2,3,4,5,6,7,8].map(sem => (
                      <option key={sem} value={sem}>Semester {sem}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Course Selection Section */}
            {formData.semester && (
              <div className="space-y-6 border-t border-gray-200 pt-8">
                <div className="flex items-center space-x-2 mb-6">
                  <BookOpenIcon className="h-6 w-6 text-orange-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Course Selection</h3>
                </div>
                
                {loading && (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-3 text-gray-600">Loading courses...</span>
                  </div>
                )}
                
                {/* Theory Courses Section */}
                {theoryCourses.length > 0 && (
                  <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-semibold text-blue-900 flex items-center">
                        <BookOpenIcon className="h-5 w-5 mr-2" />
                        Theory Courses
                      </h4>
                      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {selectedTheoryCourses.length}/4 Selected
                      </span>
                    </div>
                    <p className="text-blue-700 text-sm mb-4">Maximum 4 theory courses allowed</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {theoryCourses.map(course => (
                        <div key={course.code} className="bg-white rounded-lg border border-blue-200 hover:border-blue-400 transition-colors">
                          <label className="flex items-start p-4 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={selectedTheoryCourses.includes(course.code)}
                              onChange={() => handleTheoryCourseSelection(course.code)}
                              className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <div className="ml-3 flex-1">
                              <div className="font-semibold text-gray-900">{course.code}</div>
                              <div className="text-gray-700 text-sm">{course.name}</div>
                              <div className="text-blue-600 text-xs mt-1">Semester {course.semester}</div>
                            </div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Non-Theory Courses Section */}
                {nonTheoryCourses.length > 0 && (
                  <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-semibold text-orange-900 flex items-center">
                        <AcademicCapIcon className="h-5 w-5 mr-2" />
                        Non-Theory Courses
                      </h4>
                      <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {selectedNonTheoryCourses.length} Selected
                      </span>
                    </div>
                    <p className="text-orange-700 text-sm mb-4">No limit on non-theory courses</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {nonTheoryCourses.map(course => (
                        <div key={course.code} className="bg-white rounded-lg border border-orange-200 hover:border-orange-400 transition-colors">
                          <label className="flex items-start p-4 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={selectedNonTheoryCourses.includes(course.code)}
                              onChange={() => handleNonTheoryCourseSelection(course.code)}
                              className="mt-1 h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                            />
                            <div className="ml-3 flex-1">
                              <div className="font-semibold text-gray-900">{course.code}</div>
                              <div className="text-gray-700 text-sm">{course.name}</div>
                              <div className="text-orange-600 text-xs mt-1">Semester {course.semester}</div>
                            </div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {!loading && theoryCourses.length === 0 && nonTheoryCourses.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <BookOpenIcon className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p>No courses available for the selected semester</p>
                  </div>
                )}
              </div>
            )}

            {/* Selected Courses Summary */}
            {(selectedTheoryCourses.length > 0 || selectedNonTheoryCourses.length > 0) && (
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <div className="flex items-center mb-4">
                  <CheckCircleIcon className="h-6 w-6 text-green-600 mr-2" />
                  <h3 className="text-lg font-semibold text-green-900">
                    Selected Courses ({selectedTheoryCourses.length + selectedNonTheoryCourses.length})
                  </h3>
                </div>
                
                {selectedTheoryCourses.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-medium text-green-800 mb-2">Theory Courses ({selectedTheoryCourses.length})</h4>
                    <div className="space-y-1">
                      {selectedTheoryCourses.map(courseCode => {
                        const course = theoryCourses.find(c => c.code === courseCode)
                        return (
                          <div key={courseCode} className="text-sm text-green-700 bg-white px-3 py-2 rounded border border-green-200">
                            <span className="font-medium">{courseCode}</span> - {course?.name}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                {selectedNonTheoryCourses.length > 0 && (
                  <div>
                    <h4 className="font-medium text-green-800 mb-2">Non-Theory Courses ({selectedNonTheoryCourses.length})</h4>
                    <div className="space-y-1">
                      {selectedNonTheoryCourses.map(courseCode => {
                        const course = nonTheoryCourses.find(c => c.code === courseCode)
                        return (
                          <div key={courseCode} className="text-sm text-green-700 bg-white px-3 py-2 rounded border border-green-200">
                            <span className="font-medium">{courseCode}</span> - {course?.name}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Message Display */}
            {message && (
              <div className={`rounded-lg p-4 flex items-center ${
                message.includes('successful') 
                  ? 'bg-green-50 border border-green-200 text-green-800' 
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}>
                {message.includes('successful') ? (
                  <CheckCircleIcon className="h-5 w-5 mr-2 text-green-600" />
                ) : (
                  <ExclamationCircleIcon className="h-5 w-5 mr-2 text-red-600" />
                )}
                {message}
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-center pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading || (selectedTheoryCourses.length === 0 && selectedNonTheoryCourses.length === 0)}
                className={`px-8 py-4 rounded-lg font-semibold text-white transition-all duration-200 flex items-center space-x-2 ${
                  loading || (selectedTheoryCourses.length === 0 && selectedNonTheoryCourses.length === 0)
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600 transform hover:scale-105 shadow-lg hover:shadow-xl'
                }`}
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <AcademicCapIcon className="h-5 w-5" />
                    <span>Register for Supplementary Exam</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600">
          <p className="text-sm">© 2025 UPES University</p>
          <p className="text-xs mt-1">For technical support, contact: support@upes.ac.in</p>
        </div>
      </div>
    </div>
  )
}

export default StudentRegistration
