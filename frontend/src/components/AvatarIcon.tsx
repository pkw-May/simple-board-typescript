import React from 'react';

interface AvatarIconProps {
  name: string;
  colorCode: string;
  size: string;
}

const AvatarIcon: React.FC<AvatarIconProps> = ({ name, colorCode, size }) => {
  const avatarUrl = `https://ui-avatars.com/api/?name=${name}&background=${colorCode}&bold=true&color=ffffff&size=512`;
  return (
    <img
      src={avatarUrl}
      alt={name}
      className="rounded-full"
      style={{ width: size, height: size }}
    />
  );
};

export default AvatarIcon;
