import React, { useState, useEffect, useCallback, useMemo } from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark, faExclamationCircle } from '@fortawesome/free-solid-svg-icons'

import Toast from './Toast'
import CardSkeleton from './CardSkeleton'
import SpotlightCard from './SpotlightCard'

import { PRIMARY_COLOR, PRIMARY_LIGHT, BASE_URL, ENDPOINTS } from './constants'

const Spotlights = ({ setMenu }) => {
    const [activeTab, setActiveTab] = useState('spotlights')
    const [spotlights, setSpotlights] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [toast, setToast] = useState(null)
    const [editingSpotlight, setEditingSpotlight] = useState(null)

    const fetchSpotlights = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)
            const response = await axios.post(`${BASE_URL}${ENDPOINTS.GET_SPOTLIGHTS}`)
            setSpotlights(Array.isArray(response.data) ? response.data : [])
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to load spotlights'
            setError(errorMsg)
            console.error('Error fetching spotlights:', err)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchSpotlights()
    }, [fetchSpotlights])

    const handleTabChange = useCallback((tab) => {
        setActiveTab(tab)
        setError(null)
    }, [])

    const handleToastMessage = useCallback((message, type = 'info', displayMsg) => {
        if (!message) {
            setToast(null)
            return
        }
        setToast({ message: displayMsg || message, type })
    }, [])

    const handleFormSuccess = useCallback(() => {
        handleToastMessage(
            null,
            'success',
            editingSpotlight ? 'Spotlight updated successfully' : 'Spotlight created successfully'
        )
        fetchSpotlights()
        handleTabChange('spotlights')
        setEditingSpotlight(null)
    }, [editingSpotlight, handleToastMessage, fetchSpotlights, handleTabChange])

    const handleEditSpotlight = useCallback((spotlight) => {
        setEditingSpotlight(spotlight)
        handleTabChange('create')
    }, [handleTabChange])

    const spotlightsCount = useMemo(() => spotlights.length, [spotlights.length])

    const tabs = [
        { id: 'spotlights', label: 'All Spotlights', count: spotlightsCount },
        { id: 'create', label: 'Create Spotlight' }
    ]

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Spotlights Portal</h1>
                        {setMenu && (
                            <button
                                onClick={() => setMenu('main')}
                                className="text-gray-400 hover:text-gray-600 transition-colors p-2"
                                aria-label="Close"
                                title="Close spotlights portal"
                            >
                                <FontAwesomeIcon icon={faXmark} className="text-xl" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white border-b-2 border-gray-100 sticky top-16 z-30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex space-x-1" aria-label="Tabs">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => handleTabChange(tab.id)}
                                className="py-4 px-4 sm:px-6 font-semibold text-sm transition-all border-b-2 rounded-t-lg"
                                style={{
                                    color: activeTab === tab.id ? PRIMARY_COLOR : '#6B7280',
                                    borderBottomColor: activeTab === tab.id ? PRIMARY_COLOR : 'transparent',
                                    backgroundColor: activeTab === tab.id ? PRIMARY_LIGHT : 'transparent'
                                }}
                                aria-selected={activeTab === tab.id}
                                role="tab"
                            >
                                {tab.label}
                                {tab.count !== undefined && <span className="text-xs ml-2">({tab.count})</span>}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {activeTab === 'spotlights' ? (
                    <SpotlightsTab
                        loading={loading}
                        error={error}
                        spotlights={spotlights}
                        spotlightsCount={spotlightsCount}
                        onFetchSpotlights={fetchSpotlights}
                        onError={handleToastMessage}
                        onTabChange={handleTabChange}
                        onEditSpotlight={handleEditSpotlight}
                    />
                ) : (
                    <CreateSpotlightTab
                        onFormSuccess={handleFormSuccess}
                        onError={handleToastMessage}
                        editingSpotlight={editingSpotlight}
                    />
                )}
            </div>

            {/* Toast Notification */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    )
}

// Spotlights Tab Component
const SpotlightsTab = ({ loading, error, spotlights, spotlightsCount, onFetchSpotlights, onError, onTabChange, onEditSpotlight }) => (
    <div>
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">All Spotlights</h2>
            <p className="text-gray-600 mt-2 text-lg">Manage and organize your spotlights</p>
        </div>

        {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4">
                <div className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faExclamationCircle} className="text-red-600 mt-0.5" />
                    <div className="flex-1">
                        <p className="text-red-800 font-medium">{error}</p>
                        <button
                            onClick={onFetchSpotlights}
                            className="mt-3 inline-block px-4 py-2 text-white font-medium rounded transition-colors hover:opacity-90"
                            style={{ backgroundColor: PRIMARY_COLOR }}
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        )}

        {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <CardSkeleton key={i} />
                ))}
            </div>
        ) : spotlightsCount === 0 ? (
            <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
                <p className="text-gray-500 text-lg mb-4">No spotlights available yet.</p>
                <button
                    onClick={() => onTabChange('create')}
                    className="inline-block px-6 py-3 text-white font-medium rounded transition-colors hover:opacity-90"
                    style={{ backgroundColor: PRIMARY_COLOR }}
                >
                    Create Your First Spotlight
                </button>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {spotlights.map((spotlight) => (
                    <SpotlightCard
                        key={spotlight.id}
                        spotlight={spotlight}
                        onUpdate={onFetchSpotlights}
                        onError={onError}
                        onEdit={onEditSpotlight}
                    />
                ))}
            </div>
        )}
    </div>
)

// Create Spotlight Tab Component
const CreateSpotlightTab = ({ onFormSuccess, onError, editingSpotlight }) => (
    <div>
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
                {editingSpotlight ? 'Edit Spotlight' : 'Create New Spotlight'}
            </h2>
            <p className="text-gray-600 mt-2 text-lg">
                {editingSpotlight
                    ? 'Update the details for this spotlight'
                    : 'Add a new spotlight to your collection'}
            </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8">
            <SpotlightFormInline
                onFormSuccess={onFormSuccess}
                onError={onError}
                editingSpotlight={editingSpotlight}
            />
        </div>
    </div>
)

// Inline Spotlight Form Component (for tab display)
const SpotlightFormInline = ({ onFormSuccess, onError, editingSpotlight = null }) => {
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

            onFormSuccess?.()
            setFormData({ title: '', description: '', content: '' })
            setErrors({})
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to save spotlight'
            onError?.(errorMsg, 'error')
        } finally {
            setIsSubmitting(false)
        }
    }, [formData, validateForm, editingSpotlight?.id, onFormSuccess, onError])

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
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

            {/* Submit Button */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-2 rounded-lg text-white font-medium transition-colors hover:opacity-90"
                    style={{ backgroundColor: PRIMARY_COLOR }}
                >
                    {isSubmitting ? 'Saving...' : editingSpotlight ? 'Update Spotlight' : 'Create Spotlight'}
                </button>
            </div>
        </form>
    )
}

Spotlights.displayName = 'Spotlights'

export default Spotlights
