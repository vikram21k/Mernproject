import React, { useState, useEffect } from "react";
import "../cssfiles/leadModal.css";

const LeadModal = ({ show, onClose, lead, onSave }) => {

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [phone,setPhone]=useState("");
  const [status,setStatus]=useState("New");
  const [assignedTo,setAssignedTo]=useState("");
  const [company,setCompany]=useState("");

  const [users,setUsers]=useState([]);
  const [companies,setCompanies]=useState([]);

  useEffect(()=>{
    setName(lead?.name||"");
    setEmail(lead?.email||"");
    setPhone(lead?.phone||"");
    setStatus(lead?.status||"New");
    setAssignedTo(lead?.assignedTo?._id||"");
    setCompany(lead?.company?._id||"");
  },[lead]);

  useEffect(()=>{
    const fetchData=async()=>{
      try{
        const usersRes=await fetch("http://localhost:8000/api/users");
        setUsers(await usersRes.json());

        const compRes=await fetch("http://localhost:8000/api/companies");
        setCompanies(await compRes.json());
      }catch(err){
        console.error(err);
      }
    };
    fetchData();
  },[]);

  const handleSubmit=(e)=>{
    e.preventDefault();

    onSave({
      name,email,phone,status,assignedTo,company
    });

    onClose();
  };

  if(!show) return null;

  return(
    <div className="lead-modal-overlay">

      <div className="lead-modal-card">

        <h2>{lead ? "Edit Lead" : "Add Lead"}</h2>

        <form onSubmit={handleSubmit} className="lead-modal-form">

          <input type="text" placeholder="Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required
          />

          <input type="email" placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input type="text" placeholder="Phone"
            value={phone}
            onChange={(e)=>setPhone(e.target.value)}
          />

          <select value={status}
            onChange={(e)=>setStatus(e.target.value)}
          >
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Lost">Lost</option>
          </select>

          <select value={assignedTo}
            onChange={(e)=>setAssignedTo(e.target.value)}
            required
          >
            <option value="">Select User</option>
            {users.map(u=>(
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </select>

          <select value={company}
            onChange={(e)=>setCompany(e.target.value)}
            required
          >
            <option value="">Select Company</option>
            {companies.map(c=>(
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          <div className="lead-modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="save-btn">
              Save Lead
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};

export default LeadModal;
