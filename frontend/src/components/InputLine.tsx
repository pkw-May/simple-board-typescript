import React from 'react';

interface InputLineProps {
  type: string;
  title?: string;
  name: string;
  onChangeHandler: (e: React.ChangeEvent<HTMLInputElement>) => void | any;
}

const InputLine: React.FC<InputLineProps> = ({
  type,
  title,
  name,
  onChangeHandler,
}) => {
  return (
    <div className="w-full">
      {title && (
        <h5 className="font-bold text-lg text-lightGray mb-[3px]">{title}</h5>
      )}
      <input
        type={type}
        name={name}
        onChange={e => {
          onChangeHandler(e);
        }}
        className="w-full h-auto p-[15px] flex items-center justify-start rounded-basic border border-gray bg-bgBlack text-white focus:border-0 focus:outline-2 focus:outline-skyblue focus:outline focus:rounded-basic"
      />
    </div>
  );
};

export default InputLine;
