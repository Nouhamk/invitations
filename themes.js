/* Invitation styles and colourways, shared by the studio (index.html) and the invitation (invite.html).
   Each colourway: bg card, t titles, a accent/gold, i text, env envelope, liner, seal wax, page background, pi page text. */
(function(){
function hx(h){h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))}
function mix(a,b,p){const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*p).toString(16).padStart(2,'0')).join('')}
function foil(id,a){return`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="480" y2="672">${[0,.18,.34,.5,.66,.82,1].map((o,i)=>`<stop offset="${o}" stop-color="${i%2?mix(a,'#ffffff',.38):mix(a,'#000000',.18)}"/>`).join('')}</linearGradient>`}
function star(x,y,r,k){let d='';for(let i=0;i<16;i++){const rr=i%2?r*(k||.765):r,a=i*Math.PI/8-Math.PI/2;d+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1)}return d+'Z'}
const ARCH='M72 653V282C72 168 166 116 240 84C314 116 408 168 408 282V653';
const CONCAVE=(o,r)=>`M${o+r} ${o}H${480-o-r}A${r} ${r} 0 0 0 ${480-o} ${o+r}V${672-o-r}A${r} ${r} 0 0 0 ${480-o-r} ${672-o}H${o+r}A${r} ${r} 0 0 0 ${o} ${672-o-r}V${o+r}A${r} ${r} 0 0 0 ${o+r} ${o}Z`;
function N(fr,en,ar){return{fr,en,ar}}

/* eucalyptus-like branch for the watercolour style */
function branch(x,y,ang,len,bend,n,col,col2){
 const ex=x+Math.cos(ang)*len,ey=y+Math.sin(ang)*len,mx=(x+ex)/2-Math.sin(ang)*len*bend,my=(y+ey)/2+Math.cos(ang)*len*bend;
 let s=`<path d="M${x} ${y}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${col2}" stroke-width="1.6" stroke-linecap="round"/>`;
 for(let i=1;i<=n;i++){const t=.1+.85*i/(n+1),u=1-t,px=u*u*x+2*u*t*mx+t*t*ex,py=u*u*y+2*u*t*my+t*t*ey,
  dx=2*u*(mx-x)+2*t*(ex-mx),dy=2*u*(my-y)+2*t*(ey-my),a=Math.atan2(dy,dx),side=i%2?1:-1,r=len*.075*(1.25-t*.6),
  cx=px+Math.cos(a+side*1.2)*r*1.05,cy=py+Math.sin(a+side*1.2)*r*1.05;
  s+=`<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(r*1.05).toFixed(1)}" ry="${(r*.82).toFixed(1)}" transform="rotate(${(a*57.3).toFixed(0)} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="${i%3?col:col2}" opacity="${(.72+.25*((i*7)%4)/3).toFixed(2)}"/>`}
 return s;
}
/* gold scroll for the royal style, drawn for the top-left corner */
const SCROLL='M18 120C18 70 40 40 70 30C100 20 120 18 150 18M30 96C34 60 56 40 92 36M60 22C52 44 62 62 82 62C98 62 104 46 94 38C86 32 76 38 80 46M22 60C44 52 62 62 62 82C62 98 46 104 38 94C32 86 38 76 46 80';

