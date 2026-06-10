import React from 'react';

const CharAvatar = ({
  fullName = '',
  width = 'w-12',
  height = 'h-12',
  style = '',
}) => {
  const getInitial = (name) =>
    name?.trim()?.charAt(0)?.toUpperCase() || '?';

  return (
    <div
      className={`${width} ${height} ${style} flex items-center justify-center rounded-full bg-gray-200 text-gray-800 font-semibold`}
    >
      {getInitial(fullName)}
    </div>
  );
};

export default CharAvatar;