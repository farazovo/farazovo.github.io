import projects from './projects.json'

const links = [
  { label: 'CV', href: '/pdfs/Faraz Khalid CV.pdf' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/faraz-khalid2002/' },
  { label: 'GitHub', href: 'https://github.com/farazovo' },
]

function Header() {
  return (
    <header className="parallax">
      <ul className="socialbar">
        {links.map(({ label, href }) => (
          <li className="socials" key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          </li>
        ))}
      </ul>
      <div className="headertxt">
        <h1>Faraz Khalid</h1>
        <h2>Computer Scientist</h2>
      </div>
    </header>
  )
}

function Project({ project }) {
  const { id, date, title, category, github, description, skills } = project
  return (
    <article>
      <div className="imagecontainer">
        <img src="/images/symbol.png" alt="" />
      </div>
      <div className="vl" />
      <div className="date">
        <p>{date}</p>
      </div>
      <div className="projectdetails" id={id}>
        <h3><u>{title}</u></h3>
        <i>
          {category} | {github ? (
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
          ) : 'GitHub TBA'}
        </i>
        <p>{description}</p>
        <h4>Technical Skills Displayed:</h4>
        <ul>
          {skills.map(skill => <li key={skill}>{skill}</li>)}
        </ul>
      </div>
    </article>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <div className="welcome">
          <p className="welcometxt">My Portfolio</p>
        </div>
        <div className="bodytxt">
          {projects.map(project => <Project key={project.title} project={project} />)}
        </div>
      </main>
    </>
  )
}
