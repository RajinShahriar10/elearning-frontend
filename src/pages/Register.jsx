import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, UserPlus, Eye, EyeOff, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    emailOrPhone: '',
    password: '',
    role: 'student',
    board: '',
    class: 6,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const boards = ['Dhaka Board', 'Chittagong Board', 'Rajshahi Board', 'Comilla Board', 'Jessore Board', 'Barisal Board', 'Sylhet Board', 'Dinajpur Board', 'Madrasa Board', 'Technical Board'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.role === 'student' && !formData.board) {
      toast.error('Please select your education board');
      return;
    }

    setLoading(true);
    try {
      // 1️⃣ Register the user
      const registerRes = await axios.post('/api/auth/register', {
        name: formData.name,
        email: formData.emailOrPhone,
        password: formData.password,
        role: formData.role,
        class: formData.class,
        board: formData.board,
      });

      if (registerRes.data.success) {
        // 2️⃣ Send OTP
        await axios.post('/api/auth/send-otp', { emailOrPhone: formData.emailOrPhone });
        toast.success('OTP sent to your email/phone');
        // 3️⃣ Redirect to OTP page
        navigate('/otp', { state: { emailOrPhone: formData.emailOrPhone } });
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
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full">
        <div className="card">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold">Create Account</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Start your learning journey today</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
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

            <div>
              <label className="block text-sm font-medium mb-2">Email or Phone</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  required
                  className="input-field pl-10"
                  placeholder="Email or Phone Number"
                  value={formData.emailOrPhone}
                  onChange={(e) => setFormData({ ...formData, emailOrPhone: e.target.value })}
                />
              </div>
            </div>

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

            {formData.role === 'student' && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Class</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <select
                      className="input-field pl-10"
                      value={formData.class}
                      onChange={(e) => setFormData({ ...formData, class: parseInt(e.target.value) })}
                      required
                    >
                      <option value={6}>Class 6</option>
                      <option value={7}>Class 7</option>
                      <option value={8}>Class 8</option>
                      <option value={9}>Class 9 (SSC)</option>
                      <option value={10}>Class 10 (SSC)</option>
                      <option value={11}>Class 11 (HSC)</option>
                      <option value={12}>Class 12 (HSC)</option>
                    </select>
                  </div>
                </div>

                {(formData.class >= 9) && (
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
