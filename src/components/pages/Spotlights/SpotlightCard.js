import React, { useState, useCallback } from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash, faPencil } from '@fortawesome/free-solid-svg-icons'
import { PRIMARY_COLOR, BASE_URL, ENDPOINTS } from './constants'

const SpotlightCard = ({ spotlight, onUpdate, onError, onEdit }) => {
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = useCallback(async () => {
        setIsDeleting(true)
        try {
            await axios.post(`${BASE_URL}${ENDPOINTS.DELETE_SPOTLIGHT}`, {
                id: spotlight.id
            })
            onUpdate?.()
            onError?.(null, 'success', 'Spotlight deleted successfully')
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to delete spotlight'
            onError?.(errorMsg, 'error')
        } finally {
            setIsDeleting(false)
            setShowDeleteConfirm(false)
        }
    }, [spotlight.id, onUpdate, onError])

    return (
        <>
            <div
                className="bg-white border-l-4 hover:shadow-xl transition-all duration-300 overflow-hidden"
                style={{ borderLeftColor: PRIMARY_COLOR }}
                role="article"
                aria-label={`Spotlight: ${spotlight.title || 'Unnamed'}`}
            >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gray-200 flex items-center justify-center">
                    {spotlight.content ? (
                        <img
                            src={spotlight.content}
                            alt={spotlight.title || 'Spotlight'}
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />
                    ) : (
                        <div className="text-gray-400">No image</div>
                    )}
                </div>

                {/* Content */}
                <div className="p-5">
                    {spotlight.title && (
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
                            {spotlight.title}
                        </h3>
                    )}

                    {spotlight.description && (
                        <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                            {spotlight.description}
                        </p>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2 pt-4 border-t border-gray-100">
                        <button
                            onClick={() => onEdit?.(spotlight)}
                            type="button"
                            className="flex-1 px-3 py-2 rounded text-sm font-medium transition-colors"
                            style={{
                                backgroundColor: PRIMARY_COLOR,
                                color: '#fff',
                                hover: { opacity: 0.9 }
                            }}
                            title="Edit spotlight"
                        >
                            <FontAwesomeIcon icon={faPencil} className="mr-2" />
                            Edit
                        </button>
                        <button
                            onClick={() => setShowDeleteConfirm(true)}
                            type="button"
                            className="flex-1 px-3 py-2 rounded text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                            title="Delete spotlight"
                            disabled={isDeleting}
                        >
                            <FontAwesomeIcon icon={faTrash} className="mr-2" />
                            Delete
                        </button>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
                    onClick={() => setShowDeleteConfirm(false)}
                >
                    <div
                        className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Delete Spotlight?</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete this spotlight? This action cannot be undone.
                        </p>
                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                disabled={isDeleting}
                                type="button"
                                className="px-4 py-2 rounded text-sm font-medium border-2"
                                style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={isDeleting}
                                type="button"
                                className="px-4 py-2 rounded text-sm font-medium text-white"
                                style={{ backgroundColor: PRIMARY_COLOR }}
                            >
                                {isDeleting ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

SpotlightCard.displayName = 'SpotlightCard'

export default SpotlightCard
