import { Link, Navigate, useParams } from 'react-router-dom'
import behrendMap from '../../assets/behrendmap.png'
import { NavBar } from '../shared/NavBar'
import '../styles/HuntDetailsView.css'
import { hunts } from './hunts'

export function HuntDetailsView() {
  const { huntId } = useParams()
  const hunt = hunts.find((availableHunt) => availableHunt.id === huntId)

  if (!hunt) {
    return <Navigate to="/hunts" replace />
  }

  return (
    <div className="hunt-details-page">
      <NavBar />
      <main className="hunt-list-background hunt-details-background">
        <section className="hunt-details-layout">
          <Link className="hunt-details-back-button" to="/hunts">
            Back
          </Link>
          <article className="hunt-details-card">
            <div className="hunt-details-copy">
              <img
                className="hunt-details-hunt-image"
                src={hunt.image}
                alt={`${hunt.title} preview`}
              />
              <h1 className="hunt-details-title">{hunt.title}</h1>
              <p className="hunt-details-description">{hunt.description}</p>
            </div>
            <div className="hunt-details-map-frame">
              <img
                className="hunt-details-map"
                src={behrendMap}
                alt="Map of the Behrend campus"
              />
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}

export default HuntDetailsView
