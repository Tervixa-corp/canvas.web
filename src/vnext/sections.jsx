import React, { useEffect, useMemo, useRef, useState } from 'react';
import { humanPlans, money } from '../plans';
import { priceDemos } from '../../shared/price-demos.js';
import './sections.css';

const Arrow = () => <span aria-hidden="true">↗</span>;

const WORDS = 'Every website here began as a sentence, not a template.'.split(' ');

export function StudioStatement() {
  return (
    <section className="vstate vwrap" data-scene="statement" aria-labelledby="vstate-title">
      <div className="vstate-aside">
        <p className="v-index">01 / The studio</p>
        <div className="vstate-mark" aria-hidden="true">
          <span>c.</span>
          <i />
          <i />
          <i />
        </div>
        <p className="vmono">
          One person.
          <br />
          Considered work.
        </p>
      </div>
      <div className="vstate-main">
        <h2 id="vstate-title" className="vstate-words" aria-label={WORDS.join(' ')}>
          {WORDS.map((word, i) => (
            <span key={word + i} className="vword" style={{ '--n': i, '--total': WORDS.length - 1 }} aria-hidden="true">
              {word}{' '}
            </span>
          ))}
        </h2>
        <div className="vstate-foot" data-rise>
          <p>
            I’m Hritvik — designer, developer and the person answering your messages. Canvas keeps the team small on purpose: the person who plans your website is the person who
            builds it, launches it and looks after it.
          </p>
          <a className="vlink" href="#/how">
            Meet the process <Arrow />
          </a>
        </div>
      </div>
      <div className="vstate-rule" aria-hidden="true" />
    </section>
  );
}

const SERVICES = [
  {
    no: '01',
    title: 'A character of its own',
    copy: 'Business websites, portfolios and catalogues, designed around the way you talk about your work — not a theme with your logo dropped in.',
    tags: ['Art direction', 'Typography', 'Identity'],
    art: 'type',
  },
  {
    no: '02',
    title: 'Beauty with a purpose',
    copy: 'Catalogue filtering, bookings, accounts and payment flows where your agreed scope calls for them. Motion that explains, never decorates for its own sake.',
    tags: ['Front end', 'Connected features', 'Motion'],
    art: 'circuit',
  },
  {
    no: '03',
    title: 'A person in your corner',
    copy: 'One conversation, private project demos and included care after launch. When something needs fixing, you message the person who built it.',
    tags: ['Conversation', 'Launch', 'Care'],
    art: 'thread',
  },
];

function ServiceArt({ kind }) {
  if (kind === 'type')
    return (
      <svg viewBox="0 0 320 150" fill="none" aria-hidden="true" className="vart vart-type">
        <text x="12" y="112" fontSize="118" letterSpacing="-8" className="vart-glyph">
          Aa
        </text>
        <text x="200" y="46" fontSize="13" className="vart-label">
          Display / 96
        </text>
        <text x="200" y="70" fontSize="13" className="vart-label">
          Text / 17
        </text>
        <line x1="200" y1="86" x2="304" y2="86" className="vart-line" />
        <line x1="200" y1="112" x2="270" y2="112" className="vart-line" />
        <circle cx="306" cy="112" r="9" className="vart-ring" />
      </svg>
    );
  if (kind === 'circuit')
    return (
      <svg viewBox="0 0 320 150" fill="none" aria-hidden="true" className="vart vart-circuit">
        <path d="M30 75h58q14 0 14-14V34q0-14 14-14h74q14 0 14 14v27q0 14 14 14h48" className="vart-path" />
        <path d="M116 75q14 0 14 14v24q0 14 14 14h52q14 0 14-14V89" className="vart-path" />
        <circle cx="30" cy="75" r="6" className="vart-node" />
        <rect x="270" y="61" width="28" height="28" rx="8" className="vart-box" />
        <rect x="234" y="105" width="28" height="28" rx="8" className="vart-box" />
        <text x="30" y="34" fontSize="10" className="vart-label">
          NAV
        </text>
        <text x="30" y="128" fontSize="10" className="vart-label">
          ROUTE / DATA / MOTION
        </text>
      </svg>
    );
  return (
    <svg viewBox="0 0 320 150" fill="none" aria-hidden="true" className="vart vart-thread">
      <rect x="14" y="18" width="164" height="46" rx="14" className="vart-bubble" />
      <rect x="118" y="82" width="186" height="46" rx="14" className="vart-bubble vart-bubble-alt" />
      <circle cx="40" cy="41" r="10" className="vart-avatar" />
      <line x1="60" y1="35" x2="152" y2="35" className="vart-line" />
      <line x1="60" y1="48" x2="126" y2="48" className="vart-line" />
      <line x1="136" y1="99" x2="274" y2="99" className="vart-line" />
      <line x1="136" y1="112" x2="236" y2="112" className="vart-line" />
      <circle cx="300" cy="30" r="5" className="vart-node" />
    </svg>
  );
}

