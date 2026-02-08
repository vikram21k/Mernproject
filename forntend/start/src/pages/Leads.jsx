import React, { useState, useEffect } from "react";
import LeadModal from "../add/LeadModal";
import "../cssfiles/Lead.css";

const Leads = () => {

  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  const leadsPerPage = 5;

  const fetchLeads = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/leads");
      const data = await res.json();
      setLeads(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      alert("Cannot fetch leads");
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);


  const addLeadAPI = async (lead) => {
    const res = await fetch("http://localhost:8000/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead)
    });
    return await res.json();
  };

  const updateLeadAPI = async (lead) => {
    const res = await fetch(
      `http://localhost:8000/api/leads/${lead._id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead)
      }
    );
    return await res.json();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete lead?")) return;

    await fetch(
      `http://localhost:8000/api/leads/${id}`,
      { method: "DELETE" }
    );

    setLeads(prev => prev.filter(l => l._id !== id));
  };

  
  const handleAdd = () => {
    setSelectedLead(null);
    setShowModal(true);
  };

  const handleEdit = (lead) => {
    setSelectedLead(lead);
    setShowModal(true);
  };

  const handleSave = async (savedLead) => {

    if (selectedLead && selectedLead._id) {

      const updated = await updateLeadAPI({
        ...savedLead,
        _id: selectedLead._id
      });

      setLeads(prev =>
        prev.map(l =>
          l._id === updated._id ? updated : l
        )
      );

    } else {

      const newLead = await addLeadAPI(savedLead);
      setLeads(prev => [newLead, ...prev]);
    }

    setShowModal(false);
    setSelectedLead(null);
  };

 
  const filteredLeads = leads.filter((lead) => {

    const name = lead?.name || "";
    const status = lead?.status || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) &&
      (statusFilter === "" || status === statusFilter)
    );
  });

 
  const indexOfLastLead = currentPage * leadsPerPage;
  const indexOfFirstLead = indexOfLastLead - leadsPerPage;

  const currentLeads =
    filteredLeads.slice(indexOfFirstLead, indexOfLastLead);

  const totalPages =
    Math.ceil(filteredLeads.length / leadsPerPage);


  return (

    <div className="leads-container">

      <h1 className="leads-title">Leads</h1>

      <div className="leads-toolbar">

        <input
          className="leads-search"
          type="text"
          placeholder="Search name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="leads-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Lost">Lost</option>
        </select>

        <button className="add-btn" onClick={handleAdd}>
          + Add Lead
        </button>

      </div>

      <div className="table-wrapper">

        <table className="leads-table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Assigned</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {Array.isArray(currentLeads) &&
            currentLeads.length > 0 ? (

              currentLeads.map((lead) => (

                <tr key={lead._id}>

                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.status}</td>

                  <td>
                    {lead.assignedTo
                      ? lead.assignedTo.name
                      : "Unassigned"}
                  </td>

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(lead)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(lead._id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))

            ) : (

              <tr>
                <td colSpan="5" align="center">
                  No Leads Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      {totalPages > 1 && (

        <div className="pagination">

          <button
            onClick={() =>
              setCurrentPage(prev =>
                Math.max(prev - 1, 1)
              )
            }
          >
            &lt;
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (

            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={
                currentPage === i + 1
                  ? "active-page"
                  : ""
              }
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrentPage(prev =>
                Math.min(prev + 1, totalPages)
              )
            }
          >
            &gt;
          </button>

        </div>
      )}

      <LeadModal
        show={showModal}
        onClose={() => setShowModal(false)}
        lead={selectedLead}
        onSave={handleSave}
      />

    </div>
  );
};

export default Leads;
