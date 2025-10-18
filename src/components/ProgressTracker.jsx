import { motion } from 'framer-motion';
import { CheckCircle, Circle, Clock, Award } from 'lucide-react';

const ProgressTracker = ({ 
  progress = 0, 
  total = 100, 
  showPercentage = true, 
  showIcon = true,
  size = 'default',
  animated = true 
}) => {
  const percentage = Math.min(Math.max((progress / total) * 100, 0), 100);
  
  const sizeClasses = {
    small: 'h-2',
    default: 'h-3',
    large: 'h-4'
  };

  const iconSizes = {
    small: 'h-3 w-3',
    default: 'h-4 w-4',
    large: 'h-5 w-5'
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 100) return 'from-green-500 to-green-600';
    if (percentage >= 75) return 'from-blue-500 to-blue-600';
    if (percentage >= 50) return 'from-yellow-500 to-yellow-600';
    return 'from-red-500 to-red-600';
  };

  const getProgressIcon = (percentage) => {
    if (percentage >= 100) return <Award className={iconSizes[size]} />;
    if (percentage > 0) return <Clock className={iconSizes[size]} />;
    return <Circle className={iconSizes[size]} />;
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          {showIcon && (
            <motion.div
              animate={{ 
                scale: animated ? [1, 1.1, 1] : 1,
                rotate: percentage >= 100 ? 360 : 0
              }}
              transition={{ 
                duration: 0.5, 
                repeat: percentage >= 100 ? Infinity : 0,
                repeatDelay: 2
              }}
              className="text-primary-600"
            >
              {getProgressIcon(percentage)}
            </motion.div>
          )}
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Progress
          </span>
        </div>
        {showPercentage && (
          <span className="text-sm font-bold text-gray-900 dark:text-white">
            {Math.round(percentage)}%
          </span>
        )}
      </div>
      
      <div className={`relative ${sizeClasses[size]} bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden`}>
        <motion.div
          className={`absolute top-0 left-0 h-full bg-gradient-to-r ${getProgressColor(percentage)} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ 
            duration: animated ? 1.5 : 0,
            ease: "easeOut",
            delay: animated ? 0.2 : 0
          }}
        />
        
        {/* Animated shine effect */}
        {animated && percentage > 0 && (
          <motion.div
            className="absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut"
            }}
          />
        )}
      </div>
      
      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
        <span>{progress} completed</span>
        <span>{total} total</span>
      </div>
    </div>
  );
};

export default ProgressTracker;