export function Craft() {
  const [open, setOpen] = useState(0);
  return (
    <section className="vcraft" data-scene="craft" aria-labelledby="vcraft-title">
      <div className="vwrap">
        <div className="vsection-head">
          <div data-rise>
            <p className="v-index">02 / Design meets possibility</p>
            <h2 id="vcraft-title">
              Considered outside.
              <br />
              <em>Connected inside.</em>
            </h2>
          </div>
          <p data-rise>
            Three parts make one website: the expression of your brand, the engineering behind it, and a person who stays after launch. Open a card to see how each one shows up in
            the work.
          </p>
        </div>
        <div className="vcraft-board" data-tilt>
          {SERVICES.map((service, i) => (
            <article key={service.no} className={'vcraft-card' + (open === i ? ' is-open' : '')} style={{ '--i': i }}>
              <button type="button" className="vcraft-head" onClick={() => setOpen(i)} aria-expanded={open === i}>
                <span className="vcraft-no">{service.no}</span>
                <h3>{service.title}</h3>
                <span className="vcraft-toggle" aria-hidden="true">
                  <i />
                  <i />
                </span>
              </button>
              <div className="vcraft-art">
                <ServiceArt kind={service.art} />
              </div>
              <div className="vcraft-body">
                <p>{service.copy}</p>
                <ul>
                  {service.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const THEATRE = [
  { id: 4, name: 'Atelier Form', type: 'Architecture', price: 30000, note: 'A studio portfolio with project narratives and a comparison study.' },
  { id: 6, name: 'Auralis Retreats', type: 'Wellness', price: 60000, note: 'Cinematic chapters, a setting atlas and a working stay planner.' },
  { id: 7, name: 'Veloce Motors', type: 'Automotive', price: 80000, note: 'A scroll-driven cinematic sequence and a live vehicle configurator.' },
  { id: 8, name: 'ORA Atelier', type: 'Commerce', price: 100000, note: 'A 3D timepiece, editorial craft stories and a complete shopping journey.' },
  { id: 9, name: 'AETHER Residences', type: 'Property', price: 150000, note: 'An interactive masterplan with linked residence inventory.' },
];

export function Collection() {
  const [active, setActive] = useState(0);
  const current = THEATRE[active];
  return (
    <section className="vcollect" data-scene="collection" aria-labelledby="vcollect-title">
      <div className="vwrap">
        <div className="vsection-head">
          <div data-rise>
            <p className="v-index">03 / The collection</p>
            <h2 id="vcollect-title">
              Nine directions.
              <br />
              <em>Pick a feeling.</em>
            </h2>
          </div>
          <div className="vcollect-side" data-rise>
            <p>
              Each example is a real, complete website built for a different budget — from a focused service site to an interactive property platform. Open one and move through it
              like a customer.
            </p>
            <a className="vlink" href="/demo/">
              See all nine examples <Arrow />
            </a>
          </div>
        </div>
        <div className="vcollect-stage">
          <ol className="vcollect-list" aria-label="Featured examples">
            {THEATRE.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={active === i ? 'is-active' : ''}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                >
                  <span className="vmono">{String(i + 1).padStart(2, '0')} — {item.type}</span>
                  <h3>{item.name}</h3>
                  <p>{item.note}</p>
                  <span className="vcollect-price">{money(item.price)}</span>
                </button>
              </li>
            ))}
          </ol>
          <a className="vcollect-frame" href={'/demo/' + current.id + '/'} aria-label={'Open the ' + current.name + ' example website'}>
            <span className="vcollect-chrome" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>canvas.tervixa.in/demo/{current.id}</span>
              <b>↗</b>
            </span>
            {THEATRE.map((item, i) => (
              <img key={item.id} src={'/price-demos/previews/' + item.id + '.jpg'} alt={i === active ? item.name + ' website preview' : ''} aria-hidden={i !== active} loading={i < 2 ? 'eager' : 'lazy'} data-active={i === active} width="1280" height="900" />
            ))}
            <span className="vcollect-caption">
              <b>{current.name}</b>
              <span>
                {current.type} · {money(current.price)} build
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section className="vpricing" data-scene="pricing" id="plans" aria-labelledby="vpricing-title">
      <div className="vwrap">
        <div className="vsection-head">
          <div data-rise>
            <p className="v-index">04 / A place to begin</p>
            <h2 id="vpricing-title">
              A clear start.
              <br />
              <em>Room to grow.</em>
            </h2>
          </div>
          <div className="vpricing-side" data-rise>
            <p>One-time build prices with care included from launch. Pick the plan when you open a project — nothing is charged from this page.</p>
            <a className="vlink" href="#/plans">
              Compare plans & domains <Arrow />
            </a>
          </div>
        </div>
        <div className="vpricing-grid">
          {humanPlans.map((plan, i) => (
            <article key={plan.id} className={'vplan' + (i === 1 ? ' is-featured' : '')} data-rise>
              {i === 1 && <span className="vplan-flag">Most chosen</span>}
              <header>
                <span className="vmono">{String(i + 1).padStart(2, '0')} / {plan.quote_required ? 'Your scope' : 'Up to ' + plan.pages + ' pages'}</span>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </header>
              <div className="vplan-price">
                <strong>{plan.quote_required ? 'Let’s talk' : money(plan.price)}</strong>
                <span>{plan.quote_required ? 'A written quote before work begins' : 'one-time build'}</span>
              </div>
              <ul>
                {plan.features.slice(0, 4).map((feature) => (
                  <li key={feature}>
                    <i aria-hidden="true">✓</i>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="vplan-care">
                <b>{plan.care_days} days of care</b>
                <small>
                  from launch · {plan.care_updates} small {plan.care_updates === 1 ? 'update' : 'updates'} / month
                </small>
              </div>
              <a className={'vbtn' + (i === 1 ? ' is-accent' : ' is-ghost')} href={'#/new?plan=' + plan.id + '&mode=' + (plan.quote_required ? 'quote' : 'buy')} data-magnetic>
                <span>{plan.quote_required ? 'Discuss my project' : 'Choose ' + plan.name}</span>
                <span className="vbtn-arrow" aria-hidden="true">↗</span>
              </a>
              {!plan.quote_required ? (
                <a className="vplan-try" href={'#/new?plan=' + plan.id + '&mode=try'}>
                  First project? Try and pay <Arrow />
                </a>
              ) : (
                <p className="vplan-note">No fixed Advanced price. Scope, features and revisions are agreed in writing.</p>
              )}
            </article>
          ))}
        </div>
        <p className="vpricing-note" data-rise>
          <span aria-hidden="true">↳</span>
          Prices are for the agreed scope of one project. Extra pages, domain registration and third-party provider costs are quoted separately. Accounts, databases and payment
          integrations require an Advanced quote. <a href="#/privacy">Read the full terms</a>.
        </p>
      </div>
    </section>
  );
}

const STEPS = [
  { no: '01', title: 'A conversation', copy: 'Share the idea and what the website has to do. We agree the plan, pages and scope together.', label: 'Brief' },
  { no: '02', title: 'A direction', copy: 'You see the design and the build take shape in private demos, and we refine the details within your agreed revisions.', label: 'Design' },
  { no: '03', title: 'A build', copy: 'Pages, content and any connected features come together — tested across phones, tablets and desktops.', label: 'Build' },
  { no: '04', title: 'A launch', copy: 'Approval, publishing and your address. HTTPS and DNS are verified before your website goes live.', label: 'Launch' },
  { no: '05', title: 'A little care', copy: 'Included care begins at launch: fixes and small content updates for 30, 90 or 180 days depending on your plan.', label: 'Care' },
];

export function Process() {
  return (
    <section className="vprocess" data-scene="process" aria-labelledby="vprocess-title">
      <div className="vwrap">
        <div className="vprocess-head">
          <div data-rise>
            <p className="v-index">05 / From hello to live</p>
            <h2 id="vprocess-title">
              Good work starts with
              <br />a <em>good conversation.</em>
            </h2>
          </div>
          <a className="vlink" href="#/how" data-rise>
            The full process <Arrow />
          </a>
        </div>
        <ol className="vprocess-track">
          <li className="vprocess-line" aria-hidden="true">
            <i />
          </li>
          {STEPS.map((step) => (
            <li key={step.no} className="vprocess-step" data-rise>
              <span className="vprocess-dot" aria-hidden="true" />
              <span className="vmono">{step.label}</span>
              <h3>
                <em>{step.no}</em> {step.title}
              </h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AiInvitation() {
  const ideas = [
    'A portfolio for a photographer in Coimbatore',
    'A café menu with today’s specials',
    'A landing page for a weekend workshop',
  ];
  const [draft, setDraft] = useState('');
  const MAX = 3000;
  function start() {
    const value = draft.trim();
    if (!value) return;
    try {
      sessionStorage.setItem('canvas-start-prompt', value.slice(0, MAX));
    } catch {}
    location.hash = '#/signup?next=%2Fai';
  }
  return (
    <section className="vai" data-scene="ai" aria-labelledby="vai-title">
      <div className="vwrap vai-grid">
        <div className="vai-copy" data-rise>
          <p className="v-index">06 / Canvas AI</p>
          <h2 id="vai-title">
            Start with a sentence.
            <br />
            <em>Finish with a studio.</em>
          </h2>
          <p>
            Curious before you commit? A first-project trial gives you a basic AI-built website with 100 welcome credits, so you can see how a draft feels. When you want the real thing,
            Hritvik takes over in the same workspace.
          </p>
          <ul className="vai-points">
            <li>
              <b>100</b> welcome credits, first project only
            </li>
            <li>
              <b>30 days</b> of access, one website
            </li>
            <li>
              <b>Builds to human</b> handoff in one project
            </li>
          </ul>
          <p className="vai-fine">AI drafts are simple pages. Accounts, payments and application logic need a human scope. Paid AI plans are paused during the free pilot.</p>
        </div>
        <div className="vai-console" data-rise data-tilt>
          <div className="vai-console-bar">
            <span>
              <i />
              <i />
              <i />
            </span>
            <span className="vmono">Canvas AI · first draft</span>
            <span className="vai-console-badge">TRIAL</span>
          </div>
          <label className="vai-field">
            <span className="vmono">Describe the website</span>
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value.slice(0, MAX))}
              rows={3}
              placeholder="A small bakery in R.S. Puram that sells sourdough and takes weekend pre-orders…"
              maxLength={MAX}
            />
          </label>
          <div className="vai-chips" aria-label="Example prompts">
            {ideas.map((idea) => (
              <button key={idea} type="button" onClick={() => setDraft(idea)}>
                {idea}
              </button>
            ))}
          </div>
          <div className="vai-console-foot">
            <span className="vmono">{draft.length}/3000</span>
            <button type="button" className="vbtn is-accent is-small" onClick={start} disabled={!draft.trim()}>
              <span>{draft.trim() ? 'Continue with this brief' : 'Write a sentence first'}</span>
              <span className="vbtn-arrow" aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="vai-console-glow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'How long does a website take?',
    a: 'A Launch website usually takes two to three weeks once the brief, content and images are ready. Signature builds tend to take three to five weeks, and Advanced projects depend on what the scope includes. A timeline is agreed before work starts.',
  },
  {
    q: 'What does care actually cover?',
    a: 'Care covers fixes inside the agreed work and small content updates — one per month on Launch and Signature, three on Advanced. Redesigns and new features are quoted separately. Care starts at your first launch, not at payment.',
  },
  {
    q: 'Can I use my own domain?',
    a: 'Yes. You can connect a domain you already own, or launch on a Canvas address. DNS and HTTPS are verified before launch. Domain registration and renewal are separate costs if you want Canvas to buy one for you.',
  },
  {
    q: 'What happens with the AI trial?',
    a: 'The trial is a 30-day, one-website starter with 100 welcome credits. It is a first-project offer. You can keep refining the draft, or ask Hritvik to continue the same project as a human build. AI credits are not payment for human work.',
  },
  {
    q: 'Who owns the website?',
    a: 'You do. Your content remains yours, and agreed handover of website files and domains is part of the written scope. Canvas does not reuse your design or content for other clients.',
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="vfaq" data-scene="faq" aria-labelledby="vfaq-title">
      <div className="vwrap vfaq-grid">
        <div className="vfaq-side" data-rise>
          <p className="v-index">07 / Questions</p>
          <h2 id="vfaq-title">
            The things <em>people ask.</em>
          </h2>
          <p>Anything else, ask directly — you’ll get a reply from Hritvik, not a form robot.</p>
          <a className="vbtn is-ghost is-small" href="mailto:hritvikkrishnansajeev@gmail.com" data-magnetic>
            <span>Email the studio</span>
            <span className="vbtn-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="vfaq-list">
          {FAQS.map((item, i) => (
            <details key={item.q} open={open === i} onToggle={(event) => event.currentTarget.open && setOpen(i)}>
              <summary>
                <span className="vmono">{String(i + 1).padStart(2, '0')}</span>
                <span>{item.q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PreviewRail() {
  const rail = useRef(null);
  const items = useMemo(() => priceDemos.slice(0, 9), []);
  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    const down = (event) => {
      dragging = true;
      startX = event.clientX;
      startLeft = node.scrollLeft;
      node.setPointerCapture?.(event.pointerId);
    };
    const move = (event) => {
      if (!dragging) return;
      node.scrollLeft = startLeft - (event.clientX - startX) * 1.2;
    };
    const up = () => {
      dragging = false;
    };
    node.addEventListener('pointerdown', down);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerup', up);
    node.addEventListener('pointercancel', up);
    return () => {
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
    };
  }, []);
  return (
    <section className="vrail" aria-label="Website examples by budget">
      <div className="vwrap vrail-head">
        <p className="v-index">The whole range, at a glance</p>
        <a className="vlink" href="/demo/">
          Browse the collection <Arrow />
        </a>
      </div>
      <div className="vrail-track" ref={rail} data-lenis-prevent-horizontal>
        {items.map((demo) => (
          <a key={demo.id} href={'/demo/' + demo.id + '/'} className="vrail-card">
            <img src={'/price-demos/previews/' + demo.id + '.jpg'} alt={demo.name + ' website preview'} loading="lazy" width="640" height="430" />
            <span>
              <b>{demo.name}</b>
              <small>{money(demo.price)}</small>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
