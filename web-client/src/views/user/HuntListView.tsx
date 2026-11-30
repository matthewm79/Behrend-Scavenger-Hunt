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
