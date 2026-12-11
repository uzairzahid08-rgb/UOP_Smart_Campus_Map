
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import campusLocations from "./campusLocations";

const campusCenter = [34.00889, 71.48781];

function CampusMap() {
  return (
    <div className="map-container">
      <MapContainer
        center={campusCenter}
        zoom={17}
        minZoom={14}
        maxZoom={20}
        scrollWheelZoom={true}
      >
        {/* Satellite Imagery */}
        <TileLayer
          attribution="Tiles &copy; Esri"
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          maxNativeZoom={19}
          maxZoom={20}
          keepBuffer={4}
        />

        {/* Road Network Overlay */}
        <TileLayer
          attribution="Transportation data &copy; Esri"
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"
          maxNativeZoom={19}
          maxZoom={20}
          keepBuffer={4}
        />

        {/* Department Locations */}
        {campusLocations.map((location) => (
          <Marker
            key={location.id}
            position={[
              location.latitude,
              location.longitude,
            ]}
          >
            <Popup>
              <strong>{location.name}</strong>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default CampusMap;
