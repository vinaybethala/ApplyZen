import express from 'express';
import multer from 'multer';
import { parseResume } from '../controllers/util.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.use(protect);

router.post('/parse-resume', upload.single('resume'), parseResume);

export default router;
