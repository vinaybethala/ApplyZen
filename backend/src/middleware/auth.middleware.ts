import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/token';
import { PrismaClient } from '@prisma/client';
import { AppError } from './error.middleware';

const prisma = new PrismaClient();

// Extend Express Request type
declare global {
    namespace Express {
        interface Request {
            user?: any; // Define a more specific type if possible
        }
    }
}

export const protect = async (req: Request, res: Response, next: NextFunction) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return next(new AppError('Not authorized to access this route', 401));
    }

    const decoded = verifyToken(token);

    if (!decoded) {
        return next(new AppError('Not authorized to access this route', 401));
    }

    try {
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
            include: { preference: true }
        });

        if (!user) {
            return next(new AppError('The user belonging to this token no longer exists.', 401));
        }

        req.user = user;
        next();
    } catch (error) {
        return next(new AppError('Not authorized', 401));
    }
};
