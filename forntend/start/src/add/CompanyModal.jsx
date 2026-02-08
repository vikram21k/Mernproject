import React, { useState, useEffect } from "react";
import "../cssfiles/CompanyModal.css";

const CompanyModal = ({ show, onClose, company, onSave }) => {
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    setName(company?.name || "");
    setIndustry(company?.industry || "");
    setLocation(company?.location || "");
  }, [company]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { name, industry, location };

    try {
      let res, data;

      if (company?._id) {
        res = await fetch(
          `http://localhost:8000/api/companies/${company._id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );
      } else {
        res = await fetch(
          "http://localhost:8000/api/companies",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );
      }

      data = await res.json();
      onSave(data);
      onClose();

    } catch (err) {
      console.error(err);
      alert("Failed to save company");
    }
  };

  if (!show) return null;

  return (
    <div className="modal-overlay">

      <div className="modal-card">

        <div className="modal-header">
          <h2>{company ? "Edit Company" : "Add Company"}</h2>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">

          <input
            type="text"
            placeholder="Company Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="save-btn">
              Save Company
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};

export default CompanyModal;
