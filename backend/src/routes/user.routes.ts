import express from 'express';
import { updatePreferences, getPreferences } from '../controllers/user.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.use(protect);

router.get('/preferences', getPreferences);
router.put('/preferences', updatePreferences);

const { getAvatarUploadUrl, updateAvatar } = require('../controllers/user.controller');
router.get('/avatar-url', getAvatarUploadUrl);
router.patch('/avatar', updateAvatar);

export default router;
