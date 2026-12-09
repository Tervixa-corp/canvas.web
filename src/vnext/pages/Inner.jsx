import React, { useEffect, useMemo, useRef, useState } from 'react';
import { humanPlans, creditPlans, money, carePlans } from '../../plans';
import { domainExtensions, connectOnlyExtensions } from '../../../shared/catalog';
import { priceDemos } from '../../../shared/price-demos.js';
import { useRiseIn, usePointerParallax } from '../motion';
import { SiteFooter, usePageMeta } from '../Chrome';
import './inner.css';

const Arrow = () => <span aria-hidden="true">↗</span>;

function PageHero({ index, kicker, title, copy, aside, children }) {
  return (
    <header className="vpage-hero">
      <div className="vpage-grid" aria-hidden="true" />
      <div className="vwrap">
        <p className="v-index" data-rise>
          {index} / {kicker}
        </p>
        <div className="vpage-hero-grid">
          <h1 data-rise>{title}</h1>
          <div className="vpage-hero-side" data-rise>
            <p>{copy}</p>
            {aside}
          </div>
        </div>
        {children}
      </div>
      <span className="vpage-hero-line" aria-hidden="true" />
    </header>
  );
}

function usePageRise() {
  const root = useRef(null);
  useRiseIn(root);
  usePointerParallax(root);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return root;
}

/* ------------------------------- WORK ------------------------------- */
const WORK = [
  {
    name: 'LUMIIX',
    kind: 'Client website',
    year: '2026',
    href: 'https://lumiix.tervixa.in/',
    image: '/lumiix-preview.png',
    summary: 'Bouquets, chocolate arrangements and photo keepsakes in one mobile-friendly catalogue, built for a gifting studio that wanted its own voice.',
    scope: ['Art direction', 'Catalogue browsing', 'Mobile experience'],
    live: true,
  },
  {
    name: 'Atelier Form',
    kind: 'Concept',
    year: '2026',
    href: '/demo/4/',
    image: '/price-demos/previews/4.jpg',
    summary: 'An architecture portfolio with project narratives, a comparison study and parallax that respects the work instead of competing with it.',
    scope: ['Editorial layout', 'Project storytelling', 'Restrained motion'],
  },
  {
    name: 'Auralis Retreats',
    kind: 'Concept',
    year: '2026',
    href: '/demo/6/',
    image: '/price-demos/previews/6.jpg',
    summary: 'A slow, cinematic retreat experience with scroll chapters, a setting atlas and a working sample stay planner.',
    scope: ['Cinematic scroll', 'Stay planner', 'Member demo'],
  },
  {
    name: 'Veloce Motors',
    kind: 'Concept',
    year: '2026',
    href: '/demo/7/',
    image: '/price-demos/previews/7.jpg',
    summary: 'A flagship automotive concept with a real 3D configurator, a saved garage and a cinematic launch sequence.',
    scope: ['Real-time 3D', 'Configurator', 'Owner garage'],
  },
  {
    name: 'ORA Atelier',
    kind: 'Concept',
    year: '2026',
    href: '/demo/8/',
    image: '/price-demos/previews/8.jpg',
    summary: 'A luxury design house: an original 3D timepiece, editorial craft stories and a complete local shopping journey.',
    scope: ['3D product', 'Commerce flow', 'Editorial'],
  },
  {
    name: 'AETHER Residences',
    kind: 'Concept',
    year: '2026',
    href: '/demo/9/',
    image: '/price-demos/previews/9.jpg',
    summary: 'A cinematic waterfront property platform with an interactive masterplan, linked inventory and a concierge space.',
    scope: ['3D masterplan', 'Inventory', 'Concierge'],
  },
];

