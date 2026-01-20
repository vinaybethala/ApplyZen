import express from 'express';
import { createJob, getJobs, getJobById, updateJobStatus, tailorJob } from '../controllers/job.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.use(protect);

router.route('/')
    .get(getJobs)
    .post(createJob);

router.route('/:id')
    .get(getJobById)
    .patch(updateJobStatus);

router.post('/:id/tailor', tailorJob);

export default router;
