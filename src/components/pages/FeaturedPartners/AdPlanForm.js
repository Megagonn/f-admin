import React, { useState, useCallback } from 'react'
import axios from 'axios'
import { PRIMARY_COLOR, BASE_URL, ENDPOINTS } from './constants'

const FormField = ({ label, name, type = 'text', placeholder, value, error, required = true, onChange, ...props }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        {type === 'textarea' ? (
            <textarea
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full px-4 py-3 border rounded transition-all resize-none focus:outline-none focus:ring-2 focus:ring-opacity-50 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                style={!error ? { '--tw-ring-color': PRIMARY_COLOR } : {}}
                {...props}
            />
        ) : (
            <input
                id={name}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full px-4 py-3 border rounded transition-all focus:outline-none focus:ring-2 focus:ring-opacity-50 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
                    }`}
                style={!error ? { '--tw-ring-color': PRIMARY_COLOR } : {}}
                {...props}
            />
        )}
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
)

const AdPlanForm = React.memo(({ onSuccess, onError, defaultCurrency = '£' }) => {
    const [formData, setFormData] = useState({
        duration: '7',
        adsDescription: '',
        amount: '',
        currency: defaultCurrency
    })
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const validateForm = useCallback(() => {
        const newErrors = {}

        if (!formData.adsDescription.trim()) newErrors.adsDescription = 'Ad description is required'
        if (formData.adsDescription.trim().length < 10) newErrors.adsDescription = 'Description must be at least 10 characters'

        if (!formData.amount) newErrors.amount = 'Amount is required'
        if (Number(formData.amount) <= 0) newErrors.amount = 'Amount must be greater than 0'

        if (!formData.duration) newErrors.duration = 'Duration is required'
        if (Number(formData.duration) <= 0) newErrors.duration = 'Duration must be greater than 0'
        if (Number(formData.duration) > 365) newErrors.duration = 'Duration cannot exceed 365 days'

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }, [formData])

    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }, [errors])

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault()

        if (!validateForm()) {
            onError?.('Please fix all errors before submitting', 'error')
            return
        }

        setIsSubmitting(true)
        try {
            const payload = {
                duration: Number(formData.duration),
                adsDescription: formData.adsDescription,
                amount: Number(formData.amount),
                currency: formData.currency
            }

            await axios.post(`${BASE_URL}${ENDPOINTS.CREATE_PLAN}`, payload)

            onSuccess?.()
            setFormData({
                duration: '7',
                adsDescription: '',
                amount: '',
                currency: defaultCurrency
            })
            setErrors({})
            onError?.(null, 'success', 'Ad plan created successfully!')
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to create ad plan'
            onError?.(errorMsg, 'error')
        } finally {
            setIsSubmitting(false)
        }
    }, [validateForm, onSuccess, onError, defaultCurrency])

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    label="Duration (days)"
                    name="duration"
                    type="number"
                    value={formData.duration}
                    error={errors.duration}
                    onChange={handleInputChange}
                    min="1"
                    max="365"
                />
                <FormField
                    label={`Amount (${defaultCurrency})`}
                    name="amount"
                    type="number"
                    value={formData.amount}
                    placeholder="99.99"
                    error={errors.amount}
                    onChange={handleInputChange}
                    min="0.01"
                    step="0.01"
                />
            </div>

            <FormField
                label="Ad Description"
                name="adsDescription"
                type="textarea"
                value={formData.adsDescription}
                placeholder="Describe your ad plan in detail..."
                error={errors.adsDescription}
                onChange={handleInputChange}
                rows="4"
                maxLength="500"
            />

            <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 text-white font-bold uppercase tracking-wide transition-colors hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed rounded"
                    style={{ backgroundColor: PRIMARY_COLOR }}
                >
                    {isSubmitting ? 'Creating...' : 'Create Ad Plan'}
                </button>
            </div>
        </form>
    )
})

AdPlanForm.displayName = 'AdPlanForm'

export default AdPlanForm
