import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/error.middleware';

const prisma = new PrismaClient();

export const uploadResume = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const { content, isCurrent } = req.body;
        // For MVP, handling raw text paste mainly. File upload would populate 'content' via extraction.

        const previousVersions = await prisma.resume.count({ where: { userId } });
        const version = previousVersions + 1;

        // If setting as current, unset others
        if (isCurrent) {
            await prisma.resume.updateMany({
                where: { userId },
                data: { isCurrent: false }
            });
        }

        let filePath = null;
        let uploadUrl = null;

        if (req.body.fileName) {
            const key = `resumes/${userId}/${Date.now()}-${req.body.fileName}`;
            const { getUploadUrl } = require('../services/storage.service');
            uploadUrl = await getUploadUrl(key, 'application/pdf');
            filePath = key;
        }

        const resume = await prisma.resume.create({
            data: {
                userId,
                content: content || '',
                filePath,
                version,
                isCurrent: isCurrent || false,
            },
        });

        res.status(201).json({
            status: 'success',
            data: resume,
            uploadUrl
        });
    } catch (error) {
        next(error);
    }
};

export const getResumes = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;

        const resumes = await prisma.resume.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });

        res.status(200).json({
            status: 'success',
            results: resumes.length,
            data: resumes,
        });
    } catch (error) {
        next(error);
    }
};
