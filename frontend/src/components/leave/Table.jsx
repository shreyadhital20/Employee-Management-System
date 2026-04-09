import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Table = () => {

  const [leaves, setLeaves] = useState([]);
  const [filteredLeaves, setFilteredLeaves] = useState([]);

  
  const columns = [
    {
      name: "SNO",
      selector: row => row.sno
    },
    {
      name: "Employee ID",
      selector: row => row.employeeId
    },
    {
      name: "Name",
      selector: row => row.name
    },
    {
      name: "Department",
      selector: row => row.department
    },
    {
      name: "Leave Type",
      selector: row => row.leaveType
    },
    {
      name: "Days",
      selector: row => row.days
    },
    {
      name: "Status",
      selector: row => row.status
    },
    {
      name: "Action",
      selector: row => row.action
    }
  ];


  const LeaveButtons = ({ id }) => {
    return (
      <Link to={`/admin-dashboard/leaves/${id}`}>
        View
      </Link>
    );
  };

  const fetchLeaves = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/leave", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        }
      });

      if (response.data.success) {
        let sno = 1;

        const data = response.data.leaves.map((leave) => ({
          _id: leave._id,
          sno: sno++,
          employeeId: leave.employeeId.employeeId,
          name: leave.employeeId.userId.name,
          leaveType: leave.leaveType,
          department: leave.employeeId.department.dep_name,
          days: Math.abs(Math.ceil(
            (new Date(leave.endDate) - new Date(leave.startDate)) /
            (1000 * 60 * 60 * 24)
          )),
          status: leave.status,
          action: <LeaveButtons id={leave._id} />
        }));

        setLeaves(data);
        setFilteredLeaves(data);
      }

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const filterByInput = (e) => {
    const value = e.target.value.toLowerCase();

    const data = leaves.filter((leave) =>
      leave.employeeId.toLowerCase().includes(value)
    );

    setFilteredLeaves(data);
  };

  const filterByStatus = (status) => {
    const data = leaves.filter((leave) =>
      leave.status.toLowerCase().includes(status.toLowerCase())
    );

    setFilteredLeaves(data);
  };

  return (
    <div className='p-6'>

      <h3 className='text-2xl font-bold text-center'>Manage Leaves</h3>

      <div className='flex justify-between items-center mt-4'>

        <input
          type="text"
          placeholder='Search By Emp ID'
          className='px-4 py-1 border'
          onChange={filterByInput}
        />

        <div className='space-x-2'>
          <button onClick={() => filterByStatus("Pending")} className='px-2 py-1 bg-purple-600 text-white'>
            Pending
          </button>
          <button onClick={() => filterByStatus("Approved")} className='px-2 py-1 bg-purple-600 text-white'>
            Approved
          </button>
          <button onClick={() => filterByStatus("Rejected")} className='px-2 py-1 bg-purple-600 text-white'>
            Rejected
          </button>
        </div>

      </div>

      <div className='mt-4'>
      
        <DataTable columns={columns} data={filteredLeaves} pagination />
      </div>

    </div>
  );
};

export default Table;