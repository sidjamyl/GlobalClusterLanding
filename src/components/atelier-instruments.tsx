"use client";

import { useState } from "react";

const amounts = new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 });
export function AssetInstrument() {
  const [year, setYear] = useState(2);
  return <figure className="asset-instrument instrument">
    <figcaption>Presse d’atelier <span>IM–024</span></figcaption>
    <svg viewBox="0 0 360 155" aria-hidden="true" fill="none" stroke="currentColor" strokeLinejoin="round">
      <g className="draft-guides"><path d="M25 119h311M34 134l60-18m190 20 47-17M123 28h175M64 24v111"/>{Array.from({length:22},(_,i)=><path key={i} d={`M${40+i*13} 119v4`}/>)}</g>
      <g fill="#e8e4d9" strokeWidth="1.5"><path d="m105 111 111 17 44-16-113-17zm0 0v9l111 17 44-16v-9m-44 16v9"/>
      <path d="m125 109 1-83 70-12 40 10v76l-14 3V33l-81 12v68z"/><path d="m126 26 15 9 95-11m-95 11v10m-3 40 74 9 21-7-76-9z"/>
      <path d="m178 40 20-3v20l-5 5-12-2-3-7zM183 60v10l8 1 4-5V60"/><ellipse cx="198" cy="27" rx="18" ry="5"/><path d="m181 27 33-14"/><circle cx="216" cy="12" r="3" fill="#ff9778"/></g>
    </svg>
    <div className="instrument-number"><small>Valeur nette après {year} {year===1?"an":"ans"}</small><strong>{amounts.format(600000-year*120000)} <sup>DA</sup></strong></div>
    <label htmlFor="asset-life">Durée écoulée <b>{year} / 5 ans</b></label><input id="asset-life" type="range" min="0" max="5" value={year} onChange={event=>setYear(Number(event.target.value))}/>
    <p>Exemple linéaire sur cinq ans pour une machine achetée 600 000 DA.</p>
  </figure>;
}

export function Bearing() {
  return <svg className="bearing" viewBox="0 0 440 250" aria-label="Vue éclatée d’un roulement à billes" role="img">
    <path d="m44 167 346-87" stroke="#958d81" strokeDasharray="3 5"/>
    {[0,1,2].map((n)=><g key={n} className="bearing-ring" style={{"--ring":n} as React.CSSProperties} transform={`translate(${122+n*91} ${151-n*25}) rotate(-23)`}>
      <path d="M0-57c24 0 38 25 38 57S24 57 0 57l11-2c22-2 36-26 36-57s-16-55-37-56z" fill="#d2c7b5" stroke="#292923"/>
      <path d="M0-57a37 57 0 1 1 0 114 37 57 0 1 1 0-114zm0 15a24 42 0 1 0 .1 0z" fill={n===1?"#ffb08c":"#efeadd"} fillRule="evenodd" stroke="#292923" strokeWidth="1.5"/>
      {n===1&&Array.from({length:12},(_,i)=><ellipse key={i} cx={30*Math.sin(i*Math.PI/6)} cy={49*Math.cos(i*Math.PI/6)} rx="3.8" ry="5" fill="#584733"/>)}</g>)}
    <path d="m266 61 19-25h72" stroke="#ab6844" fill="none"/><text x="298" y="30" fill="#3c372d" fontSize="9" fontFamily="monospace">RLT / 6205</text>
  </svg>;
}
