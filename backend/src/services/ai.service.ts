import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export const summarizeJob = async (jobDescription: string, title?: string, company?: string) => {
    try {
        const prompt = `
      Analyze the following job description for the role of "${title}" at "${company}".
      
      Job Description:
      ${jobDescription}
      
      Output a strict JSON object with the following fields:
      - summary: A concise summary of the role (max 2 sentences).
      - whyMatch: A one-liner "Why this job?" explanation based on general appeal.
      - keySkills: An array of key technical and soft skills required.
      - missingSkills: An array of skills that seem critical but might be advanced/niche (just inference).
    `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'gpt-3.5-turbo',
            response_format: { type: "json_object" },
        });

        return JSON.parse(completion.choices[0].message.content || '{}');
    } catch (error) {
        console.error('Error summarizing job:', error);
        return {
            summary: "Could not generate summary.",
            whyMatch: "N/A",
            keySkills: []
        };
    }
};

export const suggestResumeImprovements = async (resumeText: string, jobDescription: string) => {
    try {
        const prompt = `
      You are an expert career coach. I have a resume and a job description. 
      Suggest specific improvements to the resume to better match the job.
      
      Resume:
      ${resumeText.substring(0, 3000)}
      
      Job Description:
      ${jobDescription.substring(0, 3000)}
      
      Output a strict JSON object with:
      - suggestions: List of specific strings to add or change. Each suggestion should be actionable (e.g., "Add 'React' to skills section").
      - missingKeywords: List of specific keywords from JD missing in resume.
      - rewrittenSummary: A suggested 2-sentence professional summary tailored to this job.
    `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'gpt-3.5-turbo',
            response_format: { type: "json_object" },
        });

        return JSON.parse(completion.choices[0].message.content || '{}');
    } catch (error) {
        console.error('Error suggesting improvements:', error);
        return { suggestions: [], missingKeywords: [] };
    }
};
