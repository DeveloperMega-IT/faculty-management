import React from 'react';
import API from '../api';

const FacultyList = ({ facultyList, fetchFaculty, onEdit, searchTerm, showMessage }) => {

    const filteredList = facultyList.filter((f) =>
  f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  f.department.toLowerCase().includes(searchTerm.toLowerCase())
);


  const handleDelete = async (facultyId) => {
  if (window.confirm("Are you sure you want to delete this faculty?")) {
    try {
      await API.delete(`/${facultyId}`);
      fetchFaculty();
      showMessage("Faculty deleted successfully");
    } catch (err) {
      alert("Error deleting faculty");
    }
  }
    
  };

  return (
   <div className="faculty-list-container">
      <center><h2>Faculty List</h2>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Phone</th>
            <th>Department</th><th>Designation</th><th>Joining Date</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredList.map((f) => (
            <tr key={f.facultyId}>
              <td>{f.facultyId}</td>
              <td>{f.name}</td>
              <td>{f.email}</td>
              <td>{f.phone}</td>
              <td>{f.department}</td>
              <td>{f.designation}</td>
              <td>{f.joiningDate?.substring(0, 10)}</td>
              <td>
                <button onClick={() => onEdit(f)}>Edit</button>
                <button onClick={() => handleDelete(f.facultyId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </center>
    </div>
    
  );
};

export default FacultyList;
