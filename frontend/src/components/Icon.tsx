import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconProp as AwesomeProp } from '@fortawesome/fontawesome-svg-core';
import {
  faAnglesLeft,
  faHome,
  faUser,
  faUserXmark,
  faUserCheck,
  faTrashCan,
  faSadTear,
  faSpinner,
} from '@fortawesome/free-solid-svg-icons';

interface IconProps {
  iconStyle: IconStyle;
  icon: string;
  onClickHandler?: (e: React.MouseEvent<HTMLDivElement> | any) => void | any;
}

interface IconStyle {
  color?: string;
  size?: string;
  disable?: boolean;
}

const iconList = {
  home: faHome,
  back: faAnglesLeft,
  signin: faUserCheck,
  signout: faUserXmark,
  user: faUser,
  trash: faTrashCan,
  sadFace: faSadTear,
  loading: faSpinner,
};

const colorMap: { [key: string]: string } = {
  orange: 'rgb(255, 165, 0)',
  white: 'rgb(255, 255, 255)',
  red: 'rgb(255, 51, 138)',
  gray: 'rgb(200, 200, 200)',
};

const Icon: React.FC<IconProps> = ({ icon, iconStyle, onClickHandler }) => {
  const [isHovered, setIsHovered] = useState(false);
  const size = iconStyle.size ? `${iconStyle.size}px` : '16px';
  const hoverColor = iconStyle.color
    ? colorMap[iconStyle.color]
    : colorMap.orange;
  const cursor = iconStyle.disable ? 'default' : 'pointer';
  const pointerEvents = iconStyle.disable ? 'none' : 'auto';

  return (
    <div
      className="w-auto p-[5px] opacity-100"
      style={{
        fontSize: size,
        cursor: cursor,
        pointerEvents: pointerEvents,
        color: isHovered ? hoverColor : colorMap.gray,
      }}
      onClick={e => {
        if (onClickHandler) {
          onClickHandler(e);
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <FontAwesomeIcon
        icon={iconList[icon as keyof typeof iconList] as AwesomeProp}
      />
    </div>
  );
};

export default Icon;
