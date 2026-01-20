import { Link } from 'react-router-dom';
import { Building2, MapPin } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface JobCardProps {
    job: {
        id: string;
        title: string;
        company: string;
        location: string | null;
        status: string;
        matchScore: number | null;
        whyMatch?: string;
    };
}

const JobCard = ({ job }: JobCardProps) => {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'AWAITING_APPROVAL': return 'text-amber-600 bg-amber-50 border-amber-200';
            case 'APPROVED': return 'text-green-600 bg-green-50 border-green-200';
            case 'APPLIED': return 'text-blue-600 bg-blue-50 border-blue-200';
            default: return 'text-slate-600 bg-slate-50 border-slate-200';
        }
    };

    const getMatchColor = (score: number) => {
        if (score >= 85) return 'text-green-600';
        if (score >= 70) return 'text-amber-600';
        return 'text-red-500';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow"
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-slate-900">{job.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                        <span className="flex items-center gap-1"><Building2 size={14} />{job.company}</span>
                        {job.location && <span className="flex items-center gap-1"><MapPin size={14} />{job.location}</span>}
                    </div>
                </div>
                <span className={clsx("px-2.5 py-0.5 rounded-full text-xs font-medium border", getStatusColor(job.status))}>
                    {job.status.replace('_', ' ')}
                </span>
            </div>

            <div className="mb-4 bg-slate-50 rounded-lg p-3 border border-slate-100">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">AI Analysis</span>
                    {job.matchScore !== null && (
                        <span className={clsx("font-bold text-sm", getMatchColor(job.matchScore))}>
                            {job.matchScore}% Match
                        </span>
                    )}
                </div>
                <p className="text-sm text-slate-600 italic">" {job.whyMatch || 'Good fit based on your skills.'} "</p>
            </div>

            <div className="flex items-center gap-3 mt-4">
                {job.status === 'AWAITING_APPROVAL' && (
                    <Link to={`/jobs/${job.id}`} className="flex-1 bg-primary-600 text-white text-center py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                        Review Match
                    </Link>
                )}
                {(job.status === 'APPROVED' || job.status === 'APPLIED') && (
                    <Link to={`/applications`} className="flex-1 bg-white border border-slate-300 text-slate-700 text-center py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                        {job.status === 'APPLIED' ? 'View Status' : 'Go to Application'}
                    </Link>
                )}
            </div>
        </motion.div>
    );
};

export default JobCard;
