import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEllipsisVertical, faXmark } from '@fortawesome/free-solid-svg-icons'

const PRIMARY_COLOR = '#C3053C'
const PRIMARY_HOVER = '#A00430'
const PRIMARY_LIGHT = '#FDE8EC'

// Separate PartnerCard Component
const PartnerCard = ({ partner, onStatusUpdate }) => {
    const [showModal, setShowModal] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [pendingAction, setPendingAction] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    const handleActionClick = (action) => {
        setPendingAction(action)
        setShowModal(false)
        setShowConfirm(true)
    }

    const handleConfirm = async () => {
        if (!pendingAction) return

        setIsLoading(true)
        try {
            await axios.post('/api/partners/status', {
                id: partner.id,
                action: pendingAction
            })

            // Call parent callback to refresh data
            onStatusUpdate?.()
            setShowConfirm(false)
            setPendingAction(null)
        } catch (err) {
            alert(`Failed to ${pendingAction} offer: ${err.message}`)
        } finally {
            setIsLoading(false)
        }
    }

    const handleCancel = () => {
        setShowConfirm(false)
        setPendingAction(null)
        setShowModal(false)
    }

    return (
        <>
            <div
                className="bg-white border-l-4 hover:shadow-lg transition-all duration-300 overflow-hidden relative"
                style={{ borderLeftColor: PRIMARY_COLOR }}
            >
                {/* Banner */}
                <div
                    className="relative h-36 overflow-hidden"
                    style={{
                        background: partner.bannerImage
                            ? 'none'
                            : `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, #8B0428 100%)`
                    }}
                >
                    {partner.bannerImage && (
                        <img
                            src={partner.bannerImage}
                            alt={partner.offerTitle}
                            className="w-full h-full object-cover"
                        />
                    )}
                    <div className="absolute top-4 left-4">
                        <span
                            className="px-3 py-1 text-white text-xs font-bold uppercase tracking-wider"
                            style={{ backgroundColor: PRIMARY_COLOR }}
                        >
                            {partner.status}
                        </span>
                    </div>
                </div>

                {/* Content - Left Aligned */}
                <div className="p-5 text-left">
                    <div className="flex items-start gap-4 mb-4">
                        {partner.logo ? (
                            <img
                                src={partner.logo}
                                alt="Logo"
                                className="w-16 h-16 object-cover border-2 border-white shadow-md"
                                style={{ marginTop: '-2rem', backgroundColor: '#fff' }}
                            />
                        ) : (
                            <div
                                className="w-16 h-16 flex items-center justify-center text-white font-bold text-2xl border-2 border-white shadow-md"
                                style={{
                                    marginTop: '-2rem',
                                    backgroundColor: PRIMARY_COLOR
                                }}
                            >
                                {partner.offerTitle.charAt(0)}
                            </div>
                        )}
                        <div className="flex-1 pt-1">
                            <h3 className="font-bold text-gray-900 text-xl leading-tight">
                                {partner.offerTitle}
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                {partner.duration} days • {partner.isFounder ? 'Founder' : 'Partner'}
                            </p>
                        </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                        {partner.offerDecription}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="text-left">
                            <span className="text-2xl font-bold" style={{ color: PRIMARY_COLOR }}>
                                {partner.currency}{partner.amount}
                            </span>
                        </div>
                        <button
                            onClick={() => setShowModal(true)}
                            className="p-2 hover:bg-gray-100 rounded transition-colors"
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
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 max-w-sm w-full mx-4 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Manage Offer</h3>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <FontAwesomeIcon icon={faXmark} className="text-xl" />
                            </button>
                        </div>

                        <div className="space-y-3">
                            <button
                                onClick={() => handleActionClick('activate')}
                                disabled={partner.status === 'active'}
                                className="w-full py-3 px-4 text-left font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 border-l-4 border-transparent hover:border-green-500"
                            >
                                <span className={partner.status === 'active' ? 'text-gray-400' : 'text-green-600'}>
                                    {partner.status === 'active' ? 'Activate (Already Active)' : 'Activate'}
                                </span>
                            </button>

                            <button
                                onClick={() => handleActionClick('suspend')}
                                disabled={partner.status === 'suspended' || partner.status === 'inactive'}
                                className="w-full py-3 px-4 text-left font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 border-l-4 border-transparent hover:border-red-500"
                            >
                                <span className={partner.status === 'suspended' || partner.status === 'inactive' ? 'text-gray-400' : 'text-red-600'}>
                                    {partner.status === 'suspended' || partner.status === 'inactive' ? 'Suspend (Already Inactive)' : 'Suspend'}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Confirmation Dialog */}
            {showConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 max-w-md w-full mx-4 shadow-2xl">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Confirm Action</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to <span className="font-bold" style={{ color: PRIMARY_COLOR }}>{pendingAction}</span> the offer <span className="font-semibold">"{partner.offerTitle}"</span>? This action cannot be undone.
                        </p>

                        <div className="flex gap-4 justify-end">
                            <button
                                onClick={handleCancel}
                                className="px-6 py-2 border-2 font-bold uppercase tracking-wide text-sm transition-colors hover:bg-gray-50"
                                style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleConfirm}
                                disabled={isLoading}
                                className="px-6 py-2 text-white font-bold uppercase tracking-wide text-sm transition-colors hover:opacity-90 disabled:opacity-50"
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
}


export default PartnerCard