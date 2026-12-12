/* One articulated workshop lamp ties the five plates together. */
export function Lamp() {
  return <g fill="#f3f0e9" stroke="#262622" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M25 181q8-11 38-13 25-2 39 7v5q-35 15-77 2z"/>
    <ellipse cx="64" cy="174" rx="33" ry="6"/>
    <path d="M60 169v-13l9-2 1 15zM61 156l-32-66 7-5 36 66zM69 153 43 90l5-3 29 60zM29 86l70-51 8 4-66 52zM41 88l69-48 5 5-66 48z"/>
    <path d="m43 100 8-4 14 31-5 3zm2 3 8-2m-6 7 9-2m-7 6 8-1m-6 6 8-2m-6 7 8-2" />
    <circle cx="65" cy="153" r="7"/><circle cx="65" cy="153" r="2"/><circle cx="35" cy="87" r="8"/><circle cx="35" cy="87" r="3"/>
    <path d="m99 37 7-13 9 2 4 9-9 12z"/>
    <path d="M109 37q12-12 26 1l14 20-54 21 5-24z"/>
    <ellipse cx="122" cy="69" rx="30" ry="7" transform="rotate(-22 122 69)" fill="#ffb28e"/>
    <path d="M115 69q7 11 15-6M97 46Q75 29 63 48L42 71M26 181q-18 2-17 10t-19 6" fill="none"/>
  </g>;
}

function Paper({ title, code, stamped=false }: {title:string;code:string;stamped?:boolean}) {
  return <g transform="translate(239 58) skewY(-5)">
    <path className="ink-fill" d="M5 8h151v191l-5 4H0V0h150v196H0" />
    <text x="16" y="27" className="plate-heading">{title}</text><text x="16" y="44">{code}</text>
    <path d="M15 54h120m-120 51h120m-120 14h72m21 0h27m-120 12h64m29 0h27m-71 21h71" />
    <g transform="translate(22 57) scale(.22)"><Lamp/></g>
    <text x="61" y="81">LAMPE A-17</text><text x="61" y="93">ATELIER</text>
    {stamped ? <g transform="translate(83 168) rotate(-8)" className="stamp"><rect width="53" height="17" rx="2"/><text x="6" y="12">VALIDÉ</text></g> : <path d="m86 174 7-7-3 9 13-9-5 9 12-6 10 2" />}
  </g>;
}

export function SaleIllustration({step}:{step:number}) {
  return <svg className="sale-plate" viewBox="0 0 510 324" aria-hidden="true">
    <g className="draft-guides" fill="none">
      <path d="M31 244 249 282 479 218M47 227l196 36 204-58M58 84v150m395-158v138M34 245v16m204 14v16m232-73v16M30 256l206 36 232-62"/>
      {[42,99,408,467].map((x,i)=><path key={x} d={`M${x-4} ${i%2?53:85}h8m-4-4v8`}/>)}
    </g>
    <g className="plate-object" fill="none" stroke="#292923" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
      {step===0 && <><g transform="translate(63 53) scale(.98)"><Lamp/></g><Paper title="DEVIS" code="DV / 018"/><path className="accent-stroke" d="M200 135h26m-5-4 5 4-5 4"/></>}
      {step===1 && <><g transform="translate(-152 35) scale(.94)"><Paper title="DEVIS" code="DV / 018"/></g><Paper title="COMMANDE" code="BC / 018" stamped/><path className="accent-stroke" d="M146 253q27 23 62 8l26-12m-10-2 11 1-4 9"/></>}
      {step===2 && <><g transform="translate(14 6)"><path className="ink-fill" d="m65 135 81-24 87 28-81 29z"/><g transform="translate(101 42) scale(.54)"><g className="packing-lamp"><Lamp/></g></g>
      <path className="ink-fill" d="m65 135 87 32v83l-87-35zm87 32 81-28v80l-81 31z"/><path className="ink-fill carton-flap" d="m65 135-21 17 89 34 19-19 19 14 85-28-23-14-81 28z"/>
      <path d="m83 184 29 11v17l-29-12zm6 6 1 8m3-7v8m5-6v8m5-6v8m5-5v7"/><path className="accent-stroke" d="m180 212 0-19m-4 6 4-6 4 3m9 10v-17m-4 6 4-6 4 4"/></g>
      <g transform="translate(84 45) scale(.82)"><Paper title="LIVRAISON" code="BL / 018" stamped/></g></>}
      {step===3 && <><g transform="translate(-158 16)"><Paper title="FACTURE" code="FA / 018"/></g><g transform="translate(258 104) skewY(-5)">
      <rect className="ink-fill" width="157" height="108" rx="4"/><text x="14" y="24">MONTANT FACTURÉ</text><path d="M14 37h130"/><text className="plate-amount" x="13" y="69">120 000</text><text x="109" y="87">DZD</text></g><path className="accent-stroke" d="M213 228h17q10 0 10-10v-35q0-9 10-9h8"/></>}
      {step===4 && <><g transform="translate(-140 10) scale(.96)"><Paper title="RÈGLEMENT" code="RC / 018"/></g><g transform="translate(248 111) skewY(-5)">
      <rect className="ink-fill" width="165" height="98" rx="5"/><text x="15" y="23">ENCAISSÉ</text><text className="plate-amount" x="15" y="55">80 000</text><path d="M15 69h134"/><text x="15" y="85">SOLDE · 40 000 DA</text></g><g className="receipt-mark"><circle cx="403" cy="100" r="16" fill="#ffae87"/><path d="m395 100 5 5 10-11"/></g></>}
    </g>
  </svg>;
}
