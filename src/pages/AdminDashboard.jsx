import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, Award, TrendingUp, UserCheck, UserX, Clock, Trash2 } from 'lucide-react';
import { userAPI, courseAPI } from '../utils/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await userAPI.getAdminDashboard();
      setDashboardData(response.data.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveInstructor = async (instructorId) => {
    setActionLoading(instructorId);
    try {
      await userAPI.approveInstructor(instructorId);
      toast.success('Instructor approved successfully!');
      fetchDashboard(); // Refresh data
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to approve instructor');
    } finally {
      setActionLoading(null);
    }
  };

  const handleRejectInstructor = async (instructorId) => {
    if (!confirm('Are you sure you want to reject this instructor application?')) {
      return;
    }
    setActionLoading(instructorId);
    try {
      await userAPI.rejectInstructor(instructorId);
      toast.success('Instructor application rejected');
      fetchDashboard(); // Refresh data
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reject instructor');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (!confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      return;
    }
    setActionLoading(courseId);
    try {
      await courseAPI.deleteCourse(courseId);
      toast.success('Course deleted successfully');
      fetchDashboard(); // Refresh data
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete course');
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const stats = dashboardData?.stats || {};
  const recentUsers = dashboardData?.recentUsers || [];
  const recentCourses = dashboardData?.recentCourses || [];
  const pendingInstructors = dashboardData?.pendingInstructors || [];

  const userRoleData = [
    { name: 'Students', value: stats.students || 0, color: '#0ea5e9' },
    { name: 'Instructors', value: stats.instructors || 0, color: '#10b981' },
    { name: 'Admins', value: stats.admins || 0, color: '#f59e0b' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Total Users</p>
                  <p className="text-3xl font-bold">{stats.totalUsers || 0}</p>
                </div>
                <Users className="h-12 w-12 text-primary-600 opacity-20" />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Total Courses</p>
                  <p className="text-3xl font-bold">{stats.totalCourses || 0}</p>
                </div>
                <BookOpen className="h-12 w-12 text-green-600 opacity-20" />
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
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Quiz Results</p>
                  <p className="text-3xl font-bold">{stats.totalQuizResults || 0}</p>
                </div>
                <Award className="h-12 w-12 text-blue-600 opacity-20" />
              </div>
            </div>
          </div>

          {/* Pending Instructors */}
          {pendingInstructors.length > 0 && (
            <div className="card mb-8 border-2 border-orange-500 relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-orange-500" />
                  <h2 className="text-2xl font-bold">Pending Instructor Applications</h2>
                </div>
                <span className="px-3 py-1 bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 rounded-full font-semibold">
                  {pendingInstructors.length} Pending
                </span>
              </div>
              <div className="space-y-4">
                {pendingInstructors.map((instructor) => (
                  <div
                    key={instructor._id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800 gap-4"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{instructor.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{instructor.email}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        Applied: {new Date(instructor.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-3 flex-shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleApproveInstructor(instructor._id);
                        }}
                        disabled={actionLoading === instructor._id}
                        className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg hover:shadow-xl active:scale-95 transform cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                      >
                        {actionLoading === instructor._id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                          <>
                            <UserCheck className="h-5 w-5" />
                            Approve
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleRejectInstructor(instructor._id);
                        }}
                        disabled={actionLoading === instructor._id}
                        className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg hover:shadow-xl active:scale-95 transform cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                      >
                        {actionLoading === instructor._id ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                          <>
                            <UserX className="h-5 w-5" />
                            Reject
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="card">
              <h2 className="text-xl font-bold mb-4">User Distribution</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={userRoleData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {userRoleData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h2 className="text-xl font-bold mb-4">Platform Statistics</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <span className="font-semibold">Students</span>
                  <span className="text-2xl font-bold text-blue-600">{stats.students || 0}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <span className="font-semibold">Instructors</span>
                  <span className="text-2xl font-bold text-green-600">{stats.instructors || 0}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <span className="font-semibold">Admins</span>
                  <span className="text-2xl font-bold text-yellow-600">{stats.admins || 0}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Users */}
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-6">Recent Users</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b dark:border-gray-700">
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Email</th>
                    <th className="text-left py-3 px-4">Role</th>
                    <th className="text-left py-3 px-4">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user) => (
                    <tr key={user._id} className="border-b dark:border-gray-700">
                      <td className="py-3 px-4">{user.name}</td>
                      <td className="py-3 px-4">{user.email}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs ${
                          user.role === 'admin'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                            : user.role === 'instructor'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Courses */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Recent Courses</h2>
            <div className="space-y-4">
              {recentCourses.map((course) => (
                <div
                  key={course._id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold">{course.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      by {course.instructor?.name} • {course.category}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {course.enrollmentCount || 0} students
                      </p>
                      <span className={`px-2 py-1 rounded text-xs ${
                        course.isPublished
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      }`}>
                        {course.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleDeleteCourse(course._id);
                      }}
                      disabled={actionLoading === course._id}
                      className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg active:scale-95 transform"
                      title="Delete course"
                    >
                      {actionLoading === course._id ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
