import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays, ChevronDown, ChevronUp, MapPin, Music2, Pause, Play, Send, Sparkles, Volume2 } from 'lucide-react';
import { wedding } from './config';

const copy = {
  en: {
    blessing: '॥ श्री गणेशाय नमः ॥', invite: 'Together with our families,', welcome: 'we invite you to celebrate our wedding',
    date: 'The Date', reveal: 'Tap each card to reveal the date', countdown: 'The celebration begins',
    until: 'until the celebrations begin', story: 'A beautiful beginning', events: 'The celebrations',
    dress: 'Dress code', dressHint: 'A colour for each function, if you would like a hint.',
    haldi: 'Yellow and ivory, clothes you do not mind staining', mehndi: 'Greens and soft pinks',
    sangeet: 'Jewel tones and sparkle', wedding: 'Traditional Indian, in any colour you love',
    reception: 'Evening wear, sherwanis, suits, sarees and gowns', rsvp: 'Will you join us?',
    name: 'Your name', send: 'Send RSVP on WhatsApp', add: 'Add to calendar',
    closing: 'Your presence will make our celebration complete.', gallery: 'Little moments, forever memories',
    time: 'Time to be announced', location: 'Ashoknagar, Madhya Pradesh'
  },
  hi: {
    blessing: '॥ श्री गणेशाय नमः ॥', invite: 'अपने परिवारों के आशीर्वाद से,', welcome: 'हम आपको अपने विवाह समारोह में आमंत्रित करते हैं',
    date: 'शुभ तिथि', reveal: 'तिथि जानने के लिए हर कार्ड पर टैप करें', countdown: 'शुभ घड़ी का इंतज़ार',
    until: 'समारोह आरंभ होने तक', story: 'एक खूबसूरत शुरुआत', events: 'शुभ समारोह',
    dress: 'परिधान सुझाव', dressHint: 'हर रस्म के लिए एक खास रंग, यदि आप चाहें।',
    haldi: 'पीला और सफेद', mehndi: 'हरे और हल्के गुलाबी रंग',
    sangeet: 'गहरे रंग और चमक', wedding: 'पारंपरिक भारतीय परिधान',
    reception: 'शाम के परिधान, शेरवानी, सूट, साड़ी और गाउन', rsvp: 'क्या आप पधारेंगे?',
    name: 'आपका नाम', send: 'व्हाट्सऐप पर जवाब भेजें', add: 'कैलेंडर में जोड़ें',
    closing: 'आपकी उपस्थिति हमारे उत्सव को पूर्ण बनाएगी।', gallery: 'कुछ यादगार पल',
    time: 'समय शीघ्र बताया जाएगा', location: 'अशोकनगर, मध्य प्रदेश'
  }
};
const palette = {
  Haldi: ['#e8b82e', '#f7edcf', '#a5ad54'],
  Mehndi: ['#66805a', '#df9da5', '#ead9b9'],
  Sangeet: ['#66508d', '#a51e45', '#d1a94c'],
  Wedding: ['#9d2347', '#df8a25', '#f5e9d0'],
  Reception: ['#34445d', '#c7a64d', '#f3eee1']
};
const dateFor = (iso) => new Date(iso + 'T00:00:00+05:30');
function getCountdown(target) {
  const ms = Math.max(0, dateFor(target).getTime() - Date.now());
  return [Math.floor(ms / 86400000), Math.floor(ms / 3600000) % 24, Math.floor(ms / 60000) % 60, Math.floor(ms / 1000) % 60];
}
function calendarUrl(event) {
  const start = event.iso.replaceAll('-', '');
  const d = dateFor(event.iso); d.setDate(d.getDate() + 1);
  const end = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  const params = new URLSearchParams({ action: 'TEMPLATE', text: event.name + ' — Shivani & Abhishek', dates: start + '/' + end, details: 'Celebrate with Shivani and Abhishek in Ashoknagar.', location: wedding.address });
  return 'https://calendar.google.com/calendar/render?' + params.toString();
}
function Ornament({ small = false }) {
  return <div className={'ornament ' + (small ? 'ornament-small' : '')} aria-hidden="true"><span>❧</span><i>✥</i><span>❧</span></div>;
}
function DoorIntro({ onEnter }) {
  const [opening, setOpening] = useState(false);
  const enter = () => { if (opening) return; setOpening(true); window.setTimeout(onEnter, 1700); };
  return <button className={'door-intro ' + (opening ? 'is-opening' : '')} onClick={enter} aria-label="Open the wedding invitation">
    <div className="door-glow"/><div className="palace-frame"><div className="arch-inner"/><div className="door-leaf left"><span>ॐ</span><b>✥</b></div><div className="door-leaf right"><span>ॐ</span><b>✥</b></div><div className="door-center"><span>॥ श्री गणेशाय नमः ॥</span><strong>Shivani <i>&</i> Abhishek</strong><small>25 JANUARY 2027</small><em>Tap to open our invitation</em></div></div>
  </button>;
}
function App() {
  const [entered, setEntered] = useState(false);
  const [lang, setLang] = useState('en');
  const [counts, setCounts] = useState(() => Object.fromEntries(wedding.events.map(e => [e.name, 1])));
  const [guest, setGuest] = useState('');
  const [revealed, setRevealed] = useState([false, false, false]);
  const [photo, setPhoto] = useState('');
  const [now, setNow] = useState(Date.now());
  const [musicOn, setMusicOn] = useState(false);
  const t = copy[lang];
  useEffect(() => { const id = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(id); }, []);
  const timer = useMemo(() => getCountdown(wedding.events[0].iso), [now]);
  const totalGuests = Object.values(counts).reduce((a, b) => a + b, 0);
  const updateCount = (name, delta) => setCounts(old => ({ ...old, [name]: Math.max(0, Math.min(20, (old[name] || 0) + delta)) }));
  const sendRsvp = () => {
    if (!guest.trim()) { document.getElementById('guest-name')?.focus(); return; }
    const lines = wedding.events.map(e => e.name + ': ' + (counts[e.name] || 0) + ' guest(s)');
    const msg = 'Namaste! I am ' + guest.trim() + '. My RSVP for Shivani & Abhishek:\n' + lines.join('\n') + '\nTotal event entries: ' + totalGuests + '. Looking forward to celebrating with you!';
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  };
  return <>{!entered && <DoorIntro onEnter={() => setEntered(true)}/>}
    <div className={'site-shell ' + (entered ? 'site-entered' : '')}>
      <header className="topbar"><a className="monogram" href="#home">S<span>&</span>A<small>THE WEDDING CELEBRATION</small></a><nav><a href="#events">{t.events}</a><a href="#dress">{t.dress}</a><a href="#rsvp">RSVP</a></nav><div className="top-actions"><button className="language" onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}>{lang === 'en' ? 'हिंदी' : 'EN'}</button><button className="music-button" onClick={() => { setMusicOn(!musicOn); if (!wedding.youtubeVideoId) return; const player = window.__weddingPlayer; if (player) musicOn ? player.pauseVideo() : player.playVideo(); }} aria-label="Toggle wedding music">{musicOn ? <Pause/> : <Play/>}<span>{musicOn ? 'Pause' : 'Music'}</span></button></div></header>
      <main id="home">
        <section className="hero">
          <div className="hero-stars"/><div className="hero-arch"><div className="hero-arch-line"/></div>
          <p className="sanskrit-blessing">{t.blessing}</p><p className="eyebrow">{t.invite}</p>
          <div className="hero-monogram">S<span>&</span>A</div><h1><span>Shivani</span><i>&</i><span>Abhishek</span></h1>
          <Ornament/><p className="hero-subtitle">{t.welcome}</p><p className="hero-date">MONDAY, 25 JANUARY 2027</p><p className="hero-location"><MapPin size={15}/> {t.location}</p>
          <a href="#date-reveal" className="scroll-cue">SCROLL TO EXPLORE <ChevronDown size={15}/></a>
        </section>
        <section className="date-section" id="date-reveal"><p className="script-heading">{t.date}</p><Ornament/><p className="section-note">{t.reveal}</p>
          <div className="date-cards">{[{label:'DAY',value:'25'},{label:'MONTH',value:'JAN'},{label:'YEAR',value:'2027'}].map((item,i)=><button key={item.label} className={'date-card ' + (revealed[i] ? 'revealed' : '')} onClick={() => setRevealed(old => old.map((v,j) => j === i ? !v : v))}><span className="scratch-shine">✦</span><strong>{revealed[i] ? item.value : '✧'}</strong><small>{item.label}</small></button>)}</div>
          <p className="date-caption">A day to remember. A lifetime to cherish.</p>
        </section>
        <section className="countdown-section"><p className="script-heading">{t.countdown}</p><Ornament/><div className="countdown-grid">{timer.map((n,i)=><div className="count-unit" key={i}><strong>{String(n).padStart(2,'0')}</strong><small>{['DAYS','HOURS','MINUTES','SECONDS'][i]}</small></div>)}</div><p className="count-caption">{t.until} · Saturday, 23 January</p></section>
        <section className="invite-section"><div className="invite-card"><div className="invite-emblem">S<span>&</span>A</div><p>{t.invite}</p><h2>Shivani <i>with</i> Abhishek</h2><Ornament small/><p className="invite-detail">Monday, 25 January 2027</p><p className="invite-place">{t.location}</p></div></section>
        <section className="events-section" id="events"><p className="script-heading">{t.events}</p><Ornament/><p className="section-note">Four days of rituals, music, blessings and togetherness.</p>
          <div className="event-timeline">{wedding.events.map((event,i)=><article className="timeline-event" key={event.name}><div className="event-art"><span>{['☼','❀','✧','❁','✥'][i]}</span></div><div className="event-copy"><small>{event.weekday} · {event.dateLabel}</small><h3>{event.name}</h3><p>{event.note}</p><a href={calendarUrl(event)} target="_blank" rel="noreferrer">{t.add} ↗</a></div></article>)}</div>
        </section>
        <section className="dress-section" id="dress"><p className="script-heading">{t.dress}</p><Ornament/><p className="section-note">{t.dressHint}</p><div className="dress-list">{wedding.events.map(event=><div className="dress-row" key={event.name}><div><h3>{event.name} <span>{event.hindi}</span></h3><p>{t[event.dressKey]}</p></div><div className="swatches">{(palette[event.name] || []).map(color=><i key={color} style={{backgroundColor:color}}/>)}</div></div>)}</div></section>
        <section className="gallery-section" id="gallery"><p className="script-heading">{t.gallery}</p><Ornament/><div className="gallery-grid">{wedding.gallery.map((src,i)=><button key={src} onClick={() => setPhoto(src)} aria-label={'Open gallery image ' + (i+1)}><img src={src} alt={'Wedding celebration inspiration ' + (i+1)} loading="lazy"/></button>)}</div></section>
        <section className="rsvp-section" id="rsvp"><p className="script-heading">{t.rsvp}</p><Ornament/><label className="guest-label" htmlFor="guest-name">{t.name.toUpperCase()}</label><input id="guest-name" value={guest} onChange={e=>setGuest(e.target.value)} placeholder="e.g. Shreya Sharma" maxLength={70}/>
          <div className="rsvp-events">{wedding.events.map(event=><div className="rsvp-row" key={event.name}><div><strong>{event.name}</strong><small>{event.weekday}, {event.dateLabel}</small></div><div className="stepper"><button onClick={()=>updateCount(event.name,-1)} aria-label={'Remove guest for '+event.name}><ChevronDown/></button><span>{counts[event.name]}</span><button onClick={()=>updateCount(event.name,1)} aria-label={'Add guest for '+event.name}><ChevronUp/></button></div></div>)}</div>
          <button className="whatsapp-button" onClick={sendRsvp}><Send size={16}/>{t.send}</button><p className="privacy-note">This opens WhatsApp with your reply written out. Nothing is sent until you press send.</p>
        </section>
        <footer className="closing"><Ornament/><p>{t.closing}</p><h2>Shivani <i>&</i> Abhishek</h2><div className="footer-seal">S<span>&</span>A<small>25 · 01 · 2027</small></div><p className="footer-blessing">॥ शुभमस्तु सर्वदा ॥</p></footer>
      </main>
    </div>
    {photo && <div className="photo-modal" onClick={()=>setPhoto('')}><button aria-label="Close image">×</button><img src={photo} alt="Expanded wedding gallery"/></div>}
    {wedding.youtubeVideoId && <div className="youtube-hidden" id="yt-music"/>}
  </>;
}
export default App;
