import React from 'react';
import { useAuth } from '../../shared/context/AuthContext';
import styles from '../login/LoginPage.module.css';
import { motion } from 'framer-motion';

const DashboardPage: React.FC = () => {
    const { logout } = useAuth();

    return (
        <div className={styles.container}>
            <motion.div
                className={styles.card}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ maxWidth: '600px' }}
            >
                <h1 className={styles.title}>Welcome to Dashboard</h1>
                <p className={styles.subtitle}>You have successfully logged in.</p>

                <motion.button
                    onClick={logout}
                    className={styles.button}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ marginTop: '2rem' }}
                >
                    Logout
                </motion.button>
            </motion.div>
        </div>
    );
};

export default DashboardPage;
