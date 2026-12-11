
import { useState } from "react";

import {
  LayoutDashboard,
  Map,
  MapPin,
  BookOpen,
  GraduationCap,
  Compass,
  Navigation,
} from "lucide-react";

import CampusMap from "./components/CampusMap";

function App() {
  const [activePage, setActivePage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("page") === "map" ? "Campus Map" : "Dashboard";
  });

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Campus Map", icon: Map },
    { name: "Campus Guide", icon: BookOpen },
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
                    Explore campus locations and navigate the
                    University of Peshawar with ease.
                  </p>
                </div>
              </div>

              {/* Dashboard Statistics */}
              <div className="stats-grid">

                <div className="stat-card">
                  <Map size={23} />
                  <h3>Campus Maps</h3>
                  <strong>01</strong>
                </div>

                <div className="stat-card">
                  <GraduationCap size={23} />
                  <h3>Departments</h3>
                  <strong>06</strong>
                </div>

                <div className="stat-card">
                  <MapPin size={23} />
                  <h3>Campus Locations</h3>
                  <strong>06</strong>
                </div>

                <div className="stat-card">
                  <Compass size={23} />
                  <h3>Navigation</h3>
                  <strong>Ready</strong>
                </div>

              </div>

              {/* Campus Map */}
              <div className="map-section">

                <div className="section-header">
                  <div>
                    <h2>Campus Map</h2>
                    <p>University of Peshawar, Pakistan</p>
                  </div>

                  <button
                    className="secondary-button"
                    onClick={() => setActivePage("Campus Map")}
                  >
                    <Map size={17} />
                    Open Full Map
                  </button>
                </div>

                <CampusMap />

              </div>

              {/* Quick Campus Guide */}
              <div className="map-section">

                <div className="section-header">
                  <div>
                    <h2>Explore Your Campus</h2>
                    <p>
                      Find campus locations and learn how to use the map.
                    </p>
                  </div>
                </div>

                <div className="stats-grid">

                  <div className="stat-card">
                    <MapPin size={23} />
                    <h3>Find Locations</h3>
                    <p>Explore marked campus locations on the map.</p>
                  </div>

                  <div className="stat-card">
                    <Navigation size={23} />
                    <h3>Explore Map</h3>
                    <p>Zoom in and move around the campus map.</p>
                  </div>

                  <div className="stat-card">
                    <BookOpen size={23} />
                    <h3>Campus Guide</h3>
                    <p>Learn about the campus map and its features.</p>
                    <button
                      className="secondary-button"
                      onClick={() => setActivePage("Campus Guide")}
                    >
                      Open Guide
                    </button>
                  </div>

                </div>

              </div>

            </>
          )}

          {/* Campus Map */}
          {activePage === "Campus Map" && (

            <div className="map-section">

              <div className="section-header">
                <div>
                  <h2>University Campus Map</h2>
                  <p>
                    Explore campus locations and navigation.
                  </p>
                </div>
              </div>

              <CampusMap />

            </div>

          )}

          {/* Campus Guide */}
          {activePage === "Campus Guide" && (

            <>

              <div className="welcome-section">
                <div>
                  <h2>University of Peshawar Campus Guide</h2>
                  <p>
                    A simple guide to exploring and navigating the campus.
                  </p>
                </div>
              </div>

              <div className="map-section">

                <div className="section-header">
                  <div>
                    <h2>How to Use the Campus Map</h2>
                    <p>Follow these simple steps.</p>
                  </div>
                </div>

                <div className="stats-grid">

                  <div className="stat-card">
                    <MapPin size={23} />
                    <h3>1. Find Locations</h3>
                    <p>
                      Open Campus Map to view the marked locations
                      around the university.
                    </p>
                  </div>

                  <div className="stat-card">
                    <Compass size={23} />
                    <h3>2. Zoom In and Out</h3>
                    <p>
                      Use map controls or your fingers to zoom
                      in and out of the map.
                    </p>
                  </div>

                  <div className="stat-card">
                    <Navigation size={23} />
                    <h3>3. Explore the Campus</h3>
                    <p>
                      Move around the map to explore different
                      campus areas.
                    </p>
                  </div>

                  <div className="stat-card">
                    <GraduationCap size={23} />
                    <h3>4. Locate Departments</h3>
                    <p>
                      Explore the available department markers
                      on the campus map.
                    </p>
                  </div>

                </div>

              </div>

              <div className="map-section">

                <div className="section-header">
                  <div>
                    <h2>Ready to Explore?</h2>
                    <p>
                      Open the interactive map to explore the university.
                    </p>
                  </div>

                  <button
                    className="secondary-button"
                    onClick={() => setActivePage("Campus Map")}
                  >
                    <Map size={17} />
                    Open Campus Map
                  </button>
                </div>

              </div>

            </>

          )}

        </section>

      </main>

    </div>
  );
}

export default App;
