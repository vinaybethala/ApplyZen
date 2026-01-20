import { Lightbulb, Check, AlertCircle } from 'lucide-react';

interface TailoredViewProps {
    tailoring: {
        suggestions: string[];
        missingKeywords: string[];
        rewrittenSummary: string;
    } | null;
    loading: boolean;
    onGenerate: () => void;
}

const TailoredView = ({ tailoring, loading, onGenerate }: TailoredViewProps) => {
    if (!tailoring && !loading) {
        return (
            <div className="text-center py-12 bg-white rounded-xl border border-slate-200 shadow-sm">
                <Lightbulb size={48} className="mx-auto text-amber-400 mb-4" />
                <h3 className="text-lg font-bold text-slate-900 mb-2">Tailor Your Resume</h3>
                <p className="text-slate-500 mb-6 max-w-md mx-auto">
                    Get AI-powered suggestions to optimize your resume specifically for this job description.
                </p>
                <button
                    onClick={onGenerate}
                    className="bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30"
                >
                    Generate Tailoring Strategy
                </button>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-slate-200">
                <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4" />
                <p className="text-slate-500 font-medium">Analyzing job requirements...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-200 bg-amber-50">
                    <h3 className="font-bold text-amber-900 flex items-center gap-2">
                        <Lightbulb size={18} />
                        Suggested Summary
                    </h3>
                </div>
                <div className="p-6">
                    <p className="text-slate-700 leading-relaxed italic">
                        "{tailoring?.rewrittenSummary}"
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-200 bg-slate-50">
                        <h3 className="font-bold text-slate-900 flex items-center gap-2">
                            <Check size={18} className="text-green-500" />
                            Actionable Changes
                        </h3>
                    </div>
                    <div className="p-6">
                        <ul className="space-y-3">
                            {tailoring?.suggestions.map((suggestion, i) => (
                                <li key={i} className="flex gap-3 text-sm text-slate-700">
                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                                    {suggestion}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-200 bg-slate-50">
                        <h3 className="font-bold text-slate-900 flex items-center gap-2">
                            <AlertCircle size={18} className="text-red-500" />
                            Missing Keywords
                        </h3>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-wrap gap-2">
                            {tailoring?.missingKeywords.map((keyword, i) => (
                                <span key={i} className="px-3 py-1 bg-red-50 text-red-700 text-sm border border-red-100 rounded-full">
                                    {keyword}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TailoredView;
