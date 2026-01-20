import express from 'express';
import { googleAuthCallback, githubAuthCallback, getMe } from '../controllers/auth.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.post('/google/callback', googleAuthCallback);
router.post('/github/callback', githubAuthCallback);
router.get('/me', protect, getMe);

// Routes to initiate login (optional if frontend handles the redirect URL construction, but good to have)
router.get('/google', (req, res) => {
    const redirectUri = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.GOOGLE_CLIENT_ID}&redirect_uri=${process.env.GOOGLE_REDIRECT_URI}&response_type=code&scope=email%20profile`;
    res.redirect(redirectUri);
});

router.get('/github', (req, res) => {
    const redirectUri = `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&redirect_uri=${process.env.GITHUB_REDIRECT_URI}&scope=user:email`;
    res.redirect(redirectUri);
});

export default router;
