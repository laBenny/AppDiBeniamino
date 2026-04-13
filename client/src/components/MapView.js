import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Box } from '@mui/material';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different price levels
const createCustomIcon = (color) => new L.Icon({
  iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const greenIcon = createCustomIcon('green');
const yellowIcon = createCustomIcon('yellow');
const redIcon = createCustomIcon('red');
const blueIcon = createCustomIcon('blue');

// Component to update map center when user location changes
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  return null;
}

const MapView = ({ center, zoom = 13, venues = [], products = [], onMarkerClick }) => {
  const defaultCenter = center || [51.505, -0.09]; // Default to London

  const getMarkerIcon = (item) => {
    // Color code by price if it's a product
    if (item.price) {
      const price = item.price.amount;
      if (price < 3) return greenIcon;
      if (price < 6) return yellowIcon;
      if (price < 10) return redIcon;
      return blueIcon;
    }
    return blueIcon;
  };

  return (
    <Box sx={{ height: '100%', width: '100%', minHeight: 400 }}>
      <MapContainer
        center={defaultCenter}
        zoom={zoom}
        style={{ height: '100%', width: '100%', borderRadius: '8px' }}
      >
        <ChangeView center={center} zoom={zoom} />
        
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* User's current location marker */}
        {center && (
          <Marker position={center} icon={blueIcon}>
            <Popup>
              <strong>Your Location</strong>
            </Popup>
          </Marker>
        )}

        {/* Venue markers */}
        {venues.map((venue) => (
          <Marker
            key={venue._id}
            position={[venue.location.coordinates[1], venue.location.coordinates[0]]}
            icon={blueIcon}
            eventHandlers={{
              click: () => onMarkerClick && onMarkerClick(venue)
            }}
          >
            <Popup>
              <strong>{venue.name}</strong>
              <br />
              <small>{venue.category}</small>
              <br />
              <small>{venue.address}</small>
            </Popup>
          </Marker>
        ))}

        {/* Product markers with price-based colors */}
        {products.map((product) => {
          if (!product.venue?.location) return null;
          return (
            <Marker
              key={product._id}
              position={[
                product.venue.location.coordinates[1],
                product.venue.location.coordinates[0]
              ]}
              icon={getMarkerIcon(product)}
              eventHandlers={{
                click: () => onMarkerClick && onMarkerClick(product)
              }}
            >
              <Popup>
                <strong>{product.name}</strong>
                <br />
                <span style={{ color: '#1976d2', fontWeight: 'bold' }}>
                  €{product.price.amount.toFixed(2)}
                </span>
                <br />
                <small>{product.venue.name}</small>
                <br />
                <small>{product.venue.address}</small>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </Box>
  );
};

export default MapView;
