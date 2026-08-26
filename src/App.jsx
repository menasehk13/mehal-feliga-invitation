import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  CarTaxiFront as Taxi,
  Clock3,
  Copy,
  ExternalLink,
  Footprints,
  LocateFixed,
  MapPin,
  Navigation,
  Route,
  Share2,
  X,
} from 'lucide-react'

const VENUE = {
  name: 'የኮሜርስ ምሩቃን ማኅበር',
  area: 'ጋዜቦ አደባባይ',
  lat: 8.99835,
  lng: 38.7684881,
}

const routes = [
  {
    id: 'ayertena',
    name: 'አየር ጤና',
    english: 'Ayer Tena',
    origin: 'Ayer Tena, Addis Ababa',
    color: '#e3ff68',
    path: 'M76 83 C142 102 148 176 218 195 S316 194 389 244',
    time: '55–80 ደቂቃ',
    summary: 'በሜክሲኮ በኩል፤ ከኬኬር ሕንፃ በስተጀርባ “ጋዜቦ” ታክሲ ይያዙ',
    steps: [
      ['taxi', '“ሜክሲኮ” የሚል ታክሲ ይያዙ', 'ከአየር ጤና ዋናው የታክሲ መያዣ፤ ቶር ኃይሎችን አልፎ ይሄዳል።'],
      ['walk', 'ሜክሲኮ ላይ ወርደው ከኬኬር ሕንፃ በስተጀርባ ወዳለው መያዣ ይሂዱ', 'የ“ጋዜቦ” ታክሲዎች ከዚያ ይነሳሉ።'],
      ['taxi', '“ጋዜቦ” የሚል ታክሲ ይያዙ', 'ለረዳቱ “ጋዜቦ አደባባይ አውርደኝ” ይበሉ።'],
    ],
  },
  {
    id: 'bole',
    name: 'ቦሌ',
    english: 'Bole',
    origin: 'Bole Medhanialem, Addis Ababa',
    color: '#ffb652',
    path: 'M400 92 C360 104 367 164 331 186 S354 229 389 244',
    time: '20–35 ደቂቃ',
    summary: 'ደምበል ላይ ይውረዱ፤ በቀኝ በኩል ካለው መያዣ “ጋዜቦ” ታክሲ ይያዙ',
    steps: [
      ['taxi', 'ከቦሌ ታክሲ ይዘው ደምበል ላይ ይውረዱ', 'ከቦሌ መድኃኔዓለም ወይም ከቦሌ ዋናው መንገድ ይነሱ።'],
      ['walk', 'በደምበል ከወረዱ በኋላ ወደ ቀኝ በኩል ይሂዱ', 'የታክሲ መያዣው በቀኝ በኩል ይገኛል።'],
      ['taxi', '“ጋዜቦ” የሚል ታክሲ ይያዙ', 'ለረዳቱ “ጋዜቦ አደባባይ አውርደኝ” ይበሉ።'],
    ],
  },
  {
    id: 'piassa',
    name: 'ፒያሳ',
    english: 'Piassa',
    origin: 'Piassa, Addis Ababa',
    color: '#ff7c73',
    path: 'M169 61 C199 104 232 123 247 161 S328 230 389 244',
    time: '30–50 ደቂቃ',
    summary: 'ደምበል ላይ ይውረዱ፤ በቀኝ በኩል ካለው መያዣ “ጋዜቦ” ታክሲ ይያዙ',
    steps: [
      ['taxi', 'ከፒያሳ ታክሲ ይዘው ደምበል ላይ ይውረዱ', 'ከፒያሳ አራዳ የታክሲ መያዣ ይነሱ።'],
      ['walk', 'በደምበል ከወረዱ በኋላ ወደ ቀኝ በኩል ይሂዱ', 'የታክሲ መያዣው በቀኝ በኩል ይገኛል።'],
      ['taxi', '“ጋዜቦ” የሚል ታክሲ ይያዙ', 'ለረዳቱ “ጋዜቦ አደባባይ አውርደኝ” ይበሉ።'],
    ],
  },
  {
    id: 'megenagna',
    name: 'መገናኛ',
    english: 'Megenagna',
    origin: 'Megenagna, Addis Ababa',
    color: '#64e3be',
    path: 'M400 155 C360 156 330 171 325 196 S359 233 389 244',
    time: '25–45 ደቂቃ',
    summary: 'ደምበል ላይ ይውረዱ፤ በቀኝ በኩል ካለው መያዣ “ጋዜቦ” ታክሲ ይያዙ',
    steps: [
      ['taxi', 'ከመገናኛ ታክሲ ይዘው ደምበል ላይ ይውረዱ', 'ከመገናኛ ዋናው የታክሲ መያዣ ይነሱ።'],
      ['walk', 'በደምበል ከወረዱ በኋላ ወደ ቀኝ በኩል ይሂዱ', 'የታክሲ መያዣው በቀኝ በኩል ይገኛል።'],
      ['taxi', '“ጋዜቦ” የሚል ታክሲ ይያዙ', 'ለረዳቱ “ጋዜቦ አደባባይ አውርደኝ” ይበሉ።'],
    ],
  },
  {
    id: 'cmc',
    name: 'ሲኤምሲ',
    english: 'CMC',
    origin: 'CMC, Addis Ababa',
    color: '#83b9ff',
    path: 'M455 91 C415 110 421 153 381 170 S346 219 389 244',
    time: '45–70 ደቂቃ',
    summary: 'በመገናኛ ቅያሪ',
    steps: [
      ['taxi', '“መገናኛ” የሚል ሰማያዊ ታክሲ ይያዙ', 'ከሲኤምሲ ዋናው የታክሲ መያዣ ይነሱ።'],
      ['taxi', 'መገናኛ ላይ “ሜክሲኮ/መስቀል አደባባይ” ይቀይሩ', 'በኡራኤል የሚያልፈውን መኪና ይምረጡ።'],
      ['walk', 'ጋዜቦ አደባባይ ላይ ይውረዱ', 'ወደ ኮሜርስ ምሩቃን ማኅበር ፒን ይሂዱ።'],
    ],
  },
  {
    id: 'saris',
    name: 'ሳሪስ + ቃሊቲ',
    english: 'Saris + Kaliti',
    origin: 'Saris, Addis Ababa',
    color: '#ff8ebe',
    path: 'M423 311 C408 294 407 272 389 244',
    time: '20–35 ደቂቃ',
    summary: 'በጎተራ በኩል፤ አጎና ሲኒማ ላይ ታክሲ ይቀይሩ',
    steps: [
      ['taxi', 'ከሳሪስ ወይም ከቃሊቲ “ጎተራ” የሚል ታክሲ ይያዙ', 'አጎና ሲኒማ ላይ ይውረዱ።'],
      ['taxi', 'ከአጎና ሲኒማ “ደንበል” የሚል ታክሲ ይያዙ', 'ለረዳቱ “ጋዜቦ አደባባይ አውርደኝ” ይበሉ።'],
      ['taxi', 'ጋዜቦ አደባባይ ላይ ይውረዱ', 'የተቀረው መንገድ አጭር የእግር ጉዞ ነው።'],
    ],
  },
]

