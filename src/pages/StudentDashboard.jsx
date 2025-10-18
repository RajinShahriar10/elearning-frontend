import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, TrendingUp, Award, Clock, Play } from 'lucide-react';
import { userAPI } from '../utils/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StudentDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await userAPI.getStudentDashboard();
      setDashboardData(response.data.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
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
  const recentEnrollments = dashboardData?.recentEnrollments || [];
  const recentQuizResults = dashboardData?.recentQuizResults || [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold mb-8">Student Dashboard</h1>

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
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Completed</p>
                  <p className="text-3xl font-bold">{stats.completedCourses || 0}</p>
                </div>
                <Award className="h-12 w-12 text-green-600 opacity-20" />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">In Progress</p>
                  <p className="text-3xl font-bold">{stats.inProgressCourses || 0}</p>
                </div>
                <TrendingUp className="h-12 w-12 text-yellow-600 opacity-20" />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Avg Progress</p>
                  <p className="text-3xl font-bold">{stats.averageProgress || 0}%</p>
                </div>
                <Clock className="h-12 w-12 text-blue-600 opacity-20" />
              </div>
            </div>
          </div>

          {/* My Courses */}
          <div className="card mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">My Courses</h2>
              <Link to="/courses" className="text-primary-600 hover:text-primary-700">
                Browse More
              </Link>
            </div>

            {recentEnrollments.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No courses enrolled yet</p>
                <Link to="/courses" className="btn-primary mt-4 inline-block">
                  Explore Courses
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentEnrollments.map((enrollment) => (
                  <div
                    key={enrollment._id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="h-16 w-16 bg-gradient-to-r from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{enrollment.course?.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {enrollment.course?.category}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="mb-2">
                        <span className="text-sm font-semibold">
                          {Math.round(enrollment.progress?.percentage || 0)}% Complete
                        </span>
                      </div>
                      <div className="w-32 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${enrollment.progress?.percentage || 0}%` }}
                        />
                      </div>
                    </div>
                    <Link
                      to={`/courses/${enrollment.course?._id}`}
                      className="btn-primary ml-4"
                    >
                      <Play className="h-4 w-4" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Quiz Results */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Recent Quiz Results</h2>
            {recentQuizResults.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                No quiz attempts yet
              </p>
            ) : (
              <div className="space-y-4">
                {recentQuizResults.map((result) => (
                  <div
                    key={result._id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div>
                      <h3 className="font-semibold">{result.quiz?.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {result.course?.title}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">
                        {Math.round(result.percentage)}%
                      </p>
                      <p className={`text-sm ${result.passed ? 'text-green-600' : 'text-red-600'}`}>
                        {result.passed ? 'Passed' : 'Failed'}
                      </p>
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

export default StudentDashboard;
