import React, { useState } from 'react';

interface BtnProps {
  btnName: string;
  btnStyle?: BtnStyle;
  onClickHandler: (e: React.MouseEvent<HTMLButtonElement> | any) => void | any;
}

interface BtnStyle {
  bgColor?: string;
  hoverBgColor?: string;
  hoverColor?: string;
  fontColor?: string;
  smallFont?: boolean;
}

const colorMap: { [key: string]: string } = {
  white: 'rgb(255, 255, 255)',
  lightGray: 'rgb(240, 240, 240)',
  gray: 'rgb(200, 200, 200)',
  darkGray: 'rgb(150, 150, 150)',
  orange: 'rgb(255, 165, 0)',
  skyblue: 'rgb(51, 215, 255)',
  red: 'rgb(255, 51, 138)',
  green: 'rgb(51, 255, 162)',
  bgBlack: '#3c4756',
  black: '#313a47',
};

const Button: React.FC<BtnProps> = ({ btnName, btnStyle, onClickHandler }) => {
  const [isHovered, setIsHovered] = useState(false);

  const bgColor = btnStyle?.bgColor || 'skyblue';
  const hoverBgColor = btnStyle?.hoverBgColor || 'skyblue';
  const fontColor = btnStyle?.fontColor || 'darkGray';
  const hoverColor = btnStyle?.hoverColor || 'white';
  const padding = btnStyle?.smallFont ? 'py-[13px] px-2' : 'py-[13px] px-10';

  const backgroundColor = isHovered
    ? colorMap[hoverBgColor]
    : colorMap[bgColor];
  const textColor = isHovered ? colorMap[hoverColor] : colorMap[fontColor];

  return (
    <button
      className={`w-full ${padding} rounded-basic font-bold text-lg cursor-pointer opacity-80 hover:opacity-100 transition-all`}
      onClick={e => {
        onClickHandler(e);
      }}
      style={{
        backgroundColor,
        color: textColor,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {btnName}
    </button>
  );
};

export default Button;
