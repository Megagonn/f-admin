import React from 'react'
import { PRIMARY_COLOR } from './constants'

const CardSkeleton = () => (
    <div className="bg-white border-l-4 overflow-hidden animate-pulse" style={{ borderLeftColor: PRIMARY_COLOR }}>
        <div className="h-36 bg-gradient-to-r from-gray-200 to-gray-100"></div>
        <div className="p-5 space-y-4">
            <div className="flex gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded"></div>
                <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                </div>
            </div>
            <div className="space-y-2">
                <div className="h-3 bg-gray-100 rounded"></div>
                <div className="h-3 bg-gray-100 rounded w-5/6"></div>
            </div>
            <div className="flex justify-between pt-4 border-t border-gray-100">
                <div className="h-6 bg-gray-200 rounded w-20"></div>
                <div className="h-8 w-8 bg-gray-100 rounded"></div>
            </div>
        </div>
    </div>
)

CardSkeleton.displayName = 'CardSkeleton'

export default CardSkeleton
