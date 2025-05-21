import React, { useEffect, useState } from 'react';
import FacultyForm from './components/FacultyForm';
import FacultyList from './components/FacultyList';
import API from './api';
import './App.css';


function App() {
  const [facultyList, setFacultyList] = useState([]);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [message, setMessage] = useState('');
  const showMessage = (msg) => {
  setMessage(msg);
  setTimeout(() => setMessage(''), 3000); // Clears message after 3 seconds
};

  const fetchFaculty = async () => {
    const res = await API.get('/');
    setFacultyList(res.data);
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  return (
    <div>
      <center><h1 className="title">Faculty Management System</h1>
</center>
<center>
  <input
    type="text"
    placeholder="Search by name or department"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    style={{
      margin: '20px',
      padding: '10px',
      width: '300px',
      borderRadius: '5px',
      border: '1px solid #ccc'
    }}
  />
</center>
{message && (
  <center>
    <div style={{ color: 'green', margin: '10px', fontWeight: 'bold' }}>{message}</div>
  </center>
)}   


      <FacultyForm
  fetchFaculty={fetchFaculty}
  selected={selectedFaculty}
  clearSelection={() => setSelectedFaculty(null)}
  facultyList={facultyList}
  showMessage={showMessage}
/>

<FacultyList
  facultyList={facultyList}
  fetchFaculty={fetchFaculty}
  onEdit={setSelectedFaculty}
  searchTerm={searchTerm}
  showMessage={showMessage}
/>


    </div>
  );
}

export default App;
