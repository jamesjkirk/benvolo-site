
import React from 'react';

export const BenvoloLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid meet"
  >
    <g transform="translate(50, 50) rotate(45) translate(-50, -50)">
      <path
        d="M 50,10 C 65,20 80,40 80,60 C 80,80 65,90 50,90"
        fill="#219EBC" 
      />
      <path
        d="M 50,10 C 35,20 20,40 20,60 C 20,80 35,90 50,90"
        fill="#0F4C5C"
      />
      <path
        d="M 50,10 C 50,10 60,35 60,60 C 60,85 50,90 50,90"
        fill="#83C5BE"
      />
      <line
        x1="50"
        y1="10"
        x2="50"
        y2="90"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="20"
        y1="60"
        x2="80"
        y2="60"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  </svg>
);
