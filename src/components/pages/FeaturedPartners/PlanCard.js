import React, { useState, useCallback } from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark, faPencil, faTrash, faClock, faTag } from '@fortawesome/free-solid-svg-icons'
import { PRIMARY_COLOR, PRIMARY_LIGHT, BASE_URL, ENDPOINTS } from './constants'

const PlanCard = ({ plan, onUpdate, onError, onEdit }) => {
    const [showConfirm, setShowConfirm] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [editFormData, setEditFormData] = useState({
        duration: String(plan.duration),
        adsDescription: plan.adsDescription,
        amount: String(plan.amount),
        currency: plan.currency
    })
    const [editErrors, setEditErrors] = useState({})

    const handleEditOpen = useCallback(() => {
        setEditFormData({
            duration: String(plan.duration),
            adsDescription: plan.adsDescription,
            amount: String(plan.amount),
            currency: plan.currency
        })
        setEditErrors({})
        setShowEditModal(true)
    }, [plan])

    const handleEditClose = useCallback(() => {
        setShowEditModal(false)
        setEditErrors({})
    }, [])

    const handleEditInputChange = useCallback((e) => {
        const { name, value } = e.target
        setEditFormData(prev => ({ ...prev, [name]: value }))
        if (editErrors[name]) {
            setEditErrors(prev => ({ ...prev, [name]: '' }))
        }
    }, [editErrors])

    const validateEditForm = useCallback(() => {
        const newErrors = {}

        if (!editFormData.adsDescription.trim()) newErrors.adsDescription = 'Description is required'
        if (editFormData.adsDescription.trim().length < 10) newErrors.adsDescription = 'Description must be at least 10 characters'

        if (!editFormData.amount) newErrors.amount = 'Amount is required'
        if (Number(editFormData.amount) <= 0) newErrors.amount = 'Amount must be greater than 0'

        if (!editFormData.duration) newErrors.duration = 'Duration is required'
        if (Number(editFormData.duration) <= 0) newErrors.duration = 'Duration must be greater than 0'
        if (Number(editFormData.duration) > 365) newErrors.duration = 'Duration cannot exceed 365 days'

        setEditErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }, [editFormData])

    const handleEditSubmit = useCallback(async (e) => {
        e.preventDefault()

        if (!validateEditForm()) {
            onError?.('Please fix all errors', 'error')
            return
        }

        setIsLoading(true)
        try {
            const payload = {
                adsId: plan.adsId || plan.id,
                duration: Number(editFormData.duration),
                adsDescription: editFormData.adsDescription,
                amount: Number(editFormData.amount),
                currency: editFormData.currency
            }

            await axios.post(`${BASE_URL}${ENDPOINTS.CREATE_PLAN}`, payload)

            onError?.(null, 'success', 'Plan updated successfully!')
            setShowEditModal(false)
            onUpdate?.()
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to update plan'
            onError?.(errorMsg, 'error')
        } finally {
            setIsLoading(false)
        }
    }, [plan.adsId, plan.id, editFormData, onUpdate, onError, validateEditForm])

    const handleDelete = useCallback(async () => {
        setIsLoading(true)
        try {
            onError?.(null, 'success', 'Plan marked for deletion')
            onUpdate?.()
        } catch (err) {
            onError?.('Failed to delete plan', 'error')
        } finally {
            setIsLoading(false)
            setShowConfirm(false)
        }
    }, [onUpdate, onError])

    return (
        <>
            <div
                className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                role="article"
                aria-label={`Plan: ${plan.adsDescription}`}
            >
                {/* Gradient Accent Bar */}
                <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{
                        background: `linear-gradient(90deg, ${PRIMARY_COLOR}, ${PRIMARY_LIGHT})`
                    }}
                />

                {/* Action Buttons - Appears on Hover */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                        type="button"
                        onClick={handleEditOpen}
                        className="w-9 h-9 flex items-center justify-center bg-white hover:bg-blue-50 text-blue-600 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 hover:scale-110"
                        title="Edit plan"
                        aria-label="Edit plan"
                    >
                        <FontAwesomeIcon icon={faPencil} className="text-sm" />
                    </button>
                    <button
                        type="button"
                        onClick={() => setShowConfirm(true)}
                        className="w-9 h-9 flex items-center justify-center bg-white hover:bg-red-50 text-red-600 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 hover:scale-110"
                        title="Delete plan"
                        aria-label="Delete plan"
                    >
                        <FontAwesomeIcon icon={faTrash} className="text-sm" />
                    </button>
                </div>

                <div className="p-6">
                    {/* Header */}
                    <div className="mb-4">
                        <div className="flex items-center gap-2 mb-2">
                            <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm"
                                style={{ backgroundColor: PRIMARY_LIGHT }}
                            >
                                <FontAwesomeIcon
                                    icon={faClock}
                                    className="text-xl"
                                    style={{ color: PRIMARY_COLOR }}
                                />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">
                                    {plan.duration} Days
                                </h3>
                                <p className="text-xs text-gray-500 font-medium">Subscription Plan</p>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 min-h-[60px]">
                        {plan.adsDescription}
                    </p>

                    {/* Price Section */}
                    <div
                        className="rounded-xl p-4 mb-4"
                        style={{ backgroundColor: PRIMARY_LIGHT }}
                    >
                        <div className="flex items-baseline justify-between">
                            <div>
                                <p className="text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                                    <FontAwesomeIcon icon={faTag} className="mr-1" />
                                    Price
                                </p>
                                <div className="flex items-baseline gap-1">
                                    <span
                                        className="text-4xl font-black"
                                        style={{ color: PRIMARY_COLOR }}
                                    >
                                        {plan.amount}
                                    </span>
                                    <span
                                        className="text-xl font-bold"
                                        style={{ color: PRIMARY_COLOR }}
                                    >
                                        {plan.currency}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Plan ID Badge */}
                    <div className="flex justify-end">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                            ID: {plan.adsId || plan.id}
                        </span>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            {showEditModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
                    <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl animate-slideUp">
                        {/* Modal Header */}
                        <div
                            className="p-6 rounded-t-2xl"
                            style={{
                                background: `linear-gradient(135deg, ${PRIMARY_COLOR}, ${PRIMARY_LIGHT})`
                            }}
                        >
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-bold text-white">Edit Subscription Plan</h3>
                                <button
                                    onClick={handleEditClose}
                                    className="w-8 h-8 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 rounded-lg transition-all"
                                    aria-label="Close modal"
                                >
                                    <FontAwesomeIcon icon={faXmark} className="text-xl" />
                                </button>
                            </div>
                        </div>

                        <form onSubmit={handleEditSubmit} className="p-6 space-y-5">
                            {/* Duration */}
                            <div>
                                <label htmlFor="edit-duration" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Duration (days) <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="edit-duration"
                                        type="number"
                                        name="duration"
                                        value={editFormData.duration}
                                        onChange={handleEditInputChange}
                                        className={`w-full px-4 py-3 border-2 rounded-xl transition-all focus:outline-none focus:ring-4 focus:ring-opacity-20 ${editErrors.duration
                                            ? 'border-red-500 focus:ring-red-500'
                                            : 'border-gray-200 focus:border-primary focus:ring-primary'
                                            }`}
                                        style={!editErrors.duration ? { '--tw-ring-color': PRIMARY_COLOR } : {}}
                                        min="1"
                                        max="365"
                                    />
                                </div>
                                {editErrors.duration && (
                                    <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                        <span>⚠</span> {editErrors.duration}
                                    </p>
                                )}
                            </div>

                            {/* Amount */}
                            <div>
                                <label htmlFor="edit-amount" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Amount ({editFormData.currency}) <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="edit-amount"
                                        type="number"
                                        name="amount"
                                        value={editFormData.amount}
                                        onChange={handleEditInputChange}
                                        className={`w-full px-4 py-3 border-2 rounded-xl transition-all focus:outline-none focus:ring-4 focus:ring-opacity-20 ${editErrors.amount
                                            ? 'border-red-500 focus:ring-red-500'
                                            : 'border-gray-200 focus:border-primary focus:ring-primary'
                                            }`}
                                        style={!editErrors.amount ? { '--tw-ring-color': PRIMARY_COLOR } : {}}
                                        min="0.01"
                                        step="0.01"
                                    />
                                </div>
                                {editErrors.amount && (
                                    <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                        <span>⚠</span> {editErrors.amount}
                                    </p>
                                )}
                            </div>

                            {/* Description */}
                            <div>
                                <label htmlFor="edit-description" className="block text-sm font-semibold text-gray-700 mb-2">
                                    Description <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    id="edit-description"
                                    name="adsDescription"
                                    value={editFormData.adsDescription}
                                    onChange={handleEditInputChange}
                                    className={`w-full px-4 py-3 border-2 rounded-xl transition-all resize-none focus:outline-none focus:ring-4 focus:ring-opacity-20 ${editErrors.adsDescription
                                        ? 'border-red-500 focus:ring-red-500'
                                        : 'border-gray-200 focus:border-primary focus:ring-primary'
                                        }`}
                                    style={!editErrors.adsDescription ? { '--tw-ring-color': PRIMARY_COLOR } : {}}
                                    rows="4"
                                    maxLength="500"
                                    placeholder="Describe your plan features..."
                                />
                                <div className="flex justify-between items-center mt-2">
                                    {editErrors.adsDescription ? (
                                        <p className="text-red-500 text-xs flex items-center gap-1">
                                            <span>⚠</span> {editErrors.adsDescription}
                                        </p>
                                    ) : (
                                        <span className="text-xs text-gray-400">
                                            {editFormData.adsDescription.length}/500
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-3 justify-end pt-4">
                                <button
                                    type="button"
                                    onClick={handleEditClose}
                                    className="px-6 py-3 font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="px-6 py-3 text-white font-semibold rounded-xl transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                    style={{ backgroundColor: PRIMARY_COLOR }}
                                >
                                    {isLoading ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            Saving...
                                        </span>
                                    ) : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Confirmation Dialog */}
            {showConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl animate-slideUp">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FontAwesomeIcon icon={faTrash} className="text-2xl text-red-600" />
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">Delete Plan?</h3>
                        <p className="text-gray-600 mb-8 text-center">
                            Are you sure you want to delete the <span className="font-bold text-gray-900">{plan.duration} days</span> subscription plan? This action cannot be undone.
                        </p>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowConfirm(false)}
                                className="flex-1 px-6 py-3 font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={isLoading}
                                className="flex-1 px-6 py-3 text-white font-semibold bg-red-600 hover:bg-red-700 rounded-xl transition-all hover:shadow-lg disabled:opacity-50"
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Deleting...
                                    </span>
                                ) : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-fadeIn {
                    animation: fadeIn 0.2s ease-out;
                }

                .animate-slideUp {
                    animation: slideUp 0.3s ease-out;
                }
            `}</style>
        </>
    )
}

PlanCard.displayName = 'PlanCard'

export default PlanCard