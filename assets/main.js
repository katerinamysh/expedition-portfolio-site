/* ================= Données ================= */
const EXPS=[
 {id:"lente",type:"journee",scene:"foret",ink:"#24452c",title:"Brame du cerf à Lente",place:"Forêt de Lente, Drôme",lat:44.98,lon:5.32,
  days:"1 jour",km:"12 km",dplus:"+350 m",level:"1 / 4",group:"4–8",months:[9,10],price:"70 €",
  text:"Une journée dans l'une des plus grandes forêts du Vercors, à suivre les indices laissés par les cerfs, chevreuils et sangliers, puis un affût au crépuscule pour écouter le brame.",
  stages:[["11","Maison forestière de Lente → combe de Fontaine","veg","7 km","—"],["12","Affût au crépuscule en lisière de prairie","open","5 km","retour 21 h"]]},
 {id:"bourne",type:"eau",scene:"gorge",ink:"#14485c",title:"Canyon des gorges de la Bourne",place:"Choranche, Isère",lat:45.07,lon:5.39,
  days:"2 jours",km:"6 km",dplus:"−420 m",level:"2 / 4",group:"4–6",months:[6,7,8,9],price:"190 €",
  text:"Deux jours dans l'eau et sous la roche : la rivière souterraine de Choranche le premier jour, puis une descente de canyon avec sauts, toboggans et rappels.",
  stages:[["21","Grotte de Choranche et résurgence","water","2 km","gîte"],["22","Descente du canyon : sauts, toboggans, rappels","water","4 km","—"]]},
 {id:"raquettes",type:"neige",scene:"neige",ink:"#1d2c4f",title:"Raquettes et cabanes",place:"Corrençon-en-Vercors",lat:45.03,lon:5.53,
  days:"2 jours",km:"24 km",dplus:"+700 m",level:"2 / 4",group:"4–8",months:[1,2,3],price:"220 €",
  text:"Deux jours de raquettes dans la forêt enneigée, une nuit en cabane de berger au poêle à bois et un retour par les grandes combes blanches de Darbounouse.",
  stages:[["31","Corrençon → cabane de Carrette","veg","11 km","cabane"],["32","Carrette → Darbounouse → Corrençon","open","13 km","—"]]},
 {id:"plateaux",type:"marche",scene:"plateau",ink:"#5a3d1e",title:"Traversée des Hauts-Plateaux",place:"Réserve naturelle des Hauts-Plateaux",lat:44.955,lon:5.495,
  days:"4 jours",km:"62 km",dplus:"+2 100 m",level:"3 / 4",group:"4–8",months:[6,7,8,9,10],price:"460 €",
  text:"Quatre jours sans route ni village, entre lapiaz, alpages et pins à crochets, jusqu'à la vue sur le Mont Aiguille. Bivouac dans le respect des règles de la réserve.",
  stages:[["41","Corrençon → Darbounouse","veg","15 km","bivouac"],["42","Darbounouse → Pré Peyret","open","17 km","bivouac"],["43","Pré Peyret → Pas de l'Aiguille","open","16 km","bivouac"],["44","Pas de l'Aiguille → Richardière","veg","14 km","—"]]},
 {id:"veymont",type:"marche",scene:"aiguille",ink:"#3a2a52",title:"Grand Veymont, toit du Vercors",place:"Gresse-en-Vercors, Isère",lat:44.866,lon:5.524,
  days:"1 jour",km:"17 km",dplus:"+1 100 m",level:"3 / 4",group:"4–8",months:[6,7,8,9,10],price:"85 €",
  text:"L'ascension du plus haut sommet du massif, à 2 341 m, avec un passage par les prairies d'altitude où se croisent souvent les bouquetins.",
  stages:[["51","Gresse-en-Vercors → Pas de la Ville","veg","6 km","—"],["52","Pas de la Ville → sommet, 2 341 m","open","3 km","—"],["53","Retour par les alpages de la Ville","open","8 km","—"]]}
];
const MOIS=["J","F","M","A","M","J","J","A","S","O","N","D"];
const START={name:"Saint-Martin-en-Vercors",lat:44.99,lon:5.44};
const PLACES=[ // villages et sommets dessinés sur la carte
 {n:"Villard-de-Lans",lat:45.072,lon:5.553},{n:"Pont-en-Royans",lat:45.063,lon:5.342},{n:"La Chapelle-en-Vercors",lat:44.97,lon:5.415,dy:16},
 {n:"Gresse-en-Vercors",lat:44.9,lon:5.565},{n:"Vif",lat:45.055,lon:5.672},{n:"Monestier-de-Clermont",lat:44.917,lon:5.635},
 {n:"Mont Aiguille 2 087",lat:44.842,lon:5.553,peak:1},{n:"Grand Veymont 2 341",lat:44.866,lon:5.524,peak:1,dy:22}
];
const REGIONS=[{n:"HAUTS-PLATEAUX",lat:44.91,lon:5.43},{n:"ROYANS",lat:45.1,lon:5.24},{n:"TRIÈVES",lat:44.86,lon:5.72},{n:"DRAC",lat:45.0,lon:5.735,rot:-1.45}];
const DRAC=[[44.82,5.705],[44.88,5.695],[44.93,5.69],[44.98,5.7],[45.03,5.69],[45.13,5.705]];

