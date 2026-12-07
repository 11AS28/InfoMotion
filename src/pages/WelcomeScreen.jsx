import { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { ArrowRight, ArrowUpRight, Trophy, Play, Terminal, Swords, Star, FileDown, Coins, Puzzle, Server, ShieldCheck, Database } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import '../pages_css/welcome.css';

// Noutăți: schimbă data și textele aici
const NEWS = {
  date: { iso: '2026-12-01', label: '1 decembrie 2026' },
  items: [
    { tag: 'Nou', text: 'C++ rulează acum direct în browser, prin WebAssembly, fără server.' },
    { tag: 'Problemă cunoscută', text: 'Recursivitatea infinită și accesul în afara unui vector nu sunt mereu semnalate ca erori.' },
  ],
};

const CREATORS = [
  { user: '11AS28', name: 'Fane' },
  { user: 'antidate723', name: 'emi' },
];

const FEATURES = [
  { Icon: Play, title: 'Algoritmi în mișcare', text: 'Animații pas cu pas: fiecare comparație și interschimbare, vizibilă pe ecran.' },
  { Icon: Terminal, title: 'Cod C++ și Python', text: 'Scrii, rulezi și testezi direct în browser, fără nimic de instalat.' },
  { Icon: Swords, title: 'Arena și gamificare', text: 'Quiz-uri, puncte, streak-uri, clasamente și Problema Zilei.' },
];

const STEPS = [
  { title: 'Vezi', text: 'Pornești animația și urmărești algoritmul pas cu pas.' },
  { title: 'Scrii', text: 'Îl implementezi în C++ sau Python și îl rulezi pe loc.' },
  { title: 'Verifici', text: 'Rezolvi quiz-ul lecției și primești puncte.' },
  { title: 'Concurezi', text: 'Intri în Arena, rezolvi Problema Zilei și urci în clasament.' },
];

const EXTRAS = [
  { Icon: FileDown, title: 'Cheat sheet-uri', text: 'Cod, logică și complexitate, de descărcat pentru recapitulare.' },
  { Icon: Coins, title: 'Marketplace', text: 'Monedele câștigate învățând deblochează avantaje și teme.' },
  { Icon: Puzzle, title: 'Extensie de browser', text: 'Vizualizezi algoritmii direct în browser.' },
];

const BACKEND = [
  { Icon: Server, title: 'WebAssembly', text: 'Compilatorul Clang rulează în browser și transformă codul C++ în WebAssembly.' },
  { Icon: ShieldCheck, title: 'Server de rezervă', text: 'Node.js și un container Docker fără acces la rețea, doar când este nevoie.' },
  { Icon: Database, title: 'Firebase și Vercel', text: 'Conturi și progres în Firebase, iar interfața React este publicată pe Vercel.' },
];

// Poziții fixe pentru stelele din fundal (procente), ca să nu se mute la re-randare
const STARS = Array.from({ length: 70 }, (_, i) => ({
  left: `${(i * 61.8) % 100}%`,
  top: `${(i * 37.7 + 3) % 100}%`,
  size: 1 + (i % 3),
  delay: `${(i % 11) * 0.4}s`,
}));

// Barele din fundal: un tablou sortat, ca la finalul unui Bubble Sort
const BARS = Array.from({ length: 32 }, (_, i) => i + 1);

function WelcomeScreen({ onContinue }) {
  const [leaving, setLeaving] = useState(false);
  usePageTitle('InfoMotion - Bine ai venit');

  const handleContinue = () => {
    setLeaving(true);
    setTimeout(onContinue, 350);
  };

  return (
    <main className={`wl-screen ${leaving ? 'wl-leaving' : ''}`}>
      <div className="wl-stars" aria-hidden="true">
        {STARS.map(({ left, top, size, delay }, i) => (
          <i key={i} style={{ left, top, width: size, height: size, animationDelay: delay }} />
        ))}
      </div>

      <div className="wl-skyline" aria-hidden="true">
        {BARS.map((n) => (
          <i key={n} style={{ height: `${(n / BARS.length) * 100}%`, animationDelay: `${n * 0.03}s` }} />
        ))}
      </div>

      <div className="wl-content">
        <header className="wl-hero">
          <div className="wl-brand">
            <img src="/logo-infomotion.svg?v=2" alt="" />
            InfoMotion<span>.</span>
          </div>
          <a className="wl-eyebrow" href="https://infoeducatie.ro" target="_blank" rel="noopener noreferrer">
            InfoEducație · Secțiunea Educație <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <h1 className="wl-place">
            <span className="wl-place-label">Locul</span>{' '}
            <span className="wl-place-number">4</span>
          </h1>
          <p className="wl-open">
            <Trophy size={18} aria-hidden="true" /> Am intrat în proba Open
          </p>
          <p className="wl-lead">
            InfoMotion a obținut locul 4 la secțiunea Educație din InfoEducație, una dintre cele mai mari și mai
            prestigioase competiții de software și web din România, și a intrat în proba Open.
          </p>
          <div className="wl-actions">
            <a className="wl-action" href="https://github.com/antidate723" target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> GitHub: @antidate723
            </a>
            <a className="wl-action" href="https://github.com/11AS28" target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> GitHub: @11AS28
            </a>
            <a className="wl-action" href="https://github.com/11AS28/InfoMotion" target="_blank" rel="noopener noreferrer">
              <Star size={18} aria-hidden="true" /> Dă-ne o stea pe GitHub
            </a>
          </div>
        </header>

        <aside className="wl-news" aria-labelledby="wl-news-title">
          <div className="wl-news-head">
            <h2 id="wl-news-title">Noutăți</h2>
            <time dateTime={NEWS.date.iso}>Actualizat: {NEWS.date.label}</time>
          </div>
          {NEWS.items.map(({ tag, text }) => (
            <div key={tag} className="wl-news-item">
              <strong>{tag}</strong>
              <p>{text}</p>
            </div>
          ))}
        </aside>

        <section aria-labelledby="wl-project-title">
          <h2 id="wl-project-title" className="wl-section-title">Ce este InfoMotion</h2>
          <p className="wl-about">
            Un laborator digital care transformă algoritmica din teorie seacă într-o experiență
            vizuală și competitivă. Un algoritm îl înțelegi cu adevărat când îl vezi mișcându-se.
          </p>
          <div className="wl-features">
            {FEATURES.map(({ Icon, title, text }) => (
              <article key={title} className="wl-feature">
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="wl-journey-title">
          <h2 id="wl-journey-title" className="wl-section-title">Cum înveți pe InfoMotion</h2>
          <ol className="wl-steps">
            {STEPS.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="wl-proud-title">
          <h2 id="wl-proud-title" className="wl-section-title">Cu ce ne mândrim</h2>
          <p className="wl-about">
            Suntem elevi și am construit platforma pe care ne-am dorit-o când învățam algoritmii:
            peste 20 de animații proprii, de la Bubble Sort și Quick Sort la Turnurile din Hanoi,
            și un compilator C++ care rulează direct în browser.
          </p>
          <div className="wl-features">
            {EXTRAS.map(({ Icon, title, text }) => (
              <article key={title} className="wl-feature">
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="wl-backend-title">
          <h2 id="wl-backend-title" className="wl-section-title">Ce se întâmplă în spate</h2>
          <p className="wl-about">
            Când apeși „Rulează”, codul tău C++ sau Python este executat chiar în browser. Serverul
            rămâne doar o rezervă pentru C++, dacă browserul nu poate porni compilatorul.
          </p>
          <div className="wl-features">
            {BACKEND.map(({ Icon, title, text }) => (
              <article key={title} className="wl-feature">
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="wl-startup-title">
          <h2 id="wl-startup-title" className="wl-section-title">De la proiect de elevi la start-up</h2>
          <p className="wl-about">
            Problema este simplă: algoritmii se predau adesea teoretic și greoi. InfoMotion îi face
            vizibili și îi pune într-un singur loc cu exercițiul și competiția.
          </p>
          <div className="wl-pitch">
            <article className="wl-feature">
              <h3>Pentru elevi</h3>
              <p>Gratuit, direct în browser: înțelegi un algoritm, îl scrii și te întreci cu colegii.</p>
            </article>
            <article className="wl-feature">
              <h3>Pentru profesori</h3>
              <p>Un material vizual de folosit la clasă și posibilitatea de a trimite propriile lecții.</p>
            </article>
          </div>
        </section>

        <section aria-labelledby="wl-creators-title">
          <h2 id="wl-creators-title" className="wl-section-title">Creatorii</h2>
          <div className="wl-creators">
            {CREATORS.map(({ user, name }) => (
              <a
                key={user}
                className="wl-card"
                href={`https://github.com/${user}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="wl-avatar">
                  <FaGithub aria-hidden="true" />
                  <img
                    src={`https://github.com/${user}.png?size=128`}
                    alt=""
                    onError={(e) => e.currentTarget.remove()}
                  />
                </div>
                <div className="wl-card-text">
                  <strong>{name}</strong>
                  <span>@{user}</span>
                </div>
                <ArrowUpRight className="wl-card-arrow" size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        <button type="button" className="wl-continue" onClick={handleContinue} disabled={leaving}>
          Continue to InfoMotion <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}

export default WelcomeScreen;
