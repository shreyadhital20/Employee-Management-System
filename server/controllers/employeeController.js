import Employee from "../models/Employee.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";
import Department from "../models/Department.js";

// ================= MULTER CONFIG =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// ================= ADD EMPLOYEE =================
const addEmployee = async (req, res) => {
  try {
    const {
      name,
      email,
      employeeId,
      dob,
      gender,
      maritalStatus,
      designation,
      department,
      salary,
      password,
      role,
    } = req.body;

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    // ✅ Validate required fields
    if (!name || !email || !password || !employeeId || !department) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields",
      });
    }

    // ✅ Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: "User already registered",
      });
    }

    // ✅ Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // ✅ Create user
    const newUser = new User({
      name,
      email,
      password: hashPassword,
      role,
      profileImage: req.file ? req.file.filename : "",
    });

    const savedUser = await newUser.save();

    // ✅ Create employee
    const newEmployee = new Employee({
      userId: savedUser._id,
      employeeId,
      dob,
      gender,
      maritalStatus,
      designation,
      department,
      salary,
    });

    await newEmployee.save();

    return res.status(200).json({
      success: true,
      message: "Employee created",
    });

  } catch (error) {
    console.error("ADD EMPLOYEE ERROR:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Server Error in adding employee",
    });
  }
};

// ================= GET EMPLOYEES =================
const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find()
      .populate("userId", { password: 0 })
      .populate("department");

    return res.status(200).json({ success: true, employees });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Get Employee Server Error",
    });
  }
};

// ================= GET SINGLE EMPLOYEE =================
const getEmployee = async (req, res) => {
  const { id } = req.params;

  try {
    let employee = await Employee.findById(id)
      .populate("userId", { password: 0 })
      .populate("department");

    if (!employee) {
      employee = await Employee.findOne({ userId: id })
        .populate("userId", { password: 0 })
        .populate("department");
    }

    return res.status(200).json({ success: true, employee });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Get Employee Server Error",
    });
  }
};

// ================= UPDATE EMPLOYEE =================
const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      maritalStatus,
      designation,
      department,
      salary,
    } = req.body;

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        error: "Employee Not Found",
      });
    }

    const user = await User.findById(employee.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User Not Found",
      });
    }

    await User.findByIdAndUpdate(employee.userId, { name });

    await Employee.findByIdAndUpdate(id, {
      maritalStatus,
      designation,
      salary,
      department,
    });

    return res.status(200).json({
      success: true,
      message: "Employee Updated",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Update Employee Server Error",
    });
  }
};

// ================= GET BY DEPARTMENT =================
const fetchEmployeesByDepId = async (req, res) => {
  const { id } = req.params;

  try {
    const employees = await Employee.find({ department: id });
    return res.status(200).json({ success: true, employees });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Get EmployeebyDepId Server Error",
    });
  }
};

export {
  addEmployee,
  upload,
  getEmployees,
  getEmployee,
  updateEmployee,
  fetchEmployeesByDepId,
};