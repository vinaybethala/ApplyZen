import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, Briefcase, MapPin, DollarSign } from 'lucide-react';
import api from '../services/api';

const Onboarding = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [preferences, setPreferences] = useState({
        desiredRoles: '',
        preferredLocations: '',
        workMode: 'REMOTE',
        salaryRange: '',
    });
    const [resumeText, setResumeText] = useState('');

    const handlePreferencesSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.put('/users/preferences', {
                ...preferences,
                desiredRoles: preferences.desiredRoles.split(',').map(s => s.trim()),
                preferredLocations: preferences.preferredLocations.split(',').map(s => s.trim()),
            });
            setStep(2);
        } catch (error) {
            console.error('Failed to save preferences');
        } finally {
            setLoading(false);
        }
    };

    const [file, setFile] = useState<File | null>(null);

    const handleResumeSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            // 1. Create Resume Entry (Get Signed URL)
            const res = await api.post('/resumes', {
                content: resumeText,
                isCurrent: true,
                fileName: file ? file.name : undefined
            });

            // 2. If uploadUrl provided, Upload to S3
            if (res.data.uploadUrl && file) {
                await fetch(res.data.uploadUrl, {
                    method: 'PUT',
                    body: file,
                    headers: { 'Content-Type': file.type }
                });
            }

            navigate('/dashboard');
        } catch (error) {
            console.error('Failed to upload resume', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-12 px-4">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Let's set up your profile</h1>
                <p className="text-slate-500 mt-2">Help the AI understand your career goals.</p>

                <div className="flex gap-4 mt-6">
                    <div className={`h-2 flex-1 rounded-full ${step >= 1 ? 'bg-primary-600' : 'bg-slate-200'}`} />
                    <div className={`h-2 flex-1 rounded-full ${step >= 2 ? 'bg-primary-600' : 'bg-slate-200'}`} />
                </div>
            </div>

            <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
            >
                {step === 1 ? (
                    <form onSubmit={handlePreferencesSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Desired Roles (comma separated)</label>
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-3 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    required
                                    placeholder="Frontend Developer, Full Stack Engineer"
                                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                    value={preferences.desiredRoles}
                                    onChange={e => setPreferences({ ...preferences, desiredRoles: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Locations</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3 text-slate-400" size={18} />
                                    <input
                                        type="text"
                                        required
                                        placeholder="San Francisco, Remote"
                                        className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                        value={preferences.preferredLocations}
                                        onChange={e => setPreferences({ ...preferences, preferredLocations: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Salary Range</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-3 text-slate-400" size={18} />
                                    <input
                                        type="text"
                                        placeholder="$120k - $160k"
                                        className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                        value={preferences.salaryRange}
                                        onChange={e => setPreferences({ ...preferences, salaryRange: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Work Mode</label>
                            <select
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                value={preferences.workMode}
                                onChange={e => setPreferences({ ...preferences, workMode: e.target.value })}
                            >
                                <option value="REMOTE">Remote</option>
                                <option value="HYBRID">Hybrid</option>
                                <option value="ONSITE">Onsite</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : 'Next Step'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleResumeSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Upload Resume</label>

                            <input
                                type="file"
                                id="resume-upload"
                                accept=".pdf,.doc,.docx"
                                className="hidden"
                                onChange={async (e) => {
                                    if (e.target.files?.[0]) {
                                        const selectedFile = e.target.files[0];
                                        setFile(selectedFile);

                                        // Auto-parse
                                        setLoading(true);
                                        setResumeText('Parsing resume...');
                                        try {
                                            const formData = new FormData();
                                            formData.append('resume', selectedFile);
                                            const res = await api.post('/utils/parse-resume', formData, {
                                                headers: { 'Content-Type': 'multipart/form-data' }
                                            });
                                            setResumeText(res.data.data.text);
                                        } catch (error) {
                                            console.error("Parsing failed", error);
                                            setResumeText(`[File Attached: ${selectedFile.name}] - Parsing failed, please paste content.`);
                                        } finally {
                                            setLoading(false);
                                        }
                                    }
                                }}
                            />

                            <label
                                htmlFor="resume-upload"
                                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer block ${file ? 'border-primary-500 bg-primary-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}`}
                            >
                                <Upload className={`mx-auto mb-2 ${file ? 'text-primary-500' : 'text-slate-400'}`} size={32} />
                                <p className="text-sm text-slate-600">
                                    {file ? file.name : "Click to upload PDF or DOCX"}
                                </p>
                                {!file && <p className="text-xs text-slate-400 mt-1">Max 5MB</p>}
                            </label>
                        </div>

                        <div className="relative flex py-2 items-center">
                            <div className="flex-grow border-t border-slate-200"></div>
                            <span className="flex-shrink-0 mx-4 text-slate-400 text-sm">OR PASTE TEXT</span>
                            <div className="flex-grow border-t border-slate-200"></div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Paste Resume Content</label>
                            <textarea
                                required={!file}
                                className="w-full p-4 border border-slate-300 rounded-lg h-64 focus:ring-2 focus:ring-primary-500 outline-none font-mono text-sm"
                                placeholder="Jane Doe - Software Engineer..."
                                value={resumeText}
                                onChange={e => setResumeText(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Processing...' : 'Finish Setup'}
                        </button>
                    </form>
                )}
            </motion.div>
        </div>
    );
};

export default Onboarding;
