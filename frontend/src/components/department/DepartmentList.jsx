import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { columns, DepartmentButtons } from '../../utils/DepartmentHelper';
import axios from "axios";
import { Link } from 'react-router-dom';

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [filteredDepartments, setFilteredDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchDepartments = async () => {
    setLoading(true);

    try {
      const response = await axios.get("http://localhost:5000/api/department", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      if (response.data.success) {
        let sno = 1;

        const data = response.data.departments.map((dep) => ({
          _id: dep._id,
          sno: sno++,
          dep_name: dep.dep_name,
          action: (
            <DepartmentButtons
              Id={dep._id}
              onDepartmentDelete={fetchDepartments}
            />
          )
        }));

        setDepartments(data);
        setFilteredDepartments(data);
      }
    } catch (error) {
      alert(error.response?.data?.error);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const filterDepartments = (e) => {
    const records = departments.filter(dep =>
      dep.dep_name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setFilteredDepartments(records);
  };

  return (
    <div className='p-5'>
      <h3 className='text-2xl font-bold text-center'>Manage Departments</h3>

      <div className='flex justify-between mt-4'>
        <input type="text" placeholder="Search" onChange={filterDepartments} />
        <Link to="/admin-dashboard/add-department">Add Department</Link>
      </div>

      <DataTable
        columns={columns}
        data={filteredDepartments}
        pagination
      />
    </div>
  );
};

export default DepartmentList;