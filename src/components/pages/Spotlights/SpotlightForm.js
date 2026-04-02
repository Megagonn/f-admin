import React, { useState, useCallback } from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { PRIMARY_COLOR, BASE_URL, ENDPOINTS } from './constants'

const SpotlightForm = ({ isOpen, onClose, onSuccess, onError, editingSpotlight = null }) => {
    const [formData, setFormData] = useState({
        title: editingSpotlight?.title || '',
        description: editingSpotlight?.description || '',
        content: editingSpotlight?.content || ''
    })
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const validateForm = useCallback(() => {
        const newErrors = {}
        if (!formData.title?.trim()) newErrors.title = 'Title is required'
        if (!formData.content?.trim()) newErrors.content = 'Content/Image is required'
        return newErrors
    }, [formData])

    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }, [errors])

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault()
        const newErrors = validateForm()
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        setIsSubmitting(true)
        try {
            const payload = {
                title: formData.title,
                description: formData.description,
                content: formData.content,
                ...(editingSpotlight?.id && { id: editingSpotlight.id })
            }

            await axios.post(
                `${BASE_URL}${editingSpotlight?.id ? ENDPOINTS.UPDATE_SPOTLIGHT : ENDPOINTS.CREATE_SPOTLIGHT}`,
                payload
            )

            onSuccess?.()
            handleClose()
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to save spotlight'
            onError?.(errorMsg, 'error')
        } finally {
            setIsSubmitting(false)
        }
    }, [formData, validateForm, editingSpotlight?.id, onSuccess, onError])

    const handleClose = useCallback(() => {
        setFormData({ title: '', description: '', content: '' })
        setErrors({})
        onClose?.()
    }, [onClose])

    if (!isOpen) return null

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={handleClose}
        >
            <div
                className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-900">
                        {editingSpotlight?.id ? 'Edit Spotlight' : 'Create New Spotlight'}
                    </h2>
                    <button
                        onClick={handleClose}
                        type="button"
                        className="text-gray-500 hover:text-gray-700"
                    >
                        <FontAwesomeIcon icon={faXmark} className="text-xl" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Title *
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none ${errors.title
                                    ? 'border-red-500 focus:ring-red-200'
                                    : 'border-gray-300 focus:ring-blue-200'
                                }`}
                            placeholder="Enter spotlight title"
                            disabled={isSubmitting}
                        />
                        {errors.title && (
                            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows="4"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-200 focus:outline-none resize-none"
                            placeholder="Enter spotlight description"
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* Content/Image URL */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Content/Image URL *
                        </label>
                        <textarea
                            name="content"
                            value={formData.content}
                            onChange={handleInputChange}
                            rows="3"
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none resize-none ${errors.content
                                    ? 'border-red-500 focus:ring-red-200'
                                    : 'border-gray-300 focus:ring-blue-200'
                                }`}
                            placeholder="Enter image URL or content"
                            disabled={isSubmitting}
                        />
                        {errors.content && (
                            <p className="mt-1 text-sm text-red-600">{errors.content}</p>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={isSubmitting}
                            className="px-6 py-2 rounded-lg border-2"
                            style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2 rounded-lg text-white font-medium"
                            style={{ backgroundColor: PRIMARY_COLOR }}
                        >
                            {isSubmitting ? 'Saving...' : 'Save Spotlight'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

SpotlightForm.displayName = 'SpotlightForm'

export default SpotlightForm
