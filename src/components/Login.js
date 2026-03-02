import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// API utility (same as before)
const API = {
  post: async (url, data) => {
    const response = await fetch(`http://localhost:8080${url}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return { data: await response.json() };
  }
};

const Login = ({ onNext }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async () => {
    setLoading(true);
    let data={
      name: name,
      email: phone
    }

    try {
      const res = await API.post("/auth/email/request-otp", data);
      setMsg("OTP sent to email (check console for mock)");
      console.log("Mock OTP:", res.data.otp);

      onNext(phone);          // Save phone number in App.js
      navigate("/verify");    // Move to OTP verification
    } catch (err) {
      setMsg("Error registering user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        {/* WhatsApp style UI (your existing code) */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-3xl font-bold">W</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">WhatsApp</h1>
          <p className="text-gray-600">Register or Login to continue</p>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
          />
          <input
            type="email"
            placeholder="Enter email"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
          />
          <button
            onClick={handleRegister}
            disabled={loading || !name || !phone}
            className="w-full bg-green-500 text-white p-4 rounded-xl hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all font-semibold"
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </div>

        {/* Message */}
        {msg && (
          <div
            className={`mt-4 p-3 rounded-lg text-center ${
              msg.includes("Error")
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

export default Login;
