import axios from 'axios';

const API = axios.create({
  baseURL: 'https://elearning-backend.up.railway.app',
});

// Add token to requests
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Set proper content type for FormData
    if (config.data instanceof FormData) {
      config.headers['Content-Type'] = 'multipart/form-data';
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth API
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
  updateDetails: (data) => API.put('/auth/updatedetails', data),
  updatePassword: (data) => API.put('/auth/updatepassword', data),
};

// Course API
export const courseAPI = {
  getCourses: (params) => API.get('/courses', { params }),
  getCourse: (id) => API.get(`/courses/${id}`),
  createCourse: (data) => API.post('/courses', data),
  updateCourse: (id, data) => API.put(`/courses/${id}`, data),
  deleteCourse: (id) => API.delete(`/courses/${id}`),
  enrollCourse: (id) => API.post(`/courses/${id}/enroll`),
  getInstructorCourses: () => API.get('/courses/instructor/my-courses'),
};

// Quiz API
export const quizAPI = {
  getCourseQuizzes: (courseId) => API.get(`/quizzes/course/${courseId}`),
  getQuiz: (id) => API.get(`/quizzes/${id}`),
  createQuiz: (data) => API.post('/quizzes', data),
  updateQuiz: (id, data) => API.put(`/quizzes/${id}`, data),
  deleteQuiz: (id) => API.delete(`/quizzes/${id}`),
  submitQuiz: (id, data) => API.post(`/quizzes/${id}/submit`, data),
  getQuizResults: (id) => API.get(`/quizzes/${id}/results`),
  getAllQuizResults: (id) => API.get(`/quizzes/${id}/all-results`),
};

// User API
export const userAPI = {
  getUsers: () => API.get('/users'),
  getUser: (id) => API.get(`/users/${id}`),
  updateUser: (id, data) => API.put(`/users/${id}`, data),
  deleteUser: (id) => API.delete(`/users/${id}`),
  getStudentEnrollments: () => API.get('/users/student/enrollments'),
  updateProgress: (enrollmentId, data) =>
    API.put(`/users/student/progress/${enrollmentId}`, data),
  getStudentDashboard: () => API.get('/users/student/dashboard'),
  getInstructorDashboard: () => API.get('/users/instructor/dashboard'),
  getAdminDashboard: () => API.get('/users/admin/dashboard'),
  approveInstructor: (id) => API.put(`/users/approve-instructor/${id}`),
  rejectInstructor: (id) => API.delete(`/users/reject-instructor/${id}`),
};

// School API
export const schoolAPI = {
  getSchools: (params) => API.get('/schools', { params }),
  getSchool: (id) => API.get(`/schools/${id}`),
  createSchool: (data) => API.post('/schools', data),
  updateSchool: (id, data) => API.put(`/schools/${id}`, data),
  deleteSchool: (id) => API.delete(`/schools/${id}`),
};

export default API;