/* ================= Outils ================= */
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function hexA(h,a){const c=h.replace("#","");const n=parseInt(c.length==3?c.replace(/./g,"$&$&"):c,16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}
const sig=z=>1/(1+Math.exp(-z));
function segDist(la,lo,a,b){const C=.707,px=(lo-a[1])*C,py=la-a[0],qx=(b[1]-a[1])*C,qy=b[0]-a[0],t=Math.max(0,Math.min(1,(px*qx+py*qy)/(qx*qx+qy*qy)));return Math.hypot(px-qx*t,py-qy*t)}
const gd=(la,lo,c)=>Math.hypot((lo-c[1])*.707,la-c[0]);

/* Altitude approximative du Vercors (m) */
function elev(la,lo){
  const east=5.545+(la-44.84)*.4,west=5.28+(la-44.9)*.15;
  const mask=sig((lo-west)*90)*sig((east-lo)*450);
  const valley=260+260*sig((lo-5.45)*15)+40*Math.sin(la*90+lo*70);
  const plateau=1080+620*sig((44.98-la)*25)*sig((lo-5.42)*30)+90*Math.sin(la*140)*Math.cos(lo*120)+50*Math.sin(lo*260+la*80);
  let e=valley+mask*(plateau-valley);
  e+=mask*650*Math.exp(-((gd(la,lo,[44.866,5.524])/.028)**2));
  e+=320*Math.exp(-((gd(la,lo,[45.15,5.65])/.03)**2));
  e+=1560*Math.exp(-((gd(la,lo,[44.842,5.553])/.0065)**4));
  e-=mask*520*Math.exp(-((segDist(la,lo,[45.075,5.5],[45.06,5.33])/.008)**2));
  e-=mask*60*Math.exp(-((gd(la,lo,[45.07,5.55])/.03)**2));
  return e;
}

/* ================= Carte topographique ================= */
let proj=null;
function topo(){
  const cv=document.getElementById("topo");const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
  const dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;const x=cv.getContext("2d");x.scale(dpr,dpr);
  const latMax=45.13,latSpan=.31,lonSpan=latSpan*(W/H)/.707,lonMin=5.45-(W<760?.55:.6)*lonSpan;
  const P=(la,lo)=>[(lo-lonMin)/lonSpan*W,(latMax-la)/latSpan*H];
  const U=(px,py)=>[latMax-py/H*latSpan,lonMin+px/W*lonSpan];
  proj=P;
  const paper=css("--paper"),open=css("--open"),veg=css("--veg"),water=css("--water"),contour=css("--contour"),over=css("--over"),ink=css("--ink");
  x.fillStyle=paper;x.fillRect(0,0,W,H);
  const r=rng(7),G=(la,lo)=>.5+.3*Math.sin(lo*95+1.3)*Math.cos(la*120-.7)+.2*Math.sin(lo*230+la*170);
  const step=3;
  for(let py=0;py<H;py+=step)for(let px=0;px<W;px+=step){const[la,lo]=U(px,py),e=elev(la,lo);let c=null;
    if(e>1680)c=open;else if(e>1500)c=hexA(open,.45);else if(e<560)c=hexA(open,.3);else if(G(la,lo)<.2)c=veg;
    if(c){x.fillStyle=c;x.fillRect(px,py,step,step)}}
  // lac de Monteynard et Drac
  x.strokeStyle=water;x.lineWidth=2.5;x.lineJoin="round";x.beginPath();DRAC.forEach((p,i)=>{const q=P(...p);i?x.lineTo(...q):x.moveTo(...q)});x.stroke();
  x.fillStyle=water;x.beginPath();const lk=P(44.95,5.692);x.ellipse(lk[0],lk[1],5,(.035/latSpan)*H,0,0,7);x.fill();
  x.beginPath();[[45.075,5.5],[45.066,5.45],[45.06,5.33]].forEach((p,i)=>{const q=P(...p);i?x.lineTo(...q):x.moveTo(...q)});x.lineWidth=1.8;x.stroke();
  // courbes de niveau
  const s=5,cols=Math.ceil(W/s)+1,rows=Math.ceil(H/s)+1,grid=new Float32Array(cols*rows);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const[la,lo]=U(i*s,j*s);grid[j*cols+i]=elev(la,lo)}
  x.strokeStyle=contour;x.lineCap="round";
  for(let L=300;L<=2300;L+=100){x.lineWidth=L%500==0?1.7:.8;x.beginPath();
    for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
      const a=grid[j*cols+i],b=grid[j*cols+i+1],c=grid[(j+1)*cols+i+1],d=grid[(j+1)*cols+i];
      const idx=(a>L)<<3|(b>L)<<2|(c>L)<<1|(d>L);if(idx===0||idx===15)continue;
      const X=i*s,Y=j*s,lp=(p,q)=>(L-p)/(q-p);
      const T=[X+s*lp(a,b),Y],R=[X+s,Y+s*lp(b,c)],B=[X+s*lp(d,c),Y+s],Lf=[X,Y+s*lp(a,d)];
      const seg=(p,q)=>{x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1])};
      switch(idx){case 1:case 14:seg(Lf,B);break;case 2:case 13:seg(B,R);break;case 3:case 12:seg(Lf,R);break;case 4:case 11:seg(T,R);break;
        case 5:seg(Lf,T);seg(B,R);break;case 6:case 9:seg(T,B);break;case 7:case 8:seg(Lf,T);break;case 10:seg(T,R);seg(Lf,B);break}}
    x.stroke()}
  const mobile=W<760;
  // noms de régions
  x.fillStyle=hexA(ink,.45);x.textBaseline="middle";x.textAlign="center";
  REGIONS.forEach(g=>{const[px,py]=P(g.lat,g.lon);x.save();x.translate(px,py);if(g.rot)x.rotate(g.rot);x.font=`800 ${mobile?11:14}px Anybody, sans-serif`;
    try{x.letterSpacing=mobile?"3px":"6px"}catch(_){};x.fillText(g.n,0,0);x.restore()});
  try{x.letterSpacing="0px"}catch(_){}
  // villages et sommets
  x.textAlign="left";
  PLACES.forEach(p=>{const[px,py]=P(p.lat,p.lon);x.fillStyle=ink;
    if(p.peak){x.beginPath();x.moveTo(px,py-5);x.lineTo(px+5,py+4);x.lineTo(px-5,py+4);x.closePath();x.fill()}
    else{x.beginPath();x.arc(px,py,3.2,0,7);x.fill()}
    if(!mobile){x.font="600 11px 'Martian Mono', monospace";x.fillStyle=ink;x.fillText(p.n,px+8,py+(p.dy||0))}});
  // sentier GR91 (approximatif)
  x.strokeStyle=ink;x.lineWidth=1.1;x.setLineDash([5,4]);x.beginPath();
  [[45.06,5.6],[45.03,5.535],[44.955,5.5],[44.9,5.505],[44.85,5.53]].forEach((p,i)=>{const q=P(...p);i?x.lineTo(...q):x.moveTo(...q)});x.stroke();x.setLineDash([]);
  // parcours en surimpression
  const R0=mobile?15:22,pts=[P(START.lat,START.lon),...EXPS.map(e=>P(e.lat,e.lon))];
  x.strokeStyle=over;x.lineWidth=mobile?2.2:3;x.fillStyle=over;
  for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,r1=i===0?R0*1.15:R0;
    x.beginPath();x.moveTo(a[0]+ux*(r1+4),a[1]+uy*(r1+4));x.lineTo(b[0]-ux*(R0+4),b[1]-uy*(R0+4));x.stroke()}
  const[sx,sy]=pts[0],t=R0*1.25;x.beginPath();x.moveTo(sx,sy-t);x.lineTo(sx+t*.87,sy+t*.5);x.lineTo(sx-t*.87,sy+t*.5);x.closePath();x.stroke();
  pts.slice(1).forEach((p,i)=>{x.beginPath();x.arc(p[0],p[1],R0,0,7);x.stroke();if(i===pts.length-2){x.beginPath();x.arc(p[0],p[1],R0*.65,0,7);x.stroke()}});
  placeControls(W,H);
}
function placeControls(W,H){
  document.getElementById("ctrls").innerHTML=EXPS.map((e,i)=>{const[px,py]=proj(e.lat,e.lon),left=i===1;
    return`<a class="ctrl ${left?"left":""}" style="left:${px/W*100}%;top:${py/H*100}%" href="expeditions.html#exp-${e.id}" aria-label="Poste ${i+1} : ${e.title}"><span>${i+1} · ${e.title}</span></a>`}).join("");
}

