import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { columns, EmployeeButtons } from '../../utils/EmployeeHelper';
import axios from "axios";
import { Link } from "react-router-dom";

const List = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployee, setFilteredEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/employee", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });

        if (response.data.success) {
          let sno = 1;

          const data = response.data.employees.map((emp) => ({
            _id: emp._id,
            sno: sno++,
            name: emp.userId?.name || "N/A",
            dep_name: emp.department?.dep_name || "N/A",
            dob: emp.dob ? new Date(emp.dob).toLocaleDateString() : "",
            profileImage: (
              <img
                width={40}
                className="rounded-full"
                src={`http://localhost:5000/${emp.userId?.profileImage}`}
                alt=""
              />
            ),
            action: <EmployeeButtons Id={emp._id} />
          }));

          setEmployees(data);
          setFilteredEmployees(data);
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      }
    };

    fetchEmployees();
  }, []);

  const handleFilter = (e) => {
    const records = employees.filter((emp) =>
      emp.name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setFilteredEmployees(records);
  };

  return (
    <div className='p-6'>

      {/*  HEADER WITH ADD BUTTON */}
      <div className="flex justify-between items-center mb-4">
        <h3 className='text-2xl font-bold'>Manage Employees</h3>

        <Link
          to="/admin-dashboard/add-employee"
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Add Employee
        </Link>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search"
        onChange={handleFilter}
        className="border px-3 py-1 mb-4"
      />

      {/* TABLE */}
      <DataTable
        columns={columns}
        data={filteredEmployee}
        pagination
      />
    </div>
  );
};

export default List;