export function WorkPage() {
  const root = usePageRise();
  usePageMeta('Selected work — Tervixa Canvas', 'Human-built and concept websites by Hritvik, from a gift catalogue to an interactive property platform.');
  return (
    <div className="vpage" ref={root}>
      <PageHero
        index="01"
        kicker="Selected work"
        title={
          <>
            Six builds.
            <br />
            <em>One point of view.</em>
          </>
        }
        copy="One live client website and five concept builds, each made for a different budget and a different kind of business. Every screenshot below is a working site you can open."
        aside={
          <a className="vlink" href="/demo/">
            Browse all nine examples <Arrow />
          </a>
        }
      />
      <section className="vwork vwrap" aria-label="Project list">
        {WORK.map((project, i) => (
          <article className="vwork-row" key={project.name} data-rise>
            <div className="vwork-meta">
              <span className="vmono">
                {String(i + 1).padStart(2, '0')} — {project.kind} · {project.year}
              </span>
              <h2>{project.name}</h2>
              <p>{project.summary}</p>
              <ul>
                {project.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="vbtn is-ghost is-small" href={project.href} target={project.live ? '_blank' : undefined} rel={project.live ? 'noreferrer' : undefined} data-magnetic>
                <span>{project.live ? 'Visit the live website' : 'Open the example'}</span>
                <span className="vbtn-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
            <a className="vwork-art" href={project.href} target={project.live ? '_blank' : undefined} rel={project.live ? 'noreferrer' : undefined} data-tilt aria-label={'Open ' + project.name}>
              <span className="vwork-chrome">
                <i />
                <i />
                <i />
                <span>{project.live ? 'lumiix.tervixa.in' : 'canvas.tervixa.in' + project.href}</span>
              </span>
              <img src={project.image} alt={project.name + ' website preview'} loading={i < 2 ? 'eager' : 'lazy'} width="1280" height="800" />
            </a>
          </article>
        ))}
      </section>
      <section className="vwork-cta vwrap" data-rise>
        <h2>
          Your website could be <em>next.</em>
        </h2>
        <p>Plans start at ₹4,999 with care included from launch. Tell Hritvik what you need and get a written scope before anything is paid.</p>
        <div className="vwork-cta-actions">
          <a className="vbtn is-accent" href="#/signup" data-magnetic>
            <span>Start a project</span>
            <span className="vbtn-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="vlink" href="#/plans">
            Compare plans <Arrow />
          </a>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

/* ------------------------------- PLANS ------------------------------- */
function PlanCard({ plan, featured }) {
  return (
    <article className={'vplan' + (featured ? ' is-featured' : '')} data-rise>
      {featured && <span className="vplan-flag">Most chosen</span>}
      <header>
        <span className="vmono">{plan.quote_required ? 'Written scope' : 'Up to ' + plan.pages + ' pages'}</span>
        <h3>{plan.name}</h3>
        <p>{plan.description}</p>
      </header>
      <div className="vplan-price">
        <strong>{plan.quote_required ? 'Let’s talk' : money(plan.price)}</strong>
        <span>{plan.quote_required ? 'quoted by Hritvik' : 'one-time build'}</span>
      </div>
      <ul>
        {plan.features.map((feature) => (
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
      <a className={'vbtn' + (featured ? ' is-accent' : ' is-ghost')} href={'#/new?plan=' + plan.id + '&mode=' + (plan.quote_required ? 'quote' : 'buy')} data-magnetic>
        <span>{plan.quote_required ? 'Request a quote' : 'Choose ' + plan.name}</span>
        <span className="vbtn-arrow" aria-hidden="true">↗</span>
      </a>
      {!plan.quote_required && (
        <a className="vplan-try" href={'#/new?plan=' + plan.id + '&mode=try'}>
          First project? Try and pay <Arrow />
        </a>
      )}
    </article>
  );
}

export function PlansPage() {
  const root = usePageRise();
  usePageMeta('Plans & pricing — Tervixa Canvas', 'Human website plans from ₹4,999 with care included, plus AI trial information and domain guidance.');
  return (
    <div className="vpage" ref={root}>
      <PageHero
        index="02"
        kicker="Plans & pricing"
        title={
          <>
            A clear start.
            <br />
            <em>Room to grow.</em>
          </>
        }
        copy="One-time build prices with care included from launch. Choose a plan when you open a project — nothing is charged from this page, and every plan is agreed in writing first."
        aside={
          <a className="vlink" href="#/privacy">
            Privacy & service terms <Arrow />
          </a>
        }
      />
      <section className="vwrap vplans" aria-label="Website plans">
        <div className="vpricing-grid">
          {humanPlans.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} featured={i === 1} />
          ))}
        </div>
        <div className="vplans-table" data-rise>
          <h2>What’s actually included</h2>
          <div className="vplans-compare" role="table" aria-label="Plan comparison">
            <div role="row" className="is-head">
              <span role="columnheader">Detail</span>
              {humanPlans.map((plan) => (
                <span role="columnheader" key={plan.id}>
                  {plan.name}
                </span>
              ))}
            </div>
            {[
              ['Pages', (plan) => (plan.pages ? 'Up to ' + plan.pages : 'Agreed in scope')],
              ['Revision rounds', (plan) => (plan.revisions ?? 'Agreed in scope')],
              ['Care after launch', (plan) => plan.care_days + ' days'],
              ['Small updates', (plan) => plan.care_updates + ' / month'],
              ['Accounts & payments', (plan) => (plan.payments ? 'When included in the quote' : 'Separate quote')],
              ['Backend features', (plan) => (plan.backend ? 'When included in the quote' : 'Separate quote')],
            ].map(([label, render]) => (
              <div role="row" key={label}>
                <span role="rowheader">{label}</span>
                {humanPlans.map((plan) => (
                  <span role="cell" key={plan.id}>
                    {render(plan)}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="vplans-notes">
          <article data-rise>
            <h3>Extras, quoted honestly</h3>
            <p>Extra pages, new features and a change of direction need a separately accepted quote. Domain registration, renewal and third-party provider costs are separate money costs.</p>
          </article>
          <article data-rise>
            <h3>AI trial & plans</h3>
            <p>
              A first-project trial lasts 30 days with 100 welcome credits and one website. Paid AI plans ({creditPlans.filter((p) => p.id !== 'trial').map((p) => p.name).join(' and ')}) are visible as planned pricing but paused during the free pilot.
            </p>
          </article>
          <article data-rise>
            <h3>Previous care subscriptions</h3>
            <p>{carePlans.map((p) => p.name + ' at ' + money(p.monthly) + '/month').join(' · ')} remain readable for existing purchases. Care is now included with human website plans from launch.</p>
          </article>
        </div>
      </section>
      <section className="vdomains vwrap" data-rise aria-labelledby="vdomains-title">
        <div className="vdomains-head">
          <div>
            <p className="v-index">Addresses</p>
            <h2 id="vdomains-title">
              Somewhere to <em>live.</em>
            </h2>
          </div>
          <p>Launch on a Canvas address for free, connect a domain you already own, or ask the studio to register one for you at cost plus a written quote.</p>
        </div>
        <div className="vdomains-grid">
          {domainExtensions.slice(0, 12).map((ext) => (
            <div key={ext.name} className="vdomain-chip">
              <b>.{ext.name}</b>
              <span>{ext.description}</span>
              <small>{ext.minYears === 2 ? 'min. 2 years' : 'quote required'}</small>
            </div>
          ))}
        </div>
        <p className="vdomains-note">
          .{connectOnlyExtensions.join(' and .')} are connect-only: buy them elsewhere, then connect here. Availability is never reserved until registration succeeds.
        </p>
      </section>
      <SiteFooter />
    </div>
  );
}

/* ------------------------------- HOW ------------------------------- */
const PHASES = [
  {
    no: '01',
    title: 'Tell me what matters',
    time: 'Day 1',
    copy: 'Create an account, open a project and pick a plan. Then tell the studio — in your own words — what the website has to do, who it is for and what you want people to feel.',
    detail: ['Private conversation with Hritvik', 'Scope and timeline agreed in writing', 'No charge until you accept the scope'],
  },
  {
    no: '02',
    title: 'Shape the brief',
    time: 'Week 1',
    copy: 'Pages, features, content and references get pinned down. If your project needs accounts, bookings or payments, the Advanced scope is quoted separately and in writing.',
    detail: ['Page list and content plan', 'Art direction references', 'Written quote for anything beyond the plan'],
  },
  {
    no: '03',
    title: 'See it take shape',
    time: 'Week 2–3',
    copy: 'Demos live in your workspace, not in a PDF. Review each version, leave notes and approve when it feels right, within your agreed revision rounds.',
    detail: ['Private demo links in your dashboard', 'Version history and restores', 'Feedback in the same thread'],
  },
  {
    no: '04',
    title: 'Give it an address',
    time: 'Launch',
    copy: 'Approve the build, settle the agreed payment and launch. DNS and HTTPS are verified before the site goes live, on a Canvas address or a domain you own.',
    detail: ['Free Canvas address or your own domain', 'HTTPS verified before launch', 'Build payment required before a human site goes live'],
  },
  {
    no: '05',
    title: 'Keep it cared for',
    time: 'After launch',
    copy: 'Care starts at your first launch: fixes inside the agreed work and small content updates. When care ends, continued updates are agreed separately.',
    detail: ['30, 90 or 180 days depending on plan', '1–3 small updates per month', 'Direct line to the person who built it'],
  },
];

export function HowPage() {
  const root = usePageRise();
  usePageMeta('How it works — Tervixa Canvas', 'The five-step process from first conversation to launch and care.');
  return (
    <div className="vpage" ref={root}>
      <PageHero
        index="03"
        kicker="How it works"
        title={
          <>
            From hello
            <br />
            to <em>live.</em>
          </>
        }
        copy="Five steps, one studio and no handoffs to strangers. This is the whole process, written plainly, including what each step expects from you."
        aside={
          <a className="vlink" href="#/plans">
            See what each plan includes <Arrow />
          </a>
        }
      />
      <section className="vhow vwrap" aria-label="The process">
        <ol>
          {PHASES.map((phase) => (
            <li key={phase.no} data-rise>
              <div className="vhow-no">{phase.no}</div>
              <div className="vhow-body">
                <span className="vmono">{phase.time}</span>
                <h2>{phase.title}</h2>
                <p>{phase.copy}</p>
                <ul>
                  {phase.detail.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="vhow-cta vwrap" data-rise>
        <div>
          <p className="v-index">Ready when you are</p>
          <h2>
            Start with a <em>sentence.</em>
          </h2>
          <p>One conversation is usually enough to know whether Canvas is the right fit. If it isn’t, you’ll be told plainly.</p>
        </div>
        <div className="vhow-cta-actions">
          <a className="vbtn is-accent" href="#/signup" data-magnetic>
            <span>Create your Canvas</span>
            <span className="vbtn-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="vlink" href="mailto:hritvikkrishnansajeev@gmail.com">
            Email Hritvik <Arrow />
          </a>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

/* ------------------------------- DEMOS ------------------------------- */
const GROUPS = [
  { label: 'Service & hospitality', ids: [1, 2, 3], copy: 'Focused, welcoming websites for local businesses — clear services, warm photography and a simple enquiry journey.' },
  { label: 'Studio & experience', ids: [4, 5, 6], copy: 'Portfolio and experience-led builds where typography, motion and storytelling carry the brand.' },
  { label: 'Flagship platforms', ids: [7, 8, 9], copy: 'Application-style work with real 3D, configurators, commerce and property inventory.' },
];

export function DemosPage() {
  const root = usePageRise();
  const [kind, setKind] = useState('all');
  usePageMeta('Website examples — Tervixa Canvas', 'Nine complete example websites by budget, from ₹5,000 to ₹1,50,000.');
  const list = useMemo(() => priceDemos.filter((demo) => kind === 'all' || (kind === 'service' ? demo.id <= 3 : kind === 'experience' ? demo.id >= 4 && demo.id <= 6 : demo.id >= 7)), [kind]);
  return (
    <div className="vpage" ref={root}>
      <PageHero
        index="04"
        kicker="The collection"
        title={
          <>
            See what a budget
            <br />
            can <em>actually build.</em>
          </>
        }
        copy="Nine original fictional brands, each a complete website with real pages, mobile layouts and working details. Prices are illustrative build budgets, not quotes."
        aside={
          <div className="vdemos-filter" role="group" aria-label="Filter examples">
            {[
              ['all', 'All nine'],
              ['service', 'Service'],
              ['experience', 'Experience'],
              ['flagship', 'Flagship'],
            ].map(([id, label]) => (
              <button key={id} type="button" aria-pressed={kind === id} className={kind === id ? 'is-active' : ''} onClick={() => setKind(id)}>
                {label}
              </button>
            ))}
          </div>
        }
      />
      <section className="vdemos vwrap" aria-label="Example websites">
        {GROUPS.map((group) => {
          const demos = list.filter((demo) => group.ids.includes(demo.id));
          if (!demos.length) return null;
          return (
            <div className="vdemos-group" key={group.label}>
              <div className="vdemos-group-head" data-rise>
                <h2>{group.label}</h2>
                <p>{group.copy}</p>
              </div>
              <div className="vdemos-grid">
                {demos.map((demo) => (
                  <a className="vdemo-card" href={'/demo/' + demo.id + '/'} key={demo.id} data-rise>
                    <div className="vdemo-art">
                      <img src={'/price-demos/previews/' + demo.id + '.jpg'} alt={demo.name + ' website preview'} loading="lazy" width="1280" height="800" />
                      <span className="vdemo-open" aria-hidden="true">↗</span>
                    </div>
                    <div className="vdemo-body">
                      <span className="vmono">
                        {money(demo.price)} build · {demo.pages} pages
                      </span>
                      <h3>{demo.name}</h3>
                      <p>{demo.type}</p>
                      <ul>
                        {demo.features.slice(0, 2).map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          );
        })}
        <p className="vdemos-note" data-rise>
          All businesses, availability, accounts and transactions in these examples are fictional. A written project scope defines real deliverables, production integrations and external
          costs. <a href="#/privacy">Read the service terms</a>.
        </p>
      </section>
      <SiteFooter />
    </div>
  );
}

export { PageHero };