/* ================= Photos tramées ================= */
function ridge(r,f){const p=[r()*6,r()*6,r()*6];return t=>Math.sin(t*f*6.28+p[0])*.5+Math.sin(t*f*13.1+p[1])*.3+Math.sin(t*f*29.7+p[2])*.2}
const SHAPES={
  mesa:(t)=>2/(1+((t-.62)/.11)**8)-1,
  cliff:(t)=>2*sig((t-.35)*35)-1
};
function spruce(x,cx,y,h,c){x.fillStyle=c;x.beginPath();const w=h*.3;for(let i=0;i<4;i++){const t=y-h*i*.22;x.moveTo(cx-w*(1-i*.2),t);x.lineTo(cx,t-h*.42);x.lineTo(cx+w*(1-i*.2),t)}x.fill()}
const SC={ // gris : 0 = encre pleine, 255 = papier ; couche = [gris, base, amplitude, fréquence, arbres, forme]
 plateau:{seed:3,sky:[205,250],sun:[.3,.3,.05],L:[[200,.56,.03,2],[165,.62,.025,3,.12],[130,.72,.02,5,.08],[90,.86,.015,9,.05]],lapiaz:1},
 neige:{seed:11,sky:[170,235],L:[[215,.48,.08,2],[235,.62,.05,3],[250,.78,.02,4],[60,.84,.02,5,1.2]],snow:1},
 gorge:{seed:5,sky:[225,250],gorge:1},
 foret:{seed:9,sky:[235,150],rays:1,L:[[175,.5,.05,3,1.4],[120,.66,.04,4,1.7],[50,.84,.03,6,2]]},
 aiguille:{seed:21,sky:[150,235],sun:[.25,.35,.04],L:[[120,.42,.2,1,0,"mesa"],[175,.7,.06,2.2],[95,.8,.04,3,.6]]},
 portrait:{seed:14,sky:[200,245],person:1,L:[[170,.5,.18,1,0,"cliff"],[70,.66,.02,6]]}
};
function lumScene(S,W,H){
  const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),r=rng(S.seed),g=v=>`rgb(${v},${v},${v})`;
  const sk=x.createLinearGradient(0,0,0,H);sk.addColorStop(0,g(S.sky[0]));sk.addColorStop(1,g(S.sky[1]));x.fillStyle=sk;x.fillRect(0,0,W,H);
  if(S.sun){const[a,b,s]=S.sun,R=Math.max(W,H)*s;const gl=x.createRadialGradient(W*a,H*b,0,W*a,H*b,R*5);gl.addColorStop(0,"rgba(255,255,255,1)");gl.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=gl;x.fillRect(0,0,W,H);x.fillStyle="#fff";x.beginPath();x.arc(W*a,H*b,R,0,7);x.fill()}
  if(S.rays)for(let i=0;i<6;i++){const x0=W*(.3+r()*.5);x.fillStyle="rgba(255,255,255,.12)";x.beginPath();x.moveTo(x0,0);x.lineTo(x0+W*.07,0);x.lineTo(x0-W*.1,H);x.lineTo(x0-W*.2,H);x.fill()}
  if(S.gorge){ // parois de canyon et rivière
    const wg=x.createLinearGradient(0,H*.55,0,H);wg.addColorStop(0,g(230));wg.addColorStop(1,g(150));x.fillStyle=wg;x.fillRect(0,H*.55,W,H*.45);
    for(let i=0;i<70;i++){x.fillStyle="rgba(255,255,255,.6)";x.fillRect(r()*W,H*(.58+r()*.4),W*(.03+r()*.08),1)}
    [[0,1],[1,-1]].forEach(([side,dir])=>{x.fillStyle=g(side?55:80);x.beginPath();const x0=side*W;x.moveTo(x0,0);
      for(let j=0;j<=40;j++){const y=j/40*H,w=W*(.28+.12*Math.sin(j*.7+side*2)+.05*r()+(j/40)*.08);x.lineTo(x0+dir*w,y)}x.lineTo(x0,H);x.fill();
      x.strokeStyle=g(side?95:120);x.lineWidth=1;for(let k=0;k<14;k++){const y=r()*H;x.beginPath();x.moveTo(x0,y);x.lineTo(x0+dir*W*(.15+r()*.15),y+r()*8);x.stroke()}});
  }
  (S.L||[]).forEach(([v,b,a,f,trees,shape])=>{const fn=shape?SHAPES[shape]:ridge(r,f),nz=ridge(r,8),pts=[];for(let i=0;i<=120;i++){const t=i/120;pts.push([t*W,H*(b-a*fn(t)-(shape?.006*nz(t):0))])}
    x.fillStyle=g(v);x.beginPath();x.moveTo(0,H);pts.forEach(p=>x.lineTo(p[0],p[1]));x.lineTo(W,H);x.fill();
    if(shape){x.strokeStyle=g(Math.max(0,v-40));x.lineWidth=1;for(let k=0;k<30;k++){const t=r();const p=pts[Math.round(t*120)];x.beginPath();x.moveTo(p[0],p[1]+2);x.lineTo(p[0]+(r()-.5)*3,H*(b+.1));x.stroke()}}
    if(trees){const n=Math.floor(W/8*trees);for(let i=0;i<n;i++){const p=pts[Math.round(r()*120)];spruce(x,p[0],p[1]+2,H*(.03+r()*.05)*(b+.25),g(v))}}});
  if(S.lapiaz){x.strokeStyle=g(70);x.lineWidth=1;for(let i=0;i<90;i++){const y=H*(.75+r()*.25),x0=r()*W;x.beginPath();x.moveTo(x0,y);x.lineTo(x0+W*(.02+r()*.05),y+(r()-.5)*4);x.stroke()}}
  if(S.snow){x.fillStyle="rgba(255,255,255,.9)";for(let i=0;i<W*H/70;i++)x.fillRect(r()*W,r()*H,1.2,1.2)}
  if(S.person){const px=W*.32,py=H*.68,h=H*.3;x.fillStyle="#111";x.beginPath();x.arc(px,py-h*.88,h*.08,0,7);x.fill();x.beginPath();x.moveTo(px-h*.13,py-h*.76);x.lineTo(px+h*.13,py-h*.76);x.lineTo(px+h*.09,py-h*.32);x.lineTo(px-h*.09,py-h*.32);x.fill();x.fillRect(px-h*.08,py-h*.33,h*.06,h*.33);x.fillRect(px+h*.02,py-h*.33,h*.06,h*.33);x.fillRect(px-h*.19,py-h*.74,h*.08,h*.34);x.fillRect(px+h*.15,py-h*.8,h*.025,h*.8)}
  return x.getImageData(0,0,W,H).data;
}
function halftone(cv){
  const S=SC[cv.dataset.scene];if(!S||cv.hidden)return;const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
  const dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;const x=cv.getContext("2d");x.scale(dpr,dpr);
  const cell=W<420?4.2:5,cw=Math.ceil(W/cell),ch=Math.ceil(H/cell),d=lumScene(S,cw,ch);
  x.fillStyle="#f4f1ea";x.fillRect(0,0,W,H);x.fillStyle=cv.dataset.ink||"#1b1814";
  for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const l=d[(j*cw+i)*4]/255,rad=(1-l)**.9*cell*.62;if(rad<.25)continue;
    const ox=(j%2)*cell*.5;x.beginPath();x.arc(i*cell+ox+cell/2,j*cell+cell/2,rad,0,7);x.fill()}
  if(cv.dataset.mark!=="0"){const rr=rng(S.seed+3),mx=W*(.25+rr()*.5),my=H*(.2+rr()*.25),R=Math.min(W,H)*.09;
    x.strokeStyle="#a3217f";x.lineWidth=3;x.beginPath();x.arc(mx,my,R,0,7);x.stroke();
    x.fillStyle="#a3217f";x.font=`900 ${Math.round(R*.9)}px Anybody, sans-serif`;x.textBaseline="middle";x.fillText(cv.dataset.mark||"",mx+R*1.15,my-R)}
}

