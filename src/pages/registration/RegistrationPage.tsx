import React from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../shared/context/AuthContext';
import { useNotification } from '../../shared/context/NotificationContext';
import type { RegisterPayload } from '../../shared/types/auth';
import { useNavigate, Link } from 'react-router-dom';
import styles from './RegistrationPage.module.css';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';

interface RegisterForm extends RegisterPayload {
    confirmPassword: string;
}

const RegistrationPage: React.FC = () => {
    const { register, handleSubmit, watch, formState: { errors }, getValues, reset } = useForm<RegisterForm>({
        shouldUnregister: false,
        mode: 'onSubmit',
        shouldFocusError: false,
    });
    const { register: registerUser, isLoading } = useAuth();
    const { showNotification } = useNotification();
    const navigate = useNavigate();

    const password = watch('password');

    const onSubmit = async (data: RegisterForm) => {
        // Capture current values before submission
        const currentValues = getValues();
        try {
            const { confirmPassword, ...payload } = data;
            await registerUser(payload);
            showNotification('success', 'Registration successful! Email confirmation sent. Please check your email and login.');
            setTimeout(() => {
                navigate('/login', { replace: true });
            }, 2000);
        } catch (err: any) {
            // Explicitly reset form with the same values to prevent clearing
            reset(currentValues, { keepErrors: true, keepDirty: true, keepIsSubmitted: true });
            const errorMessage = err.message || 'Registration failed. Please try again.';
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
                <h2 className={styles.title}>Create Account</h2>
                <p className={styles.subtitle}>Join us and start your journey.</p>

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
                            type="text"
                            placeholder="Nickname"
                            {...register('nickname', {
                                required: 'Nickname is required',
                                minLength: {
                                    value: 3,
                                    message: 'Nickname must be at least 3 characters'
                                },
                                maxLength: {
                                    value: 20,
                                    message: 'Nickname must be less than 20 characters'
                                }
                            })}
                            className={`${styles.input} ${errors.nickname ? styles.inputError : ''}`}
                            disabled={isLoading}
                        />
                        {errors.nickname && <span className={styles.errorText}>{errors.nickname.message}</span>}
                    </div>

                    <div className={styles.inputGroup}>
                        <FaEnvelope className={styles.icon} />
                        <input
                            type="email"
                            placeholder="Email"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: "Invalid email address"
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

                    <div className={styles.inputGroup}>
                        <FaLock className={styles.icon} />
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            {...register('confirmPassword', {
                                required: 'Please confirm your password',
                                validate: value => value === password || "Passwords do not match"
                            })}
                            className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
                            disabled={isLoading}
                        />
                        {errors.confirmPassword && <span className={styles.errorText}>{errors.confirmPassword.message}</span>}
                    </div>

                    <motion.button
                        type="submit"
                        className={styles.button}
                        whileHover={{ scale: isLoading ? 1 : 1.05 }}
                        whileTap={{ scale: isLoading ? 1 : 0.95 }}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Creating account...' : 'Sign Up'}
                    </motion.button>
                </form>

                <p className={styles.footerText}>
                    Already have an account? <Link to="/login" className={styles.link}>Sign in</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default RegistrationPage;
