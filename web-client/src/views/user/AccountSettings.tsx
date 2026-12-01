import { Link, useNavigate } from "react-router-dom";
import "../styles/AccountSettings.css";
import campusImg from "../../assets/campus.png";
import logo from "../../assets/behrend.png";

export function AccountSettings() {
  const navigate = useNavigate();

  return (
    <div className="account-page">
      {/* Top Navy Navbar */}
      <header className="settings-navbar">
        <img src={logo} alt="Behrend Logo" className="settings-logo" />

        <nav className="settings-nav">
          <button
            type="button"
            className="nav-btn"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>
          <Link to="/hunts" className="nav-btn">
            Hunts
          </Link>
          
          <button
            type="button"
            className="nav-gear-btn active"
            aria-label="Settings"
            onClick={() => navigate("/settings")}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
        </nav>
      </header>

      {/* background */}
      <main
        className="settings-hero"
        style={{ backgroundImage: `url(${campusImg})` }}
      >
        <div className="settings-overlay" />

        <section className="settings-card">
          <h1 className="settings-title">Settings</h1>

          <div className="settings-grid">
            {/* left column */}
            <div className="preferences-panel">
              <div className="preference-row">
                <span className="preference-label">Dark Mode</span>
                <div className="toggle-pill" aria-hidden="true">
                  <span className="toggle-thumb" />
                </div>
              </div>

              <div className="preference-row">
                <span className="preference-label">Location Sharing</span>
                <div className="toggle-pill is-on" aria-hidden="true">
                  <span className="toggle-thumb" />
                </div>
              </div>

              <div className="preference-row">
                <span className="preference-label">Push Notifications</span>
                <div className="toggle-pill is-on" aria-hidden="true">
                  <span className="toggle-thumb" />
                </div>
              </div>

              <div className="preference-row">
                <span className="preference-label">Font Size</span>
                <div className="font-slider-control" aria-hidden="true">
                  <span className="font-scale-sm">A</span>
                  <div className="slider-track">
                    <div className="slider-fill" />
                    <span className="slider-thumb" />
                  </div>
                  <span className="font-scale-lg">A</span>
                </div>
              </div>

              <div className="privacy-row">
                <a href="#privacy" className="privacy-link">
                  View Our Privacy Policy
                </a>
              </div>
            </div>

            {/* right column*/}
            <div className="account-panel">
              <div className="profile-header">
                <div className="avatar-circle" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z" />
                  </svg>
                </div>

                <div className="profile-details">
                  <p className="profile-name">Account name</p>
                  <p className="profile-email">email@psu.edu</p>
                  <a href="#account" className="account-settings-link">
                    Change Account Settings
                  </a>
                </div>
              </div>

              <div className="account-actions">
                <button
                  type="button"
                  className="btn-logout"
                  onClick={() => navigate("/")}
                >
                  Log Out
                </button>
                <button type="button" className="btn-delete">
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AccountSettings;