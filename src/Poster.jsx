const [reme, music] = [
  {
    "type": "Solo Project",
    "subtitle": "Full-Stack Web Application",
    "points": [
      "Built a responsive full-stack web application using TypeScript, Go, and MongoDB, integrating multiple public REST APIs.",
      "Implemented secure user authentication featuring password hashing, two-factor authentication (2FA), and role-based access control.",
      "Designed a shared, spreadsheet-style interface for comparing group ratings across media.",
      "Containerized the application stack using Docker to streamline environment configuration and deployment.",
      "Integrated third-party APIs with efficient data transformation and caching layers for enhanced performance.",
      "Designed document-oriented database schemas in MongoDB to manage application state and user activity logs."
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
      "Developed a real-time system using Fitbit heart-rate (BPM) data and AI-based facial emotion detection.",
      "Integrated the Spotify API to recommend music based on physiological and emotional states.",
      "Built in PHP with adaptive visualisations that dynamically respond to changes in heart rate and mood."
    ],
    "links": [
      [
        "Devpost",
        "https://devpost.com/software/ai-emotion-eq"
      ]
    ]
  }
]

﻿export const slides = [
  ['Faraz Khalid','#fff'], ['ReMe','#e4e7ce',reme], ['Emotion-Aware Music Recommendation','#ff542b',music],
  ['Network','#b5dd00'], ['Curve','#ffe713'], ['Stretch','#f59be2'],
  ['Statement','#97bafa'], ['Signal','#ed131c'], ['Digital','#af93f8'], ['Motion','#63ed90'],
]

const range = n => Array.from({length:n},(_,i)=>i)
const network = ['NETWORK','MEMORY','SIGNAL','VECTOR','SERVER','PROTOCOL','INDEX','SYSTEM','DATABASE','SYNTAX','RUNTIME','CACHE','MATRIX']
const words = ['01 / Tools for creating ↗','02 / Systems for thinking','03 / Digital objects ◆','04 / Software as a medium','05 / Independent research']
const title = ['*DIGITAL*','CULTURE®','[INTERFACE]','01→SYSTEM','■08 NETWORK■','(+SIGNALS)','03⇄STATIC']

export function Poster({index}) {
  return <svg viewBox="0 0 260 416" fontFamily="Arial, sans-serif" fill="#070706">
    {index===1 && <g>
      <text x="26" y="43" fontSize="14" fontWeight="bold">Solo Project / 001</text>
      <path d="M26 56H234M26 349H234" stroke="black"/>
      {range(4).map(i=><text key={i} x="126" y={123+i*71} textAnchor="middle"
        fontSize="96" letterSpacing="-8" fontWeight="bold" stroke="black" strokeWidth="1.4"
        fill={i===1?'black':'none'}>ReMe</text>)}
      <text x="26" y="380" fontSize="20" letterSpacing="-1">View project</text>
      <path d="M210 381L229 362M212 362H229V379" fill="none" stroke="black" strokeWidth="3"/>
    </g>}
    {index===2 && <g>
      <text x="26" y="43" fontSize="14" fontWeight="bold">Hackathon Project / 002</text>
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
    {index===3 && <g transform="translate(20 369) rotate(-90)">
      {network.map((word,i)=><text key={word} y={i*21} x={Math.sin(i*.7)*42} fontSize="26" letterSpacing="-1.4">{word} →</text>)}
    </g>}
    {index===4 && range(3).map(i=><g key={i}>
      <defs><path id={'arc'+i} d={`M-80 ${310+i*38} Q${90+i*38} ${310+i*38} ${90+i*38} 135 V-100`}/></defs>
      <text fontSize="30" fontWeight="bold" letterSpacing="-1"><textPath href={'#arc'+i}>Type 02 ■ Studio ↗ 2026 ⊙ — FM Radio → Sound</textPath></text>
    </g>)}
    {index===5 && <g transform="translate(0 416) rotate(-90)">
      {[...'TYPOGRAPHY'].map((letter,i)=><g key={i} transform={`translate(${15+90*Math.sin(i*.36)} ${22+i*24})`}>
        <text fontSize="21">15</text><path d="M25 -7H260" stroke="black"/><text x="264" fontSize="21">{letter}</text>
      </g>)}
    </g>}
    {index===6 && <g transform="translate(35 399) rotate(-90)">
      {words.map((word,i)=><text key={word} y={i*33} fontSize="32" fontWeight="bold" letterSpacing="-1.6">{word}</text>)}
      <path d="M0 180H390M117 -20V210" stroke="black" opacity=".3"/>
    </g>}
    {index===7 && <g>
      {range(11).map(x=>range(9).map(y=><g key={x+'-'+y}>
        {[0,416].map(edge=><circle key={edge} cx={30+x*20} cy={edge+(edge?-1:1)*y*16} r={Math.max(0,9-Math.abs(y-4-3*Math.cos(x*.62))*2.6)}/>)}
      </g>))}
      {['CODE          /  007','STEREO      FM','SERIES      1985','INDEX       N°198'].map((t,i)=><text key={t} fontSize="14" x="66" y={175+i*24} style={{whiteSpace:'pre'}}>{t}</text>)}
    </g>}
    {index===8 && title.map((line,i)=><text key={line} textAnchor="middle" x="130" y={131+29*i} fontSize="29" letterSpacing="-1.6" fontWeight="bold">{line}</text>)}
    {index===9 && <g transform="translate(0 416) rotate(-90)">
      {['ZERO TIME','PERFORM','MOTION'].map((t,i)=><text key={t} x={-170+i*70} y={83+i*89} fontSize="108" fontWeight="bold" letterSpacing="-8">{t}</text>)}
      <text x="17" y="242" fontSize="14">MODULE 001</text>
    </g>}
  </svg>
}
