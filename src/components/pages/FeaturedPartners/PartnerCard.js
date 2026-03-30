import React, { useState, useCallback } from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEllipsisVertical, faXmark } from '@fortawesome/free-solid-svg-icons'
import { PRIMARY_COLOR, BASE_URL, ENDPOINTS } from './constants'

const PartnerCard = React.memo(({ partner, onStatusUpdate, onError }) => {
    const [showModal, setShowModal] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [pendingAction, setPendingAction] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    const handleActionClick = useCallback((action) => {
        setPendingAction(action)
        setShowModal(false)
        setShowConfirm(true)
    }, [])

    const handleConfirm = useCallback(async () => {
        if (!pendingAction) return

        setIsLoading(true)
        try {
            await axios.post(`${BASE_URL}${ENDPOINTS.UPDATE_FEATURED}`, {
                id: partner.id,
                status: pendingAction === 'activate' ? 'active' : 'suspended'
            })

            onStatusUpdate?.()
            setShowConfirm(false)
            setPendingAction(null)
            onError?.(null, 'success', `Offer ${pendingAction}d successfully`)
        } catch (err) {
            const errorMsg = err.response?.data?.message || `Failed to ${pendingAction} offer`
            onError?.(errorMsg, 'error')
        } finally {
            setIsLoading(false)
        }
    }, [pendingAction, partner.id, onStatusUpdate, onError])

    const handleCancel = useCallback(() => {
        setShowConfirm(false)
        setPendingAction(null)
        setShowModal(false)
    }, [])

    const isActionDisabled = useCallback((action) => {
        if (action === 'activate') return partner.status === 'active'
        if (action === 'suspend') return partner.status === 'suspended' || partner.status === 'inactive'
        return false
    }, [partner.status])

    return (
        <>
            <div
                className="bg-white border-l-4 hover:shadow-xl transition-all duration-300 overflow-hidden relative transform hover:scale-105"
                style={{ borderLeftColor: PRIMARY_COLOR }}
                role="article"
                aria-label={`Partner offer: ${partner.offerTitle}`}
            >
                {/* Banner */}
                <div
                    className="relative h-36 overflow-hidden bg-cover bg-center"
                    style={{
                        background: partner.bannerImage
                            ? `url(${partner.bannerImage})`
                            : `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, #8B0428 100%)`
                    }}
                >
                    {partner.bannerImage && (
                        <img
                            src={partner.bannerImage}
                            alt={`${partner.offerTitle} banner`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                        />
                    )}
                    <div className="absolute top-4 left-4">
                        <span
                            className="px-3 py-1 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md"
                            style={{ backgroundColor: PRIMARY_COLOR }}
                            aria-label={`Status: ${partner.status}`}
                        >
                            {partner.status}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-5">
                    <div className="flex items-start gap-4 mb-4">
                        {partner.logo ? (
                            <img
                                src={partner.logo}
                                alt={`${partner.offerTitle} logo`}
                                className="w-16 h-16 object-cover border-2 border-white shadow-md rounded-lg flex-shrink-0"
                                style={{ marginTop: '-2rem', backgroundColor: '#fff' }}
                                loading="lazy"
                            />
                        ) : (
                            <div
                                className="w-16 h-16 flex items-center justify-center text-white font-bold text-2xl border-2 border-white shadow-md rounded-lg flex-shrink-0"
                                style={{
                                    marginTop: '-2rem',
                                    backgroundColor: PRIMARY_COLOR
                                }}
                                aria-hidden="true"
                            >
                                {partner.offerTitle.charAt(0).toUpperCase()}
                            </div>
                        )}
                        <div className="flex-1 pt-1">
                            <h3 className="font-bold text-gray-900 text-lg leading-tight line-clamp-2">
                                {partner.offerTitle}
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                <time>{partner.duration}</time> days • {partner.isFounder ? 'Founder' : 'Partner'}
                            </p>
                        </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-5 leading-relaxed line-clamp-3">
                        {partner.offerDescription || partner.offerDecription}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div>
                            <span className="text-2xl font-bold" style={{ color: PRIMARY_COLOR }}>
                                {partner.currency}{partner.amount}
                            </span>
                        </div>
                        <button
                            onClick={() => setShowModal(true)}
                            className="p-2 hover:bg-gray-100 rounded transition-colors"
                            aria-label="Open offer options"
                            title="More options"
                        >
                            <FontAwesomeIcon
                                icon={faEllipsisVertical}
                                className="text-gray-600 text-lg cursor-pointer"
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* Action Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                    <div className="bg-white rounded-lg max-w-sm w-full shadow-2xl">
                        <div className="flex justify-between items-center p-6 border-b border-gray-200">
                            <h3 className="text-lg font-bold text-gray-900">Manage Offer</h3>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                                aria-label="Close modal"
                            >
                                <FontAwesomeIcon icon={faXmark} className="text-xl" />
                            </button>
                        </div>

                        <div className="space-y-2 p-4">
                            {['activate', 'suspend'].map((action) => (
                                <button
                                    key={action}
                                    onClick={() => handleActionClick(action)}
                                    disabled={isActionDisabled(action)}
                                    className="w-full py-3 px-4 text-left font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 border-l-4 border-transparent hover:border-blue-500 rounded-r"
                                    aria-disabled={isActionDisabled(action)}
                                >
                                    <span className={isActionDisabled(action) ? 'text-gray-400' : action === 'activate' ? 'text-green-600' : 'text-red-600'}>
                                        {action.charAt(0).toUpperCase() + action.slice(1)}
                                        {isActionDisabled(action) && ` (${partner.status})`}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Confirmation Dialog */}
            {showConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-2xl">
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Confirm Action</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to <span className="font-bold" style={{ color: PRIMARY_COLOR }}>{pendingAction}</span> the offer <span className="font-semibold">"{partner.offerTitle}"</span>?
                        </p>

                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={handleCancel}
                                className="px-6 py-2 border-2 font-bold uppercase tracking-wide text-sm transition-colors hover:bg-gray-50 rounded"
                                style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleConfirm}
                                disabled={isLoading}
                                className="px-6 py-2 text-white font-bold uppercase tracking-wide text-sm transition-colors hover:opacity-90 disabled:opacity-50 rounded"
                                style={{ backgroundColor: pendingAction === 'suspend' ? '#DC2626' : PRIMARY_COLOR }}
                            >
                                {isLoading ? 'Processing...' : `Confirm ${pendingAction}`}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
})

PartnerCard.displayName = 'PartnerCard'

export default PartnerCard
