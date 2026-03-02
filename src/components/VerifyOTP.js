import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

const VerifyOTP = ({ phone }) => {
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleVerify = async () => {
    setLoading(true);
    let data={
      email: phone,
      otp: otp
    }
    try {
      const res = await API.post("/auth/email/verify-otp", data);
      console.log("✅ OTP Verified:", res.data);
      // Save token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user.ID);

      setMsg("✅ OTP Verified!");
      
      // Redirect to contacts page after a short delay
      setTimeout(() => {
        navigate("/contacts");
      }, 1000);

    } catch (err) {
      setMsg(err.response?.data?.error || "❌ Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-3xl">📱</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Verify OTP</h1>
          <p className="text-gray-600">Enter the code sent to {phone}</p>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter 4-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all text-center text-2xl font-mono tracking-widest"
            maxLength={4}
          />
          <button
            onClick={handleVerify}
            disabled={loading || otp.length < 4}
            className="w-full bg-green-500 text-white p-4 rounded-xl hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all font-semibold"
          >
            {loading ? "Verifying..." : "Verify"}
          </button>
        </div>

        {msg && (
          <div
            className={`mt-4 p-3 rounded-lg text-center ${
              msg.includes("Invalid")
                ? "bg-red-50 text-red-600"
                : "bg-green-50 text-green-600"
            }`}
          >
            {msg}
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyOTP;