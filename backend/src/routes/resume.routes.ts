import express from 'express';
import { uploadResume, getResumes } from '../controllers/resume.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.use(protect);

router.route('/')
    .get(getResumes)
    .post(uploadResume);

export default router;
