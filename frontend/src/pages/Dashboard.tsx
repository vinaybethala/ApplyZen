import { useEffect, useState } from 'react';
import { getJobs } from '../services/jobs';
import type { Job } from '../services/jobs';
import JobCard from '../components/JobCard';
import { TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';

const Dashboard = () => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const data = await getJobs();
                setJobs(data);
            } catch (error) {
                console.error('Failed to fetch jobs');
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const stats = [
        { label: 'Jobs Found', value: jobs.length, icon: TrendingUp, color: 'text-blue-600 bg-blue-50' },
        { label: 'Awaiting Review', value: jobs.filter(j => j.status === 'AWAITING_APPROVAL').length, icon: Clock, color: 'text-amber-600 bg-amber-50' },
        { label: 'Applied', value: jobs.filter(j => j.status === 'APPLIED').length, icon: CheckCircle, color: 'text-green-600 bg-green-50' },
        { label: 'Skipped', value: jobs.filter(j => j.status === 'IGNORED').length, icon: XCircle, color: 'text-red-500 bg-red-50' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-slate-500">Overview of your job search progress.</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                            <div className={`p-3 rounded-lg ${stat.color}`}>
                                <Icon size={24} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div>
                <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h2>
                {loading ? (
                    <p>Loading jobs...</p>
                ) : jobs.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                        <p className="text-slate-500">No jobs found yet. Add one to get started!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {jobs.slice(0, 6).map(job => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
