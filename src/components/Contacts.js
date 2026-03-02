import React, { useState } from "react";
import API from "../api/api";

const AddContact = ({ onAdded }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleAdd = async () => {
    try {
      await API.post("/user/contacts", { name, phone });
      setName("");
      setPhone("");
    //   onAdded();
    } catch (err) {
      alert(err.response?.data?.error || "Error adding contact");
    }
  };

  return (
    <div>
      <h3>Add Contact</h3>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddContact;
