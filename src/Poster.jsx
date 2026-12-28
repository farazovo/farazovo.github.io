const [reme, music] = [
  {
    "type": "Solo Project",
    "subtitle": "Full-stack media ratings app",
    "points": [
      "Built a TypeScript and Go application that lets groups compare ratings for films, books, games and music in a shared spreadsheet-style view.",
      "Integrated the TMDB, Google Books, Steam and MusicBrainz APIs and cached responses to reduce repeat requests.",
      "Designed the MongoDB data model for application state and user activity. Implemented password hashing, two-factor authentication and role-based access control.",
      "Containerised the application with Docker and deployed it on Render for a small group of users."
    ],
    "links": [
      [
        "Live project",
        "https://reeltalk-t904.onrender.com/home"
      ],
      [
        "GitHub",
        "https://github.com/farazovo/ReelTalk"
      ]
    ]
  },
  {
    "type": "Hackathon Project",
    "points": [
      "Combined live Fitbit heart-rate data with facial emotion detection in a PHP app that recommended music through the Spotify API and updated visualisations as the inputs changed."
    ],
    "links": [
      [
        "Devpost",
        "https://devpost.com/software/ai-emotion-eq"
      ]
    ]
  }
]

const allSlides = [
  ['Faraz Khalid','#fff'],
  ['PROPHET','#e4e7ce',{
    type: 'Avco Work Experience',
    employerUrl: 'https://www.avcosystems.com/',
    subtitle: 'Workplace psychometric assessments',
    points: [
      'Rewrote assessment calculations and other backend logic in Go as part of a migration from PHP that improved performance and made the code easier to maintain.',
      'Rebuilt React components in TypeScript and configured Rollup in Vite to generate a separate frontend bundle for each brand.',
      'Wrote Playwright end-to-end tests for key user journeys and generated documents. Contributed to GitLab CI/CD pipelines that ran tests automatically.',
      'Built Docker images for local development and deployment.',
      'Worked with clients to define requirements, agree on feature scope and prepare quotations.',
    ],
  }],
  ['TrueColours','#ff3b00',{
    type: 'Avco Work Experience',
    employerUrl: 'https://www.avcosystems.com/',
    subtitle: 'NHS mental health questionnaire service',
    points: [
      'Implemented NHS login using OpenID Connect (OIDC) and used NHS Notify to send notifications.',
      'Wrote SQL scripts to migrate live patient data in PostgreSQL in line with GDPR requirements.',
      'Built the React landing page to NHS design guidelines and shortened build times by migrating the frontend from Create React App to Vite.',
      'Expanded .NET unit test coverage with xUnit and updated NuGet dependencies to address critical security vulnerabilities.',
      'Demonstrated new features to clients and gathered feedback to guide future changes.',
    ],
  }],
  ['Technical Skills','#b5dd00',{
    type: 'Skills',
    skills: [
      ['Languages', 'TypeScript, Go (Golang), C#, SQL, Python, PHP'],
      ['Web and data', 'React, HTML, CSS, Vite, .NET, Node.js, REST APIs, PostgreSQL, MongoDB'],
      ['Testing and tools', 'Playwright, xUnit, GitLab CI/CD, Git, Docker, NuGet, OpenAI Codex'],
    ],
  }],
  ['ReMe','#ffe713',reme],
  ['AI Content Automation','#f59be2',{
    type: 'Solo Project',
    subtitle: 'Skill-based AI pipeline',
    points: [
      'Built a pipeline for content production and publishing. Refined custom AI skills to improve output quality and make each stage more reliable across runs.',
      'Wrote reusable scripts and created shared assets to reduce duplicate processing and token use.',
      'Integrated authenticated third-party APIs to automate uploads and publishing, removing manual steps from the workflow.',
    ],
  }],
  ['Emotion-Aware Music Recommendation','#97bafa',music],
  ['Reinforcement Learning Ant','#ed131c',{
    type: 'University team project',
    points: [
      'Trained a simulated four-legged agent to walk in Gymnasium using Python and PyTorch.',
      'Compared DDPG, SAC and PPO and tuned hyperparameters to assess training stability and sample efficiency.',
    ],
    links: [['GitHub', 'https://github.com/JSH4a/CM30359-Reinforcement-Learning']],
  }],
  ['Education','#af93f8',{
    type: 'Education',
    institution: 'University of Bath',
    subtitle: 'BSc (Hons) Computer Science, 2:1',
    dates: '2025',
    dissertation: 'Evaluating exercise games across extended reality (XR) platforms',
    points: [
      'Built a Unity system that combined photorealistic avatars, full-body motion capture and physiological sensors using multiple SDKs.',
      'Designed an experimental framework to compare player engagement and performance across XR platforms.',
    ],
    aLevels: 'Mathematics (A*), Physics (A), Computer Science (A)',
  }],
  ['Motion','#63ed90'],
]

