import React, { useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheckCircle, faExclamationCircle } from '@fortawesome/free-solid-svg-icons'

const Toast = ({ message, type = 'info', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 3500)
        return () => clearTimeout(timer)
    }, [onClose])

    const bgColor = {
        success: 'bg-green-50 border-green-200',
        error: 'bg-red-50 border-red-200',
        info: 'bg-blue-50 border-blue-200'
    }[type]

    const textColor = {
        success: 'text-green-800',
        error: 'text-red-800',
        info: 'text-blue-800'
    }[type]

    const icon = type === 'success' ? faCheckCircle : type === 'error' ? faExclamationCircle : null

    return (
        <div className={`fixed top-4 right-4 max-w-md border-l-4 p-4 shadow-lg z-50 ${bgColor} animate-slide-in`}>
            <div className="flex items-start gap-3">
                {icon && <FontAwesomeIcon icon={icon} className={`${textColor} text-lg flex-shrink-0 mt-0.5`} />}
                <p className={`${textColor} text-sm font-medium`}>{message}</p>
            </div>
        </div>
    )
}

Toast.displayName = 'Toast'

export default Toast