/* ================= Rendu ================= */
const terrainColor={open:"var(--open)",veg:"var(--veg)",water:"var(--water)"};
if(document.getElementById("posts"))document.getElementById("posts").innerHTML=[EXPS[3],EXPS[2],EXPS[4]].map(e=>`
 <a class="post" href="expeditions.html#exp-${e.id}">
  <figure class="halftone" data-photo="${e.id}"><canvas data-scene="${e.scene}" data-ink="${e.ink}" data-mark="${EXPS.indexOf(e)+1}" aria-label="Paysage : ${e.place}"></canvas></figure>
  <h3>${e.title}</h3><p>${e.place} · ${e.days} · ${e.km}</p>
 </a>`).join("");
if(document.getElementById("exp-list"))document.getElementById("exp-list").innerHTML=EXPS.map((e,i)=>`
 <article class="exp" id="exp-${e.id}" data-type="${e.type}">
  <figure class="halftone" data-photo="${e.id}"><canvas data-scene="${e.scene}" data-ink="${e.ink}" data-mark="${i+1}" aria-label="Paysage : ${e.place}"></canvas></figure>
  <div class="exp-head">
   <div class="exp-top"><span class="num" aria-hidden="true">${i+1}</span><div class="exp-name"><h2>${e.title}</h2><p class="where">${e.place}</p></div></div>
   <p>${e.text}</p>
  </div>
  <div class="exp-frames">
   <dl class="facts" style="margin:0"><div><dt>Durée</dt><dd>${e.days}</dd></div><div><dt>Distance</dt><dd>${e.km}</dd></div><div><dt>Dénivelé</dt><dd>${e.dplus}</dd></div><div><dt>Niveau</dt><dd>${e.level}</dd></div></dl>
   <div class="sheet-wrap"><table class="sheet">
    <thead><tr><th>N°</th><th>Étape</th><th>Dist.</th><th>Nuit</th></tr></thead>
    <tbody>
     <tr class="h"><td colspan="4">${e.title.toUpperCase()} · ${e.km} · ${e.dplus}</td></tr>
     ${e.stages.map((s,k)=>`<tr><td class="n">${k+1}</td><td>${s[1]}</td><td class="d">${s[3]}</td><td class="ar">${s[4]}</td></tr>`).join("")}
     <tr class="fin"><td colspan="4">◎ Groupe de ${e.group} personnes · matériel collectif fourni</td></tr>
    </tbody></table></div>
  </div>
  <div class="exp-end">
   <div class="season" aria-label="Mois de départ">${MOIS.map((m,k)=>`<span class="${e.months.includes(k+1)?"on":""}">${m}</span>`).join("")}</div>
   <div class="exp-foot"><span class="price">${e.price} <small>par personne</small></span><a class="btn btn-over" href="contact.html?parcours=${e.id}">Demander une date</a></div>
  </div>
 </article>`).join("");
