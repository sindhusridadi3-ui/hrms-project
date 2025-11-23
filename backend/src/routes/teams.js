// src/routes/teams.js
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const { createTeam, listTeams, assignEmployee, unassignEmployee } = require('../controllers/teamController');

router.use(authMiddleware);
router.get('/', listTeams);
router.post('/', createTeam);
router.post('/:teamId/assign', assignEmployee);
router.post('/:teamId/unassign', unassignEmployee);

module.exports = router;
