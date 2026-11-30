import chapelImage from '../../assets/chapel.png'
import gorgeImage from '../../assets/gorge.png'
import metzgarImage from '../../assets/metzgar.png'
import benchImage from '../../assets/bench.png'
import fieldImage from '../../assets/field.png'
import statueImage from '../../assets/statue.png'
import discImage from '../../assets/discgolf.png'
import trailImage from '../../assets/trail.png'
import planetariumImage from '../../assets/planetarium.png'
import { NavBar } from '../shared/NavBar'
import '../styles/HuntListView.css'

const hunts = [
  {
    title: 'Campus Discovery',
    description:
      'Explore campus landmarks and follow clues that lead you to familiar and unexpected places around Behrend.',
    image: metzgarImage,
  },
  {
    title: 'Behrend History',
    description:
      'Discover the stories, traditions, and places that have shaped the Behrend campus community.',
    image: chapelImage,
  },
  {
    title: 'Nature Walk',
    description:
      'Take a closer look at the outdoor spaces around campus and see what you can find along the way.',
    image: gorgeImage,
  },
  {
    title: 'Lion Pride',
    description:
      'Follow clues celebrating the people, places, and traditions that make Behrend unique.',
    image: statueImage,
  },
  {
    title: 'Planetarium Walk',
    description:
      'Discover the wonders of the night sky and learn about the stars, planets, and constellations visible from campus.',
    image: planetariumImage,
  },
  {
    title: 'Campus Connections',
    description:
      'Visit places around campus and discover how they connect to the Behrend community.',
    image: discImage,
  },
  {
    title: 'Outdoor Explorer',
    description:
      'Explore outdoor spaces around campus and solve clues along the way.',
    image: trailImage,
  },
  {
    title: 'Landmark Challenge',
    description:
      'Use clues to identify well-known locations and landmarks around Behrend.',
    image: benchImage,
  },
  {
    title: 'Behrend Welcome Tour',
    description:
      'Get to know the campus with a self-guided scavenger hunt for new visitors.',
    image: fieldImage,
  },
]

export function HuntListView() {
  return (
    <div className="hunt-list-page">
      <NavBar />
      <main className="hunt-list-background">
        <section className="hunt-list-content" aria-labelledby="hunt-list-title">
          <h1 id="hunt-list-title" className="hunt-list-title">
            Available Hunts
          </h1>
          <ul className="hunt-list">
            {hunts.map((hunt, index) => (
              <li key={hunt.title}>
                <article
                  className="hunt-list-card"
                  tabIndex={0}
                  aria-describedby={`hunt-description-${index}`}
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
                      id={`hunt-description-${index}`}
                    >
                      {hunt.description}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

export default HuntListView
import logo from '../../assets/behrend.png'
import campusImage from '../../assets/campus.png'
import './HuntListView.css'

const hunts = [
  {
    title: 'Campus Discovery',
    description:
      'Explore campus landmarks and follow clues that lead you to familiar and unexpected places around Behrend.',
  },
  {
    title: 'Behrend History',
    description:
      'Discover the stories, traditions, and places that have shaped the Behrend campus community.',
  },
  {
    title: 'Nature Walk',
    description:
      'Take a closer look at the outdoor spaces around campus and see what you can find along the way.',
  },
]

export function HuntListView() {
  return (
    <div className="hunt-list-page">
      <header className="hunt-list-header">
        <img src={logo} alt="Penn State Behrend" className="hunt-list-logo" />
      </header>
      <main className="hunt-list-background">
        <section className="hunt-list-content" aria-labelledby="hunt-list-title">
          <h1 id="hunt-list-title" className="hunt-list-title">
            Available Hunts
          </h1>
          <ul className="hunt-list">
            {hunts.map((hunt) => (
              <li key={hunt.title}>
                <article className="hunt-list-card">
                  <h2 className="hunt-list-card-title">{hunt.title}</h2>
                  <div className="hunt-list-card-body">
                    <img
                      className="hunt-list-card-image"
                      src={campusImage}
                      alt="A view of the Behrend campus"
                    />
                    <p className="hunt-list-card-description">
                      {hunt.description}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

export default HuntListView
