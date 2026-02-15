import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaHome, FaMap, FaSignOutAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import styles from './Sidebar.module.css';

const Sidebar: React.FC = () => {
    const { logout } = useAuth();

    const navItems = [
        { path: '/', label: 'Dashboard', icon: FaHome },
        { path: '/map', label: 'Maps', icon: FaMap },
    ];

    return (
        <motion.aside
            className={styles.sidebar}
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
        >
            <div className={styles.logo}>Mind Map</div>

            <nav className={styles.nav}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                        }
                        end={item.path === '/'}
                    >
                        <item.icon className={styles.icon} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className={styles.footer}>
                <motion.button
                    onClick={logout}
                    className={styles.logoutButton}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <FaSignOutAlt className={styles.icon} />
                    <span>Logout</span>
                </motion.button>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
