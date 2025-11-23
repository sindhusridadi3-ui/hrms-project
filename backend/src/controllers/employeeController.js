// src/controllers/employeeController.js
const { Employee, Log } = require('../models');

exports.createEmployee = async (req, res) => {
  const { first_name, last_name, email } = req.body;
  const orgId = req.user.orgId; // from auth middleware

  try {
    const employee = await Employee.create({
      first_name,
      last_name,
      email,
      organisation_id: orgId
    });

    // Log the action
    await Log.create({
      organisation_id: orgId,
      user_id: req.user.userId,
      action: 'employee_created',
      meta: { employeeId: employee.id }
    });

    res.status(201).json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listEmployees = async (req, res) => {
  const orgId = req.user.orgId;
  const employees = await Employee.findAll({ where: { organisation_id: orgId } });
  res.json(employees);
};
