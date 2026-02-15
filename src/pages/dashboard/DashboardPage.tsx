import React from 'react';
import { motion } from 'framer-motion';
import styles from './DashboardPage.module.css';

const DashboardPage: React.FC = () => {
    return (
        <div className={styles.container}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className={styles.title}>Welcome to Your Dashboard</h1>
                <p className={styles.subtitle}>
                    Start creating and managing your mind maps. Use the sidebar to navigate between pages.
                </p>
            </motion.div>
        </div>
    );
};

export default DashboardPage;
