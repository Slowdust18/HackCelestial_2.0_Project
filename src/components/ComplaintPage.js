import React, { useState } from "react";
import axios from "axios";

function ComplaintPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    department: "",
    image: null,
    location: "",
    longitude: "",
    latitude: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      // Send to backend (adjust URL if needed)
      await axios.post("http://127.0.0.1:8000/complaints", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Complaint submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error submitting complaint");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Submit a Complaint</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", maxWidth: "400px" }}>
        <label>Title</label>
        <input type="text" name="title" value={formData.title} onChange={handleChange} required />

        <label>Description</label>
        <textarea name="description" value={formData.description} onChange={handleChange} required />

        <label>Department</label>
        <input type="text" name="department" value={formData.department} onChange={handleChange} required />

        <label>Image</label>
        <input type="file" name="image" onChange={handleChange} />

        <label>Location</label>
        <input type="text" name="location" value={formData.location} onChange={handleChange} />

        <label>Longitude</label>
        <input type="number" step="any" name="longitude" value={formData.longitude} onChange={handleChange} />

        <label>Latitude</label>
        <input type="number" step="any" name="latitude" value={formData.latitude} onChange={handleChange} />

        <button type="submit" style={{ marginTop: "15px", padding: "10px", background: "#eb8b25ff", color: "white", border: "none", borderRadius: "6px" }}>
          Submit Complaint
        </button>
      </form>
    </div>
  );
}

export default ComplaintPage;
