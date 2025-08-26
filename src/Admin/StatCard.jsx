// components/StatCard.jsx
import React from 'react';

const StatCard = ({ title, value, iconClass, bgColor, textColor }) => {
    return (
        <div className={`bg-white shadow-lg rounded-xl p-6 flex items-center justify-between transform transition duration-300 hover:scale-105 ${bgColor}`}>
            <div>
                <h2 className="text-lg font-semibold text-gray-700">{title}</h2>
                <p className={`text-3xl font-bold mt-2 ${textColor}`}>{value}</p>
            </div>
            {iconClass && (
                <div className={`p-3 rounded-full ${bgColor.replace('bg-', 'bg-opacity-20 bg-')}`}>
                    <i className={`${iconClass} text-3xl ${textColor}`}></i>
                </div>
            )}
        </div>
    );
};

export default StatCard;
