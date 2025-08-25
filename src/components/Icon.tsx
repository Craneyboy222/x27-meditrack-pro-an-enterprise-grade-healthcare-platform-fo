import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

interface IconProps {
  name: string;
  size?: 'small' | 'medium' | 'large';
}

const Icon: React.FC<IconProps> = ({ name, size = 'medium' }) => {
  return <i className={classNames(`icon-${name}`, `icon-${size}`)} aria-hidden="true"></i>;
};

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
};

export default Icon;