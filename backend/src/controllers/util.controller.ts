import { Request, Response, NextFunction } from 'express';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';
import fs from 'fs';
import { AppError } from '../middleware/error.middleware';

export const parseResume = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.file) {
            return next(new AppError('No file uploaded', 400));
        }

        const filePath = req.file.path;
        const mimeType = req.file.mimetype;
        let text = '';

        try {
            if (mimeType === 'application/pdf') {
                const dataBuffer = fs.readFileSync(filePath);
                const data = await (pdf as any)(dataBuffer);
                text = data.text;
            } else if (
                mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
                mimeType === 'application/msword'
            ) {
                const result = await mammoth.extractRawText({ path: filePath });
                text = result.value;
            } else {
                return next(new AppError('Unsupported file type', 400));
            }
        } finally {
            // Clean up temp file
            fs.unlinkSync(filePath);
        }

        res.status(200).json({
            status: 'success',
            data: { text: text.trim() }
        });
    } catch (error) {
        next(error);
    }
};
