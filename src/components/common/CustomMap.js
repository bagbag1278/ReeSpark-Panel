import { useEffect } from "react";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMapEvents,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";

// Fix default marker icon
const DefaultIcon = L.icon({
  iconUrl: markerIconPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Force map to recalc size when container is visible
const FixSize = ({ show }) => {
  const map = useMap();
  useEffect(() => {
    if (show) {
      setTimeout(() => map.invalidateSize(), 0);
    }
  }, [show, map]);
  return null;
};

const ChangeMarkerPosition = ({ setMarkerPosition }) => {
  useMapEvents({
    click(event) {
      const { lat, lng } = event.latlng;
      setMarkerPosition({
        initialLatitude: lat,
        initialLongitude: lng,
      });
    },
  });
  return null;
};

const CustomMap = ({ markerPosition, setMarkerPosition, modalOpen }) => {
  return (
    <div className="w-100" style={{ height: "400px" }}>
      <MapContainer
        center={[markerPosition.initialLatitude, markerPosition.initialLongitude]}
        zoom={13}
        scrollWheelZoom={true}
        className="w-100 h-100"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <Marker
          position={[markerPosition.initialLatitude, markerPosition.initialLongitude]}
        >
          <Popup>موقعیت انتخاب شده</Popup>
        </Marker>
        <ChangeMarkerPosition setMarkerPosition={setMarkerPosition} />
        <FixSize show={modalOpen} />
      </MapContainer>
    </div>
  );
};

export default CustomMap;
