import React, { useState, useEffect } from "react";
import CompanyModal from "../add/CompanyModal";
import "../cssfiles/Companies.css";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchCompanies = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/companies");
      const data = await res.json();
      setCompanies(data);
    } catch (err) {
      console.error("Error fetching companies:", err);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleAdd = () => {
    setSelectedCompany(null);
    setShowModal(true);
  };

  const handleEdit = (company) => {
    setSelectedCompany(company);
    setShowModal(true);
  };

  const handleSave = (newCompany) => {
    if (selectedCompany) {
      setCompanies((prev) =>
        prev.map((c) => (c._id === newCompany._id ? newCompany : c))
      );
    } else {
      setCompanies((prev) => [newCompany, ...prev]);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      try {
        await fetch(`http://localhost:8000/api/companies/${id}`, { method: "DELETE" });
        setCompanies((prev) => prev.filter((c) => c._id !== id));
      } catch (err) {
        console.error("Delete error:", err);
        alert("Cannot delete company.");
      }
    }
  };

  return (
    <div className="companies-container">
      <div className="companies-header">
        <h2>Companies</h2>
        <button className="add-btn" onClick={handleAdd}>
          + Add Company
        </button>
      </div>

      <div className="table-wrapper">
        <table className="companies-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Industry</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((c) => (
              <tr key={c._id}>
                <td>{c.name}</td>
                <td>{c.industry}</td>
                <td>{c.location}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(c)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(c._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CompanyModal
        show={showModal}
        onClose={() => setShowModal(false)}
        company={selectedCompany}
        onSave={handleSave}
      />
    </div>
  );
};

export default Companies;