const T={
 jardin:{name:N('Jardin','Garden','الحديقة'),floral:1,cls:'s-jardin',
  ways:[
   {n:N('Ivoire','Ivory','عاجي'),bg:'#fbf8f1',t:'#3e4a34',a:'#a88a55',i:'#45463c',wash:'#e6d6b5',env:'#5c604b',liner:'#efe8d8',seal:'#efc985',page:'#ece7dc',pi:'#55594a'},
   {n:N('Rose poudré','Powder rose','وردي'),bg:'#fbf1ed',t:'#5b3a3a',a:'#ad8155',i:'#5a4a46',wash:'#efc9bd',env:'#c9a39a',liner:'#f6e8e2',seal:'#e9c38a',page:'#f1e4de',pi:'#6b4f4a'},
   {n:N('Sauge','Sage','أخضر مريمية'),bg:'#f3f5ee',t:'#3d4a3a',a:'#9a8656',i:'#4a5146',wash:'#cfd9c3',env:'#8a9a7b',liner:'#eef1e6',seal:'#f2f0e6',page:'#e4e9dc',pi:'#4a5146'},
   {n:N('Nuit','Night','ليلي'),bg:'#1f2a22',t:'#f1e8d2',a:'#d2b26e',i:'#d9d2bf',wash:'#5a7058',env:'#2a3329',liner:'#e9e0c9',seal:'#e6c27c',page:'#e7e1d4',pi:'#55594a'}],
  art:w=>`<defs>${foil('fo',w.a)}<radialGradient id="ws"><stop offset="0" stop-color="${w.wash}" stop-opacity=".45"/><stop offset="1" stop-color="${w.wash}" stop-opacity="0"/></radialGradient></defs>
   <rect width="480" height="672" fill="${w.bg}"/><circle cx="20" cy="20" r="240" fill="url(#ws)"/><circle cx="470" cy="660" r="260" fill="url(#ws)"/>
   <path d="${CONCAVE(14,16)}" fill="none" stroke="url(#fo)" stroke-width="1.4"/><path d="${CONCAVE(19,21)}" fill="none" stroke="url(#fo)" stroke-width=".45"/>
   <path class="fx d1" d="${ARCH}" fill="none" stroke="url(#fo)" stroke-width="1.4"/><g id="fl-card"></g>`},

 riad:{name:N('Riad','Riad','الرياض'),cls:'s-riad',
  ways:[
   {n:N('Émeraude','Emerald','زمردي'),band:'#0f4c42',bg:'#fbf5e8',t:'#123c35',a:'#cfa654',i:'#3c5a52',env:'#0f4c42',liner:'#f3ead3',seal:'#e3bf73',page:'#e6efe9',pi:'#123c35'},
   {n:N('Bleu de Fès','Fez blue','أزرق فاسي'),band:'#1d3c8c',bg:'#f8f4ea',t:'#16275a',a:'#dbb463',i:'#44527e',env:'#1d3c8c',liner:'#efe9d8',seal:'#e3bf73',page:'#e6eaf3',pi:'#16275a'},
   {n:N('Terre cuite','Terracotta','طيني'),band:'#a5472b',bg:'#fbf3e6',t:'#5a2414',a:'#e9c98c',i:'#7d5040',env:'#a5472b',liner:'#f6e7cf',seal:'#f1d7a4',page:'#f3e5da',pi:'#5a2414'},
   {n:N('Sable et or','Sand and gold','رملي وذهبي'),band:'#e7dcc4',bg:'#fdfaf3',t:'#4a3b22',a:'#b8954f',i:'#5d5242',env:'#cbb995',liner:'#f6efdf',seal:'#d9b56c',page:'#f1ece0',pi:'#4a3b22'}],
  art:w=>`<defs>${foil('fo',w.a)}<pattern id="zl" width="42" height="42" patternUnits="userSpaceOnUse" x="10" y="10"><rect width="42" height="42" fill="${w.band}"/><path d="${star(21,21,15)}" fill="${w.a}"/><circle cx="21" cy="21" r="6" fill="${w.band}"/><path d="${star(21,21,4)}" fill="${w.bg}"/><path d="M0 0L5 0L0 5ZM42 0L37 0L42 5ZM0 42L5 42L0 37ZM42 42L37 42L42 37Z" fill="${w.a}"/></pattern></defs>
   <rect width="480" height="672" fill="${w.band}"/><path d="M10 10H470V662H10ZM52 52V620H428V52Z" fill="url(#zl)" fill-rule="evenodd"/>
   <rect x="10" y="10" width="460" height="652" fill="none" stroke="url(#fo)" stroke-width="1.6"/><rect x="52" y="52" width="376" height="568" fill="none" stroke="url(#fo)" stroke-width="1.6"/>
   <path d="M72 606V282C72 168 166 116 240 84C314 116 408 168 408 282V606Z" fill="${w.bg}" stroke="url(#fo)" stroke-width="1.6"/>
   <path class="fx d1" d="M80 598V284C80 176 170 126 240 96C310 126 400 176 400 284V598Z" fill="none" stroke="${w.a}" stroke-width=".6"/>
   <path d="${star(240,128,13)}" fill="${w.a}"/><circle cx="240" cy="128" r="4.5" fill="${w.bg}"/>`},

 epure:{name:N('Épure','Minimal','بسيط'),cls:'s-epure',
  ways:[
   {n:N('Blanc','White','أبيض'),bg:'#ffffff',t:'#161616',a:'#9c7b45',i:'#3a3a3a',env:'#e9e6df',liner:'#d8cdb6',seal:'#2a2a2a',page:'#efede8',pi:'#3a3a3a'},
   {n:N('Sable','Sand','رملي'),bg:'#ece4d6',t:'#2b2620',a:'#8a6d43',i:'#4a4238',env:'#d6c8b0',liner:'#f6f1e6',seal:'#8a3b2a',page:'#e2d9c9',pi:'#4a4238'},
   {n:N('Olive','Olive','زيتوني'),bg:'#5d6450',t:'#f4f1e8',a:'#e3d3a6',i:'#e6e2d6',env:'#4b5141',liner:'#e9e4d4',seal:'#e3d3a6',page:'#e6e6dd',pi:'#3f4436'},
   {n:N('Noir','Black','أسود'),bg:'#141414',t:'#f3efe6',a:'#c8a86a',i:'#d8d3c8',env:'#1c1c1c',liner:'#c8a86a',seal:'#c8a86a',page:'#e9e6e0',pi:'#2a2a2a'}],
  art:w=>`<rect width="480" height="672" fill="${w.bg}"/><rect x="22" y="22" width="436" height="628" fill="none" stroke="${w.a}" stroke-width=".7"/>
   <g class="fx d1" fill="${w.a}"><path d="M200 92H232M248 92H280" stroke="${w.a}" stroke-width=".7"/><path d="M240 87L245 92L240 97L235 92Z"/><path d="M200 590H232M248 590H280" stroke="${w.a}" stroke-width=".7"/><path d="M240 585L245 590L240 595L235 590Z"/></g>`},

 deco:{name:N('Art déco','Art deco','آرت ديكو'),cls:'s-deco',
  ways:[
   {n:N('Noir et or','Black and gold','أسود وذهبي'),bg:'#121212',t:'#f3ead6',a:'#d8b46a',i:'#d9d0bd',env:'#151515',liner:'#d8b46a',seal:'#d8b46a',page:'#1b1b1b',pi:'#d8b46a',dark:1},
   {n:N('Émeraude','Emerald','زمردي'),bg:'#0e3b32',t:'#f3ead6',a:'#d8b46a',i:'#d4dccf',env:'#0b2f28',liner:'#d8b46a',seal:'#d8b46a',page:'#0a2b25',pi:'#d8b46a',dark:1},
   {n:N('Bleu nuit','Midnight','أزرق ليلي'),bg:'#14213d',t:'#f3ead6',a:'#d8b46a',i:'#d3d6df',env:'#101a31',liner:'#d8b46a',seal:'#d8b46a',page:'#0f182c',pi:'#d8b46a',dark:1},
   {n:N('Ivoire','Ivory','عاجي'),bg:'#f7f1e3',t:'#1d1d1d',a:'#a8843f',i:'#3b3a35',env:'#1d1d1d',liner:'#a8843f',seal:'#a8843f',page:'#ebe4d3',pi:'#3b3a35'}],
  art:w=>{let rays='';for(let k=0;k<=14;k++){const a=Math.PI+k*Math.PI/14,x=240+Math.cos(a)*86,y=150+Math.sin(a)*86;rays+=`M${(240+Math.cos(a)*30).toFixed(1)} ${(150+Math.sin(a)*30).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`}
   const st=(o)=>`M${o+18} ${o}H${480-o-18}V${o+8}H${480-o-8}V${o+18}H${480-o}V${672-o-18}H${480-o-8}V${672-o-8}H${480-o-18}V${672-o}H${o+18}V${672-o-8}H${o+8}V${672-o-18}H${o}V${o+18}H${o+8}V${o+8}H${o+18}Z`;
   return`<defs>${foil('fo',w.a)}</defs><rect width="480" height="672" fill="${w.bg}"/>
   <path d="${st(16)}" fill="none" stroke="url(#fo)" stroke-width="1.6"/><path d="${st(26)}" fill="none" stroke="url(#fo)" stroke-width=".6"/>
   <g class="fx d1" fill="none" stroke="url(#fo)"><path d="${rays}" stroke-width=".7"/><path d="M154 150A86 86 0 0 1 326 150M180 150A60 60 0 0 1 300 150" stroke-width="1"/><path d="M150 150H330" stroke-width="1"/>
   <path d="M196 600L240 628L284 600M206 600L240 620L274 600M216 600L240 612L264 600" stroke-width="1"/><path d="M60 60V612M420 60V612" stroke-width=".5" stroke-dasharray="1 5"/></g>`}},

 aquarelle:{name:N('Aquarelle','Watercolour','ألوان مائية'),cls:'s-aqua',
  ways:[
   {n:N('Eucalyptus','Eucalyptus','أوكالبتوس'),bg:'#fdfbf7',t:'#3f5547',a:'#8aa392',i:'#4f5a53',w1:'#b9cdbf',w2:'#dfe8de',leaf:'#7f9c88',leaf2:'#5f7d69',env:'#c9d5c8',liner:'#f4f7f1',seal:'#e8edea',page:'#f0f3ee',pi:'#4f5a53'},
   {n:N('Lavande','Lavender','لافندر'),bg:'#fdfbfd',t:'#4b4166',a:'#9a8bbd',i:'#5a536b',w1:'#cfc4e3',w2:'#ebe5f4',leaf:'#8d9f8a',leaf2:'#6e8370',env:'#d8cfe6',liner:'#f6f2fa',seal:'#b9a8d8',page:'#f2eff7',pi:'#5a536b'},
   {n:N('Pêche','Peach','خوخي'),bg:'#fffaf6',t:'#6b3a2a',a:'#d9906f',i:'#6d5148',w1:'#f6c7b0',w2:'#fbe4d6',leaf:'#9aab8a',leaf2:'#7a8c6a',env:'#efcdb9',liner:'#fdf3ec',seal:'#e7a487',page:'#f8eee7',pi:'#6d5148'},
   {n:N('Bleu poudré','Powder blue','أزرق فاتح'),bg:'#fbfcfe',t:'#2f4a66',a:'#7f9fbe',i:'#4d5b6a',w1:'#bcd0e3',w2:'#e1eaf3',leaf:'#8ea39a',leaf2:'#6c8479',env:'#c5d4e3',liner:'#f2f6fa',seal:'#e9eef4',page:'#edf2f7',pi:'#4d5b6a'}],
  art:w=>`<defs><radialGradient id="w1"><stop offset="0" stop-color="${w.w1}" stop-opacity=".85"/><stop offset=".6" stop-color="${w.w1}" stop-opacity=".35"/><stop offset="1" stop-color="${w.w1}" stop-opacity="0"/></radialGradient><radialGradient id="w2"><stop offset="0" stop-color="${w.w2}"/><stop offset="1" stop-color="${w.w2}" stop-opacity="0"/></radialGradient></defs>
   <rect width="480" height="672" fill="${w.bg}"/>
   <ellipse cx="40" cy="40" rx="190" ry="150" fill="url(#w2)"/><ellipse cx="70" cy="60" rx="120" ry="90" fill="url(#w1)" transform="rotate(-20 70 60)"/><ellipse cx="20" cy="150" rx="70" ry="110" fill="url(#w1)"/>
   <ellipse cx="450" cy="640" rx="200" ry="160" fill="url(#w2)"/><ellipse cx="410" cy="620" rx="130" ry="90" fill="url(#w1)" transform="rotate(-20 410 620)"/><ellipse cx="470" cy="520" rx="60" ry="110" fill="url(#w1)"/>
   <g class="fx d1">${branch(8,10,.35,230,.12,11,w.leaf,w.leaf2)}${branch(8,10,1.2,200,-.12,10,w.leaf,w.leaf2)}${branch(472,662,Math.PI+.35,230,.12,11,w.leaf,w.leaf2)}${branch(472,662,Math.PI+1.2,200,-.12,10,w.leaf,w.leaf2)}</g>`},

 caftan:{name:N('Caftan','Royal','ملكي'),cls:'s-caftan',
  ways:[
   {n:N('Bordeaux','Burgundy','عنابي'),bg:'#5b0f1f',t:'#f6ecd6',a:'#d9b56c',i:'#ead9c4',env:'#4a0c19',liner:'#d9b56c',seal:'#e2bf76',page:'#3d0a15',pi:'#e2bf76',dark:1},
   {n:N('Bleu roi','Royal blue','أزرق ملكي'),bg:'#142a6b',t:'#f6ecd6',a:'#d9b56c',i:'#dcdcea',env:'#0f2154',liner:'#d9b56c',seal:'#e2bf76',page:'#0d1b45',pi:'#e2bf76',dark:1},
   {n:N('Vert royal','Royal green','أخضر ملكي'),bg:'#0f3d2c',t:'#f6ecd6',a:'#d9b56c',i:'#d8e2d8',env:'#0b3022',liner:'#d9b56c',seal:'#e2bf76',page:'#09281d',pi:'#e2bf76',dark:1},
   {n:N('Prune','Plum','برقوقي'),bg:'#3d1838',t:'#f6ecd6',a:'#d9b56c',i:'#e6d6e2',env:'#30122c',liner:'#d9b56c',seal:'#e2bf76',page:'#280f25',pi:'#e2bf76',dark:1}],
  art:w=>{const c=`<path d="${SCROLL}" fill="none" stroke="url(#fo)" stroke-width="1.3" stroke-linecap="round"/><circle cx="18" cy="122" r="2.5" fill="${w.a}"/><circle cx="152" cy="18" r="2.5" fill="${w.a}"/>`;
   let pet='';for(let k=0;k<8;k++)pet+=`<ellipse cx="240" cy="96" rx="5" ry="14" transform="rotate(${k*45} 240 110)" fill="none" stroke="${w.a}" stroke-width="1"/>`;
   return`<defs>${foil('fo',w.a)}<radialGradient id="vel" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="${mix(w.bg,'#ffffff',.12)}"/><stop offset="1" stop-color="${mix(w.bg,'#000000',.25)}"/></radialGradient></defs>
   <rect width="480" height="672" fill="url(#vel)"/><rect x="14" y="14" width="452" height="644" fill="none" stroke="url(#fo)" stroke-width="1.4"/><rect x="22" y="22" width="436" height="628" fill="none" stroke="url(#fo)" stroke-width=".5"/>
   <g class="fx d1"><g transform="translate(22 22)">${c}</g><g transform="translate(458 22) scale(-1 1)">${c}</g><g transform="translate(22 650) scale(1 -1)">${c}</g><g transform="translate(458 650) scale(-1 -1)">${c}</g>
   ${pet}<circle cx="240" cy="110" r="4" fill="${w.a}"/><path d="M196 110H218M262 110H284M206 600H274" stroke="${w.a}" stroke-width=".8"/><path d="${star(240,600,7)}" fill="${w.a}"/></g>`}}
};
window.THEMES=T;window.THEME_MIX=mix;window.THEME_DARK=c=>{const[r,g,b]=hx(c);return(.299*r+.587*g+.114*b)<110};window.THEME_IDS=Object.keys(T);
})();
