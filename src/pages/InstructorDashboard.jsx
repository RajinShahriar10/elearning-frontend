import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Users, Star, TrendingUp, Plus, Edit, Trash, Eye, EyeOff } from 'lucide-react';
import { userAPI, courseAPI } from '../utils/api';
import toast from 'react-hot-toast';

const InstructorDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
    fetchCourses();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await userAPI.getInstructorDashboard();
      setDashboardData(response.data.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await courseAPI.getInstructorCourses();
      setCourses(response.data.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const handleDeleteCourse = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this course?')) return;

    setActionLoading(id);
    try {
      await courseAPI.deleteCourse(id);
      toast.success('Course deleted successfully');
      fetchCourses();
      fetchDashboard();
    } catch (error) {
      toast.error('Failed to delete course');
    } finally {
      setActionLoading(null);
    }
  };

  const handleEditCourse = (e, id) => {
    e.stopPropagation();
    navigate(`/instructor/edit-course/${id}`);
  };

  const handleTogglePublish = async (e, course) => {
    e.stopPropagation();
    setActionLoading(course._id);
    try {
      await courseAPI.updateCourse(course._id, { isPublished: !course.isPublished });
      toast.success(course.isPublished ? 'Course unpublished' : 'Course published successfully');
      fetchCourses();
    } catch (error) {
      toast.error('Failed to update course');
    } finally {
      setActionLoading(null);
    }
  };

  const handleViewCourse = (id) => {
    navigate(`/courses/${id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const stats = dashboardData?.stats || {};

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">Instructor Dashboard</h1>
            <Link to="/instructor/create-course" className="btn-primary flex items-center space-x-2">
              <Plus className="h-5 w-5" />
              <span>Create Course</span>
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Total Courses</p>
                  <p className="text-3xl font-bold">{stats.totalCourses || 0}</p>
                </div>
                <BookOpen className="h-12 w-12 text-primary-600 opacity-20" />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Total Students</p>
                  <p className="text-3xl font-bold">{stats.totalStudents || 0}</p>
                </div>
                <Users className="h-12 w-12 text-green-600 opacity-20" />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Enrollments</p>
                  <p className="text-3xl font-bold">{stats.totalEnrollments || 0}</p>
                </div>
                <TrendingUp className="h-12 w-12 text-yellow-600 opacity-20" />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Avg Rating</p>
                  <p className="text-3xl font-bold">{stats.averageRating || 0}</p>
                </div>
                <Star className="h-12 w-12 text-blue-600 opacity-20" />
              </div>
            </div>
          </div>

          {/* My Courses */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">My Courses</h2>

            {courses.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-400 mb-4">No courses created yet</p>
                <Link to="/instructor/create-course" className="btn-primary inline-block">
                  Create Your First Course
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <div 
                    key={course._id} 
                    className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow duration-300 border-2 border-transparent hover:border-primary-500"
                    onClick={() => handleViewCourse(course._id)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        course.isPublished
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      }`}>
                        {course.isPublished ? 'Published' : 'Draft'}
                      </span>
                      <div className="flex space-x-2 relative z-10">
                        <button 
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleTogglePublish(e, course);
                          }}
                          disabled={actionLoading === course._id}
                          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors cursor-pointer"
                          title={course.isPublished ? 'Unpublish' : 'Publish'}
                          style={{ pointerEvents: 'auto' }}
                        >
                          {actionLoading === course._id ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                          ) : course.isPublished ? (
                            <EyeOff className="h-4 w-4 text-orange-600" />
                          ) : (
                            <Eye className="h-4 w-4 text-green-600" />
                          )}
                        </button>
                        <button 
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleEditCourse(e, course._id);
                          }}
                          className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900 rounded transition-colors cursor-pointer"
                          title="Edit Course"
                          style={{ pointerEvents: 'auto' }}
                        >
                          <Edit className="h-4 w-4 text-blue-600" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleDeleteCourse(e, course._id);
                          }}
                          disabled={actionLoading === course._id}
                          className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded text-red-600 transition-colors cursor-pointer"
                          title="Delete Course"
                          style={{ pointerEvents: 'auto' }}
                        >
                          <Trash className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    {course.thumbnail && course.thumbnail !== 'default-course.jpg' && (
                      <div className="mb-3">
                        <img 
                          src={`http://localhost:5000${course.thumbnail}`} 
                          alt={course.title}
                          className="w-full h-32 object-cover rounded-lg"
                          onError={(e) => {
                            console.error('Failed to load thumbnail:', course.thumbnail);
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'block';
                          }}
                        />
                        <div className="w-full h-32 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center" style={{display: 'none'}}>
                          <p className="text-sm text-gray-500">Thumbnail not available</p>
                        </div>
                      </div>
                    )}
                    {(!course.thumbnail || course.thumbnail === 'default-course.jpg') && (
                      <div className="w-full h-32 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center mb-3">
                        <BookOpen className="h-12 w-12 text-white opacity-50" />
                      </div>
                    )}
                    <h3 className="font-semibold mb-2 text-lg">{course.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                      {course.description}
                    </p>
                    <div className="flex items-center justify-between text-sm pt-3 border-t border-gray-200 dark:border-gray-600">
                      <span className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                        <Users className="h-4 w-4" />
                        <span>{course.enrollmentCount || 0} students</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-semibold">{course.rating || 0}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
