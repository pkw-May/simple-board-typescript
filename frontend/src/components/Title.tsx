import React from 'react';

interface TitleProps {
  title: string;
}

const Title: React.FC<TitleProps> = ({ title }) => {
  return <h3 className="font-bold text-2xl text-white p-5">{title}</h3>;
};

export default Title;
