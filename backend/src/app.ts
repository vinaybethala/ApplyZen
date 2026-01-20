import express from 'express';
import cors from 'cors';
import { errorHandler } from './middleware/error.middleware';

import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import jobRoutes from './routes/job.routes';
import resumeRoutes from './routes/resume.routes';
import utilRoutes from './routes/util.routes';
import applicationRoutes from './routes/application.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('ApplyZen API Running');
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/utils', utilRoutes);

// Error Handler
app.use(errorHandler);

export default app;