const landmarks = [
  { x: 212, y: 185, label: 'ሜክሲኮ' },
  { x: 286, y: 150, label: 'መስቀል አደባባይ' },
  { x: 349, y: 178, label: 'ወሎ ሰፈር' },
  { x: 389, y: 244, label: 'መድረሻ' },
]

const routeLandmarks = {
  ayertena: [
    { x: 76, y: 83, label: 'አየር ጤና' },
    { x: 218, y: 195, label: 'ሜክሲኮ' },
    { x: 310, y: 205, label: 'ኬኬር ሕንፃ' },
    { x: 389, y: 244, label: 'መድረሻ' },
  ],
  bole: [
    { x: 400, y: 92, label: 'ቦሌ' },
    { x: 362, y: 150, label: 'ደምበል' },
    { x: 350, y: 211, label: 'መያዣ' },
    { x: 389, y: 244, label: 'መድረሻ' },
  ],
  piassa: [
    { x: 169, y: 61, label: 'ፒያሳ' },
    { x: 276, y: 172, label: 'ደምበል' },
    { x: 350, y: 216, label: 'መያዣ' },
    { x: 389, y: 244, label: 'መድረሻ' },
  ],
  megenagna: [
    { x: 400, y: 155, label: 'መገናኛ' },
    { x: 344, y: 181, label: 'ደምበል' },
    { x: 350, y: 216, label: 'መያዣ' },
    { x: 389, y: 244, label: 'መድረሻ' },
  ],
  saris: [
    { x: 423, y: 311, label: 'ሳሪስ + ቃሊቲ' },
    { x: 406, y: 285, label: 'ጎተራ' },
    { x: 399, y: 266, label: 'አጎና ሲኒማ' },
    { x: 389, y: 244, label: 'መድረሻ' },
  ],
}

