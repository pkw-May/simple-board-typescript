import React from 'react';

export type InputBoxType = 'post' | 'comment';
interface InputBoxProps {
  type: InputBoxType;
  name: string;
  onChangeHandler: (e: React.ChangeEvent<HTMLTextAreaElement>) => void | any;
  title?: string;
  value?: string;
}

const InputBox: React.FC<InputBoxProps> = ({
  type,
  name,
  value,
  onChangeHandler,
  title,
}: InputBoxProps) => {
  const height = type === 'post' ? 'h-[200px]' : 'h-[48px]';

  return (
    <div className="w-full">
      {title && (
        <h5 className="font-bold text-lg text-lightGray mb-[3px]">{title}</h5>
      )}
      <textarea
        onChange={e => {
          onChangeHandler(e);
        }}
        value={value}
        name={name}
        className={`w-full ${height} p-[15px] flex items-center justify-start rounded-basic border border-gray bg-bgBlack text-lightGray font-light text-base focus:border-0 focus:outline-2 focus:outline-skyblue focus:outline focus:rounded-basic`}
      />
    </div>
  );
};

export default InputBox;
