import React from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../shared/context/AuthContext';
import { useNotification } from '../../shared/context/NotificationContext';
import type { LoginPayload } from '../../shared/types/auth';
import { useNavigate, Link } from 'react-router-dom';
import styles from './LoginPage.module.css';
import { motion } from 'framer-motion';
import { FaUser, FaLock } from 'react-icons/fa';

const LoginPage: React.FC = () => {
    const { register, handleSubmit, formState: { errors }, getValues, reset } = useForm<LoginPayload>({
        shouldUnregister: false,
        mode: 'onSubmit',
        shouldFocusError: false,
    });
    const { login, isLoading } = useAuth();
    const { showNotification } = useNotification();
    const navigate = useNavigate();

    const onSubmit = async (data: LoginPayload) => {
        console.log('onSubmit called with data:', data);
        // Capture current values before submission
        const currentValues = getValues();
        try {
            await login(data);
            console.log('Login successful');
            showNotification('success', 'Login successful! Welcome back.');
            setTimeout(() => {
                navigate('/', { replace: true });
            }, 100);
        } catch (err: any) {
            console.log('Login failed, showing error');
            // Explicitly reset form with the same values to prevent clearing
            reset(currentValues, { keepErrors: true, keepDirty: true, keepIsSubmitted: true });
            const errorMessage = err.message || 'Invalid email or password. Please try again.';
            showNotification('error', errorMessage);
        }
    };

    return (
        <div className={styles.container}>
            <motion.div
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className={styles.title}>Welcome Back</h2>
                <p className={styles.subtitle}>Please enter your details to sign in.</p>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleSubmit(onSubmit)(e);
                    }}
                    className={styles.form}
                    noValidate
                    method="post"
                    action="#"
                >
                    <div className={styles.inputGroup}>
                        <FaUser className={styles.icon} />
                        <input
                            type="email"
                            placeholder="Email"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'Invalid email address'
                                }
                            })}
                            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                            disabled={isLoading}
                        />
                        {errors.email && <span className={styles.errorText}>{errors.email.message}</span>}
                    </div>

                    <div className={styles.inputGroup}>
                        <FaLock className={styles.icon} />
                        <input
                            type="password"
                            placeholder="Password"
                            {...register('password', {
                                required: 'Password is required',
                                minLength: {
                                    value: 6,
                                    message: 'Password must be at least 6 characters'
                                }
                            })}
                            className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                            disabled={isLoading}
                        />
                        {errors.password && <span className={styles.errorText}>{errors.password.message}</span>}
                    </div>

                    <motion.button
                        type="submit"
                        className={styles.button}
                        whileHover={{ scale: isLoading ? 1 : 1.05 }}
                        whileTap={{ scale: isLoading ? 1 : 0.95 }}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Signing in...' : 'Sign In'}
                    </motion.button>
                </form>

                <p className={styles.footerText}>
                    Don't have an account? <Link to="/register" className={styles.link}>Sign up</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default LoginPage;
