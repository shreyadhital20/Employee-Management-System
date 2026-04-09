import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios';

const View = () => {
    const {id} = useParams();
const [employee, setEmployee] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchEmployee = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/employee/${id}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      if (response.data.success && response.data.employee) {
        setEmployee(response.data.employee);
      } else {
        setEmployee(null); // no data
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  fetchEmployee();
}, [id]);


if (loading) return <div>Loading...</div>;
if (error) return <div className="text-red-500">{error}</div>;
if (!employee) 
  return (
    <div className="flex justify-center mt-10 text-gray-700 text-lg font-medium">
      No employee data available
    </div>
  );
  return (

    <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md'>
        <h2 className='text-2xl font-bold mb-8 text-center'>
            Employee Details</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        <div>
            <img src={`http://localhost:5000/${employee.userId.profileImage}`} 
            className='rounded-full border w-72'
            />
        </div>
        <div>
            <div className='flex space-x-3 mb-5'>
                <p className='text-lg font-bold'>Name:</p>
                <p className='font-medium'>{employee.userId.name}</p>
            </div>
             <div className='flex space-x-3 mb-5'>
                <p className='text-lg font-bold'>Employee ID:</p>
                <p className='font-medium'>{employee.employeeId}</p>
            </div>
                        <div className='flex space-x-3 mb-5'>
                <p className='text-lg font-bold'>Date of Birth:</p>
                <p className='font-medium'>
                    {new Date(employee.dob).toLocaleDateString()}</p>
            </div>
             <div className='flex space-x-3 mb-5'>
                <p className='text-lg font-bold'>Gender:</p>
                <p className='font-medium'>{employee.gender}</p>
            </div>
                         <div className='flex space-x-3 mb-5'>
                <p className='text-lg font-bold'>Department:</p>
                <p className='font-medium'>{employee.department.dep_name}</p>
            </div>
                         <div className='flex space-x-3 mb-5'>
                <p className='text-lg font-bold'>Martial Status:</p>
                <p className='font-medium'>{employee.maritalStatus}</p>
            </div>

        </div>
    </div>
    </div>
    
  )
}

export default View