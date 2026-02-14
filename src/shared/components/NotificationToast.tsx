import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotification } from '../context/NotificationContext';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import styles from './NotificationToast.module.css';

const NotificationToast: React.FC = () => {
    const { notifications, removeNotification } = useNotification();

    const getIcon = (type: string) => {
        switch (type) {
            case 'success':
                return <FaCheckCircle />;
            case 'error':
                return <FaExclamationCircle />;
            case 'warning':
                return <FaExclamationTriangle />;
            case 'info':
                return <FaInfoCircle />;
            default:
                return <FaInfoCircle />;
        }
    };

    return (
        <div className={styles.container}>
            <AnimatePresence>
                {notifications.map((notification) => (
                    <motion.div
                        key={notification.id}
                        className={`${styles.toast} ${styles[notification.type]}`}
                        initial={{ opacity: 0, y: -50, scale: 0.3 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                    >
                        <div className={styles.iconWrapper}>
                            {getIcon(notification.type)}
                        </div>
                        <div className={styles.message}>{notification.message}</div>
                        <button
                            className={styles.closeButton}
                            onClick={() => removeNotification(notification.id)}
                            aria-label="Close notification"
                        >
                            <FaTimes />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default NotificationToast;
