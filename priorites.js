/* ============================================================
   priorites.js — Rubrique « Les priorités en schémas »
   CODE_PRIO.scene(id)      -> grand schéma (320×260) avec ordre de passage
   CODE_PRIO.quiz(id)       -> schéma neutre 320×200 pour les questions du quiz
   CODE_PRIO.cards          -> situations (règle, piège, question d'entraînement)
   Vue de dessus, circulation à droite (France). Aucun texte dans les schémas :
   les numéros renvoient à la légende écrite sous le dessin.
   ============================================================ */
(function(){
  "use strict";
  const f=n=>Math.round(n*100)/100;
  const P={grass:"#d4e5c1",walk:"#ebe6da",kerb:"#b6ae9c",asph:"#4c525a",asph2:"#5a6068",line:"#f7f7f3",
    you:"#2563c9",other:"#d1492e",third:"#6b7684",ink:"#1d2733",one:"#1f9d55",two:"#e58a0c",three:"#64748b",
    glass:"#d6e8f7",dirt:"#c8a878"};
  const R=36, A=18, RC=18, SW=7;           // demi-largeur de chaussée, axe de voie, arrondi, trottoir
  const FONT='font-family="-apple-system,Segoe UI,Roboto,Arial,sans-serif"';

  function svg(w,h,inner,label){
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="cdlr-visual prio-visual" role="img"${label?` aria-label="${label}"`:""}>${inner}</svg>`;
  }
  // Rectangle dont chaque coin a son propre arrondi [haut-gauche, haut-droit, bas-droit, bas-gauche].
  function rrect(x,y,w,h,r){
    const [a,b,c,d]=r;
    return `M ${f(x+a)},${y} H ${f(x+w-b)} ${b?`Q ${f(x+w)},${y} ${f(x+w)},${f(y+b)}`:""} V ${f(y+h-c)} ${c?`Q ${f(x+w)},${f(y+h)} ${f(x+w-c)},${f(y+h)}`:""} H ${f(x+d)} ${d?`Q ${x},${f(y+h)} ${x},${f(y+h-d)}`:""} V ${f(y+a)} ${a?`Q ${x},${y} ${f(x+a)},${y}`:""} Z`;
  }
  // Bloc de bas-côté : trottoir + herbe, coin arrondi côté carrefour.
  function block(x,y,w,h,corner,sides){
    const r=[0,0,0,0]; if(corner>=0)r[corner]=RC;
    const ri=[0,0,0,0]; if(corner>=0)ri[corner]=Math.max(RC-SW,4);
    const s=sides; // trottoir sur les côtés qui touchent la route {t,r,b,l}
    const ix=x+(s.l?SW:0), iy=y+(s.t?SW:0), iw=w-(s.l?SW:0)-(s.r?SW:0), ih=h-(s.t?SW:0)-(s.b?SW:0);
    return `<path d="${rrect(x,y,w,h,r)}" fill="${P.walk}" stroke="${P.kerb}" stroke-width="1.2"/>`+
      `<path d="${rrect(ix,iy,iw,ih,ri)}" fill="${P.grass}"/>`;
  }
  function dash(x1,y1,x2,y2){return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${P.line}" stroke-width="2.4" stroke-dasharray="11 9" opacity=".9"/>`;}

  /* ---------- Carrefour en croix (ou en T sans branche nord) ---------- */
  function crossroads(W,H,cx,cy,o){
    o=o||{};
    let s=`<rect width="${W}" height="${H}" fill="${P.asph}"/>`;
    const L=-12, T=-12;
    if(o.tee){
      s+=block(L,T,W+24,cy-R-T,-1,{b:1});
    }else{
      s+=block(L,T,cx-R-L,cy-R-T,2,{r:1,b:1});
      s+=block(cx+R,T,W-cx-R+12,cy-R-T,3,{l:1,b:1});
    }
    s+=block(L,cy+R,cx-R-L,H-cy-R+12,1,{r:1,t:1});
    s+=block(cx+R,cy+R,W-cx-R+12,H-cy-R+12,0,{l:1,t:1});
    if(!o.tee)s+=dash(cx,0,cx,cy-R-8);
    s+=dash(cx,cy+R+8,cx,H)+dash(0,cy,cx-R-8,cy)+dash(cx+R+8,cy,W,cy);
    return s;
  }
  /* ---------- Route droite verticale ---------- */
  function straightRoad(W,H,cx){
    let s=`<rect width="${W}" height="${H}" fill="${P.asph}"/>`;
    s+=block(-12,-12,cx-R+12,H+24,-1,{r:1})+block(cx+R,-12,W-cx-R+12,H+24,-1,{l:1});
    s+=dash(cx,0,cx,H);
    return s;
  }
  /* ---------- Marquages au sol ---------- */
  function yieldLine(x1,y1,x2,y2){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${P.line}" stroke-width="4.5" stroke-dasharray="7 5"/>`;}
  function stopLine(x1,y1,x2,y2){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${P.line}" stroke-width="6.5"/>`;}
  function yieldTriangle(x,y,rot){ // triangle peint au sol avant la ligne, pointe vers le carrefour
    return `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M -8,6 L 8,6 L 0,-9 Z" fill="none" stroke="${P.line}" stroke-width="2.2" opacity=".9"/></g>`;
  }

  /* ---------- Véhicules (0° = vers le haut) ---------- */
  function car(x,y,rot,col,o){
    o=o||{};
    const L=o.L||36, Wd=o.W||19, hl=L/2, hw=Wd/2;
    let g=`<g transform="translate(${f(x)},${f(y)}) rotate(${rot})">`;
    g+=`<rect x="${-hw+1.6}" y="${-hl+2.6}" width="${Wd}" height="${L}" rx="6" fill="rgba(0,0,0,.24)"/>`;
    g+=`<rect x="${-hw}" y="${-hl}" width="${Wd}" height="${L}" rx="6" fill="${col}" stroke="rgba(0,0,0,.4)" stroke-width="1"/>`;
    g+=`<path d="M ${-hw+2.4},${-hl+10.5} Q 0,${-hl+6.5} ${hw-2.4},${-hl+10.5} L ${hw-3.4},${-hl+16.5} L ${-hw+3.4},${-hl+16.5} Z" fill="${P.glass}"/>`;
    g+=`<rect x="${-hw+3.6}" y="${-hl+17.5}" width="${Wd-7.2}" height="${L-29}" rx="2.4" fill="rgba(0,0,0,.16)"/>`;
    g+=`<path d="M ${-hw+3.4},${hl-11} L ${hw-3.4},${hl-11} L ${hw-2.6},${hl-6.5} Q 0,${hl-4.6} ${-hw+2.6},${hl-6.5} Z" fill="${P.glass}" opacity=".8"/>`;
    g+=`<rect x="${-hw+1.6}" y="${-hl+.7}" width="5" height="2.6" rx="1.2" fill="#fff7cc"/><rect x="${hw-6.6}" y="${-hl+.7}" width="5" height="2.6" rx="1.2" fill="#fff7cc"/>`;
    g+=`<rect x="${-hw+1.8}" y="${hl-3}" width="4.4" height="2.2" rx="1" fill="#b3121b"/><rect x="${hw-6.2}" y="${hl-3}" width="4.4" height="2.2" rx="1" fill="#b3121b"/>`;
    if(o.stripe)g+=`<rect x="${-hw}" y="${-2}" width="${Wd}" height="4" fill="${o.stripe}"/>`;
    if(o.beacon)g+=`<rect x="${-hw+3}" y="${-hl+18}" width="${Wd-6}" height="4" rx="2" fill="#1d4ed8"/><circle cx="${-hw+4.5}" cy="${-hl+20}" r="3.2" fill="#60a5fa"/><circle cx="${hw-4.5}" cy="${-hl+20}" r="3.2" fill="#60a5fa"/>`;
    if(o.blink){const side=o.blink==="left"?-1:1;g+=`<circle cx="${side*(hw-1)}" cy="${-hl+2}" r="3.4" fill="#ffb300" stroke="#fff" stroke-width="1"/><circle cx="${side*(hw-1)}" cy="${hl-2}" r="3.4" fill="#ffb300" stroke="#fff" stroke-width="1"/>`;}
    return g+"</g>";
  }
  function siren(x,y,rot){ // ondes de la sirène, devant le véhicule
    return `<g transform="translate(${f(x)},${f(y)}) rotate(${rot})" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" opacity=".85">`+
      `<path d="M -9,-30 Q 0,-36 9,-30"/><path d="M -14,-37 Q 0,-46 14,-37"/></g>`;
  }
  /* ---------- Trajectoires, numéros, « Vous » ---------- */
  function path(d,col,end,dir,o){
    o=o||{};
    const [ex,ey]=end,[dx,dy]=dir, n=Math.hypot(dx,dy)||1, ux=dx/n, uy=dy/n;
    const head=`${f(ex+ux*9)},${f(ey+uy*9)} ${f(ex-uy*7)},${f(ey+ux*7)} ${f(ex+uy*7)},${f(ey-ux*7)}`;
    const da=o.wait?` stroke-dasharray="2 9"`:"";
    return `<path d="${d}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".55"${da}/>`+
      `<path d="${d}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"${da}/>`+
      `<polygon points="${head}" fill="${col}" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>`;
  }
  function badge(x,y,n){
    const col=n===1?P.one:n===2?P.two:P.three;
    return `<g ${FONT}><circle cx="${f(x)}" cy="${f(y)}" r="11.5" fill="${col}" stroke="#fff" stroke-width="2.4"/>`+
      `<text x="${f(x)}" y="${f(y+4.6)}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#fff">${n}</text></g>`;
  }
  function youTag(x,y){
    return `<g ${FONT}><rect x="${f(x-19)}" y="${f(y-9.5)}" width="38" height="19" rx="9.5" fill="#fff" stroke="${P.you}" stroke-width="2"/>`+
      `<text x="${f(x)}" y="${f(y+4.2)}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${P.you}">Vous</text></g>`;
  }

  /* ---------- Panneaux (vue de face, sur poteau) ---------- */
  const SIGN={
    yield:s=>`<path d="M ${-s},${-s*.62} L ${s},${-s*.62} L 0,${s*1.05} Z" fill="#fff" stroke="#d6181f" stroke-width="${s*.3}" stroke-linejoin="round"/>`,
    stop:s=>{const r=s*1.02,pts=[];for(let i=0;i<8;i++){const a=(22.5+45*i)*Math.PI/180;pts.push(`${f(r*Math.cos(a))},${f(r*Math.sin(a))}`);}
      return `<polygon points="${pts.join(" ")}" fill="#d6181f" stroke="#fff" stroke-width="${s*.1}"/><text x="0" y="${f(s*.3)}" text-anchor="middle" font-size="${f(s*.62)}" font-weight="800" fill="#fff" ${FONT}>STOP</text>`;},
    prio:s=>`<rect x="${-s*.72}" y="${-s*.72}" width="${s*1.44}" height="${s*1.44}" transform="rotate(45)" fill="#fff" stroke="#333" stroke-width="1"/><rect x="${-s*.46}" y="${-s*.46}" width="${s*.92}" height="${s*.92}" transform="rotate(45)" fill="#f7c600"/>`,
    endprio:s=>SIGN.prio(s)+`<line x1="${-s*.62}" y1="${s*.62}" x2="${s*.62}" y2="${-s*.62}" stroke="#222" stroke-width="${s*.2}"/>`,
    right:s=>`<path d="M 0,${-s} L ${s*1.05},${s*.75} L ${-s*1.05},${s*.75} Z" fill="#fff" stroke="#d6181f" stroke-width="${s*.28}" stroke-linejoin="round"/><path d="M ${-s*.3},${-s*.05} L ${s*.3},${s*.5} M ${s*.3},${-s*.05} L ${-s*.3},${s*.5}" stroke="#111" stroke-width="${s*.17}"/>`,
    ring:s=>`<path d="M 0,${-s} L ${s*1.05},${s*.75} L ${-s*1.05},${s*.75} Z" fill="#fff" stroke="#d6181f" stroke-width="${s*.28}" stroke-linejoin="round"/><circle cx="0" cy="${s*.25}" r="${s*.3}" fill="none" stroke="#111" stroke-width="${s*.11}" stroke-dasharray="${s*.5} ${s*.17}"/>`,
    parking:s=>`<rect x="${-s*.8}" y="${-s*.8}" width="${s*1.6}" height="${s*1.6}" rx="${s*.2}" fill="#1f4fa3" stroke="#fff" stroke-width="${s*.1}"/><text x="0" y="${f(s*.45)}" text-anchor="middle" font-size="${f(s*1.25)}" font-weight="800" fill="#fff" ${FONT}>P</text>`
  };
  function post(x,y,kind,s){
    s=s||9;
    return `<g><rect x="${f(x-1.3)}" y="${f(y)}" width="2.6" height="${s*1.9}" fill="#7b8794"/><g transform="translate(${f(x)},${f(y)})">${SIGN[kind](s)}</g></g>`;
  }
  function signIcon(kind){ // petite icône pour la ligne « panneaux » de la fiche
    return `<svg viewBox="-14 -14 28 28" class="prio-sign" role="img" aria-hidden="true">${SIGN[kind](11)}</svg>`;
  }
  function lights(x,y,on){ // feu tricolore vu de face
    const c=k=>on===k?{red:"#ef4444",amber:"#f59e0b",green:"#22c55e"}[k]:"#2b3038";
    return `<g><rect x="${f(x-1.3)}" y="${f(y+10)}" width="2.6" height="14" fill="#7b8794"/><rect x="${f(x-6)}" y="${f(y-14)}" width="12" height="28" rx="3" fill="#15181d"/>`+
      `<circle cx="${x}" cy="${f(y-8)}" r="3.6" fill="${c("red")}"/><circle cx="${x}" cy="${y}" r="3.6" fill="${c("amber")}"/><circle cx="${x}" cy="${f(y+8)}" r="3.6" fill="${c("green")}"/></g>`;
  }
  function agent(x,y){ // agent de circulation vu de dessus, bras tendus est-ouest, face au sud
    return `<g transform="translate(${x},${y}) scale(1.55)"><ellipse cx="1.5" cy="2.5" rx="12" ry="6.5" fill="rgba(0,0,0,.22)"/>`+
      `<path d="M -24,0 L 24,0" stroke="#1e3a8a" stroke-width="4.5" stroke-linecap="round"/><circle cx="-24" cy="0" r="3.2" fill="#fff"/><circle cx="24" cy="0" r="3.2" fill="#fff"/>`+
      `<ellipse cx="0" cy="0" rx="11" ry="6" fill="#d9f99d" stroke="#1e3a8a" stroke-width="1.6"/><circle cx="0" cy="0" r="4.8" fill="#1e3a8a"/><path d="M -3.4,3.4 L 3.4,3.4" stroke="#fde68a" stroke-width="1.8"/></g>`;
  }

  /* ============ SCÈNES ============ */
  const S={};
  const M={W:320,H:260,cx:160,cy:124};
  const Q={W:320,H:200,cx:160,cy:96};

  // Positions types autour d'un carrefour en croix.
  const at={
    south:(g,d)=>[g.cx+A,g.cy+R+(d||30)], east:(g,d)=>[g.cx+R+(d||30),g.cy-A],
    west:(g,d)=>[g.cx-R-(d||30),g.cy+A], north:(g,d)=>[g.cx-A,g.cy-R-(d||30)]
  };
  const go={ // trajectoires « tout droit » depuis chaque branche
    south:g=>path(`M ${g.cx+A},${g.cy+R+10} L ${g.cx+A},${g.cy-R-34}`,P.you,[g.cx+A,g.cy-R-34],[0,-1]),
    east:(g,c)=>path(`M ${g.cx+R+10},${g.cy-A} L ${g.cx-R-34},${g.cy-A}`,c,[g.cx-R-34,g.cy-A],[-1,0]),
    west:(g,c)=>path(`M ${g.cx-R-10},${g.cy+A} L ${g.cx+R+34},${g.cy+A}`,c,[g.cx+R+34,g.cy+A],[1,0]),
    north:(g,c)=>path(`M ${g.cx-A},${g.cy-R-10} L ${g.cx-A},${g.cy+R+34}`,c,[g.cx-A,g.cy+R+34],[0,1])
  };

  // 1. Priorité à droite : trois voitures, chacun cède à celui qui vient de sa droite.
  S.right=(g,quiz)=>{
    let s=crossroads(g.W,g.H,g.cx,g.cy);
    const y=at.south(g),e=at.east(g),w=at.west(g);
    if(!quiz)s+=go.west(g,P.third)+go.east(g,P.other)+go.south(g);
    s+=car(e[0],e[1],-90,P.other);
    if(!quiz)s+=car(w[0],w[1],90,P.third);
    s+=car(y[0],y[1],0,P.you)+youTag(y[0]+46,y[1]+6);
    if(!quiz)s+=badge(e[0]+4,e[1]-24,1)+badge(y[0]-28,y[1]+2,2)+badge(w[0]-4,w[1]+24,3);
    return s;
  };
  // 2. Sortie de parking : elle cède, même à droite.
  S.parking=(g)=>{
    const cx=g.cx-34;
    let s=straightRoad(g.W,g.H,cx);
    const px=cx+R+SW, py=g.cy-58;            // parking sur la droite
    s+=`<rect x="${px}" y="${py}" width="${g.W-px+12}" height="128" fill="${P.asph2}"/>`;
    for(let i=0;i<4;i++)s+=`<line x1="${px+36}" y1="${py+10+i*30}" x2="${g.W}" y2="${py+10+i*30}" stroke="${P.line}" stroke-width="1.6" opacity=".7"/>`;
    s+=`<rect x="${cx+R}" y="${g.cy-22}" width="${SW+2}" height="44" fill="${P.asph2}"/>`; // bateau (trottoir abaissé)
    s+=car(g.W-22,py+25,90,"#9aa5b1")+car(g.W-22,py+85,90,"#c7ced6");
    s+=post(px+16,py-26,"parking",8);
    const pc=[cx+R+30,g.cy];                 // voiture qui sort, à l'arrêt
    s+=path(`M ${pc[0]-18},${g.cy} Q ${cx+A},${g.cy} ${cx+A},${g.cy-46}`,P.other,[cx+A,g.cy-46],[0,-1],{wait:true});
    const y=[cx+A,g.cy+96];
    s+=path(`M ${y[0]},${y[1]-18} L ${y[0]},${g.cy-70}`,P.you,[y[0],g.cy-70],[0,-1]);
    s+=car(pc[0],pc[1],-90,P.other)+car(y[0],y[1],0,P.you)+youTag(y[0]-48,y[1]+4);
    s+=badge(y[0]-30,y[1]-22,1)+badge(pc[0]+6,pc[1]+24,2);
    // chemin de terre à gauche
    s+=`<path d="M 0,${g.cy+18} L ${cx-R-SW},${g.cy+12} L ${cx-R-SW},${g.cy+44} L 0,${g.cy+52} Z" fill="${P.dirt}"/>`;
    s+=`<rect x="${cx-R-SW}" y="${g.cy+12}" width="${SW+1}" height="32" fill="${P.dirt}"/>`;
    s+=`<g fill="#a88a5d" opacity=".7"><circle cx="20" cy="${g.cy+30}" r="2"/><circle cx="48" cy="${g.cy+38}" r="1.6"/><circle cx="76" cy="${g.cy+26}" r="1.8"/></g>`;
    return s;
  };
  // 3. Cédez-le-passage.
  S.yield=(g,quiz)=>{
    let s=crossroads(g.W,g.H,g.cx,g.cy);
    s+=yieldLine(g.cx+2,g.cy+R+4,g.cx+R,g.cy+R+4)+yieldTriangle(g.cx+A,g.cy+R+22,0);
    s+=post(g.cx+R+18,g.cy+R+20,"yield",11);
    const y=at.south(g,quiz?44:48),w=at.west(g,quiz?44:30),e=at.east(g,64);
    if(!quiz)s+=go.west(g,P.other)+go.east(g,P.third);
    s+=car(w[0],w[1],90,P.other);
    if(!quiz)s+=car(e[0],e[1],-90,P.third);
    s+=car(y[0],y[1],0,P.you)+youTag(y[0]-46,y[1]+6);
    if(!quiz)s+=badge(w[0]+2,w[1]+24,1)+badge(e[0]+2,e[1]-24,1)+badge(y[0]+30,y[1]+12,2);
    return s;
  };
  // 4. Stop.
  S.stop=(g,quiz)=>{
    let s=crossroads(g.W,g.H,g.cx,g.cy);
    s+=stopLine(g.cx+2,g.cy+R+5,g.cx+R,g.cy+R+5);
    s+=post(g.cx+R+18,g.cy+R+18,"stop",11);
    const y=[g.cx+A,g.cy+R+26],e=at.east(g,44),w=at.west(g,70);
    if(!quiz)s+=go.east(g,P.other)+go.west(g,P.third);
    s+=car(e[0],e[1],-90,P.other);
    if(!quiz)s+=car(w[0],w[1],90,P.third);
    s+=car(y[0],y[1],0,P.you)+youTag(y[0]-46,y[1]+8);
    if(!quiz)s+=badge(e[0]+2,e[1]-24,1)+badge(w[0]-2,w[1]+24,1)+badge(y[0]+30,y[1]+16,2);
    return s;
  };
  // 5. Giratoire : céder à gauche, aux véhicules déjà dans l'anneau.
  S.ring=(g,quiz)=>{
    const cx=g.cx,cy=g.cy,RO=quiz?58:76,RI=quiz?22:32,RL=(RO+RI)/2;
    let s=`<rect width="${g.W}" height="${g.H}" fill="${P.asph}"/>`;
    const q=(x,y,w,h,c,sd)=>block(x,y,w,h,c,sd);
    s+=q(-12,-12,cx-R+12,cy-R+12,2,{r:1,b:1})+q(cx+R,-12,g.W-cx-R+12,cy-R+12,3,{l:1,b:1})+
       q(-12,cy+R,cx-R+12,g.H-cy-R+12,1,{r:1,t:1})+q(cx+R,cy+R,g.W-cx-R+12,g.H-cy-R+12,0,{l:1,t:1});
    s+=`<circle cx="${cx}" cy="${cy}" r="${RO+SW}" fill="${P.walk}" stroke="${P.kerb}" stroke-width="1.2"/>`;
    // chaussées d'accès redessinées par-dessus le trottoir de l'anneau
    s+=`<rect x="${cx-R}" y="0" width="${2*R}" height="${g.H}" fill="${P.asph}"/><rect x="0" y="${cy-R}" width="${g.W}" height="${2*R}" fill="${P.asph}"/>`;
    s+=`<circle cx="${cx}" cy="${cy}" r="${RO}" fill="${P.asph}"/>`;
    s+=`<circle cx="${cx}" cy="${cy}" r="${RI}" fill="${P.grass}" stroke="${P.walk}" stroke-width="${SW}"/>`;
    // îlots séparateurs sur chaque branche
    const isl=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${P.walk}" stroke="${P.kerb}" stroke-width="1"/>`;
    s+=isl(cx-4,0,8,cy-RO-6)+isl(cx-4,cy+RO+6,8,g.H)+isl(0,cy-4,cx-RO-6,8)+isl(cx+RO+6,cy-4,g.W,8);
    // ligne « cédez » à votre entrée (sud)
    s+=yieldLine(cx+6,cy+RO+3,cx+R,cy+RO+3);
    s+=post(cx+R+18,cy+RO+(quiz?6:14),"yield",quiz?9:10)+(quiz?"":post(cx+R+18,cy+RO-20,"ring",10));
    const pol=(r,d)=>[cx+r*Math.cos(d*Math.PI/180),cy-r*Math.sin(d*Math.PI/180)];
    const head=d=>{const dx=-Math.sin(d*Math.PI/180),dy=-Math.cos(d*Math.PI/180);return Math.atan2(dx,-dy)*180/Math.PI;};
    const da=quiz?212:208, c=pol(RL,da);
    if(!quiz){
      const p1=pol(RL,da+17),p2=pol(RL,350);
      s+=path(`M ${f(p1[0])},${f(p1[1])} A ${RL} ${RL} 0 0 0 ${f(p2[0])},${f(p2[1])}`,P.other,p2,[-Math.sin(350*Math.PI/180),-Math.cos(350*Math.PI/180)]);
      // sens de rotation rappelé dans l'anneau, côté nord
      const a1=pol(RL,150),a2=pol(RL,110);
      s+=`<path d="M ${f(a1[0])},${f(a1[1])} A ${RL} ${RL} 0 0 1 ${f(a2[0])},${f(a2[1])}" fill="none" stroke="${P.line}" stroke-width="2.4" opacity=".55" stroke-dasharray="6 6"/>`;
    }
    s+=car(c[0],c[1],head(da),P.other);
    const y=[cx+A,cy+RO+(quiz?20:30)];
    if(!quiz)s+=path(`M ${y[0]},${y[1]-18} L ${y[0]},${cy+RO+12}`,P.you,[y[0],cy+RO+12],[0,-1],{wait:true});
    s+=car(y[0],y[1],0,P.you)+youTag(y[0]-48,y[1]+6);
    if(!quiz)s+=badge(c[0]-24,c[1]+4,1)+badge(y[0]+30,y[1]+12,2);
    return s;
  };
  // 6. Tourner à gauche : laisser passer celui d'en face.
  S.left=(g)=>{
    let s=crossroads(g.W,g.H,g.cx,g.cy);
    const y=at.south(g,30),n=at.north(g,34);
    s+=go.north(g,P.other);
    s+=path(`M ${y[0]},${y[1]-18} L ${y[0]},${g.cy+R-6} Q ${y[0]},${g.cy-A} ${g.cx-R+4},${g.cy-A} L ${g.cx-R-30},${g.cy-A}`,P.you,[g.cx-R-30,g.cy-A],[-1,0],{wait:true});
    s+=car(n[0],n[1],180,P.other)+car(y[0],y[1],0,P.you,{blink:"left"})+youTag(y[0]+46,y[1]+6);
    s+=badge(n[0]-26,n[1]-2,1)+badge(y[0]-30,y[1]+4,2);
    return s;
  };
  // 7. Route à caractère prioritaire.
  S.main=(g)=>{
    let s=crossroads(g.W,g.H,g.cx,g.cy);
    s+=yieldLine(g.cx+2,g.cy+R+4,g.cx+R,g.cy+R+4)+yieldLine(g.cx-R,g.cy-R-4,g.cx-2,g.cy-R-4);
    s+=post(g.cx+R+18,g.cy+R+18,"yield",10)+post(g.cx-R-18,g.cy-R-38,"yield",10);
    s+=post(30,g.cy+R+18,"prio",12);
    const y=[g.cx-R-62,g.cy+A],sd=[g.cx+A,g.cy+R+28];
    s+=path(`M ${y[0]+18},${y[1]} L ${g.cx+R+40},${y[1]}`,P.you,[g.cx+R+40,y[1]],[1,0]);
    s+=path(`M ${sd[0]},${sd[1]-18} L ${sd[0]},${g.cy+R+12}`,P.other,[sd[0],g.cy+R+12],[0,-1],{wait:true});
    s+=car(sd[0],sd[1],0,P.other)+car(y[0],y[1],90,P.you)+youTag(y[0],y[1]-28);
    s+=badge(y[0]-2,y[1]+24,1)+badge(sd[0]+30,sd[1]+10,2);
    return s;
  };
  // 8. Feux tricolores : ils passent avant la priorité à droite.
  S.lights=(g)=>{
    let s=crossroads(g.W,g.H,g.cx,g.cy);
    s+=stopLine(g.cx+2,g.cy+R+4,g.cx+R,g.cy+R+4)+stopLine(g.cx+R+4,g.cy-R,g.cx+R+4,g.cy-2);
    s+=lights(g.cx+R+16,g.cy+R+24,"green")+lights(g.cx+R+20,g.cy-R-24,"red");
    const y=at.south(g,30),e=at.east(g,28);
    s+=go.south(g)+path(`M ${e[0]-18},${e[1]} L ${g.cx+R+12},${e[1]}`,P.other,[g.cx+R+12,e[1]],[-1,0],{wait:true});
    s+=car(e[0]+4,e[1],-90,P.other)+car(y[0],y[1],0,P.you)+youTag(y[0]-48,y[1]+6);
    s+=badge(y[0]+30,y[1]+10,1)+badge(e[0]+26,e[1]+2,2);
    return s;
  };
  // 9. Agent de circulation : ses gestes passent avant tout.
  S.agent=(g)=>{
    let s=crossroads(g.W,g.H,g.cx,g.cy);
    const y=at.south(g,40),e=at.east(g,40),w=at.west(g,40);
    s+=go.east(g,P.other)+go.west(g,P.third);
    s+=path(`M ${y[0]},${y[1]-18} L ${y[0]},${g.cy+R+12}`,P.you,[y[0],g.cy+R+12],[0,-1],{wait:true});
    s+=agent(g.cx,g.cy);
    s+=car(e[0],e[1],-90,P.other)+car(w[0],w[1],90,P.third)+car(y[0],y[1],0,P.you)+youTag(y[0]-48,y[1]+6);
    s+=badge(e[0]+2,e[1]-24,1)+badge(w[0]-2,w[1]+24,1)+badge(y[0]+30,y[1]+12,2);
    return s;
  };
  // 10. Véhicule d'urgence.
  S.urgent=(g)=>{
    let s=crossroads(g.W,g.H,g.cx,g.cy);
    s+=lights(g.cx+R+16,g.cy+R+24,"green");
    const y=at.south(g,30),w=at.west(g,34);
    s+=path(`M ${w[0]+22},${w[1]} L ${g.cx+R+40},${w[1]}`,"#2563eb",[g.cx+R+40,w[1]],[1,0]);
    s+=path(`M ${y[0]},${y[1]-18} L ${y[0]},${g.cy+R+12}`,P.you,[y[0],g.cy+R+12],[0,-1],{wait:true});
    s+=car(w[0],w[1],90,"#f8fafc",{L:42,W:20,stripe:"#e11d48",beacon:true})+siren(w[0],w[1],90);
    s+=car(y[0],y[1],0,P.you)+youTag(y[0]-48,y[1]+6);
    s+=badge(w[0],w[1]+26,1)+badge(y[0]+30,y[1]+10,2);
    return s;
  };

  function scene(id){const fn=S[id];return fn?svg(M.W,M.H,fn(M,false)):"";}
  const QUIZ_IDS={priority_right:"right",yield:"yield",stop:"stop",roundabout:"ring"};
  function quiz(id){const k=QUIZ_IDS[id];return k?svg(Q.W,Q.H,S[k](Q,true)):"";}

  /* ============ CONTENU ============ */
  const families=[
    {id:"droite",title:"Priorité à droite"},
    {id:"panneaux",title:"Cédez-le-passage et Stop"},
    {id:"gauche",title:"Rond-point et tourner à gauche"},
    {id:"autres",title:"Route prioritaire, feux, agents"}
  ];
  const cards=[
    {fam:"droite",scene:"right",title:"La priorité à droite",
      rule:"À un carrefour sans panneau ni feu, vous laissez passer le véhicule qui arrive de votre droite.",
      legend:[[1,"La voiture rouge vient de votre droite : elle passe en premier."],[2,"Vous passez ensuite."],[3,"La voiture grise vient de votre gauche : elle vous laisse passer."]],
      points:["Chacun cède à celui qui vient de sa droite.","Ralentissez toujours en arrivant : on ne voit pas toujours bien à droite.","Si celui de gauche ne s’arrête pas, laissez-le passer : la priorité ne protège pas d’un accident."],
      signs:[["right","Ce triangle annonce un carrefour à priorité à droite."]],
      trap:"Pas de panneau ne veut pas dire « j’ai la priorité » : c’est justement là que la priorité à droite s’applique.",
      q:{text:"Vous arrivez à un carrefour sans panneau. Une voiture arrive de votre droite. Que faites-vous ?",choices:["Je passe, car je roule sur la route la plus large","Je la laisse passer","Je klaxonne et je passe"],answer:1,
        why:"Sans panneau ni feu, c’est la priorité à droite : la largeur de la route ne change rien."}},
    {fam:"droite",scene:"parking",title:"Le piège : parking, garage, chemin de terre",
      rule:"Un véhicule qui sort d’un parking, d’une station-service, d’un garage privé ou d’un chemin de terre doit laisser passer tout le monde, même s’il est à votre droite.",
      legend:[[1,"Vous continuez sur la route."],[2,"La voiture rouge sort du parking : elle attend que la route soit libre."]],
      points:["La priorité à droite ne vaut qu’entre deux routes ouvertes à la circulation.","Celui qui sort d’un parking ou d’un chemin de terre s’engage doucement, quand c’est libre.","Restez attentif : certains conducteurs sortent sans regarder."],
      signs:[["parking","Un parking n’est pas une route : la priorité à droite ne s’y applique pas en sortant."]],
      trap:"La voiture est à votre droite, mais elle sort d’un parking : c’est elle qui vous laisse passer.",
      q:{text:"Une voiture sort d’un parking situé à votre droite. Qui passe en premier ?",choices:["La voiture du parking, car elle est à droite","Vous, car elle sort d’un parking","Celui qui arrive le premier"],answer:1,
        why:"En sortant d’un parking, d’un garage ou d’un chemin de terre, on cède le passage à tous les usagers de la route."}},
    {fam:"panneaux",scene:"yield",title:"Le cédez-le-passage",
      rule:"Le triangle pointe en bas et la ligne au sol est en pointillés : vous laissez passer les véhicules de la route que vous rejoignez, à gauche comme à droite.",
      legend:[[1,"Les deux voitures sur la route principale passent d’abord."],[2,"Vous passez quand c’est libre."]],
      points:["Ralentissez et regardez à gauche, puis à droite, puis encore à gauche.","Vous n’êtes pas obligé de vous arrêter si personne n’arrive.","S’il faut attendre, arrêtez-vous à la ligne en pointillés."],
      signs:[["yield","Cédez-le-passage : ralentir, laisser passer, s’arrêter seulement si besoin."]],
      trap:"Ne vous arrêtez pas pour rien si la route est libre, mais ne forcez jamais le passage.",
      q:{text:"Au cédez-le-passage, la route est complètement libre. Devez-vous vous arrêter ?",choices:["Oui, toujours","Non, je ralentis et je passe si c’est libre","Non, et je peux garder ma vitesse"],answer:1,
        why:"Le cédez-le-passage oblige à ralentir et à laisser passer, pas à s’arrêter si personne n’arrive."}},
    {fam:"panneaux",scene:"stop",title:"Le stop",
      rule:"Au panneau STOP, l’arrêt est obligatoire à la ligne blanche continue, même si la route est vide. Ensuite, vous laissez passer tout le monde.",
      legend:[[1,"Les voitures de la route principale passent d’abord."],[2,"Vous repartez après l’arrêt, quand c’est libre."]],
      points:["Arrêt complet : les roues ne tournent plus.","Arrêtez-vous à la ligne, puis avancez doucement si vous ne voyez pas bien.","Repartez seulement quand personne n’arrive."],
      signs:[["stop","Stop : arrêt obligatoire à la ligne, puis laisser passer."]],
      trap:"Ralentir très fort sans s’arrêter n’est pas un arrêt : c’est une faute éliminatoire à l’examen.",
      q:{text:"Au stop, la route est vide et la visibilité est parfaite. Que faites-vous ?",choices:["Je ralentis et je passe","Je m’arrête complètement à la ligne, puis je repars","Je m’arrête seulement si une voiture arrive"],answer:1,
        why:"Au stop, l’arrêt complet à la ligne est toujours obligatoire, même sans personne."}},
    {fam:"gauche",scene:"ring",title:"Le rond-point : céder à gauche",
      rule:"Au rond-point annoncé par un cédez-le-passage, vous laissez passer les véhicules déjà dans l’anneau. Ils arrivent par votre gauche.",
      legend:[[1,"La voiture rouge est déjà dans le rond-point : elle passe."],[2,"Vous entrez quand il n’y a plus personne à gauche."]],
      points:["Ralentissez à l’approche et regardez à gauche.","On tourne toujours dans le sens inverse des aiguilles d’une montre.","Clignotant à droite avant de sortir."],
      signs:[["ring","Annonce d’un carrefour à sens giratoire."],["yield","Le cédez-le-passage sous le panneau : on cède à ceux qui sont dans l’anneau."]],
      trap:"Sans cédez-le-passage à l’entrée (c’est rare, par exemple place de l’Étoile à Paris), c’est la priorité à droite : ceux qui entrent sont prioritaires.",
      q:{text:"Vous arrivez à un rond-point avec un cédez-le-passage. Une voiture tourne déjà dans l’anneau, à votre gauche.",choices:["Je la laisse passer","J’entre, car elle est à ma gauche","J’entre en klaxonnant"],answer:0,
        why:"Avec un cédez-le-passage à l’entrée, ceux qui sont déjà dans l’anneau sont prioritaires."}},
    {fam:"gauche",scene:"left",title:"Tourner à gauche",
      rule:"Quand vous tournez à gauche, vous laissez passer les véhicules qui arrivent en face et qui vont tout droit ou à droite.",
      legend:[[1,"La voiture rouge arrive en face et va tout droit : elle passe."],[2,"Vous tournez ensuite, clignotant à gauche."]],
      points:["Clignotant à gauche tôt, et placez-vous près du milieu de la route.","Attendez au centre du carrefour, roues droites.","Regardez aussi les piétons de la rue où vous entrez."],
      signs:[],
      trap:"Même si vous avez la priorité à droite sur cette voiture, en tournant à gauche vous devez la laisser passer.",
      q:{text:"Vous tournez à gauche. Une voiture arrive en face et va tout droit. Qui passe ?",choices:["Moi, car j’ai mis mon clignotant","La voiture d’en face","Celui qui est le plus rapide"],answer:1,
        why:"En tournant à gauche, on cède le passage aux véhicules venant en face."}},
    {fam:"autres",scene:"main",title:"La route prioritaire",
      rule:"Le losange jaune indique que vous êtes sur une route prioritaire : aux carrefours, ceux qui arrivent des routes de côté vous laissent passer.",
      legend:[[1,"Vous êtes sur la route prioritaire : vous passez."],[2,"La voiture rouge a un cédez-le-passage : elle attend, même si elle est à votre droite."]],
      points:["Le losange se répète après les grands carrefours.","Restez prudent : quelqu’un peut ne pas s’arrêter.","Le losange barré indique la fin de la route prioritaire."],
      signs:[["prio","Route à caractère prioritaire."],["endprio","Fin de route prioritaire : la priorité à droite revient."]],
      trap:"Après le losange barré, vous n’êtes plus prioritaire : la priorité à droite s’applique de nouveau.",
      q:{text:"Vous roulez sur une route avec le losange jaune. Une voiture arrive d’une petite route à droite, avec un cédez-le-passage.",choices:["Je la laisse passer, elle est à droite","Je passe, mais je reste attentif","Je m’arrête par prudence"],answer:1,
        why:"Sur une route prioritaire, ceux qui arrivent des routes de côté doivent vous céder le passage. Restez prêt à freiner."}},
    {fam:"autres",scene:"lights",title:"Les feux tricolores",
      rule:"Quand les feux fonctionnent, ils passent avant les panneaux et avant la priorité à droite.",
      legend:[[1,"Votre feu est vert : vous passez."],[2,"La voiture rouge a un feu rouge : elle attend, même si elle est à votre droite."]],
      points:["Feu orange fixe : on s’arrête, sauf si c’est dangereux de freiner.","Feu orange clignotant : prudence, on suit les panneaux ou la priorité à droite.","Au vert, laissez quand même passer les piétons quand vous tournez."],
      signs:[],
      trap:"Si le feu est éteint ou clignote en orange, ce sont les panneaux qui comptent ; sans panneau, la priorité à droite.",
      q:{text:"Le feu clignote en orange et il n’y a aucun panneau. Quelle règle s’applique ?",choices:["J’ai la priorité","La priorité à droite","Je dois m’arrêter comme au stop"],answer:1,
        why:"Un feu orange clignotant demande de la prudence : on applique les panneaux, ou la priorité à droite s’il n’y en a pas."}},
    {fam:"autres",scene:"agent",title:"L’agent de circulation",
      rule:"Les gestes d’un agent passent avant tout : feux, panneaux et priorité à droite.",
      legend:[[1,"Les voitures sur les côtés de l’agent (dans le sens de ses bras) peuvent passer."],[2,"Vous voyez sa poitrine : vous vous arrêtez."]],
      points:["Bras tendus à l’horizontale : arrêt pour ceux qui voient sa poitrine ou son dos.","Bras levé : arrêt pour tout le monde, sauf ceux déjà engagés.","Ses gestes comptent même si le feu est vert."],
      signs:[],
      trap:"L’agent l’emporte sur le feu vert : s’il vous fait signe de vous arrêter, vous vous arrêtez.",
      q:{text:"Le feu est vert, mais l’agent vous fait face, bras tendus. Que faites-vous ?",choices:["Je passe, le feu est vert","Je m’arrête","Je passe en ralentissant"],answer:1,
        why:"Les ordres d’un agent passent avant les feux. Face à sa poitrine, on s’arrête."}},
    {fam:"autres",scene:"urgent",title:"Les véhicules d’urgence",
      rule:"Pompiers, SAMU, police ou gendarmerie avec gyrophare bleu et sirène sont prioritaires : vous leur laissez le passage.",
      legend:[[1,"L’ambulance avec gyrophare et sirène passe, même si son feu est rouge."],[2,"Vous attendez, même si votre feu est vert."]],
      points:["Ralentissez et serrez à droite pour lui faire de la place.","Arrêtez-vous si besoin, sans freiner brusquement.","Ne la suivez pas pour profiter du passage."],
      signs:[],
      trap:"Sans sirène ni gyrophare, une ambulance ou une voiture de police n’est pas prioritaire.",
      q:{text:"Votre feu est vert. Une ambulance arrive à gauche avec sirène et gyrophare. Que faites-vous ?",choices:["Je passe, mon feu est vert","Je la laisse passer","J’accélère pour passer avant elle"],answer:1,
        why:"Un véhicule d’urgence qui utilise sa sirène et son gyrophare est prioritaire, même face à un feu vert."}}
  ];
  window.CODE_PRIO={scene,quiz,cards,families,signIcon};
})();
