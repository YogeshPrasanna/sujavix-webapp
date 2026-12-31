import { actions, enquiry } from '../data/copy'
import { useState } from 'react'
import { Award, ArrowUpRight, Video, UserRound } from 'lucide-react'
import { siteConfig as site } from '../data/siteConfig'
import { stages, finishes, logistics, inspection, gallery } from '../data/process'
import { certificates, assurance } from '../data/certifications'
import SectionHeading, { number, Banner, Callout, Chat } from '../components/SectionHeading'
import VideoLightboxModal, { FootageButton } from '../components/VideoLightboxModal'
import ImageLightboxModal from '../components/ImageLightboxModal'
import ParallaxFrame from '../components/ParallaxFrame'

function Cards({ items }) {
  return (
    <div className="cards">
      {items.map(([title, copy], i) => (
        <article className="card" key={title}>
          <span className="micro">{number(i)}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>
      ))}
    </div>
  )
}

export function About() {
  return (
    <>
      <Banner />
      <section className="wrap section">
        <div className="split">
          <div>
            <SectionHeading index="01" section="story" />
            {site.story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <img
            className="portrait"
            src={gallery[2].poster}
            alt="Reviewing granite blocks at the quarry"
          />
        </div>
        <div className="principles">
          {['vision', 'mission'].map((key) => (
            <div key={key} className="card">
              <h3>Our {key}</h3>
              <p>{site[key]}</p>
            </div>
          ))}
        </div>
        <SectionHeading index="02" section="standards" />
        <Cards items={site.pillars} />
        <div className="team">
          <SectionHeading index="03" section="team" />
          {site.team.map((member) => (
            <div key={member.name} className="member card">
              {member.photo ? (
                <img src={member.photo} alt={member.name} />
              ) : (
                <UserRound size={44} />
              )}
              <div>
                <h3>{member.name}</h3>
                <b>{member.role}</b>
                <p>{member.bio}</p>
                <a href={'mailto:' + site.email} className="text-link">
                  {site.email}
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Callout products />
    </>
  )
}
function Guide() {
  const [choice, set] = useState('Polished')
  return (
    <div className="guide">
      <div className="tabs">
        {Object.keys(finishes).map((f) => (
          <button key={f} aria-pressed={choice === f} onClick={() => set(f)}>
            {f}
          </button>
        ))}
      </div>
      <p aria-live="polite">{finishes[choice]}</p>
    </div>
  )
}
export function Process() {
  const [film, open] = useState(null)
  return (
    <>
      <Banner />
      <div className="wrap process">
        {stages.map((item, i) => (
          <section className="split section" key={item.title}>
            <ParallaxFrame>
              <FootageButton item={item} open={open} />
            </ParallaxFrame>
            <div>
              <SectionHeading index={number(i)} label={item.label}>
                {item.heading}
              </SectionHeading>
              <p>{item.copy}</p>
              <dl>
                {[
                  ['Machinery', item.machinery],
                  ['Quality checks', item.check],
                ].map(([key, val]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{val}</dd>
                  </div>
                ))}
              </dl>
              {i === 2 && <Guide />}
            </div>
          </section>
        ))}
      </div>
      <section className="callout dark">
        <div className="wrap">
          <div>
            <Video className="mb-5 text-gold-light" />
            <h2>{inspection.title}</h2>
            <p>{inspection.copy}</p>
          </div>
          <Chat style="gold" message={enquiry.inspection}>
            {actions.video}
          </Chat>
        </div>
      </section>
      <section className="section wrap">
        <SectionHeading section="freight" />
        <Cards items={logistics} />
      </section>
      <section className="wrap section gallery">
        <SectionHeading section="gallery" />
        <div className="cards">
          {gallery.map((item) => (
            <FootageButton key={item.title} item={item} open={open} />
          ))}
        </div>
      </section>
      {film && <VideoLightboxModal item={film} close={() => open(null)} />}
    </>
  )
}

export function Certifications() {
  const [doc, set] = useState(null)
  return (
    <>
      <Banner />
      <section className="wrap section">
        <div className="cards">
          {certificates.map((item) => (
            <article key={item.title} className="card record">
              <Award size={42} />
              <h3>{item.title}</h3>
              <p>{item.status}</p>
              <p>{item.note}</p>
              <button className="text-link" onClick={() => set(item)}>
                {actions.document} <ArrowUpRight />
              </button>
            </article>
          ))}
        </div>
        <div className="assurance">
          <h2>{assurance.title}</h2>
          <p>{assurance.copy}</p>
        </div>
      </section>
      <Callout />
      {doc && <ImageLightboxModal item={doc} close={() => set(null)} />}
    </>
  )
}
