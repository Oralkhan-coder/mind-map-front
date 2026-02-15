import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaMap } from 'react-icons/fa';
import { mapApi } from '../../shared/api/mapApi';
import { useNotification } from '../../shared/context/NotificationContext';
import type { Map, CreateMapPayload, UpdateMapPayload } from '../../shared/types/map';
import styles from './MapPage.module.css';

interface MapFormData {
    title: string;
    description: string;
}

const MapPage: React.FC = () => {
    const [maps, setMaps] = useState<Map[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMap, setEditingMap] = useState<Map | null>(null);
    const [formData, setFormData] = useState<MapFormData>({ title: '', description: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { showNotification } = useNotification();
    const hasLoadedRef = useRef(false);

    useEffect(() => {
        if (!hasLoadedRef.current) {
            hasLoadedRef.current = true;
            loadMaps();
        }
    }, []);

    const loadMaps = async () => {
        try {
            setIsLoading(true);
            const data = await mapApi.getMaps();
            setMaps(data || []);
        } catch (error: any) {
            showNotification('error', error.message || 'Failed to load maps');
            setMaps([]);
        } finally {
            setIsLoading(false);
        }
    };

    const openCreateModal = () => {
        setEditingMap(null);
        setFormData({ title: '', description: '' });
        setIsModalOpen(true);
    };

    const openEditModal = (map: Map) => {
        setEditingMap(map);
        setFormData({ title: map.title, description: map.description });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingMap(null);
        setFormData({ title: '', description: '' });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title.trim()) {
            showNotification('error', 'Title is required');
            return;
        }

        try {
            setIsSubmitting(true);
            if (editingMap) {
                const payload: UpdateMapPayload = {
                    title: formData.title,
                    description: formData.description,
                };
                await mapApi.updateMap(editingMap.id, payload);
                showNotification('success', 'Map updated successfully');
            } else {
                const payload: CreateMapPayload = {
                    title: formData.title,
                    description: formData.description,
                };
                await mapApi.createMap(payload);
                showNotification('success', 'Map created successfully');
            }
            closeModal();
            loadMaps();
        } catch (error: any) {
            showNotification('error', error.message || 'Failed to save map');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this map?')) {
            return;
        }

        try {
            await mapApi.deleteMap(id);
            showNotification('success', 'Map deleted successfully');
            loadMaps();
        } catch (error: any) {
            showNotification('error', error.message || 'Failed to delete map');
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    if (isLoading) {
        return <div className={styles.loading}>Loading maps...</div>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>My Mind Maps</h1>
                <motion.button
                    onClick={openCreateModal}
                    className={styles.createButton}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <FaPlus />
                    <span>Create Map</span>
                </motion.button>
            </div>

            {(maps?.length ?? 0) === 0 ? (
                <div className={styles.emptyState}>
                    <FaMap className={styles.emptyStateIcon} />
                    <p className={styles.emptyStateText}>No maps yet. Create your first mind map!</p>
                </div>
            ) : (
                <div className={styles.grid}>
                    {maps.map((map) => (
                        <motion.div
                            key={map.id}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            layout
                        >
                            <h3 className={styles.cardTitle}>{map.title}</h3>
                            <p className={styles.cardDescription}>{map.description || 'No description'}</p>
                            <div className={styles.cardFooter}>
                                <span className={styles.cardDate}>
                                    {formatDate(map.updatedAt)}
                                </span>
                                <div className={styles.cardActions}>
                                    <motion.button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            openEditModal(map);
                                        }}
                                        className={styles.iconButton}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <FaEdit />
                                    </motion.button>
                                    <motion.button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(map.id);
                                        }}
                                        className={`${styles.iconButton} ${styles.deleteButton}`}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <FaTrash />
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        className={styles.modal}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeModal}
                    >
                        <motion.div
                            className={styles.modalContent}
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className={styles.modalHeader}>
                                <h2 className={styles.modalTitle}>
                                    {editingMap ? 'Edit Map' : 'Create New Map'}
                                </h2>
                                <button onClick={closeModal} className={styles.closeButton}>
                                    <FaTimes />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className={styles.inputGroup}>
                                    <label htmlFor="title" className={styles.label}>
                                        Title
                                    </label>
                                    <input
                                        id="title"
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) =>
                                            setFormData({ ...formData, title: e.target.value })
                                        }
                                        className={styles.input}
                                        placeholder="Enter map title"
                                        disabled={isSubmitting}
                                        autoFocus
                                    />
                                </div>

                                <div className={styles.inputGroup}>
                                    <label htmlFor="description" className={styles.label}>
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        value={formData.description}
                                        onChange={(e) =>
                                            setFormData({ ...formData, description: e.target.value })
                                        }
                                        className={styles.textarea}
                                        placeholder="Enter map description (optional)"
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <div className={styles.modalActions}>
                                    <button
                                        type="button"
                                        onClick={closeModal}
                                        className={styles.cancelButton}
                                        disabled={isSubmitting}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className={styles.submitButton}
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting
                                            ? 'Saving...'
                                            : editingMap
                                                ? 'Update Map'
                                                : 'Create Map'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MapPage;