const sel=document.getElementById("f-exp");
if(sel)sel.innerHTML=`<option value="">Je ne sais pas encore</option>`+EXPS.map((e,i)=>`<option value="${e.id}">${i+1} · ${e.title} (${e.days})</option>`).join("");

/* ================= Vraies photos (Wikimedia Commons) =================
   Elles s'affichent dès que le site est hébergé (GitHub Pages…). Si une image ne charge pas,
   l'illustration tramée dessinée en canvas reste affichée. Vérifier auteur et licence sur la page de chaque fichier. */
const PHOTOS={
 plateaux:{file:"Randonneur devant le Mont Aiguille et la barrière est du Vercors.jpg",by:"Wikimedia Commons",lic:""},
 veymont:{file:"Le Mont-Aiguille et le Grand Veymont vu du pas du Serpaton, Gresse-en-Vercors.jpg",by:"Wikimedia Commons",lic:""},
 bourne:{file:"Pont-en-Royans.jpg",by:"Xavier Cazin",lic:"CC BY-SA 2.0"},
 raquettes:{file:"Vassieux-en-Vercors hiver img 5642.jpg",by:"Wikimedia Commons",lic:""},
 lente:{file:"Soleil couchant sur le Vercors.jpg",by:"Guillaume Piolle",lic:"CC BY 3.0"},
 guide:{file:"Mont Aiguile Chichilianne.jpg",by:"Berrucomons",lic:"CC BY-SA 3.0"},
 contact:{file:"Pano Voreppe vercors.jpg",by:"Wikimedia Commons",lic:""}
};
function loadPhotos(){
  document.querySelectorAll("figure[data-photo]:not([data-tried])").forEach(f=>{
    const ph=PHOTOS[f.dataset.photo];f.dataset.tried="1";if(!ph)return;
    const cv=f.querySelector("canvas"),name=ph.file.replace(/ /g,"_");
    const img=new Image();img.alt=cv?cv.getAttribute("aria-label")||"":"";img.loading="lazy";img.decoding="async";
    img.onload=()=>{f.style.setProperty("--ink-photo",cv?.dataset.ink||"#1b1814");f.classList.add("photo-on");if(cv)cv.hidden=true;
      const a=document.createElement("a");a.className="credit";a.href="https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(name);a.target="_blank";a.rel="noopener";
      a.textContent="Photo : "+ph.by+(ph.lic?" · "+ph.lic:"");f.appendChild(a)};
    img.onerror=()=>img.remove();
    img.src="https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(name)+"?width=1400";
    f.insertBefore(img,cv?cv.nextSibling:f.firstChild);
  });
}
loadPhotos();

