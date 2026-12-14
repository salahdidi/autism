import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { translations } from './content'
import './style.css'

const sections = ['accueil', 'fondation', 'accompagnement', 'ressources', 'contact']
const phones = ['+213 6 57 71 94 33', '+213 5 61 24 26 72']
const glyphs = {arrow:'→', external:'↗', pin:'⌖', heart:'♡', people:'♧', book:'▤', sun:'✳', globe:'◎', phone:'✆'}
const Glyph = ({name, className = ''}) => <span className={'glyph ' + className} aria-hidden="true">{glyphs[name]}</span>
const Link = ({href, children, variant = 'primary', icon = 'arrow'}) =>
  <a className={'button ' + variant} href={href}>{children}<Glyph name={icon}/></a>

function Brand({t}) {
  return <a className="brand" href="#accueil">
    <span className="brand-mark" aria-hidden="true">∞</span>
    <span><strong>{t.brand}</strong><small>{t.tagline}</small></span>
  </a>
}

function Accordion({items}) {
  return <div className="accordion">{items.map(([title, body]) =>
    <details key={title}><summary>{title}</summary><p>{body}</p></details>
  )}</div>
}

function initialLanguage() {
  const requested = new URLSearchParams(location.search).get('lang')
  if (Object.hasOwn(translations, requested)) return requested
  try {
    const saved = localStorage.getItem('medjdoub-language')
    if (Object.hasOwn(translations, saved)) return saved
  } catch {}
  return 'fr'
}

