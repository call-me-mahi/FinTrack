
import React from 'react';

interface ProgressBarProps {
    value: number; // current value
    max: number; // max value
    colorClass?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, max, colorClass }) => {
    const percentage = max > 0 ? (value / max) * 100 : 0;

    let barColor = colorClass;
    if (!barColor) {
       if (percentage < 50) {
           barColor = 'bg-green-500';
       } else if (percentage < 85) {
           barColor = 'bg-yellow-500';
       } else {
           barColor = 'bg-red-500';
       }
    }

    return (
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div
                className={`${barColor} h-2.5 rounded-full transition-all duration-500`}
                style={{ width: `${Math.min(percentage, 100)}%` }}
            ></div>
        </div>
    );
};
