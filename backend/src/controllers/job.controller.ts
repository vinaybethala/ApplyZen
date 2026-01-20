import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { summarizeJob } from '../services/ai.service';
import { calculateMatch } from '../services/match.service';
import { AppError } from '../middleware/error.middleware';

const prisma = new PrismaClient();

export const createJob = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const { title, company, location, description } = req.body;

        // 1. Create Job (Initial State)
        const job = await prisma.job.create({
            data: {
                userId,
                title,
                company,
                location,
                description,
                status: 'NEW',
            },
        });

        // 2. Trigger AI & Matching (Could be background job, handling inline for MVP)
        // Fetch user's current resume
        const currentResume = await prisma.resume.findFirst({
            where: { userId, isCurrent: true },
        });

        let matchResult: any = {};
        let summaryResult: any = {};

        if (currentResume) {
            matchResult = await calculateMatch(currentResume.content, description);
        }

        summaryResult = await summarizeJob(description, title, company);

        // 3. Update Job with Intelligence
        const preference = await prisma.preference.findUnique({ where: { userId } });
        const threshold = preference?.matchThreshold || 70;

        // Determine status: if match >= threshold -> AWAITING_APPROVAL, else NEW (silent)
        const matchScore = matchResult.matchScore || 0;
        const newStatus = matchScore >= threshold ? 'AWAITING_APPROVAL' : 'NEW';

        const updatedJob = await prisma.job.update({
            where: { id: job.id },
            data: {
                status: newStatus,
                matchScore: matchResult.matchScore,
                skillMatch: matchResult.skillMatch,
                experienceMatch: matchResult.experienceMatch,
                missingSkills: matchResult.missingSkills, // Assuming string
                summary: summaryResult.summary,
                whyMatch: summaryResult.whyMatch,
            },
        });

        // Email Notification
        if (newStatus === 'AWAITING_APPROVAL' && preference?.emailNotifications) {
            const user = await prisma.user.findUnique({ where: { id: userId } });
            if (user && user.email) {
                const { sendMatchEmail } = require('../services/email.service');
                sendMatchEmail(user.email, title, company, matchScore, updatedJob.id);
            }
        }

        res.status(201).json({
            status: 'success',
            data: updatedJob,
        });
    } catch (error) {
        next(error);
    }
};

export const getJobs = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const { status } = req.query;

        const whereClause: any = { userId };
        if (status) {
            whereClause.status = status;
        } else {
            // Default: Don't show IGNORED/APPLIED in main feed usually, but let frontend decide via query
        }

        const jobs = await prisma.job.findMany({
            where: whereClause,
            orderBy: { createdAt: 'desc' },
        });

        res.status(200).json({
            status: 'success',
            results: jobs.length,
            data: jobs,
        });
    } catch (error) {
        next(error);
    }
};

export const getJobById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const job = await prisma.job.findUnique({
            where: { id },
        });

        if (!job) return next(new AppError('Job not found', 404));
        if (job.userId !== userId) return next(new AppError('Not authorized', 403));

        res.status(200).json({
            status: 'success',
            data: job,
        });
    } catch (error) {
        next(error);
    }
};

export const updateJobStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const { status } = req.body; // APPROVED, IGNORED

        const job = await prisma.job.findUnique({ where: { id } });
        if (!job) return next(new AppError('Job not found', 404));
        if (job.userId !== userId) return next(new AppError('Not authorized', 403));

        const updatedJob = await prisma.job.update({
            where: { id },
            data: { status },
        });

        res.status(200).json({
            status: 'success',
            data: updatedJob,
        });
    } catch (error) {
        next(error);
    }
};

export const tailorJob = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;

        const job = await prisma.job.findUnique({ where: { id } });
        if (!job) return next(new AppError('Job not found', 404));

        const currentResume = await prisma.resume.findFirst({
            where: { userId, isCurrent: true }
        });

        if (!currentResume) return next(new AppError('No resume found', 400));

        const { suggestResumeImprovements } = require('../services/ai.service');
        const tailoring = await suggestResumeImprovements(currentResume.content, job.description);

        res.status(200).json({
            status: 'success',
            data: tailoring
        });
    } catch (error) {
        next(error);
    }
};
