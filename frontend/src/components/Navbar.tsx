import { useAuthStore } from '../store/authStore';
import { Bell, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, clearAuth } = useAuthStore();

    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 flex items-center justify-between px-4 lg:px-8">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    A
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-500">
                    ApplyZen
                </span>
            </div>

            <div className="flex items-center gap-6">
                <button className="relative text-slate-500 hover:text-slate-700 transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white translate-x-1/2 -translate-y-1/2"></span>
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                    <div className="flex flex-col items-end hidden sm:flex">
                        <span className="text-sm font-medium text-slate-900">{user?.name || 'User'}</span>
                        <span className="text-xs text-slate-500">{user?.email}</span>
                    </div>
                    <img
                        src={user?.avatarUrl || `https://ui-avatars.com/api/?name=${user?.name || 'User'}`}
                        alt="Profile"
                        className="w-10 h-10 rounded-full border border-slate-200 bg-slate-100"
                    />
                    <button
                        onClick={clearAuth}
                        className="ml-2 p-2 text-slate-400 hover:text-red-600 transition-colors"
                        title="Logout"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
