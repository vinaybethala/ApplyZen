import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Login from '../pages/Login';
import Onboarding from '../pages/Onboarding';
import Dashboard from '../pages/Dashboard';
import Jobs from '../pages/Jobs';
import Applications from '../pages/Applications';
import Profile from '../pages/Profile';
import ProtectedRoute from '../components/ProtectedRoute';

// Stub components if pages don't exist yet to avoid build errors during incremental creation
const AuthCallback = () => <div>Processing Logic...</div>;

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/login',
                element: <Login />,
            },
            {
                path: '/auth/callback',
                element: <AuthCallback /> // Will be implemented in Auth components
            },
            {
                element: <ProtectedRoute />,
                children: [
                    { path: '/', element: <Dashboard /> }, // Redirect or Dashboard?
                    { path: '/dashboard', element: <Dashboard /> },
                    { path: '/onboarding', element: <Onboarding /> },
                    { path: '/jobs', element: <Jobs /> },
                    { path: '/jobs/:id', element: <Jobs /> }, // Detail view inside Jobs or separate? Spec says /jobs/:id
                    { path: '/applications', element: <Applications /> },
                    { path: '/profile', element: <Profile /> },
                ]
            }
        ]
    }
]);