function TaxiIcon() {
  return (
    <g className="map-taxi" aria-hidden="true">
      <ellipse cx="0" cy="10" rx="20" ry="6" fill="rgba(0,0,0,.28)" />
      <path d="M-20 2h40v12h-40z" rx="4" fill="#e7f5ff" />
      <path d="M-12 2l6-10H9l9 10z" fill="#f5fbff" />
      <path d="M-7 0l4-6h9l6 6z" fill="#8ed1ee" />
      <path d="M-20 7h40v5h-40z" fill="#2d8ac0" />
      <circle cx="-12" cy="14" r="4" fill="#132824" />
      <circle cx="13" cy="14" r="4" fill="#132824" />
      <rect x="-5" y="-12" width="10" height="4" rx="2" fill="#f4d35e" />
    </g>
  )
}

function MiniMap({ route }) {
  return (
    <div className="map-shell" style={{ '--route': route.color }}>
      <div className="map-topline">
        <span><Route size={17} /> የመንገድ ካርታ</span>
        <span className="live-pill"><span /> ካርታው ዝግጁ ነው</span>
      </div>
      <svg className="city-map" viewBox="0 0 500 360" role="img" aria-label={`ከ${route.name} ወደ ጋዜቦ አደባባይ የመንገድ ካርታ`}>
        <defs>
          <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#315046" strokeWidth=".6" opacity=".35" />
          </pattern>
          <filter id="glow">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <rect width="500" height="360" rx="28" fill="url(#grid)" />
        <g className="city-blocks">
          <path d="M25 42l94-20 45 66-78 37zM188 18h97l30 68-108 25zM332 28l132 20-31 74-99-8zM23 156l96-20 48 74-118 39zM193 125l101-24 30 94-112 28zM346 129l116 18-15 71-101-5zM38 278l130-51 41 100-137 18zM218 241l93-28 28 117-111 6zM360 231l106 15-16 87-93-8z" />
        </g>
        <g className="roads">
          <path d="M25 258C116 220 150 178 207 180s114 58 260 66" />
          <path d="M63 30c49 65 83 104 91 178s32 115 56 140" />
          <path d="M280 10c-8 79 15 119 45 152s32 91 45 186" />
          <path d="M465 63c-67 33-99 61-117 111s-65 72-128 89" />
          <path d="M18 126c91-6 144 17 208 55s128 25 255-4" />
        </g>
        {(routeLandmarks[route.id] || landmarks).map((spot) => (
          <g key={spot.label} className="landmark" transform={`translate(${spot.x} ${spot.y})`}>
            <circle r="3" />
            <text x="7" y="-7">{spot.label}</text>
          </g>
        ))}
        <path key={`halo-${route.id}`} d={route.path} className="route-halo" />
        <path key={route.id} id={`route-${route.id}`} d={route.path} className="active-route" />
        <g key={`taxi-${route.id}`}>
          <TaxiIcon />
          <animateMotion dur="5.6s" repeatCount="indefinite" rotate="auto" path={route.path} />
        </g>
        <g transform="translate(389 244)" className="venue-pin" filter="url(#glow)">
          <circle r="26" className="pin-pulse" />
          <path d="M0-21c-10 0-18 8-18 18 0 14 18 32 18 32S18 11 18-3c0-10-8-18-18-18Z" />
          <circle cy="-3" r="6" fill="#0f211b" />
        </g>
        <g className="origin-dot">
          <circle cx={route.id === 'saris' ? 423 : route.id === 'cmc' ? 455 : route.id === 'bole' ? 400 : route.id === 'megenagna' ? 400 : route.id === 'piassa' ? 169 : 76} cy={route.id === 'saris' ? 311 : route.id === 'cmc' ? 91 : route.id === 'bole' ? 92 : route.id === 'megenagna' ? 155 : route.id === 'piassa' ? 61 : 83} r="7" />
        </g>
      </svg>
      <div className="map-caption">
        <span><strong>{route.name}</strong><small>መነሻ</small></span>
        <ArrowRight size={20} />
        <span><strong>ጋዜቦ አደባባይ</strong><small>መድረሻ</small></span>
      </div>
    </div>
  )
}

