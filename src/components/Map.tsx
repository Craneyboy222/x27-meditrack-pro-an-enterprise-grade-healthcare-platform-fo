import React from 'react';
import PropTypes from 'prop-types';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom, className }) => {
  return (
    <div className={className} aria-label="map">
      {/* Implementation for map rendering using a library like Leaflet or Google Maps */}
      <p>Map Component: ({latitude}, {longitude}), Zoom: {zoom}</p>
    </div>
  );
};

Map.propTypes = {
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  zoom: PropTypes.number.isRequired,
  className: PropTypes.string,
};

export default Map;
