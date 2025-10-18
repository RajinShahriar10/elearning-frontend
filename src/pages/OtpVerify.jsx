import { useState } from 'react';
const [loading, setLoading] = useState(false);


if (!state || !state.otpId || !state.formData) {
// no otp session — either redirect back to register
// (optional) show message
}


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
// server may return a token — store it
const { token } = res.data;
localStorage.setItem('token', token);
navigate('/');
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
toast.success('OTP resent');
} catch (err) {
toast.error('Failed to resend OTP');
}
};


return (
<div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4">
<div className="max-w-md w-full card">
<h2 className="text-2xl font-semibold mb-4">Enter OTP</h2>
<p className="text-sm text-gray-600 mb-6">We sent a one-time code to <strong>{state?.formData?.emailOrPhone}</strong></p>
<form onSubmit={handleVerify} className="space-y-4">
<input type="text" required className="input-field" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
<div className="flex items-center justify-between">
<button type="submit" disabled={loading} className="btn-primary px-6 py-2">{loading ? 'Verifying...' : 'Verify'}</button>
<button type="button" onClick={handleResend} className="text-sm text-primary-600">Resend</button>
</div>
</form>
</div>
</div>
);
};


export default OtpVerify;