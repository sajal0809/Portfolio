import { useEffect, useMemo, useState } from 'react'
import PhysicsBox from './components/PhysicsBox.jsx'
import { useCountUp } from './hooks.js'
import { awards, experience, profile, projects, skillGroups, skillLabels, stats } from './data.js'

function SectionHead({ id, file, title }) {
  return (
    <div className="sh" id={id}>
      <span className="sh-file">{file}</span>
      <h2>{title}</h2>
    </div>
  )
}

function Stat({ value, suffix, label, lead }) {
  const [ref, val] = useCountUp(value)
  return (
    <div className="stat" ref={ref}>
      <div className={`v ${lead ? 'lead' : ''}`}>
        {val}
        {suffix}
      </div>
      <div className="l">{label}</div>
    </div>
  )
}

function host(url) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

/** Live preview of a project's site in an iframe. */
function LivePreview({ project, onClose }) {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-win" onClick={(e) => e.stopPropagation()}>
        <div className="modal-bar">
          <span className="dots"><i /><i /><i /></span>
          <span className="modal-url">{host(project.live)}</span>
          <a className="mini" href={project.live} target="_blank" rel="noopener">Open in new tab ↗</a>
          <button className="mini" onClick={onClose} aria-label="Close preview">Close</button>
        </div>
        <div className="modal-body">
          {!loaded && <div className="modal-loading">Loading {project.name}</div>}
          <iframe src={project.live} title={`${project.name} live preview`} onLoad={() => setLoaded(true)} />
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ p, onPreview }) {
  return (
    <article className="proj">
      <h3>
        <a href={p.live} target="_blank" rel="noopener">{p.name}</a>
      </h3>
      <a className="proj-url" href={p.live} target="_blank" rel="noopener">{host(p.live)} ↗</a>
      <p>{p.blurb}</p>
      <ul className="pts">
        {p.points.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="meta-row">{p.stack.join(' · ')}</div>
      <div className="proj-actions">
        <button className="btn primary" onClick={() => onPreview(p)}>See it live</button>
        <a className="btn" href={p.live} target="_blank" rel="noopener">Visit site ↗</a>
      </div>
    </article>
  )
}

export default function App() {
  const [preview, setPreview] = useState(null)

  const skillItems = useMemo(
    () =>
      Object.entries(skillGroups).flatMap(([group, list]) =>
        list.map((label) => ({ id: `${group}-${label}`, label, className: `pill pill-${group}` })),
      ),
    [],
  )

  const letterItems = useMemo(
    () =>
      "LET'S BUILD SOMETHING"
        .split('')
        .map((ch, i) => ({ id: `l${i}`, label: ch, className: 'letter' }))
        .filter((it) => it.label !== ' '),
    [],
  )

  return (
    <>
      <nav>
        <div className="wrap">
          <a href="#top" className="logo">sajal<span>::</span>sameer()</a>
          <ul>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap">
          <div className="tag"><span className="dot" />Software Engineer at {profile.company}</div>
          <h1>
            {profile.name}
            <span className="h1-sub">C++ Software Engineer</span>
          </h1>
          <p className="lede">
            Device services on Tizen TV, from fraud control for financed TVs to real-time Galaxy Watch to TV sync.
            Outside work I build full-stack apps with Next.js, TypeScript and Postgres.
          </p>
          <div className="btns">
            <a className="btn primary" href="#projects">See projects</a>
            <a className="btn" href={profile.resume} target="_blank" rel="noopener">Résumé ↗</a>
          </div>

          <div id="skills" className="hero-physics">
            <PhysicsBox items={skillItems} height={420} hint="skills.cpp · drag, throw, or click empty space" />
            <div className="legend">
              {Object.entries(skillLabels).map(([k, v]) => (
                <span key={k}><i className={`sw pill-${k}`} />{v}</span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="wrap">
        <div className="stats">
          {stats.map((s, i) => (
            <Stat key={s.label} {...s} lead={i === 0} />
          ))}
        </div>
      </div>

      <section>
        <div className="wrap">
          <SectionHead id="experience" file="// 01" title="Experience" />
          {experience.map((job) => (
            <div className="job" key={job.company}>
              <div className="job-head">
                <h3>
                  {job.role} <span className="role">at {job.company}</span>
                  {job.link && (
                    <a className="job-link" href={job.link.href} target="_blank" rel="noopener">{job.link.label} ↗</a>
                  )}
                </h3>
                <span className="date">{job.date}</span>
              </div>
              {job.parts.map((part, i) => (
                <div className="sub" key={i}>
                  {part.title && <h4>// {part.title}</h4>}
                  {part.blurb && <p className="blurb">{part.blurb}</p>}
                  <ul className="pts">
                    {part.points.map(([b, rest]) => (
                      <li key={b}>
                        <b>{b}</b>
                        {rest}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead id="projects" file="// 02" title="Projects" />
          <div className="grid2">
            {projects.map((p) => (
              <ProjectCard key={p.name} p={p} onPreview={setPreview} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead id="education" file="// 03" title="Education and awards" />
          <div className="two">
            <div className="card">
              <h3>Delhi Technological University</h3>
              <div className="meta">B.Tech, Mathematics and Computing · 2020 – 2024</div>
              <div className="gpa">8.62 <small>/ 10 GPA</small></div>
            </div>
            <div className="card">
              <h3>Awards</h3>
              <ul className="pts">
                {awards.map(([b, rest]) => (
                  <li key={b}>
                    <b>{b}</b>
                    {rest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="wrap">
          <SectionHead id="contact" file="// 04" title="Contact" />
          <PhysicsBox items={letterItems} height={300} round hint="contact.cpp · knock the letters around" />
          <div className="contact-body">
            <p>Open to conversations about systems engineering, C++ roles and interesting full-stack problems.</p>
            <div className="links">
              <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
              <a className="btn" href={profile.phoneHref}>{profile.phone}</a>
            </div>
          </div>
        </div>
      </section>

      {preview && <LivePreview project={preview} onClose={() => setPreview(null)} />}

      <footer>© {new Date().getFullYear()} {profile.name} · React and matter-js</footer>
    </>
  )
}
