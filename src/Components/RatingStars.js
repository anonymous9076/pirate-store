import React from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

export default function BasicRating({ star = 0, size = 'md' }) {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-6 h-6',
    };

    const iconSize = sizeClasses[size] || sizeClasses.md;

    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((index) => (
                <span key={index}>
                    {index <= star ? (
                        <AiFillStar className={`${iconSize} text-yellow-400`} />
                    ) : (
                        <AiOutlineStar className={`${iconSize} text-gray-300`} />
                    )}
                </span>
            ))}
        </div>
    );
}