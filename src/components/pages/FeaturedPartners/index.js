import React, { useState, useEffect, useCallback, useMemo } from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark, faExclamationCircle } from '@fortawesome/free-solid-svg-icons'

import Toast from './Toast'
import CardSkeleton from './CardSkeleton'
import PartnerCard from './PartnerCard'
import PlanCard from './PlanCard'
import AdPlanForm from './AdPlanForm'

import { PRIMARY_COLOR, PRIMARY_LIGHT, BASE_URL, ENDPOINTS } from './constants'

const FeaturedPartners = ({ setMenu }) => {
    const [activeTab, setActiveTab] = useState('featured')
    const [partners, setPartners] = useState([])
    const [plans, setPlans] = useState([])
    const [loading, setLoading] = useState(true)
    const [plansLoading, setPlansLoading] = useState(false)
    const [error, setError] = useState(null)
    const [toast, setToast] = useState(null)
    const [editingPlan, setEditingPlan] = useState(null)

    const fetchPartners = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)
            const response = await axios.get(`${BASE_URL}${ENDPOINTS.FEATURED_PARTNERS}`)
            setPartners(Array.isArray(response.data) ? response.data : [])
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to load partners'
            setError(errorMsg)
            console.error('Error fetching partners:', err)
        } finally {
            setLoading(false)
        }
    }, [])

    const fetchPlans = useCallback(async () => {
        try {
            setPlansLoading(true)
            const response = await axios.get(`${BASE_URL}${ENDPOINTS.GET_PLANS}`)
            setPlans(Array.isArray(response.data) ? response.data : [])
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to load plans'
            setError(errorMsg)
            console.error('Error fetching plans:', err)
        } finally {
            setPlansLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchPartners()
        fetchPlans()
    }, [fetchPartners, fetchPlans])

    const handleTabChange = useCallback((tab) => {
        setActiveTab(tab)
        setError(null)
        if (tab === 'plans') {
            fetchPlans()
        }
    }, [fetchPlans])

    const handleStatusUpdate = useCallback(() => {
        fetchPartners()
    }, [fetchPartners])

    const handleToastMessage = useCallback((message, type = 'info', displayMsg) => {
        if (!message) {
            setToast(null)
            return
        }
        setToast({ message: displayMsg || message, type })
    }, [])

    const handleFormSuccess = useCallback(() => {
        handleTabChange('featured')
        fetchPartners()
    }, [handleTabChange, fetchPartners])

    const partnersCount = useMemo(() => partners.length, [partners.length])

    const tabs = [
        { id: 'featured', label: 'Featured Partners', count: partnersCount },
        { id: 'plans', label: 'Available Plans', count: plans.length },
        { id: 'create', label: 'Create Ad Plan' }
    ]

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Partners Portal</h1>
                        {setMenu && (
                            <button
                                onClick={() => setMenu('main')}
                                className="text-gray-400 hover:text-gray-600 transition-colors p-2"
                                aria-label="Close"
                                title="Close partners portal"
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
                {activeTab === 'featured' ? (
                    <FeaturedPartnersTab
                        loading={loading}
                        error={error}
                        partners={partners}
                        partnersCount={partnersCount}
                        onFetchPartners={fetchPartners}
                        onStatusUpdate={handleStatusUpdate}
                        onError={handleToastMessage}
                        onTabChange={handleTabChange}
                    />
                ) : activeTab === 'plans' ? (
                    <AvailablePlansTab
                        plansLoading={plansLoading}
                        error={error}
                        plans={plans}
                        onFetchPlans={fetchPlans}
                        onError={handleToastMessage}
                        onTabChange={handleTabChange}
                        onEditPlan={setEditingPlan}
                    />
                ) : (
                    <CreateAdPlanTab
                        onFormSuccess={handleFormSuccess}
                        onError={handleToastMessage}
                        currency={plans?.[0]?.currency || '£'}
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

// Featured Partners Tab Component
const FeaturedPartnersTab = ({ loading, error, partners, partnersCount, onFetchPartners, onStatusUpdate, onError, onTabChange }) => (
    <div>
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Partners</h2>
            <p className="text-gray-600 mt-2 text-lg">Manage and monitor your advertising partnerships</p>
        </div>

        {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4">
                <div className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faExclamationCircle} className="text-red-600 mt-0.5" />
                    <div className="flex-1">
                        <p className="text-red-800 font-medium">{error}</p>
                        <button
                            onClick={onFetchPartners}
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
        ) : partnersCount === 0 ? (
            <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
                <p className="text-gray-500 text-lg mb-4">No partners available yet.</p>
                <button
                    onClick={() => onTabChange('create')}
                    className="inline-block px-6 py-3 text-white font-medium rounded transition-colors hover:opacity-90"
                    style={{ backgroundColor: PRIMARY_COLOR }}
                >
                    Create Your First Offer
                </button>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {partners.map((partner) => (
                    <PartnerCard
                        key={partner.id}
                        partner={partner}
                        onStatusUpdate={onStatusUpdate}
                        onError={onError}
                    />
                ))}
            </div>
        )}
    </div>
)

// Available Plans Tab Component
const AvailablePlansTab = ({ plansLoading, error, plans, onFetchPlans, onError, onTabChange, onEditPlan }) => (
    <div>
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Available Ad Plans</h2>
            <p className="text-gray-600 mt-2 text-lg">Browse and manage all advertising plans</p>
        </div>

        {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4">
                <div className="flex items-start gap-3">
                    <FontAwesomeIcon icon={faExclamationCircle} className="text-red-600 mt-0.5" />
                    <div className="flex-1">
                        <p className="text-red-800 font-medium">{error}</p>
                        <button
                            onClick={onFetchPlans}
                            className="mt-3 inline-block px-4 py-2 text-white font-medium rounded transition-colors hover:opacity-90"
                            style={{ backgroundColor: PRIMARY_COLOR }}
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        )}

        {plansLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <CardSkeleton key={i} />
                ))}
            </div>
        ) : plans.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
                <p className="text-gray-500 text-lg mb-4">No plans available yet.</p>
                <button
                    onClick={() => onTabChange('create')}
                    className="inline-block px-6 py-3 text-white font-medium rounded transition-colors hover:opacity-90"
                    style={{ backgroundColor: PRIMARY_COLOR }}
                >
                    Create Your First Plan
                </button>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {plans.map((plan) => (
                    <PlanCard
                        key={plan.adsId || plan.id}
                        plan={plan}
                        onUpdate={onFetchPlans}
                        onError={onError}
                        onEdit={onEditPlan}
                    />
                ))}
            </div>
        )}
    </div>
)

// Create Ad Plan Tab Component
const CreateAdPlanTab = ({ onFormSuccess, onError, currency }) => (
    <div>
        <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Create New Ad Plan</h2>
            <p className="text-gray-600 mt-2 text-lg">Define a new advertising plan with specific duration and pricing</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 max-w-3xl">
            <AdPlanForm
                onSuccess={onFormSuccess}
                onError={onError}
                defaultCurrency={currency}
            />
        </div>
    </div>
)

FeaturedPartnersTab.displayName = 'FeaturedPartnersTab'
AvailablePlansTab.displayName = 'AvailablePlansTab'
CreateAdPlanTab.displayName = 'CreateAdPlanTab'
FeaturedPartners.displayName = 'FeaturedPartners'

export default FeaturedPartners
