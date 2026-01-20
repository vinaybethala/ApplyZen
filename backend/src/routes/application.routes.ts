import express from 'express';
import { createApplication, getApplications, updateApplication } from '../controllers/application.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.use(protect);

router.route('/')
    .get(getApplications)
    .post(createApplication);

router.route('/:id')
    .patch(updateApplication);

export default router;
