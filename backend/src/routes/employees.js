// src/routes/employees.js
// src/routes/employees.js
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const { createEmployee, listEmployees, getEmployee, updateEmployee, deleteEmployee } = require('../controllers/employeeController');

router.use(authMiddleware); // protect all routes
router.get('/', listEmployees);
router.get('/:id', getEmployee);
router.post('/', createEmployee);
router.put('/:id', updateEmployee);
router.delete('/:id', deleteEmployee);

module.exports = router;
