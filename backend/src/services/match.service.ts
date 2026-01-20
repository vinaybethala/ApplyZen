import { summarizeJob } from './ai.service';

export const calculateMatch = async (resumeText: string, jobDescription: string) => {
    // In a real app, this would use embeddings or a sophisticated LLM prompt.
    // For MVP, we'll do a basic keyword overlap + random "smart" factor or simple LLM call if budget permits.
    // Here we will use a heuristic.

    const keywords = jobDescription.toLowerCase().match(/\b\w{4,}\b/g) || [];
    const resumeWords = new Set(resumeText.toLowerCase().match(/\b\w{4,}\b/g) || []);

    let matchCount = 0;
    keywords.forEach(k => {
        if (resumeWords.has(k)) matchCount++;
    });

    const rawScore = (matchCount / (keywords.length || 1)) * 100;

    // Normalize and add some "weights" (heuristic)
    const matchScore = Math.min(Math.round(rawScore * 1.5 + 20), 99); // Boost score for demo

    const skillMatch = Math.min(Math.round(rawScore * 1.2), 100);
    const experienceMatch = Math.round(Math.random() * 40 + 60); // Stubbed: parsing exp is hard without LLM

    return {
        matchScore,
        skillMatch,
        experienceMatch,
        missingSkills: "Python, Docker", // Static for now, or derive from AI service
    };
};
