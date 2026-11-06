import React from 'react';
import {RevealTitle} from './creative-home/RevealTitle';
import './canvas-project-theatre.css';

export const theatreProjects=[
  {name:'LUMIIX',kind:'CLIENT WEBSITE',type:'A personal gift catalogue',copy:'Bouquets, keepsakes and thoughtful little discoveries. A warm, personal place to find a gift.',image:'/lumiix-preview.png',href:'https://lumiix.tervixa.in/',color:'#798f78',label:'Explore LUMIIX'},
  {name:'Aero Atlas',kind:'INTERACTIVE CONCEPT',type:'A world worth going for',copy:'A travel experience built around discovery, moving maps and the details of a journey.',image:'/price-demos/previews/5.jpg',href:'/demo/5/',color:'#60879c',label:'Explore the travel demo'},
  {name:'Auralis',kind:'INTERACTIVE CONCEPT',type:'A slower kind of escape',copy:'A retreat told through landscape, architecture and light. Space to explore at your own pace.',image:'/price-demos/previews/6.jpg',href:'/demo/6/',color:'#9c8a65',label:'Explore the retreat demo'},
  {name:'Veloce',kind:'INTERACTIVE CONCEPT',type:'An electric grand tourer',copy:'A concept car introduced through light, silhouette and a working design studio.',image:'/price-demos/previews/7.jpg',href:'/demo/7/',color:'#668ba8',label:'Explore the automotive demo'},
  {name:'ORA',kind:'INTERACTIVE CONCEPT',type:'A study in precision',copy:'A watch experience that opens up the craft, from its finished form to its moving mechanism.',image:'/price-demos/previews/8.jpg',href:'/demo/8/',color:'#8c7964',label:'Explore the watch demo'},
  {name:'AETHER',kind:'INTERACTIVE CONCEPT',type:'Architecture, in perspective',copy:'An architectural world with room to look closer. Materials, spaces and a different point of view.',image:'/price-demos/previews/9.jpg',href:'/demo/9/',color:'#777e72',label:'Explore the architecture demo'}
];

export function CanvasProjectTheatre(){
  return <section className="cx-exhibition ch-wrap tx-continuity" data-tx-scene="" aria-labelledby="ch-theatre-title">
    <div className="ch-heading-row"><div><p className="cx-eyebrow"><i/> SELECTED WORK</p><RevealTitle id="ch-theatre-title" label="Different worlds. A point of view.">Different worlds.<br/><em>A point of view.</em></RevealTitle></div><a className="ch-text-link" href="#/work">More client work <span aria-hidden="true">↗</span></a></div>
    <div className="cx-exhibition-list">{theatreProjects.map((project,i)=><article className="cx-exhibition-case" key={project.name} data-flow-subject data-tx-scene="" style={{'--case-color':project.color,'--case-side':i%2?1:-1}}>
      <a href={project.href} className="cx-exhibition-image" aria-label={project.label}><span className="cx-case-cross" aria-hidden="true">+</span><span className="cx-case-launch" aria-hidden="true">↗</span><img src={project.image} alt="" width="640" height="430" loading="lazy" decoding="async"/></a>
      <div className="cx-exhibition-copy"><p className="cx-exhibition-label">0{i+1} / {project.kind}</p><h3><a href={project.href}>{project.name} <span aria-hidden="true">↗</span></a></h3><p>{project.copy}</p></div>
    </article>)}</div>
    <a className="ch-text-link cx-exhibition-all" href="/demo/">Explore all nine demos <span aria-hidden="true">↗</span></a>
  </section>;
}
