import { useState } from "react";
import "../styles/Dashboard.css";
import campusImg from "../../assets/campus.png";
import logo from "../../assets/behrend.png";
import lionShrine from "../../assets/NittanyLionShrine.png";
import entrance from "../../assets/BehrendEntranceSign.png";
import gorge from "../../assets/gorge.jpg";

export interface Hunt {
  id: string;
  title: string;
  imageUrl: string;
  altText: string;
  isLogoCard?: boolean;
  progress?: number;
  totalStops?: number;
}

const MOCK_HUNTS_IN_PROGRESS: Hunt[] = [
  {
    id: "hunt-1",
    title: "Wintergreen Gorge Adventure",
    imageUrl: gorge,
    altText: "Wintergreen Gorge Adventure",
    progress: 2,
    totalStops: 5,
  },
  {
    id: "hunt-2",
    title: "Important Campus Buildings",
    imageUrl: entrance,
    altText: "Important Campus Buildings",
    progress: 4,
    totalStops: 6,
  },
  {
    id: "hunt-3",
    title: "Behrend Campus Landmarks",
    imageUrl: lionShrine,
    altText: "Behrend Campus Landmarks",
    progress: 1,
    totalStops: 4,
  },
];

const MOCK_ADDITIONAL_HUNTS: Hunt[] = [
  {
    id: "hunt-4",
    title: "Engineering & Science Walk",
    imageUrl: campusImg,
    altText: "Burke Center & Science Complex",
    progress: 0,
    totalStops: 5,
  },
];

export function Dashboard() {
  const [activeNav, setActiveNav] = useState<string>("dashboard");
  const [inProgressHunts] = useState<Hunt[]>(MOCK_HUNTS_IN_PROGRESS);
  const [additionalHunts] = useState<Hunt[]>(MOCK_ADDITIONAL_HUNTS);

  const handleSelectHunt = (hunt: Hunt) => {
    console.log("Selected hunt:", hunt);
    // Navigate to Example Hunt details screen
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-navbar">
        <div className="navbar-brand">
          <img src={logo} alt="Logo" className="dashboard-logo" />
        </div>

        <nav className="navbar-actions" aria-label="Primary Navigation">
          <button
            type="button"
            className={`nav-btn ${activeNav === "dashboard" ? "nav-btn--active" : ""}`}
            onClick={() => setActiveNav("dashboard")}
          >
            Dashboard
          </button>
          <button
            type="button"
            className={`nav-btn ${activeNav === "events" ? "nav-btn--active" : ""}`}
            onClick={() => setActiveNav("events")}
          >
            Events
          </button>
          <button
            type="button"
            className={`nav-btn ${activeNav === "search" ? "nav-btn--active" : ""}`}
            onClick={() => setActiveNav("search")}
          >
            Search
          </button>
          <button
            type="button"
            className={`nav-gear-btn ${activeNav === "settings" ? "nav-gear-btn--active" : ""}`}
            onClick={() => setActiveNav("settings")}
            aria-label="Settings"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
        </nav>
      </header>

      <main
        className="dashboard-hero"
        style={{ backgroundImage: `url(${campusImg})` }}
      >
        <div className="dashboard-overlay" />

        <div className="dashboard-content">
          <section className="hunts-section" aria-labelledby="hunts-in-progress-heading">
            <div className="section-label-tab">
              <h1 id="hunts-in-progress-heading" className="section-label-title">
                Hunts In Progress
              </h1>
            </div>

            <div className="hunts-strip-card">
              <div className="hunts-cards-row">
                {inProgressHunts.map((hunt) => (
                  <button
                    key={hunt.id}
                    type="button"
                    className={`hunt-card ${hunt.isLogoCard ? "hunt-card--logo" : ""}`}
                    onClick={() => handleSelectHunt(hunt)}
                    aria-label={hunt.title}
                  >
                    <img src={hunt.imageUrl} alt={hunt.altText} className="hunt-card-img" />
                    <span className="hunt-card-label">
                      {hunt.title}
                      {hunt.totalStops ? ` (${hunt.progress}/${hunt.totalStops})` : ""}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;