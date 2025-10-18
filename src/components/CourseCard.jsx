import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Users, Star } from 'lucide-react';

const CourseCard = ({ course }) => {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="card overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg transition-transform duration-300"
    >
      {/* Thumbnail */}
      <div className="relative h-48 bg-gradient-to-r from-primary-500 to-primary-700 overflow-hidden rounded-t-2xl">
        <img
          src={course.thumbnail ? `http://localhost:5000${course.thumbnail}` : '/course-placeholder.jpg'}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm font-semibold shadow">
          {course.isFree ? 'Free' : `$${course.price}`}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase">
            {course.category}
          </span>
          <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">
            {course.difficulty}
          </span>
        </div>

        <h3 className="text-xl font-bold mb-2 line-clamp-2 text-gray-900 dark:text-white">
          {course.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{course.enrollmentCount || 0}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{course.totalDuration || 0}h</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>{course.rating || 0}</span>
          </div>
        </div>

        <Link
          to={`/courses/${course._id}`}
          className="block w-full text-center btn-primary"
        >
          View Course
        </Link>
      </div>
    </motion.div>
  );
};

export default CourseCard;
