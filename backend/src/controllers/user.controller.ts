import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middleware/error.middleware';

const prisma = new PrismaClient();

export const updatePreferences = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const {
            desiredRoles,
            preferredLocations,
            workMode,
            salaryRange,
            matchThreshold,
            emailNotifications
        } = req.body;

        const preferences = await prisma.preference.upsert({
            where: { userId },
            update: {
                desiredRoles,
                preferredLocations,
                workMode,
                salaryRange,
                matchThreshold,
                emailNotifications,
            },
            create: {
                userId,
                desiredRoles,
                preferredLocations,
                workMode,
                salaryRange: salaryRange || null,
                matchThreshold: matchThreshold || 70,
                emailNotifications: emailNotifications !== undefined ? emailNotifications : true,
            },
        });

        res.status(200).json({
            status: 'success',
            data: preferences,
        });
    } catch (error) {
        next(error);
    }
};

export const getAvatarUploadUrl = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const key = `avatars/${userId}/${Date.now()}-avatar.jpg`;

        const { getUploadUrl } = require('../services/storage.service');
        const uploadUrl = await getUploadUrl(key, 'image/jpeg');

        res.status(200).json({
            status: 'success',
            data: {
                uploadUrl,
                key
            }
        });
    } catch (error) {
        next(error);
    }
}

export const updateAvatar = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const { key } = req.body;

        // Construct public URL (assuming bucket policy allows public read or we use signed GetUrl)
        // For simple MVP with private bucket, we probably need a GetUrl endpoint or just use signed url for view.
        // Let's assume we use signed URLs for viewing or the bucket is public-read for avatars.
        // Let's store the KEY for now and generate signed URL on getMe/getProfile if strictly private,
        // OR assuming standard S3 public url: `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`

        // For safety, let's just store the key or the S3 URL.
        const avatarUrl = `https://${process.env.AWS_BUCKET_NAME}.s3.amazonaws.com/${key}`;

        const user = await prisma.user.update({
            where: { id: userId },
            data: { avatarUrl }
        });

        res.status(200).json({
            status: 'success',
            data: user
        });
    } catch (error) {
        next(error);
    }
}

export const getPreferences = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user.id;
        const preferences = await prisma.preference.findUnique({
            where: { userId }
        });

        res.status(200).json({
            status: 'success',
            data: preferences
        });
    } catch (error) {
        next(error);
    }
}
