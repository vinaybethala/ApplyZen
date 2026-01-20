import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getJobById, updateJobStatus } from '../services/jobs';
import { Building2, MapPin, CheckCircle, XCircle } from 'lucide-react';
import TailoredView from '../components/TailoredView';
import api from '../services/api';

const Jobs = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // If no ID, we could show a list, but Dashboard has the feed. 
    // Maybe this page is for "Add Job" + "List" if not redirecting.
    // For MVP, if ID is present, show details. If not, show "Add Job" form.

    useEffect(() => {
        if (id) {
            const fetchJob = async () => {
                try {
                    const data = await getJobById(id);
                    setJob(data);
                } catch (error) {
                    console.error("Failed to fetch job");
                } finally {
                    setLoading(false);
                }
            };
            fetchJob();
        } else {
            setLoading(false);
        }
    }, [id]);

    const handleStatusUpdate = async (status: string) => {
        if (!job) return;
        try {
            await updateJobStatus(job.id, status);
            if (status === 'APPROVED') {
                navigate('/applications'); // Or tailored resume view
            } else {
                navigate('/dashboard');
            }
        } catch (error) {
            console.error("Failed to update status");
        }
    };

    if (loading) return <div>Loading...</div>;

    if (id && job) {
        return (
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-8 border-b border-slate-200">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-bold text-slate-900 mb-2">{job.title}</h1>
                                <div className="flex items-center gap-4 text-slate-500">
                                    <span className="flex items-center gap-1"><Building2 size={18} />{job.company}</span>
                                    {job.location && <span className="flex items-center gap-1"><MapPin size={18} />{job.location}</span>}
                                </div>
                            </div>
                            <div className="text-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                                <div className="text-sm text-slate-500 uppercase font-bold tracking-wider">Match</div>
                                <div className="text-3xl font-bold text-primary-600">{job.matchScore}%</div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3">
                        <div className="p-8 lg:col-span-2 space-y-8 border-r border-slate-200">
                            <section>
                                <h3 className="text-lg font-bold text-slate-900 mb-3">AI Summary</h3>
                                <p className="text-slate-600 leading-relaxed">{job.summary || 'No summary available.'}</p>
                            </section>
                            <section>
                                <h3 className="text-lg font-bold text-slate-900 mb-3">Why it's a match</h3>
                                <p className="text-slate-600 leading-relaxed italic border-l-4 border-primary-500 pl-4 py-1 bg-slate-50 rounded-r-lg">
                                    "{job.whyMatch}"
                                </p>
                            </section>
                            <section>
                                <h3 className="text-lg font-bold text-slate-900 mb-3">Job Description</h3>
                                <div className="prose prose-slate max-w-none text-slate-600 whitespace-pre-wrap text-sm">
                                    {job.description}
                                </div>
                            </section>
                        </div>

                        <div className="p-8 bg-slate-50 space-y-6">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4">Match Breakdown</h3>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-slate-600">Skills</span>
                                            <span className="font-medium text-slate-900">{job.skillMatch}%</span>
                                        </div>
                                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${job.skillMatch}%` }} />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-slate-600">Experience</span>
                                            <span className="font-medium text-slate-900">{job.experienceMatch}%</span>
                                        </div>
                                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-purple-500 rounded-full" style={{ width: `${job.experienceMatch}%` }} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {job.missingSkills && (
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">Missing Skills</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {job.missingSkills.split(',').map((skill: string) => (
                                            <span key={skill} className="px-2 py-1 bg-white border border-slate-200 rounded text-xs text-slate-600">
                                                {skill.trim()}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="pt-6 border-t border-slate-200 space-y-3">
                                {job.status === 'AWAITING_APPROVAL' && (
                                    <>
                                        <button
                                            onClick={() => handleStatusUpdate('APPROVED')}
                                            className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm"
                                        >
                                            <CheckCircle size={18} />
                                            Accept & Proceed
                                        </button>
                                        <button
                                            onClick={() => handleStatusUpdate('IGNORED')}
                                            className="w-full flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 py-3 rounded-lg font-medium hover:bg-slate-100 transition-colors"
                                        >
                                            <XCircle size={18} />
                                            Ignore Job
                                        </button>
                                    </>
                                )}
                                {job.status !== 'AWAITING_APPROVAL' && (
                                    <div className="text-center p-3 bg-white border border-slate-200 rounded-lg text-slate-500 text-sm">
                                        Status: <span className="font-medium text-slate-900">{job.status}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-3">
                            <h2 className="text-xl font-bold text-slate-900 mb-4">Resume Tailoring</h2>
                            <TailoringSection jobId={job.id} />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // "Add Job" View
    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Add a new job</h1>
                <p className="text-slate-500">Paste the job description and let AI analyze the match.</p>
            </div>
            <AddJobForm />
        </div>
    );
};

const TailoringSection = ({ jobId }: { jobId: string }) => {
    const [tailoring, setTailoring] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const res = await api.post(`/jobs/${jobId}/tailor`);
            setTailoring(res.data.data);
        } catch (error) {
            console.error("Failed to generate tailoring");
        } finally {
            setLoading(false);
        }
    };

    return (
        <TailoredView
            tailoring={tailoring}
            loading={loading}
            onGenerate={handleGenerate}
        />
    );
};

// Sub-component for form
import { createJob } from '../services/jobs';

const AddJobForm = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        description: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createJob(formData);
            navigate('/dashboard'); // Go back to dashboard to see it in feed (or specific job page)
        } catch (error) {
            console.error("Failed to add job");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Job Title</label>
                    <input
                        required
                        type="text"
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Company</label>
                    <input
                        required
                        type="text"
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                        value={formData.company}
                        onChange={e => setFormData({ ...formData, company: e.target.value })}
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Location (Optional)</label>
                <input
                    type="text"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Job Description</label>
                <textarea
                    required
                    className="w-full p-4 border border-slate-300 rounded-lg h-48 focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="Paste the full JD here..."
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50"
            >
                {loading ? 'Analyzing...' : 'Add Job & Analyze'}
            </button>
        </form>
    );
}

export default Jobs;