function drawVisible(){const p=document.querySelector("[data-page]:not([hidden])");if(!p)return;p.querySelectorAll("canvas[data-scene]").forEach(halftone)}

/* ================= Pages =================
   Le site est découpé en trois fichiers : index.html (départ), expeditions.html, contact.html.
   Les anciennes adresses en # (…/#expeditions) renvoient vers la bonne page. */
(function(){const old={"#depart":"index.html","#expeditions":"expeditions.html","#arrivee":"contact.html"}[location.hash];if(old)location.replace(old)})();
function route(){
  drawVisible();
  /* Parcours choisi depuis un bouton « Demander une date » : contact.html?parcours=… */
  const want=new URLSearchParams(location.search).get("parcours");
  if(sel&&want&&EXPS.some(e=>e.id===want))sel.value=want;
}

/* ================= Filtres : durée, distance, niveau =================
   Les listes se construisent à partir des données EXPS : ajouter un parcours ajoute ses options. */
const KM_RANGES=[{v:"0-10",t:"Moins de 10 km",min:0,max:10},{v:"10-20",t:"10 à 20 km",min:10,max:20},
  {v:"20-40",t:"20 à 40 km",min:20,max:40},{v:"40-999",t:"Plus de 40 km",min:40,max:999}];
const num=s=>parseFloat(String(s).replace(/\s/g,"").replace(",","."));
const kmOf=e=>num(e.km),dayOf=e=>num(e.days),lvlOf=e=>num(e.level);
const uniq=a=>[...new Set(a)].sort((x,y)=>x-y);
const FLT={
  days:{all:"Toutes les durées",opts:()=>uniq(EXPS.map(dayOf)).map(d=>({v:String(d),t:d+(d>1?" jours":" jour")})),test:(e,v)=>dayOf(e)===+v},
  km:{all:"Toutes les distances",opts:()=>KM_RANGES.filter(r=>EXPS.some(e=>kmOf(e)>=r.min&&kmOf(e)<r.max)),
      test:(e,v)=>{const r=KM_RANGES.find(r=>r.v===v);return kmOf(e)>=r.min&&kmOf(e)<r.max}},
  level:{all:"Tous les niveaux",opts:()=>uniq(EXPS.map(lvlOf)).map(l=>({v:String(l),t:"Niveau "+l+" / 4"})),test:(e,v)=>lvlOf(e)===+v}
};
const fltSel=[...document.querySelectorAll(".flt select")];
fltSel.forEach(s=>{const f=FLT[s.dataset.key];s.innerHTML=`<option value="">${f.all}</option>`+f.opts().map(o=>`<option value="${o.v}">${o.t}</option>`).join("");s.addEventListener("change",applyFilters)});
function applyFilters(){
  let shown=0;
  EXPS.forEach(e=>{const ok=fltSel.every(s=>!s.value||FLT[s.dataset.key].test(e,s.value));
    document.getElementById("exp-"+e.id).hidden=!ok;if(ok)shown++});
  fltSel.forEach(s=>s.closest(".flt").classList.toggle("on",!!s.value));
  document.getElementById("flt-reset").disabled=fltSel.every(s=>!s.value);
  document.getElementById("flt-empty").hidden=shown>0;
  requestAnimationFrame(()=>document.querySelectorAll(".exp:not([hidden]) canvas").forEach(halftone));
}
document.getElementById("flt-reset")?.addEventListener("click",()=>{fltSel.forEach(s=>s.value="");applyFilters()});

document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",()=>{
  const el=document.getElementById(b.dataset.copy);const done=()=>{b.textContent="Copié";setTimeout(()=>b.textContent="Copier",1600)};
  const pick=()=>{const rg=document.createRange();rg.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(rg);b.textContent="Sélectionné"};
  try{navigator.clipboard.writeText(el.textContent).then(done,pick)}catch(_){pick()}
}));

document.getElementById("contact-form")?.addEventListener("submit",e=>{
  e.preventDefault();const f=e.target,err=document.getElementById("f-err"),ok=document.getElementById("f-ok");
  const nom=f.nom.value.trim(),mail=f.mail.value.trim();
  if(!nom||!/^\S+@\S+\.\S+$/.test(mail)){err.hidden=false;ok.hidden=true;return}
  err.hidden=true;
  const exp=EXPS.find(x=>x.id===f.exp.value);
  ok.textContent=`Merci ${nom.split(" ")[0]} ! Ceci est une maquette : rien n'a été envoyé. Sur le vrai site, Julien vous répondrait à ${mail}${exp?" au sujet du parcours « "+exp.title+" »":""}.`;ok.hidden=false;
});

/* ================= Prochain départ (automatique) =================
   La bande affiche toute seule le prochain départ à venir qui a encore des places.
   Option A : tenir la liste ci-dessous à jour (les dates passées disparaissent seules).
   Option B : coller dans DEPARTS_CSV l'adresse d'une Google Sheet « publiée sur le web » au format CSV,
   avec les colonnes : parcours,debut,fin,places  (ex. plateaux,2027-06-12,2027-06-15,3).
   Le guide modifie la feuille, le site suit, sans toucher au code. */
