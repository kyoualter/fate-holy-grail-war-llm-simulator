
import React from 'react';

interface CommandSealIconProps {
  className?: string;
}

const CommandSealIcon: React.FC<CommandSealIconProps> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    aria-hidden="true"
  >
    <path 
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
      opacity="0.5"
    />
    <path 
      d="M12 5c-3.86 0-7 3.14-7 7s3.14 7 7 7V5zm0 11.5c-2.48 0-4.5-2.02-4.5-4.5s2.02-4.5 4.5-4.5v9z"
    />
    <path 
      d="M12,7c-1.3,0-2.4,0.85-2.82,2H12V7z M9.18,11C9.6,9.85,10.7,9,12,9v2H9.18z"
    />
  </svg>
);

export default CommandSealIcon;
