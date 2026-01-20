import sgMail from '@sendgrid/mail';
import dotenv from 'dotenv';

dotenv.config();

if (process.env.SENDGRID_API_KEY) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

export const sendMatchEmail = async (to: string, jobTitle: string, company: string, matchScore: number, jobId: string) => {
    if (!process.env.SENDGRID_API_KEY) {
        console.log("SendGrid API Key missing. Skipping email.");
        return;
    }

    const msg = {
        to,
        from: process.env.SENDGRID_FROM_EMAIL || 'noreply@applyzen.com', // Verified sender
        subject: `New Job Match: ${matchScore}% for ${jobTitle}`,
        text: `We found a new job that matches your profile!\n\nRole: ${jobTitle}\nCompany: ${company}\nMatch Score: ${matchScore}%\n\nReview it here: http://localhost:5173/jobs/${jobId}`,
        html: `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h2>New Job Match Found!</h2>
                <p>We found a new job that matches your profile.</p>
                <div style="background-color: #f0fdf4; padding: 15px; border-radius: 8px; border: 1px solid #bbf7d0; margin: 20px 0;">
                    <h3 style="margin: 0; color: #166534;">${matchScore}% Match</h3>
                    <p style="margin: 5px 0 0 0; font-size: 1.1em;"><strong>${jobTitle}</strong> at ${company}</p>
                </div>
                <a href="http://localhost:5173/jobs/${jobId}" style="background-color: #4f46e5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Review Job</a>
            </div>
        `,
    };

    try {
        await sgMail.send(msg);
        console.log('Match email sent to', to);
    } catch (error) {
        console.error('Error sending email:', error);
    }
};
