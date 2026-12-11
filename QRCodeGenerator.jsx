
import { QRCodeSVG } from "qrcode.react";
import "./qr.css";

function QRCodeGenerator() {
  const mapUrl = `${window.location.origin}${import.meta.env.BASE_URL}?page=map`;

  return (
    <div className="qr-generator">
      <div className="qr-header">
        <h2>UOP Smart Campus QR Code</h2>
        <p>
          Scan this QR code to open the University of Peshawar
          Campus Map directly on your mobile.
        </p>
      </div>

      <div className="qr-content">
        <div className="qr-form">
          <h3>Campus Map Access</h3>

          <p>
            One QR code for the complete University of Peshawar
            Smart Campus Map.
          </p>

          <div className="qr-location-details">
            <h3>University of Peshawar</h3>
            <p>Campus Navigation System</p>
          </div>
        </div>

        <div className="qr-preview">
          <QRCodeSVG
            value={mapUrl}
            size={240}
            level="H"
            includeMargin={true}
          />

          <h3>Scan to Open Campus Map</h3>
          <p>UOP Smart Campus Navigation</p>
        </div>
      </div>
    </div>
  );
}

export default QRCodeGenerator;
