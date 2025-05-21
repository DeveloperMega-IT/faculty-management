import React, { useState, useEffect } from 'react';
import API from '../api';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const FacultyForm = ({ fetchFaculty, selected, clearSelection, facultyList, showMessage }) => {



  const [faculty, setFaculty] = useState({
    facultyId: '',
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    joiningDate: null,  // Use null initially for DatePicker 
  });

  // Load selected faculty data for editing
  useEffect(() => {
    if (selected) {
      setFaculty({
        ...selected,
        // Convert joiningDate string to Date object if exists
        joiningDate: selected.joiningDate ? new Date(selected.joiningDate) : null,
      });
    }
  }, [selected]);

  // Handle text input changes
  const handleChange = (e) => {
    setFaculty({ ...faculty, [e.target.name]: e.target.value });
  };

  // Handle form submission
   const handleSubmit = async (e) => {
    e.preventDefault();

    // Check for duplicates
    const isDuplicateId = facultyList.some(
      (f) => f.facultyId === faculty.facultyId && (!selected || f.facultyId !== selected.facultyId)
    );
    const isDuplicateEmail = facultyList.some(
      (f) => f.email === faculty.email && (!selected || f.facultyId !== selected.facultyId)
    );

    if (isDuplicateId) {
      alert("Faculty ID already exists.");
      return;
    }

    if (isDuplicateEmail) {
      alert("Email already exists.");
      return;
    }

    const dataToSend = {
      ...faculty,
      joiningDate: faculty.joiningDate ? faculty.joiningDate.toISOString().split('T')[0] : '',
    };

   try {
  if (selected) {
    await API.put(`/${faculty.facultyId}`, dataToSend);
    showMessage("Faculty updated successfully"); 
    clearSelection();
  } else {
    await API.post('/', dataToSend);
    showMessage("Faculty added successfully");  
  }

  fetchFaculty();

      // Reset form
      setFaculty({
        facultyId: '',
        name: '',
        email: '',
        phone: '',
        department: '',
        designation: '',
        joiningDate: null,
      });
    } catch (err) {
      alert(err.response?.data?.error || 'Error submitting form');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{selected ? "Edit Faculty" : "Add Faculty"}</h2>

      {["facultyId", "name", "email", "phone", "department", "designation"].map((field) => (
        <input
          key={field}
          name={field}
          placeholder={field}
          value={faculty[field]}
          onChange={handleChange}
          required
        />
      ))}

      {/* DatePicker for joiningDate */}
      <DatePicker
        selected={faculty.joiningDate}
        onChange={(date) => setFaculty({ ...faculty, joiningDate: date })}
        dateFormat="yyyy-MM-dd"
        placeholderText="Select joining date"
        required
      />

      <button type="submit">{selected ? "Update" : "Add"}</button>
    </form>
  );
};

export default FacultyForm;
