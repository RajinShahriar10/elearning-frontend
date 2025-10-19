import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, UserPlus, Eye, EyeOff, GraduationCap } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    board: '',
    classLevel: 6,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const boards = [
    'Dhaka Board',
    'Chittagong Board',
    'Rajshahi Board',
    'Comilla Board',
    'Jessore Board',
    'Barisal Board',
    'Sylhet Board',
    'Dinajpur Board',
    'Madrasa Board',
    'Technical Board'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.role === 'student' && !formData.board) {
      toast.error('Please select your education board');
      return;
    }

    setLoading(true);
    try {
      // 1️⃣ Register the user
      const registerRes = await axios.post(
        `${process.env.REACT_APP_API_URL || ''}/api/auth/register`,
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          class: formData.classLevel,
          board: formData.board,
        }
      );

      if (registerRes.data.success) {
        // 2️⃣ Send OTP
        await axios.post(`${process.env.REACT_APP_API_URL || ''}/api/auth/send-otp`, { email: formData.email });
        toast.success('OTP sent to your email');
        // 3️⃣ Redirect to OTP page
        navigate('/otp', { state: { email: formData.email } });
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="card p-6 rounded-2xl shadow-lg bg-white dark:bg-gray-800">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold">Create Account</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Start your learning journey today
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  required
                  className="input-field pl-10"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  required
                  className="input-field pl-10"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  className="input-field pl-10 pr-10"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <div
                  className="absolute right-3 top-3 cursor-pointer text-gray-500 dark:text-gray-300"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </div>
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium mb-2">I want to</label>
              <select
                className="input-field"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="student">Learn (Student)</option>
                <option value="instructor">Teach (Instructor)</option>
              </select>
            </div>

            {/* Student-Specific Fields */}
            {formData.role === 'student' && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Class</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <select
                      className="input-field pl-10"
                      value={formData.classLevel}
                      onChange={(e) =>
                        setFormData({ ...formData, classLevel: parseInt(e.target.value) })
                      }
                      required
                    >
                      {[6,7,8,9,10,11,12].map((cls) => (
                        <option key={cls} value={cls}>
                          Class {cls}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {formData.classLevel >= 9 && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Board</label>
                    <select
                      className="input-field"
                      value={formData.board}
                      onChange={(e) => setFormData({ ...formData, board: e.target.value })}
                    >
                      <option value="">Select Board</option>
                      {boards.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                )}
              </>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <UserPlus className="h-5 w-5" />
                  <span>Sign Up</span>
                </>
              )}
            </button>
          </form>

          <p className="text-center mt-6 text-gray-600 dark:text-gray-400 z-10 relative">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-primary-600 hover:text-primary-700 font-semibold cursor-pointer"
            >
              Login
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
