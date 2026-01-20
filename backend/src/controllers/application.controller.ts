import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/error.middleware';

const prisma = new PrismaClient();

export const createApplication = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const { jobId, status, notes } = req.body;

        // Verify job ownership or existence
        const job = await prisma.job.findUnique({ where: { id: jobId } });
        if (!job) return next(new AppError('Job not found', 404));

        // Check if duplicate
        const existing = await prisma.application.findUnique({ where: { jobId } });
        if (existing) return next(new AppError('Application already tracked for this job', 400));

        const application = await prisma.application.create({
            data: {
                userId,
                jobId,
                status: status || 'PENDING',
                notes,
                appliedAt: status === 'APPLIED' ? new Date() : null,
            },
        });

        // Sync job status? Maybe not strictly required if we treat Application as separate entity, but usually good to keep in sync.
        // Specification says: "On I Have Applied -> backend set application status to APPLIED"
        // Also "Job lifecycle: APPLIED"

        if (status === 'APPLIED') {
            await prisma.job.update({
                where: { id: jobId },
                data: { status: 'APPLIED' }
            });
        }

        res.status(201).json({
            status: 'success',
            data: application,
        });
    } catch (error) {
        next(error);
    }
};

export const getApplications = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;

        const applications = await prisma.application.findMany({
            where: { userId },
            include: {
                job: true, // Include job details for the card/table
            },
            orderBy: { updatedAt: 'desc' },
        });

        res.status(200).json({
            status: 'success',
            results: applications.length,
            data: applications,
        });
    } catch (error) {
        next(error);
    }
};

export const updateApplication = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const { status, notes } = req.body;

        const application = await prisma.application.findUnique({ where: { id } });
        if (!application) return next(new AppError('Application not found', 404));
        if (application.userId !== userId) return next(new AppError('Not authorized', 403));

        const updatedApp = await prisma.application.update({
            where: { id },
            data: {
                status,
                notes,
                appliedAt: status === 'APPLIED' && !application.appliedAt ? new Date() : undefined,
            },
        });

        // Sync job status if applied
        if (status === 'APPLIED') {
            await prisma.job.update({
                where: { id: application.jobId },
                data: { status: 'APPLIED' }
            });
        }

        res.status(200).json({
            status: 'success',
            data: updatedApp,
        });
    } catch (error) {
        next(error);
    }
};