// Keep the intro and show each poster once its project details are ready.
export const slides = allSlides.filter((slide, index) => index === 0 || slide[2])

const range = n => Array.from({length:n},(_,i)=>i)

export function Poster({index: position}) {
  const index = allSlides.indexOf(slides[position])
  const number = String(position).padStart(3,'0')
  return <svg viewBox="0 0 260 416" fontFamily="Arial, sans-serif" fill="#070706">
    {index===4 && <g>
      <text x="26" y="43" fontSize="14" fontWeight="bold">Solo Project / {number}</text>
      <path d="M26 56H234M26 349H234" stroke="black"/>
      {range(4).map(i=><text key={i} x="126" y={123+i*71} textAnchor="middle"
        fontSize="96" letterSpacing="-8" fontWeight="bold" stroke="black" strokeWidth="1.4"
        fill={i===1?'black':'none'}>ReMe</text>)}
      <text x="26" y="380" fontSize="20" letterSpacing="-1">View project</text>
      <path d="M210 381L229 362M212 362H229V379" fill="none" stroke="black" strokeWidth="3"/>
    </g>}
    {index===6 && <g>
      <text x="26" y="43" fontSize="14" fontWeight="bold">Hackathon Project / {number}</text>
      <path d="M26 56H234M26 349H234" stroke="black"/>
      {range(35).map(i => {
        const height = 6 + 98*Math.abs(Math.sin(i*.28)*Math.cos(i*.57))
        return <rect key={i} x={26+i*6} y={130-height/2} width="4" height={height}/>
      })}
      <g fontWeight="bold" letterSpacing="-2">
        <text x="24" y="229" fontSize="30">Emotion-Aware</text>
        <text x="20" y="301" fontSize="88" letterSpacing="-7">Music</text>
        <text x="24" y="330" fontSize="26" letterSpacing="-1.4">Recommendation</text>
      </g>
      <text x="26" y="380" fontSize="20" letterSpacing="-1">View project</text>
      <path d="M210 381L229 362M212 362H229V379" fill="none" stroke="black" strokeWidth="3"/>
    </g>}
    {index===5 && <g>
      <text x="26" y="43" fontSize="14" fontWeight="bold">Solo Project / {number}</text>
      <path d="M26 56H234M26 349H234" stroke="black"/>
      <g fontWeight="bold">
        <text x="20" y="185" fontSize="154" letterSpacing="-12">AI</text>
        <text x="22" y="265" fontSize="65" letterSpacing="-5">Content</text>
        <text x="23" y="313" fontSize="42" letterSpacing="-2.7">Automation</text>
      </g>
      {range(4).map(i => <path key={i} d="M169 78l31 31 31-31" transform={`translate(0 ${i*24})`} stroke="black" strokeWidth="11" fill="none"/>)}
      <text x="26" y="380" fontSize="20" letterSpacing="-1">View project</text>
      <path d="M210 381L229 362M212 362H229V379" fill="none" stroke="black" strokeWidth="3"/>
    </g>}
    {(index===1 || index===2) && <g>
      <text x="26" y="43" fontSize="14" fontWeight="bold">{slides[position][2].type} / {number}</text>
      <path d="M26 56H234M26 349H234" stroke="black"/>
      {index===1 ? <g>
        {range(18).map(i => <ellipse key={i} cx="130" cy="168" rx="95" ry="36"
          transform={`rotate(${i*10} 130 168)`} stroke="black" strokeWidth="2" fill="none"/>)}
        <text x="23" y="322" fontWeight="bold" fontSize="47" letterSpacing="-3.6">PROPHET</text>
      </g> : <g>
        {range(14).map(i => <circle key={i} cx={33+i*15} cy={144+52*Math.sin(i*.48)}
          r="7" stroke="black" strokeWidth="1.5" fill={`hsl(${195+i*15} 80% 42%)`}/>)}
        <text x="22" y="269" fontSize="75" fontWeight="bold" letterSpacing="-5">True</text>
        <text x="22" y="326" fontSize="65" fontWeight="bold" letterSpacing="-5">Colours</text>
      </g>}
      <text x="26" y="380" fontSize="20" letterSpacing="-1">View experience</text>
      <path d="M210 381L229 362M212 362H229V379" fill="none" stroke="black" strokeWidth="3"/>
    </g>}
    {index===7 && <g>
      <text x="26" y="43" fontSize="14" fontWeight="bold">University team project / {number}</text>
      <path d="M26 56H234M26 349H234" stroke="black"/>
      <g transform="translate(130 145)">
        <circle r="23"/>
        {[1,-1].map(x => <g key={x} transform={`scale(${x} 1)`}>
          <path d="M0 0L49 -36 94 -65M0 0L49 36 94 65" stroke="black" strokeWidth="9" fill="none"/>
          {[-36,36].map(y => <circle key={y} cx="49" cy={y} r="10"/>)}
        </g>)}
      </g>
      <text x="24" y="262" fontWeight="bold" fontSize="32" letterSpacing="-2">Reinforcement</text>
      <text x="24" y="307" fontWeight="bold" fontSize="39" letterSpacing="-2.5">Learning Ant</text>
      <text x="26" y="380" fontSize="20" letterSpacing="-1">View project</text>
      <path d="M210 381L229 362M212 362H229V379" fill="none" stroke="black" strokeWidth="3"/>
    </g>}
    {index===8 && <g>
      <text x="26" y="43" fontSize="14" fontWeight="bold">Education / {number}</text>
      <path d="M26 56H234M26 349H234" stroke="black"/>
      {range(11).map(x => range(9).map(y => {
        const key = x + '-' + y
        const cx = 30 + x*20, cy = 78 + y*15 + (x === 5 ? Math.sign(y-1)*6 : 0)
        if (x === 5 && y === 1) return (
          <path key={key} fill="black" fillRule="evenodd" transform={`translate(${cx} ${cy})`}
            d="M-10 -3Q-6 0 0 -2A5 5 0 1 1 8 -6L12 -5Q12 -3 8 -3L6 -2Q10 0 8 4Q6 8 0 8Q-10 8 -10 -3ZM6 -6a1 1 0 1 0-2 0a1 1 0 1 0 2 0"/>
        )
        return <circle key={key} cx={cx} cy={cy} r={Math.max(0,8-Math.abs(y-4-3*Math.cos(x*.62))*2.6)}/>
      }))}
      <text x="23" y="253" fontSize="39" fontWeight="bold" letterSpacing="-2.6">University of</text>
      <text x="20" y="331" fontSize="99" fontWeight="bold" letterSpacing="-7">Bath</text>
      <text x="26" y="380" fontSize="20" letterSpacing="-1">View education</text>
      <path d="M210 381L229 362M212 362H229V379" fill="none" stroke="black" strokeWidth="3"/>
    </g>}
    {index===3 && <g>
      <text x="26" y="43" fontSize="14" fontWeight="bold">Skills / {number}</text>
      <path d="M26 56H234M26 349H234" stroke="black"/>
      <path d="M86 96L39 140 86 184M148 82L112 198M174 96L221 140 174 184"
        fill="none" stroke="black" strokeWidth="18"/>
      <text x="22" y="256" fontSize="50" fontWeight="bold" letterSpacing="-3.5">Technical</text>
      <text x="21" y="331" fontSize="95" fontWeight="bold" letterSpacing="-7">Skills</text>
      <text x="26" y="380" fontSize="20" letterSpacing="-1">View skills</text>
      <path d="M210 381L229 362M212 362H229V379" fill="none" stroke="black" strokeWidth="3"/>
    </g>}
    {index===9 && <g transform="translate(0 416) rotate(-90)">
      {['ZERO TIME','PERFORM','MOTION'].map((t,i)=><text key={t} x={-170+i*70} y={83+i*89} fontSize="108" fontWeight="bold" letterSpacing="-8">{t}</text>)}
      <text x="17" y="242" fontSize="14">MODULE 001</text>
    </g>}
  </svg>
}