const DEPARTS=[
 {exp:"raquettes",start:"2027-02-13",end:"2027-02-14",places:4},
 {exp:"plateaux",start:"2027-06-12",end:"2027-06-15",places:3},
 {exp:"bourne",start:"2027-07-03",end:"2027-07-04",places:5},
 {exp:"veymont",start:"2027-07-17",end:"2027-07-17",places:6},
 {exp:"lente",start:"2027-09-25",end:"2027-09-25",places:8}
];
const DEPARTS_CSV="";
function dateRange(a,b){
  const d1=new Date(a+"T12:00"),d2=new Date(b+"T12:00"),f=o=>d=>d.toLocaleDateString("fr-FR",o);
  if(a===b)return"le "+f({day:"numeric",month:"long"})(d1);
  if(d1.getMonth()===d2.getMonth())return`du ${d1.getDate()} au ${f({day:"numeric",month:"long"})(d2)}`;
  return`du ${f({day:"numeric",month:"long"})(d1)} au ${f({day:"numeric",month:"long"})(d2)}`;
}
function renderBand(list){
  const today=new Date();today.setHours(0,0,0,0);
  const next=list.filter(d=>EXPS.some(e=>e.id===d.exp)&&d.places>0&&new Date(d.start+"T12:00")>=today)
    .sort((a,b)=>a.start.localeCompare(b.start))[0];
  const txt=document.getElementById("band-txt"),btn=document.getElementById("band-btn");if(!txt||!btn)return;
  if(!next){txt.textContent="Nouvelles dates bientôt en ligne. Écrivez au guide pour être prévenu.";btn.textContent="Écrire au guide";btn.href="contact.html";return}
  const e=EXPS.find(x=>x.id===next.exp),t=e.title.charAt(0).toLowerCase()+e.title.slice(1);
  txt.textContent=`Prochain départ : ${t}, ${dateRange(next.start,next.end)}.`;
  btn.href="contact.html?parcours="+e.id;btn.textContent="Réserver une place";
}
renderBand(DEPARTS);
if(DEPARTS_CSV)fetch(DEPARTS_CSV).then(r=>r.text()).then(csv=>{
  const rows=csv.trim().split(/\r?\n/).slice(1).map(l=>l.split(",").map(s=>s.trim().replace(/^"|"$/g,"")))
    .filter(r=>r.length>=4).map(([exp,start,end,places])=>({exp,start,end:end||start,places:+places}));
  if(rows.length)renderBand(rows);
}).catch(()=>{});
/* Le bouton « Réserver » grossit une fois quand la bande arrive à l'écran */
if("IntersectionObserver" in window&&document.getElementById("band")){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){document.getElementById("band-btn").classList.add("pop");io.disconnect()}}),{threshold:.9});
  io.observe(document.getElementById("band"));
}

let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(drawVisible,150)});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",drawVisible);
new MutationObserver(drawVisible).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
(document.fonts?document.fonts.ready:Promise.resolve()).then(drawVisible);
/* Hauteur réelle de l'en-tête (avec le cadre fin), pour que le premier écran mobile tombe juste */
function setHdr(){const hd=document.querySelector("header.site");document.documentElement.style.setProperty("--hdr",Math.ceil(hd.getBoundingClientRect().bottom+scrollY+parseFloat(getComputedStyle(document.body).paddingBottom))+"px")}
setHdr();addEventListener("resize",setHdr);if("ResizeObserver" in window)new ResizeObserver(setHdr).observe(document.querySelector("header.site"));
route();

/* ================= Google Maps =================
   1. Crée une clé sur https://console.cloud.google.com/google/maps-apis (API « Maps JavaScript »).
   2. Colle-la ci-dessous. Sans clé, Google affiche la carte assombrie avec un filigrane.
   3. Restreins la clé à ton domaine (ex. katerinamysh.github.io/*). */
const GOOGLE_MAPS_KEY="AIzaSyCMhZng6sFn5neCV62BPl1twkPIVxPo0HM"; // clé restreinte à katerinamysh.github.io/*

const MAP_STYLE=[ // coloris du site : papier, terrain découvert jaune, forêt verte, eau bleue, routes brunes, parcours violet
 {elementType:"geometry",stylers:[{color:"#ffffff"}]},
 {featureType:"landscape.natural.terrain",elementType:"geometry",stylers:[{color:"#ffe39a"}]},
 {featureType:"landscape.natural.landcover",elementType:"geometry",stylers:[{color:"#ffffff"}]},
 {featureType:"landscape.man_made",elementType:"geometry",stylers:[{color:"#f4f1ea"}]},
 {featureType:"poi",stylers:[{visibility:"off"}]},
 {featureType:"poi.park",elementType:"geometry",stylers:[{visibility:"on"},{color:"#b9e0b5"}]},
 {featureType:"water",elementType:"geometry",stylers:[{color:"#33a4d8"}]},
 {featureType:"water",elementType:"labels",stylers:[{visibility:"off"}]},
 {featureType:"road",elementType:"geometry",stylers:[{color:"#c7651f"},{weight:.6}]},
 {featureType:"road.highway",elementType:"geometry",stylers:[{color:"#c7651f"},{weight:1.4}]},
 {featureType:"road",elementType:"labels",stylers:[{visibility:"off"}]},
 {featureType:"transit",stylers:[{visibility:"off"}]},
 {featureType:"administrative",elementType:"geometry",stylers:[{visibility:"off"}]},
 {featureType:"administrative.locality",elementType:"labels.text.fill",stylers:[{color:"#1b1814"}]},
 {featureType:"administrative.neighborhood",stylers:[{visibility:"off"}]},
 {elementType:"labels.text.stroke",stylers:[{color:"#ffffff"},{weight:3}]},
 {elementType:"labels.icon",stylers:[{visibility:"off"}]}
];

