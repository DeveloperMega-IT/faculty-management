import React, { useState } from 'react';
import axios from 'axios';

const ReportGenerator = () => {
  const [sessionId, setSessionId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const onChange = (e) => {
    setSessionId(e.target.value);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
      };
      const body = JSON.stringify({ session_id: sessionId });
      const res = await axios.post('/api/reports/generate-report', body, config);
      setMessage(res.data.msg);
    } catch (err) {
      setError(err.response.data.msg);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="bg-white p-6 rounded shadow-md">
        <h2 className="text-2xl mb-4">Generate Report</h2>
        <form onSubmit={onSubmit}>
          {message && <p className="text-green-500">{message}</p>}
          {error && <p className="text-red-500">{error}</p>}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Session ID"
              name="sessionId"
              value={sessionId}
              onChange={onChange}
              required
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <input
            type="submit"
            value="Generate Report"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          />
        </form>
      </div>
    </div>
  );
};

export default ReportGenerator;