function App() {
  const [lang, setLang] = useState(initialLanguage)
  const [section, setSection] = useState(location.hash.slice(1) || 'accueil')
  const [menu, setMenu] = useState(false)
  const t = translations[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = t.brand + ' · ' + t.tagline
  }, [lang, t])

  useEffect(() => {
    function update() {
      setSection(location.hash.slice(1) || 'accueil')
      setMenu(false)
    }
    window.addEventListener('hashchange', update)
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
    return () => window.removeEventListener('hashchange', update)
  }, [])

  function chooseLanguage(event) {
    const next = event.target.value
    setLang(next)
    const url = new URL(location.href)
    url.searchParams.set('lang', next)
    history.replaceState(null, '', url)
    try { localStorage.setItem('medjdoub-language', next) } catch {}
  }

  return <>
    <a className="skip" href="#main">{t.skip}</a>
    <div className="utility"><div className="wrap utility-inner">
      <span><Glyph name="pin"/> {t.place}</span>
      <label><Glyph name="globe"/><select aria-label={t.language} value={lang} onChange={chooseLanguage}>
        <option value="fr" lang="fr">Français</option><option value="ar" lang="ar">العربية</option><option value="en" lang="en">English</option>
      </select></label>
    </div></div>
    <header><div className="wrap header-inner">
      <Brand t={t}/>
      <button className="menu-toggle" type="button" aria-controls="navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>{t.menu} <span aria-hidden="true">{menu ? '×' : '☰'}</span></button>
      <nav id="navigation" data-open={menu}>{sections.map((id, i) =>
        <a key={id} href={'#' + id} aria-current={section === id ? 'location' : undefined} onClick={() => setMenu(false)}>{t.nav[i]}</a>
      )}</nav>
      <Link href="#soutenir" variant="donate" icon="heart">{t.support}</Link>
    </div></header>

    <main id="main" tabIndex="-1">
      <section className="hero" id="accueil"><div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span></span>{t.tagline}</p>
          <h1>{t.hero[0]} <em>{t.hero[1]}</em></h1>
          <p className="intro">{t.intro}</p>
          <div className="actions"><Link href="#accompagnement">{t.help}</Link><Link href="#ressources" variant="secondary">{t.learn}</Link></div>
        </div>
        <figure className="hero-visual">
          <img src={import.meta.env.BASE_URL + 'community.webp'} width="1200" height="1200" alt={t.photo} fetchPriority="high"/>
          <span className="seal" aria-hidden="true">✳</span>
          <figcaption>{t.illustration}</figcaption>
        </figure>
      </div></section>

      <div className="values"><div className="wrap values-grid">{t.values.map((value, i) =>
        <span key={value}><Glyph name={['sun', 'heart', 'people'][i]}/>{value}</span>
      )}</div></div>

      <section className="wrap block start" aria-labelledby="start">
        <h2 id="start">{t.start}</h2>
        <div className="cards">{t.cards.map(([title, description, label], i) =>
          <article className="card" key={title}>
            <span className="tile"><Glyph name={['people', 'book', 'heart'][i]}/></span>
            <h3>{title}</h3><p>{description}</p>
            <a className="text-link" href={['#accompagnement', '#ressources', '#soutenir'][i]}>{label}<Glyph name="arrow"/></a>
          </article>
        )}</div>
      </section>

      <section className="about" id="fondation"><div className="wrap block split">
        <div><p className="eyebrow"><span></span>{t.nav[1]}</p><h2>{t.about}</h2></div>
        <div className="prose"><h3>{t.mission}</h3><p>{t.aboutText[0]}</p><h3>{t.vision}</h3><p>{t.aboutText[1]}</p><p>{t.aboutText[2]}</p></div>
      </div></section>

      <section className="wrap block" id="accompagnement">
        <p className="eyebrow"><span></span>{t.nav[2]}</p><h2>{t.care}</h2><p className="section-intro">{t.careIntro}</p>
        <div className="care-grid">
          <div className="panel"><h3>{t.program}</h3><ul className="checklist">{t.areas.map(area => <li key={area}>{area}</li>)}</ul></div>
          <div className="panel first"><h3>{t.first}</h3><ol>{t.steps.map(step => <li key={step}>{step}</li>)}</ol><Link href="#contact">{t.call}</Link></div>
        </div>
        <h3 className="team-heading">{t.team}</h3><Accordion items={t.roles}/>
      </section>

      <section className="resources" id="ressources"><div className="wrap block split">
        <div><p className="eyebrow"><span></span>{t.nav[3]}</p><h2>{t.faq}</h2>
          <a className="text-link" href={'https://www.who.int/' + (lang === 'en' ? '' : lang + '/') + 'news-room/fact-sheets/detail/autism-spectrum-disorders'}>{t.source}<Glyph name="external"/></a>
        </div>
        <Accordion items={t.questions}/>
      </div></section>

      <section className="wrap block" id="soutenir"><div className="support-panel">
        <p className="eyebrow"><span></span>{t.support}</p><h2>{t.involve}</h2>
        <div className="support-grid"><div><h3>{t.volunteer}</h3><p>{t.volunteerText}</p></div><div><h3>{t.give}</h3><p>{t.giveText}</p></div></div>
        <Link href="#contact" variant="light">{t.call}</Link>
      </div></section>

      <section className="wrap contact" id="contact">
        <p className="eyebrow"><span></span>{t.nav[4]}</p><h2>{t.contact}</h2>
        <div className="cards">
          <div className="card"><span className="tile"><Glyph name="phone"/></span><h3>{t.phone}</h3>
            {phones.map(phone => <a className="number" key={phone} href={'tel:' + phone.replaceAll(' ', '')} dir="ltr">{phone}</a>)}
          </div>
          <div className="card"><span className="tile"><Glyph name="pin"/></span><h3>{t.address}</h3>
            <address dir="ltr">108 LSP BT 3, étage 3, appt 64</address><p>{t.place}</p>
            <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=108+LSP+BT+3+Ain+Benian+Alger">{t.map}<Glyph name="external"/></a>
          </div>
          <div className="card"><span className="tile"><Glyph name="sun"/></span><h3>{t.hours}</h3><p>{t.open} · <bdi>08:30–16:00</bdi></p><p>{t.closed}</p></div>
        </div>
      </section>
    </main>
    <footer><div className="wrap footer-inner"><Brand t={t}/><span>© {new Date().getFullYear()} {t.brand}</span><a className="text-link" href="#accueil">{t.nav[0]} ↑</a></div></footer>
  </>
}

createRoot(document.getElementById('root')).render(<App/>)
