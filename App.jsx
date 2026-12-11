
import { useState } from "react";

import {
  LayoutDashboard,
  Map,
  Building2,
  QrCode,
  MapPin,
  Settings,
  Bell,
  Plus,
  Layers,
} from "lucide-react";

import CampusMap from "./components/CampusMap";
import QRCodeGenerator from "./components/QRCodeGenerator";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Campus Map", icon: Map },
    { name: "Buildings", icon: Building2 },
    { name: "QR Codes", icon: QrCode },
  ];

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            <MapPin size={24} />
          </div>

          <div>
            <h2>UOP Smart Map</h2>
            <span>Campus Navigation</span>
          </div>
        </div>

        <nav className="sidebar-nav">

          <p className="nav-heading">MAIN MENU</p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-link ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}

          <p className="nav-heading">SYSTEM</p>

          <button
            className={`nav-link ${
              activePage === "Settings" ? "active" : ""
            }`}
            onClick={() => setActivePage("Settings")}
          >
            <Settings size={19} />
            Settings
          </button>

        </nav>

        <div className="sidebar-footer">
          <strong>University of Peshawar</strong>
          <span>Smart Campus System</span>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="top-header">

          <div>
            <h1>{activePage}</h1>
            <p>University of Peshawar Campus Overview</p>
          </div>

          <div className="header-actions">
            <button className="icon-button">
              <Bell size={20} />
            </button>

            <div className="user-profile">
              <div className="user-avatar">U</div>
              <span>Administrator</span>
            </div>
          </div>

        </header>

        <section className="dashboard-content">

          {/* Dashboard */}
          {activePage === "Dashboard" && (
            <>
              <div className="welcome-section">
                <div>
                  <h2>Welcome to UOP Smart Campus Map</h2>
                  <p>
                    Explore and navigate the University of Peshawar campus.
                  </p>
                </div>

                <button className="primary-button">
                  <Plus size={18} />
                  Add Location
                </button>
              </div>

              <div className="stats-grid">

                <div className="stat-card">
                  <Map size={23} />
                  <h3>Campus Maps</h3>
                  <strong>01</strong>
                </div>

                <div className="stat-card">
                  <Building2 size={23} />
                  <h3>Buildings</h3>
                  <strong>--</strong>
                </div>

                <div className="stat-card">
                  <MapPin size={23} />
                  <h3>Locations</h3>
                  <strong>--</strong>
                </div>

                <div className="stat-card">
                  <QrCode size={23} />
                  <h3>QR Codes</h3>
                  <strong>--</strong>
                </div>

              </div>

              <div className="map-section">

                <div className="section-header">
                  <div>
                    <h2>Campus Map</h2>
                    <p>University of Peshawar, Pakistan</p>
                  </div>

                  <button className="secondary-button">
                    <Layers size={17} />
                    Map Layers
                  </button>
                </div>

                <CampusMap />

              </div>
            </>
          )}

          {/* Campus Map */}
          {activePage === "Campus Map" && (
            <div className="map-section">
              <div className="section-header">
                <div>
                  <h2>University Campus Map</h2>
                  <p>Explore campus locations and navigation.</p>
                </div>
              </div>

              <CampusMap />
            </div>
          )}

          {/* QR Codes */}
          {activePage === "QR Codes" && (
            <QRCodeGenerator />
          )}

          {/* Buildings */}
          {activePage === "Buildings" && (
            <div className="map-section">
              <h2>Campus Buildings</h2>
              <p>Building management will be added in the next step.</p>
            </div>
          )}

          {/* Settings */}
          {activePage === "Settings" && (
            <div className="map-section">
              <h2>Settings</h2>
              <p>System settings will be available here.</p>
            </div>
          )}

        </section>

      </main>

    </div>
  );
}

export default App;
