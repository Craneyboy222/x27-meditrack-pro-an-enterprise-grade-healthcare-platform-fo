import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  controls: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls, className }) => {
  return (
    <video className={className} controls={controls} aria-label="video player">
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  controls: PropTypes.bool,
  className: PropTypes.string,
};

export default Video;
