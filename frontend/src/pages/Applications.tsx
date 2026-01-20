import { useEffect, useState } from 'react';
import api from '../services/api';
import type { Job } from '../services/jobs';
import { MoreHorizontal } from 'lucide-react';

interface Application {
    id: string;
    status: string;
    appliedAt: string | null;
    updatedAt: string;
    job: Job;
    notes?: string;
}

const Applications = () => {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApps = async () => {
            try {
                const response = await api.get('/applications');
                setApplications(response.data.data);
            } catch (error) {
                console.error("Failed to fetch applications");
            } finally {
                setLoading(false);
            }
        };
        fetchApps();
    }, []);

    const getStatusBadge = (status: string) => {
        const styles: Record<string, string> = {
            'PENDING': 'bg-slate-100 text-slate-600',
            'APPLIED': 'bg-blue-100 text-blue-700',
            'INTERVIEW': 'bg-purple-100 text-purple-700',
            'OFFER': 'bg-green-100 text-green-700',
            'REJECTED': 'bg-red-100 text-red-700',
            'SKIPPED': 'bg-gray-100 text-gray-500'
        };
        const style = styles[status] || styles['PENDING'];
        return (
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${style}`}>
                {(status || 'PENDING').replace('_', ' ')}
            </span>
        );
    };

    return (
        <div>
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Applications</h1>
                    <p className="text-slate-500">Track and manage your submitted applications.</p>
                </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4">Job Role & Company</th>
                            <th className="px-6 py-4">Match</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Applied Date</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {loading ? (
                            <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-500">Loading...</td></tr>
                        ) : applications.length === 0 ? (
                            <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-500">No applications yet.</td></tr>
                        ) : (
                            applications.map(app => (
                                <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-slate-900">{app.job.title}</div>
                                        <div className="text-slate-500">{app.job.company}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {app.job.matchScore ? (
                                            <span className={app.job.matchScore >= 70 ? 'text-green-600 font-medium' : 'text-amber-600'}>
                                                {app.job.matchScore}%
                                            </span>
                                        ) : (
                                            <span className="text-slate-400">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusBadge(app.status)}
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">
                                        {app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : '-'}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-primary-600">
                                            <MoreHorizontal size={18} />
                                        </button>
                                        {/* In real app, this opens a dropdown to edit status */}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Applications;
