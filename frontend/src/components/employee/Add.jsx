import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { fetchDepartments } from "../../utils/EmployeeHelper";

const Add = () => {
  const [departments, setDepartments] = useState([]);
  const [loadingDeps, setLoadingDeps] = useState(true);
  const [depError, setDepError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    employeeId: "",
    dob: "",
    gender: "",
    maritalStatus: "",
    designation: "",
    department: "",
    salary: "",
    password: "",
    role: "",
  });

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  // ================= FETCH DEPARTMENTS =================
  useEffect(() => {
    const getDepartments = async () => {
      try {
        setLoadingDeps(true);
        const deps = await fetchDepartments();
        setDepartments(Array.isArray(deps) ? deps : []);
      } catch (err) {
        console.error(err);
        setDepError("Failed to load departments");
      } finally {
        setLoadingDeps(false);
      }
    };
    getDepartments();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image" && files && files.length > 0) {
      const file = files[0];
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const data = new FormData();

      // append text fields
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      // append image separately
      if (image) {
        data.append("image", image);
      }

      const res = await axios.post(
        "http://localhost:5000/api/employee/add",
        data,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.success) {
        navigate("/admin-dashboard/employees");
      } else {
        alert(res.data.error || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Failed to add employee");
    } finally {
      setSubmitting(false);
    }
  };

  // ================= UI =================
  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6">
        Add New Employee
      </h2>

      {loadingDeps && (
        <p className="text-center text-gray-500 mb-4">
          Loading departments...
        </p>
      )}

      {depError && (
        <p className="text-center text-red-500 mb-4">{depError}</p>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Name */}
          <input type="text" name="name" placeholder="Name"
            onChange={handleChange} required className="input" />

          {/* Email */}
          <input type="email" name="email" placeholder="Email"
            onChange={handleChange} required className="input" />

          {/* Employee ID */}
          <input type="text" name="employeeId" placeholder="Employee ID"
            onChange={handleChange} required className="input" />

          {/* DOB */}
          <input type="date" name="dob"
            onChange={handleChange} className="input" />

          {/* Gender */}
          <select name="gender" onChange={handleChange} className="input">
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          {/* Marital Status */}
          <select name="maritalStatus" onChange={handleChange} className="input">
            <option value="">Marital Status</option>
            <option value="single">Single</option>
            <option value="married">Married</option>
          </select>

          {/* Designation */}
          <input type="text" name="designation" placeholder="Designation"
            onChange={handleChange} className="input" />

          {/* Department */}
          <select
            name="department"
            onChange={handleChange}
            required
            className="input"
            disabled={loadingDeps}
          >
            <option value="">Select Department</option>
            {departments.map((dep) => (
              <option key={dep._id} value={dep._id}>
                {dep.dep_name}
              </option>
            ))}
          </select>

          {/* Salary */}
          <input type="number" name="salary" placeholder="Salary"
            onChange={handleChange} className="input" />

          {/* Password */}
          <input type="password" name="password" placeholder="Password"
            onChange={handleChange} required className="input" />

          {/* Role */}
          <select name="role" onChange={handleChange} className="input">
            <option value="">Role</option>
            <option value="admin">Admin</option>
            <option value="employee">Employee</option>
          </select>

          {/* Image */}
          <div>
            <input type="file" name="image" onChange={handleChange} />

            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="mt-2 w-32 h-32 object-cover rounded"
              />
            )}
          </div>

        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full bg-purple-600 text-white py-2 rounded-md"
        >
          {submitting ? "Adding..." : "Add Employee"}
        </button>
      </form>
    </div>
  );
};

export default Add;