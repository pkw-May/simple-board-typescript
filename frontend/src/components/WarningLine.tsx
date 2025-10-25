import React from 'react';

interface Warning {
  isInfo: boolean;
  warning: string;
}

const WarningLine: React.FC<Warning> = ({ isInfo, warning }) => {
  return (
    <div
      className={`w-full flex items-center justify-start mx-1.5 text-left font-light text-[15px] ${
        isInfo ? 'text-green' : 'text-red'
      }`}
    >
      {warning}
    </div>
  );
};

export default WarningLine;
