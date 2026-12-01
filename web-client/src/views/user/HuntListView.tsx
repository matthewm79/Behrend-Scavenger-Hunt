import { Link } from 'react-router-dom'
import { hunts } from './hunts'
import { NavBar } from '../shared/NavBar'
import '../styles/HuntListView.css'

export function HuntListView() {
  return (
    <div className="hunt-list-page">
      <NavBar />
      <main className="hunt-list-background">
        <section className="hunt-list-content" aria-labelledby="hunt-list-title">
          <h1 id="hunt-list-title" className="hunt-list-title">
            Available Hunts
          </h1>
          <div className="hunt-discovery-controls">
            <div className="hunt-search-field" role="search">
              <svg
                className="hunt-search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                id="hunt-search"
                type="search"
                placeholder="Search hunts..."
              />
            </div>
            <fieldset className="hunt-filters">
              <legend>Filter by</legend>
              <div className="hunt-filter-options">
                <label className="hunt-filter-chip">
                  <input type="checkbox" />
                  <span>Outdoor</span>
                </label>
                <label className="hunt-filter-chip">
                  <input type="checkbox" />
                  <span>Indoor</span>
                </label>
                <label className="hunt-filter-chip">
                  <input type="checkbox" />
                  <span>Beginner friendly</span>
                </label>
              </div>
            </fieldset>
          </div>
          <ul className="hunt-list">
            {hunts.map((hunt) => (
              <li key={hunt.id}>
                <Link
                  className="hunt-list-card-link"
                  to={`/hunts/${hunt.id}`}
                  aria-label={`View ${hunt.title} hunt details`}
                >
                  <article
                    className="hunt-list-card"
                    aria-describedby={`hunt-description-${hunt.id}`}
                  >
                    <h2 className="hunt-list-card-title">{hunt.title}</h2>
                    <div className="hunt-list-card-body">
                      <img
                        className="hunt-list-card-image"
                        src={hunt.image}
                        alt={hunt.title}
                      />
                      <p
                        className="hunt-list-card-description"
                        id={`hunt-description-${hunt.id}`}
                      >
                        {hunt.description}
                      </p>
                    </div>
                  </article>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

export default HuntListView