function QRModal({ onClose }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    QRCode.toCanvas(canvasRef.current, window.location.href, {
      width: 232,
      margin: 1,
      color: { dark: '#10251e', light: '#fffdf4' },
      errorCorrectionLevel: 'H',
    })
  }, [])

  useEffect(() => {
    const close = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={onClose} role="presentation">
      <section className="qr-modal" onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="qr-title">
        <button className="icon-button close-button" onClick={onClose} aria-label="ዝጋ"><X /></button>
        <div className="modal-icon"><Share2 /></div>
        <h2 id="qr-title">መንገዱን ያጋሩ</h2>
        <p>እንግዶች ይህንን ኮድ በስልካቸው በመቃኘት የመንገድ መመሪያውን መክፈት ይችላሉ።</p>
        <div className="qr-frame"><canvas ref={canvasRef} /></div>
        <button className="primary-button full" onClick={async () => {
          if (navigator.share) await navigator.share({ title: 'መሀል ፍለጋ', text: 'የመጽሐፍ ምረቃ ቦታ መምሪያ', url: window.location.href })
          else await navigator.clipboard.writeText(window.location.href)
        }}><Share2 size={19} /> አገናኙን ያጋሩ</button>
      </section>
    </div>
  )
}

function App() {
  const [activeId, setActiveId] = useState('bole')
  const [copied, setCopied] = useState(false)
  const [showQR, setShowQR] = useState(false)
  const route = routes.find((item) => item.id === activeId)

  const selectedDirections = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(route.origin)}&destination=${VENUE.lat},${VENUE.lng}&travelmode=driving`
  const currentDirections = `https://www.google.com/maps/dir/?api=1&destination=${VENUE.lat},${VENUE.lng}&travelmode=driving`
  const placeLink = `https://www.google.com/maps/search/?api=1&query=${VENUE.lat},${VENUE.lng}`

  const copyVenue = async () => {
    await navigator.clipboard.writeText(`${VENUE.name}, ${VENUE.area}\n${placeLink}`)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <main>
      <nav className="topbar" aria-label="ዋና መምሪያ">
        <a className="brand" href="#top" aria-label="መሀል ፍለጋ መነሻ">
          <span className="brand-mark"><BookOpen /></span>
          <span>መሀል ፍለጋ</span>
        </a>
        <button className="share-nav" onClick={() => setShowQR(true)}><Share2 size={18} /><span>ያጋሩ</span></button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />
        <div className="hero-copy">
          <div className="eyebrow">የመጽሐፍ ምረቃ ግብዣ</div>
          <h1><span>መሀል</span> ፍለጋ</h1>
          <p className="byline">በ <strong>አለባቸው አንገሎ</strong></p>
          <p className="hero-intro">ወደ ዝግጅቱ ሲመጡ መንገድ እንዳይጠፋብዎት — መነሻዎን ይምረጡ፣ የታክሲ መስመሩን ይከተሉ፣ በቀላሉ ይድረሱ።</p>
          <div className="hero-actions">
            <a className="primary-button" href="#directions"><Navigation size={20} /> መንገዱን ይመልከቱ</a>
            <a className="ghost-button" href={placeLink} target="_blank" rel="noreferrer"><MapPin size={19} /> ቦታውን ይክፈቱ</a>
          </div>
          <div className="scroll-cue"><ArrowDown size={17} /> ወደ መንገድ መመሪያው</div>
        </div>

        <div className="book-stage" aria-label="የመሀል ፍለጋ መጽሐፍ የፊት ሽፋን">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="book-shadow" />
          <div className="book-3d">
            <div className="book-pages" />
            <div className="book-spine" />
            <div className="book-cover">
              <img src="/mehal-feliga-cover.jpg" alt="የመሀል ፍለጋ መጽሐፍ የፊት ሽፋን" width="920" height="1280" fetchPriority="high" />
              <div className="cover-shine" />
            </div>
          </div>
          <div className="floating-card venue-float"><MapPin size={20} /><span><small>መድረሻ</small>ጋዜቦ አደባባይ</span></div>
        </div>
      </section>

      <section className="venue-strip" aria-label="የዝግጅቱ ቦታ">
        <div className="venue-icon"><MapPin /></div>
        <div><small>የዝግጅቱ ቦታ</small><strong>{VENUE.name}</strong><span>{VENUE.area}, አዲስ አበባ</span></div>
        <a href={placeLink} target="_blank" rel="noreferrer">Google Maps <ExternalLink size={16} /></a>
      </section>

      <section className="directions-section" id="directions">
        <div className="section-heading">
          <div className="eyebrow"><LocateFixed size={16} /> ከየት ይነሳሉ?</div>
          <h2>መነሻዎን <span>ይምረጡ</span></h2>
          <p>ለስድስቱ መነሻ ቦታዎች ቀላል የታክሲ ቅያሪ መመሪያና የቀጥታ ካርታ ቀርቧል።</p>
        </div>

        <div className="origin-board" style={{ '--active-route': route.color }}>
          <div className="origin-board-header">
            <div>
              <span>የመነሻ ቦታ</span>
              <strong>{route.name} <small>{route.english}</small></strong>
            </div>
            <div className="board-time"><Clock3 size={16} /><span>ግምታዊ ጊዜ</span><strong>{route.time}</strong></div>
          </div>
          <div className="origin-track" aria-label="መነሻ ቦታዎች">
            {routes.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={activeId === item.id}
                className={activeId === item.id ? 'origin-choice active' : 'origin-choice'}
                onClick={() => setActiveId(item.id)}
                style={{ '--route': item.color }}
              >
                <span className="station-index">{String(index + 1).padStart(2, '0')}</span>
                <i className="station-dot" aria-hidden="true" />
                <strong>{item.name}</strong>
                <small>{item.english}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="route-layout">
          <MiniMap route={route} />
          <article className="route-card">
            <div className="route-title-row">
              <div className="route-badge" style={{ '--route': route.color }}><Taxi /></div>
              <div><small>የተመረጠው መነሻ</small><h3>{route.name} <span>{route.english}</span></h3></div>
              <div className="time-chip"><Clock3 size={16} /> {route.time}</div>
            </div>
            <p className="route-summary">{route.summary}</p>
            <ol className="steps-list">
              {route.steps.map(([type, title, detail], index) => (
                <li key={title}>
                  <div className={`step-icon ${type}`}>{type === 'taxi' ? <Taxi /> : <Footprints />}</div>
                  <div><span>ደረጃ {index + 1}</span><strong>{title}</strong><p>{detail}</p></div>
                </li>
              ))}
            </ol>
            <a className="primary-button full map-action" href={selectedDirections} target="_blank" rel="noreferrer"><Navigation size={20} /> ከ{route.name} Google Maps ክፈት <ExternalLink size={16} /></a>
          </article>
        </div>
        <p className="route-note">የታክሲ መስመርና የጉዞ ጊዜ በትራፊክ ምክንያት ሊቀየር ይችላል። ሲሳፈሩ ለረዳቱ “ጋዜቦ አደባባይ” ይበሉ፤ ቀጥታ አቅጣጫውን በGoogle Maps ያረጋግጡ።</p>
      </section>

      <section className="arrive-section">
        <div className="arrive-copy">
          <div className="eyebrow"><MapPin size={16} /> ትክክለኛው መድረሻ</div>
          <h2>ከያሉበት ቦታ<br /><span>በቀጥታ ይምጡ</span></h2>
          <p>Google Maps ያሉበትን ቦታ ተጠቅሞ አሁን ያለውን የትራፊክ ሁኔታ ጨምሮ መንገድ ያሳያል።</p>
          <a className="primary-button" href={currentDirections} target="_blank" rel="noreferrer"><LocateFixed size={20} /> ከአሁኑ ቦታዎ አቅጣጫውን ይክፈቱ</a>
        </div>
        <div className="venue-card">
          <div className="venue-pin-large"><MapPin /></div>
          <span className="venue-label">መድረሻ</span>
          <h3>{VENUE.name}</h3>
          <p>{VENUE.area}, አዲስ አበባ</p>
          <div className="coordinates"><span>{VENUE.lat.toFixed(5)}</span><i /> <span>{VENUE.lng.toFixed(5)}</span></div>
          <div className="venue-actions">
            <button onClick={copyVenue}>{copied ? <Check /> : <Copy />} {copied ? 'ተቀድቷል' : 'ቦታውን ቅዳ'}</button>
            <button onClick={() => setShowQR(true)}><Share2 /> ያጋሩ</button>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-brand"><span className="brand-mark"><BookOpen /></span><div><strong>መሀል ፍለጋ</strong><small>በአለባቸው አንገሎ</small></div></div>
        <p>መንገዱ ወደ መጽሐፉ ይወስዳል።</p>
        <button onClick={() => setShowQR(true)}><Share2 size={17} /> ግብዣውን ያጋሩ</button>
      </footer>

      {showQR && <QRModal onClose={() => setShowQR(false)} />}
    </main>
  )
}

export default App
