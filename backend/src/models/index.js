// src/models/index.js
const User = require('./user');
const Organisation = require('./organisation');
const Employee = require('./employee');
const Team = require('./team');
const EmployeeTeam = require('./employeeTeam');
const Log = require('./log');

module.exports = { User, Organisation, Employee, Team, EmployeeTeam, Log };
