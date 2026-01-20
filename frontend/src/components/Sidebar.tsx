import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, FileText, User } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
    const location = useLocation();
    const path = location.pathname;

    const links = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Jobs', href: '/jobs', icon: Briefcase },
        { name: 'Applications', href: '/applications', icon: FileText },
        { name: 'Profile', href: '/profile', icon: User },
    ];

    return (
        <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-4rem)] bg-white border-r border-slate-200 hidden lg:block overflow-y-auto">
            <nav className="p-4 space-y-1">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = path.startsWith(link.href);
                    return (
                        <Link
                            key={link.name}
                            to={link.href}
                            className={clsx(
                                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary-50 text-primary-700"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                            )}
                        >
                            <Icon size={20} className={isActive ? "text-primary-600" : "text-slate-400"} />
                            {link.name}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
};

export default Sidebar;
