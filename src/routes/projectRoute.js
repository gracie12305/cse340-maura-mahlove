import express from 'express';
import { requireRole, requireLogin } from '../controllers/userController.js';

import {
    buildProjects,
    buildProjectDetails,
    showNewProjectForm,
    processNewProjectForm,
    projectValidation,
    showEditProjectForm,
    processEditProjectForm,
    processVolunteerSignup,
    processRemoveVolunteer
} from '../controllers/projectController.js';

const router = express.Router();

router.get('/projects', buildProjects);

router.get('/project/:id', buildProjectDetails);

// Volunteer signup and removal routes
router.get('/volunteer/:projectId', requireLogin, processVolunteerSignup);

router.get('/remove-volunteer/:projectId', requireLogin, processRemoveVolunteer);

// Route for new project page
router.get('/new-project', requireRole('admin'), showNewProjectForm);

// Route to handle new project form submission
router.post('/new-project', requireRole('admin'),  projectValidation, processNewProjectForm);

// Route to display the edit project form
router.get('/edit-project/:id', requireRole('admin'), showEditProjectForm);

// Route to handle edit project form submission
router.post('/edit-project/:id', requireRole('admin'), projectValidation, processEditProjectForm);

export default router;