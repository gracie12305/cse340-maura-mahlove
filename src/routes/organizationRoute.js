import express from 'express';

import {
    buildOrganizations,
    buildOrganizationDetails,
    showNewOrganizationForm,
    processNewOrganizationForm,
    organizationValidation,
    showEditOrganizationForm,
    processEditOrganizationForm

} from '../controllers/organizationController.js';

import { requireRole } from '../controllers/userController.js';

const router = express.Router();

router.get('/organizations', buildOrganizations);

router.get('/new-organization', requireRole('admin'), showNewOrganizationForm);

router.get('/organization/:id', buildOrganizationDetails);

// Route to handle new organization form submission
router.post('/new-organization', requireRole('admin'), organizationValidation, processNewOrganizationForm);

// Route to display the edit organization form
router.get('/edit-organization/:id', requireRole('admin'), showEditOrganizationForm);

// Route to handle the edit organization form submission
router.post('/edit-organization/:id', requireRole('admin'), organizationValidation, processEditOrganizationForm);


export default router;