import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import VerifyOTP from "./components/VerifyOTP";
import MessagingApp from "./components/MessagingApp";

function App() {
  const [phone, setPhone] = useState("");

  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login onNext={(ph) => setPhone(ph)} />} />

        {/* OTP Verification */}
        <Route path="/verify" element={<VerifyOTP phone={phone} />} />
        

        {/* Messaging App after login */}
        <Route path="/contacts" element={<MessagingApp />} />
      </Routes>
    </Router>
  );
}

export default App;
