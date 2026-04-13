import menuData from './menu.json'
import logoUrl from './assets/logo.svg'

const sectionLabels = {
  focaccia_al_formaggio: 'Focaccia al Formaggio',
  farinata: 'Farinata', 
  pinsa: 'Pinsa',
  piadine: 'Piadine',
  pizze_classiche: 'Pizze Classiche',
  pizze_speciali: 'Pizze Speciali',
  pizze_kebab: 'Pizze Kebab',
  dolci: 'Dolci',
  bevande: 'Bevande'
}

function formatPrezzo(value) {
  if (value === undefined || value === null) return ''
  return String(value) + ' €'
}

function formatAllergeni(allergeni) {
  return allergeni.map((num) => `#${num}`).join(', ')
}

function App() {
  const { ristorante, menu } = menuData

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-brand">
          <img className="logo" src={logoUrl} alt="Logo La Legnaia" />
          <div className="hero-text">
            <p className="eyebrow">Pizzeria & Specialità Ligure</p>
            <h1>La Legnaia</h1>
            <p className="address">{ristorante.indirizzo}</p>
            <p className="contact">
              <span>Tel: {ristorante.telefono}</span>
              <span>Cell: {ristorante.cellulare}</span>
            </p>
          </div>
        </div>

        <div className="hero-info">
          <div className="hero-card">
            <h2>Oggi da noi</h2>
            <p>{ristorante.specialita.join(' · ')}</p>
            <div className="service-list">
              {ristorante.servizi.map((service) => (
                <span key={service} className="service-pill">
                  {service}
                </span>
              ))}
            </div>
          </div>

          <nav className="menu-nav" aria-label="Menu sections">
            {Object.entries(sectionLabels).map(([key, label]) => (
              <a key={key} href={`#${key}`}>{label}</a>
            ))}
          </nav>
        </div>
      </header>

      <section className="about">
        <h2>Come leggere il menu</h2>
        <p>
          Scorri le sezioni qui sotto e trova subito la tua prossima pizza, pinsa o focaccia. Ogni piatto mostra
          ingredienti, formato e allergeni in modo chiaro.
        </p>
      </section>

      <main className="menu-grid">
        {Object.entries(menu).map(([sectionKey, items]) => (
          <section key={sectionKey} id={sectionKey} className="menu-section">
            <div className="menu-section-heading">
              <h2>{sectionLabels[sectionKey] || sectionKey}</h2>
              <span>{items.length} piatti</span>
            </div>
            <div className="cards">
              {items.map((item, index) => (
                <article key={`${sectionKey}-${index}`} className="menu-card">
                  <div className="menu-card-title">
                    <h3>{item.nome}</h3>
                    <strong>{formatPrezzo(item.prezzo)}</strong>
                  </div>
                  {item.ingredienti ? <p className="ingredienti">{item.ingredienti}</p> : null}
                  {item.formato ? <p className="formato">{item.formato}</p> : null}
                  {item.allergeni?.length ? (
                    <p className="allergeni">Allergeni: {formatAllergeni(item.allergeni)}</p>
                  ) : (
                    <p className="allergeni empty">Nessun allergene segnalato</p>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="footer">
        <p>Menu in italiano per la pizzeria La Legnaia • Via Cristofoli 15R, Genova Sampierdarena</p>
      </footer>
    </div>
  )
}

export default App
