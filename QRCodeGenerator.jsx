
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import campusLocations from "./campusLocations";
import "../styles/qr.css";

function QRCodeGenerator() {
  const [selectedLocation, setSelectedLocation] = useState(
    campusLocations[0]?.id || ""
  );

  const location = campusLocations.find(
    (item) => item.id === Number(selectedLocation)
  );

  const qrValue = location
    ? `${window.location.origin}/?location=${encodeURIComponent(
        location.name
      )}`
    : "";

  return (
    <div className="qr-generator">
      <div className="qr-header">
        <h2>QR Code Generator</h2>
        <p>Generate QR codes for campus locations.</p>
      </div>

      <div className="qr-content">
        <div className="qr-form">
          <label>Select Campus Location</label>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            {campusLocations.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          {location && (
            <div className="qr-location-details">
              <h3>{location.name}</h3>
              <p>University of Peshawar</p>
            </div>
          )}
        </div>

        <div className="qr-preview">
          {location ? (
            <>
              <QRCodeSVG
                value={qrValue}
                size={220}
                level="H"
                includeMargin={true}
              />
              <h3>{location.name}</h3>
              <p>Scan to open campus location</p>
            </>
          ) : (
            <p>No campus location available.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default QRCodeGenerator;
