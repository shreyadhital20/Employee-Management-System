import React, { useState } from 'react'
import { useAuth } from '../../context/authContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Add = () => {

  const { user } = useAuth();
  const navigate = useNavigate();

  const [leave, setLeave] = useState({
    userId: user._id
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLeave(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/leave/add",
        leave,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          }
        }
      );

      if (response.data.success) {
        navigate(`/employee-dashboard/leaves/${user._id}`);
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='max-w-3xl mx-auto mt-10 p-6 border'>
      <h2 className='text-xl font-bold mb-4'>Request Leave</h2>

      <form onSubmit={handleSubmit} className='space-y-4'>

        <select name="leaveType" onChange={handleChange} className='border w-full p-2'>
          <option value="">Select Type</option>
          <option>Sick Leave</option>
          <option>Casual Leave</option>
          <option>Annual Leave</option>
        </select>

        <input type="date" name="startDate" onChange={handleChange} className='border w-full p-2' />
        <input type="date" name="endDate" onChange={handleChange} className='border w-full p-2' />

        <textarea name="reason" onChange={handleChange} className='border w-full p-2' />

        <button className='bg-purple-600 text-white px-4 py-2 w-full'>
          Submit
        </button>

      </form>
    </div>
  );
};

export default Add;