function initMap(){
  const el=document.getElementById("gmap");el.innerHTML="";
  const map=new google.maps.Map(el,{
    mapTypeId:"terrain",styles:MAP_STYLE,disableDefaultUI:true,zoomControl:true,
    gestureHandling:"cooperative",backgroundColor:"#ffffff",center:{lat:44.98,lng:5.45},zoom:10
  });
  const pts=[START,...EXPS].map(p=>({lat:p.lat,lng:p.lon}));
  new google.maps.Polyline({map,path:pts,strokeColor:"#a3217f",strokeWeight:3,strokeOpacity:1});
  // cadrage : laisse de la place au cartouche à gauche sur grand écran
  const b=new google.maps.LatLngBounds();pts.forEach(p=>b.extend(p));
  const wide=innerWidth>760;map.fitBounds(b,wide?{top:60,right:260,bottom:60,left:Math.min(560,innerWidth*.42)}:40);
  // postes en HTML par-dessus la carte
  class Ov extends google.maps.OverlayView{
    onAdd(){
      this.div=document.createElement("div");this.div.style.position="absolute";
      this.items=[{p:START,html:'<div class="gm-start" title="Départ : '+START.name+'"></div>'},
        ...EXPS.map((e,i)=>({p:e,html:`<a class="gm-ctrl ${i===EXPS.length-1?"fin":""} ${i<=1?"left":""}" href="expeditions.html#exp-${e.id}" aria-label="Poste ${i+1} : ${e.title}"><span>${i+1} · ${e.title}</span></a>`}))];
      this.div.innerHTML=this.items.map(it=>it.html).join("");
      this.getPanes().overlayMouseTarget.appendChild(this.div);
      [...this.div.children].forEach(c=>google.maps.OverlayView.preventMapHitsAndPreventGestures?.(c));
    }
    draw(){const pr=this.getProjection();[...this.div.children].forEach((c,i)=>{const q=pr.fromLatLngToDivPixel(new google.maps.LatLng(this.items[i].p.lat,this.items[i].p.lon));c.style.left=q.x+"px";c.style.top=q.y+"px"})}
    onRemove(){this.div.remove()}
  }
  new Ov().setMap(map);
}
/* La carte Google ne se charge qu'après l'accord du visiteur : avant, aucune donnée ne part chez Google.
   En attendant, un croquis du parcours dessiné sur place, sans service extérieur. */
const MAP_OK="exp-carte-google";
function loadGoogle(){
  const el=document.getElementById("gmap");
  const s=document.createElement("script");
  s.src="https://maps.googleapis.com/maps/api/js?callback=initMap&v=weekly&language=fr&region=FR"+(GOOGLE_MAPS_KEY?"&key="+GOOGLE_MAPS_KEY:"");
  s.async=true;s.onerror=()=>{el.innerHTML='<p class="key-msg">La carte Google n\'a pas pu se charger. Vérifie ta connexion et la clé GOOGLE_MAPS_KEY.</p>'};
  window.initMap=initMap;document.head.appendChild(s);
}
function sketch(){
  const pts=[START,...EXPS],W=1000,H=600,pad=90;
  const la=pts.map(p=>p.lat),lo=pts.map(p=>p.lon),k=Math.cos(45*Math.PI/180);
  const x0=Math.min(...lo),x1=Math.max(...lo),y0=Math.min(...la),y1=Math.max(...la);
  const sc=Math.min((W-2*pad)/((x1-x0)*k||1),(H-2*pad)/((y1-y0)||1));
  const ox=(W-(x1-x0)*k*sc)/2,oy=(H-(y1-y0)*sc)/2;
  const P=p=>[ox+(p.lon-x0)*k*sc,oy+(y1-p.lat)*sc];
  const line=pts.map(p=>P(p).map(v=>v.toFixed(1)).join(",")).join(" ");
  const rings=[0,1,2,3,4,5].map(i=>`<ellipse cx="${W*.52}" cy="${H*.5}" rx="${180+i*90}" ry="${110+i*58}" />`).join("");
  const posts=EXPS.map((e,i)=>{const [x,y]=P(e);return `<circle cx="${x}" cy="${y}" r="14"/><text x="${x}" y="${y+5}">${i+1}</text>`}).join("");
  const [sx,sy]=P(START);
  return `<svg class="gm-sketch" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g class="rings">${rings}</g><polyline points="${line}"/><path class="st" d="M${sx-13} ${sy+11}L${sx} ${sy-13}L${sx+13} ${sy+11}Z"/><g class="posts">${posts}</g></svg>`;
}
(function mapConsent(){
  const el=document.getElementById("gmap");
  if(!el)return;
  let ok=false;try{ok=localStorage.getItem(MAP_OK)==="1"}catch(e){}
  if(ok){loadGoogle();return}
  el.innerHTML=sketch()+`<div class="gm-consent">
    <p class="gm-c-t">Carte interactive des parcours</p>
    <p class="gm-c-p">La carte est fournie par Google Maps. En l'affichant, votre adresse IP est transmise à Google.</p>
    <button type="button" class="btn btn-over" id="gm-show">Afficher la carte</button>
    <label class="gm-c-k"><input type="checkbox" id="gm-keep"> Toujours afficher sur ce site</label>
  </div>`;
  document.getElementById("gm-show").addEventListener("click",()=>{
    if(document.getElementById("gm-keep").checked){try{localStorage.setItem(MAP_OK,"1")}catch(e){}}
    el.innerHTML='<p class="key-msg">Chargement de la carte…</p>';loadGoogle();
  });
})();
