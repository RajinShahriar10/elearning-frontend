import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const OtpVerify = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state; // expecting { otpId, formData }
  
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!state || !state.otpId || !state.formData) {
      toast.error('OTP session expired. Please register again.');
      navigate('/register'); // redirect back to registration
    }
  }, [state, navigate]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/verify-otp', {
        otpId: state.otpId,
        otp,
        formData: state.formData,
      });

      toast.success('Verified and registered!');
      const { token } = res.data;
      localStorage.setItem('token', token);

      navigate('/'); // redirect to home/dashboard
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await axios.post('/api/auth/resend-otp', { otpId: state.otpId });
      toast.success('OTP resent successfully');
    } catch (err) {
      console.error(err);
      toast.error('Failed to resend OTP');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-md w-full card p-6 shadow-lg rounded-lg bg-white dark:bg-gray-800">
        <h2 className="text-2xl font-semibold mb-4">Enter OTP</h2>
        <p className="text-sm text-gray-600 mb-6">
          We sent a one-time code to <strong>{state?.formData?.emailOrPhone}</strong>
        </p>
        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            required
            className="input-field w-full p-2 border rounded"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <div className="flex items-center justify-between">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Verify'}
            </button>
            <button
              type="button"
              onClick={handleResend}
              className="text-sm text-blue-600 hover:underline"
            >
              Resend
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OtpVerify;
