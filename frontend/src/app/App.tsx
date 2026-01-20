import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuthStore } from '../store/authStore';
import { AnimatePresence, motion } from 'framer-motion';

const App = () => {
    const { isAuthenticated } = useAuthStore();
    const location = useLocation();

    // Define routes where we want the full storage layout
    const isPublicRoute = ['/login', '/auth/callback'].includes(location.pathname);
    const showLayout = isAuthenticated && !isPublicRoute;

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
            {showLayout && <Navbar />}

            <div className="flex">
                {showLayout && <Sidebar />}

                <main className={`flex-1 ${showLayout ? 'p-6 lg:p-8 ml-0 lg:ml-64 mt-16' : ''} transition-all duration-300`}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
};

export default App;
