import { motion } from 'framer-motion';
import { Target, Users, Award, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We believe education is a fundamental right, not a commodity. Our mission is to provide
            free, quality education to everyone, everywhere.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: Target,
              title: 'Our Mission',
              description: 'To democratize education and make learning accessible to all',
            },
            {
              icon: Users,
              title: 'Community',
              description: 'Building a global community of learners and educators',
            },
            {
              icon: Award,
              title: 'Quality',
              description: 'Providing high-quality courses from expert instructors',
            },
            {
              icon: Heart,
              title: 'Free Forever',
              description: 'Committed to keeping education free for everyone',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card text-center"
            >
              <item.icon className="h-12 w-12 mx-auto mb-4 text-primary-600" />
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="card mb-16">
          <h2 className="text-3xl font-bold mb-6 text-center">Our Story</h2>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-lg mb-4">
              Founded in 2025, our eLearning platform was born from a simple belief: education should
              be accessible to everyone, regardless of their financial situation or geographic location.
            </p>
            <p className="text-lg mb-4">
              We've built a platform where passionate instructors can share their knowledge freely,
              and eager learners can access quality education without barriers. Our community has grown
              to thousands of students and hundreds of courses, all available at no cost.
            </p>
            <p className="text-lg">
              Join us in our mission to make education a right, not a privilege. Together, we're
              building a more educated and equitable world.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
