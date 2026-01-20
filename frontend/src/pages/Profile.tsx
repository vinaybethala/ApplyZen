import { useEffect, useState } from 'react';
import api from '../services/api';
// import { useAuthStore } from '../store/authStore';
import { Save, MapPin, Briefcase } from 'lucide-react';
import Avatar from '../components/Avatar';

const Profile = () => {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [preferences, setPreferences] = useState<any>({
        desiredRoles: [],
        preferredLocations: [],
        workMode: 'REMOTE',
        salaryRange: '',
        matchThreshold: 70
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get('/users/preferences');
                if (res.data.data) {
                    setPreferences(res.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch preferences");
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.put('/users/preferences', preferences);
            // Show success toast
        } catch (error) {
            console.error("Failed to save");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Profile & Settings</h1>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-200 bg-slate-50">
                    <div className="flex items-center gap-4">
                        <Avatar
                            src={preferences.avatarUrl}
                            size="lg"
                            editable
                            onUpload={(key) => console.log('Avatar updated:', key)}
                        />
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">User Settings</h2>
                            <p className="text-slate-500 text-sm">Manage your job preferences</p>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSave} className="p-8 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Desired Roles</label>
                        <div className="relative">
                            <Briefcase className="absolute left-3 top-3 text-slate-400" size={18} />
                            <input
                                type="text"
                                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                value={Array.isArray(preferences.desiredRoles) ? preferences.desiredRoles.join(', ') : preferences.desiredRoles}
                                onChange={e => setPreferences({ ...preferences, desiredRoles: e.target.value.split(',').map((s: string) => s.trim()) })}
                            />
                            <p className="text-xs text-slate-400 mt-1">Comma separated</p>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Locations</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 text-slate-400" size={18} />
                            <input
                                type="text"
                                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                value={Array.isArray(preferences.preferredLocations) ? preferences.preferredLocations.join(', ') : preferences.preferredLocations}
                                onChange={e => setPreferences({ ...preferences, preferredLocations: e.target.value.split(',').map((s: string) => s.trim()) })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Match Threshold (%)</label>
                            <input
                                type="number"
                                min="0"
                                max="100"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                value={preferences.matchThreshold}
                                onChange={e => setPreferences({ ...preferences, matchThreshold: parseInt(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors"
                        >
                            <Save size={18} />
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;
