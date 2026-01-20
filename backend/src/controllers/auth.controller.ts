import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { getGoogleUser, getGithubUser } from '../services/oauth.service';
import { signToken } from '../utils/token';
import { AppError } from '../middleware/error.middleware';

const prisma = new PrismaClient();

export const googleAuthCallback = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { code } = req.body; // or req.query if handling redirect on backend? Specification says: "Parse provider parameters... Call backend API to exchange code" -> So frontend handles callback and sends code to backend. Good.

        if (!code) return next(new AppError('Authorization code missing', 400));

        const googleUser = await getGoogleUser(code as string);
        const { email, name, picture, id: googleId } = googleUser;

        let user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            user = await prisma.user.create({
                data: {
                    email,
                    name,
                    avatarUrl: picture,
                    googleId,
                },
            });
        } else if (!user.googleId) {
            // Link account if email matches
            user = await prisma.user.update({
                where: { id: user.id },
                data: { googleId, avatarUrl: user.avatarUrl || picture },
            });
        }

        const token = signToken({ userId: user.id, email: user.email });

        res.status(200).json({
            status: 'success',
            token,
            user,
        });
    } catch (error) {
        next(error);
    }
};

export const githubAuthCallback = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { code } = req.body;

        if (!code) return next(new AppError('Authorization code missing', 400));

        const githubUser = await getGithubUser(code as string);
        const { email, name, avatar_url, id: githubId } = githubUser;

        // Github email can be null if private, handled in service stub but let's be safe
        const userEmail = email || `${githubId}@github.placeholder`;

        let user = await prisma.user.findFirst({
            where: {
                OR: [
                    { email: userEmail },
                    { githubId: String(githubId) }
                ]
            }
        });

        if (!user) {
            user = await prisma.user.create({
                data: {
                    email: userEmail,
                    name: name || 'GitHub User',
                    avatarUrl: avatar_url,
                    githubId: String(githubId),
                },
            });
        } else if (!user.githubId) {
            user = await prisma.user.update({
                where: { id: user.id },
                data: { githubId: String(githubId), avatarUrl: user.avatarUrl || avatar_url },
            });
        }

        const token = signToken({ userId: user.id, email: user.email });

        res.status(200).json({
            status: 'success',
            token,
            user,
        });
    } catch (error) {
        next(error);
    }
};

export const getMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // req.user is set by auth middleware
        const user = req.user;
        res.status(200).json({
            status: 'success',
            user,
        });
    } catch (error) {
        next(error);
    }
};
