import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout: React.FC = () => {
    const location = useLocation();

    // Auth pages where sidebar should be hidden
    const authPages = ['/login', '/register'];
    const isAuthPage = authPages.includes(location.pathname);

    if (isAuthPage) {
        return <Outlet />;
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <main style={{
                marginLeft: '280px',
                flex: 1,
                padding: '2rem',
                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                minHeight: '100vh'
            }}>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
