/* Hero animation: crane, truck, road map, ship and clouds, drawn on #frame.
   Uses ICONS, CARDS, RELS and FEATS from js/content.js. Self-contained: nothing outside uses its variables. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x;
const lerp=(a,b,t)=>a+(b-a)*t;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const sm=u=>u*u*(3-2*u);
const U=v=>(v/16).toFixed(3)+'cqw';
const f1=v=>v.toFixed(2);
const RAD=Math.PI/180;

/* monotone cubic interpolation through measured keyframes (no overshoot) */
function mc(keys){
  const n=keys.length,x=keys.map(k=>k[0]),y=keys.map(k=>k[1]),d=[],m=new Array(n).fill(0);
  for(let i=0;i<n-1;i++)d.push((y[i+1]-y[i])/(x[i+1]-x[i]));
  for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  for(let i=0;i<n-1;i++){if(d[i]===0){m[i]=0;m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],s=a*a+b*b;if(s>9){const t=3/Math.sqrt(s);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}}
  return t=>{if(t<=x[0])return y[0];if(t>=x[n-1])return y[n-1];let i=0;while(t>x[i+1])i++;
    const h=x[i+1]-x[i],u=(t-x[i])/h,u2=u*u,u3=u2*u;
    return(2*u3-3*u2+1)*y[i]+(u3-2*u2+u)*h*m[i]+(-2*u3+3*u2)*y[i+1]+(u3-u2)*h*m[i+1]};
}
const lin=keys=>t=>{if(t<=keys[0][0])return keys[0][1];for(let i=1;i<keys.length;i++)if(t<=keys[i][0]){const u=(t-keys[i-1][0])/(keys[i][0]-keys[i-1][0]);return lerp(keys[i-1][1],keys[i][1],u)}return keys[keys.length-1][1]};

/* ================= timeline (seconds = timestamps of the recording) ================= */
const T0=1.0, T1=16.6;
// reading stops: the animation eases to a near-stop with the copy framed, holds, then glides on
const HOLDS=[            // [animation time, extra seconds to pause, how sharply it eases in and out]
  [6.19 ,3.0,.015],  // services headline + intro paragraph
  [7.056,3.0,.015],  // service cards 1-3
  [7.625,3.0,.015],  // service cards 4-6
  [9.55 ,3.0,.02 ],  // reliability heading, paragraph, points 1-2
  [10.03,2.0,.02 ],  // reliability points 2-3
  [13.13,1.5,.02 ],  // "Exports that work as hard as you do." (one short line)
  [13.51,4.5,.015]   // the five reasons around the ship
  // no pause on the closing "Your products. Every port." screen: the finished screen
  // already holds it for 6 seconds with the quote button (see HOLD in the playback section)
];
function rate(T){let b=0;for(const[c,d,sg]of HOLDS){const u=(T-c)/sg;if(u*u<30)b+=d/(sg*1.7725)*Math.exp(-u*u)}return 1/(1+b)}
let GM=1;   // glitch/ghosting strength follows the motion: crisp text while holding
// hero / crane (screen units, stage = 1600x1000)
const kCx =mc([[1.0,943],[1.2,990],[1.5,1048],[1.83,1083],[2.75,1083],[2.875,1050],[3.0,960],[3.125,871],[3.25,766],[3.4,653],[3.6,554],[3.75,590],[3.9,652],[4.1,803],[4.4,798],[4.6,790],[4.75,738],[5.0,515],[5.3,230]]);
const kUs =mc([[1.0,402],[1.83,388],[2.0,388],[2.25,355],[2.5,355],[2.75,398],[3.25,409],[3.6,402],[3.9,376],[4.1,317],[4.42,254],[4.55,254],[4.75,283],[5.0,318],[5.3,352]]);
const kPsi=mc([[2.85,0],[3.0,8],[3.125,18],[3.25,32],[3.4,48],[3.6,70],[3.75,84],[3.9,90]]);
const kS  =mc([[2.85,1.126],[3.0,1.11],[3.125,1.09],[3.25,1.06],[3.4,1.03],[3.6,.98],[3.9,.93],[4.1,.94],[4.45,1.0],[4.58,.99],[4.75,.94],[5.0,.806],[5.16,.7],[5.33,.63],[5.5,.6],[5.7,.59],[7.6,.59],[8.3,.62]]);
const kGy =mc([[4.5,904],[4.58,896],[4.66,876],[4.745,806],[4.83,740],[4.91,712],[5.0,672],[5.08,590],[5.16,520],[5.245,462],[5.33,432],[5.41,404],[5.5,400]]);
const kStX=mc([[2.83,1000],[3.0,1056],[3.125,1072],[3.25,1126],[3.4,1190],[3.6,1272],[3.9,1490],[4.25,1760]]);
const kTr =mc([[3.7,1780],[3.9,1380],[4.1,880],[4.3,440],[4.45,366],[4.75,360],[5.0,340],[5.3,280],[5.6,244],[6.0,200],[6.3,229],[6.6,261],[7.0,300],[7.6,368],[7.75,392],[7.875,385],[8.0,350],[8.3,322]]);
// truck pitch (side view -> top view)
const kPhi=mc([[7.68,0],[7.8,5],[7.9,18],[8.0,50],[8.08,62],[8.16,80],[8.3,90]]);
const kMy =mc([[7.6,300],[7.75,318],[7.875,362],[8.0,400],[8.16,466],[8.3,498]]);
const kRoadT=mc([[7.66,400],[7.75,392],[7.83,375],[7.91,320],[8.0,266],[8.08,215],[8.16,203],[8.3,200]]);
const kStrip=mc([[7.6,1010],[7.66,1000],[7.745,952],[7.83,924],[7.91,894],[8.0,850],[8.08,806],[8.25,796]]);
// services strip (track offset, linear like the scroll)
const kSv =lin([[5.3,-2050],[5.75,-1056],[6.08,-360],[6.38,328],[6.68,875],[6.93,1440],[7.6,2807],[7.875,3547],[8.0,3842],[8.3,4500]]);
const kGh =mc([[5.3,1640],[5.6,1240],[5.75,1120],[6.08,627],[6.38,80],[6.68,-250],[7.0,-710],[7.6,-1590],[7.8,-1880]]);
// road map
const kZ  =mc([[8.33,Math.log(2.71)],[8.4,Math.log(2.71)],[8.55,0]]);
const kCamX=mc([[8.33,172],[8.4,172],[8.55,800]]);
const kCamY=mc([[8.33,306.7],[8.4,306.7],[8.55,500],[8.7,566],[9.25,1400]]);
const kPath=mc([[8.33,-378],[8.4,-372],[8.55,-147],[8.7,157],[9.25,1352]]);
const kTsy=mc([[9.25,587],[9.75,515],[10.1,515]]);
const kP  =mc([[10.08,0],[10.15,66],[10.22,170],[10.27,288],[10.32,401],[10.37,480],[10.42,575],[10.47,634],[10.52,672],[10.57,730],[10.65,982],[10.75,1150]]);
// ocean
const kShipY=mc([[10.0,593],[11.5,593],[12.0,575],[12.4,534],[12.55,520],[12.9,448],[13.25,480],[13.45,488],[13.65,475],[14.0,495],[14.7,495]]);
const kShipW=mc([[10.0,433],[11.5,433],[12.0,340],[12.4,280],[12.55,260],[12.9,180],[13.25,120],[13.45,80],[13.65,60],[14.0,48],[14.4,42],[16.6,36]]);
const kSf =mc([[12.55,-2100],[12.9,-1486],[13.25,-856],[13.45,-320],[13.65,88],[14.0,638],[14.4,1150]]);
const kGap=mc([[12.9,380],[13.25,220],[13.45,100],[14.5,96]]);

/* ================= art ================= */
function doorArt(id,c,h){
  const rods=[20,52,96,128].map(x=>`<rect x="${x-1.7}" y="12" width="3.4" height="${h-22}" fill="${c.rod}"/><rect x="${x-3.2}" y="${h*.5}" width="6.4" height="17" rx="1.6" fill="${c.rod}"/><rect x="${x-3}" y="12" width="6" height="5" fill="${c.dark}"/><rect x="${x-3}" y="${h-15}" width="6" height="5" fill="${c.dark}"/>`).join('');
  return `<g id="${id}"><rect width="148" height="${h}" fill="${c.base}"/><rect y="0" width="148" height="9" fill="${c.dark}" opacity=".55"/><rect y="${h-8}" width="148" height="8" fill="${c.dark}" opacity=".65"/>
  <rect x="1.5" y="1.5" width="145" height="${h-3}" fill="none" stroke="${c.dark}" stroke-width="3"/><line x1="74" y1="9" x2="74" y2="${h-8}" stroke="${c.dark}" stroke-width="2.2"/>${rods}
  <g fill="${c.txt}"><rect x="99" y="20" width="36" height="5"/><rect x="105" y="28" width="24" height="3"/><rect x="99" y="47" width="15" height="4"/><rect x="99" y="54" width="27" height="13"/><rect x="99" y="70" width="18" height="3"/></g>
  <path d="M33 58l8 13h-16z" fill="#ec7a26"/><rect x="27" y="76" width="12" height="7" fill="${c.txt}" opacity=".7"/>
  <rect width="148" height="${h}" fill="url(#cShade)"/></g>`;
}
const GREY={base:'#d7d3cc',dark:'#9b958c',rod:'#b4afa7',txt:'#38383d'};
const NAVY={base:'#0e1a4c',dark:'#060c2a',rod:'#3a4b80',txt:'#cfd5e6'};
const RED ={base:'#d0191f',dark:'#8a0b10',rod:'#ec5c60',txt:'#f7d9d9'};
document.querySelector('#world defs').insertAdjacentHTML('beforeend',doorArt('doorGrey',GREY,174)+doorArt('doorNavy',NAVY,178)+doorArt('doorRed',RED,174));
$('stack').innerHTML=`<use href="#doorNavy" y="-178"/><use href="#doorRed" x="153" y="-174"/><use id="stGrey" href="#doorGrey" y="-356"/>`;

/* side-view truck (rear of trailer at x=0, ground at y=0) */
(function(){
  const wh=(x,r)=>`<g transform="translate(${x} ${-r})"><circle r="${r}" fill="#0c0c0e"/><circle r="${r*.62}" fill="#24262b"/><circle r="${r*.5}" fill="#a3a8b0"/><circle r="${r*.36}" fill="#7d838c"/><circle r="${r*.17}" fill="#2a2c31"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${(r*.27*Math.cos(i*1.047)).toFixed(1)}" cy="${(r*.27*Math.sin(i*1.047)).toFixed(1)}" r="1.8" fill="#3a3d43"/>`).join('')}</g>`;
  $('truckSide').innerHTML=`
  <rect x="690" y="-76" width="414" height="20" fill="#18191d"/>
  <rect x="702" y="-90" width="110" height="13" fill="#111215"/>
  <rect x="805" y="-70" width="118" height="38" rx="7" fill="#26282d"/><rect x="805" y="-60" width="118" height="6" fill="#8c9199"/><rect x="805" y="-44" width="118" height="3" fill="#4a4d54"/>
  <rect x="0" y="-80" width="884" height="17" fill="#1c1e23"/><rect x="18" y="-63" width="842" height="8" fill="#2b2e35"/>
  <g fill="#aeb3bb"><rect x="418" y="-58" width="236" height="6"/><rect x="418" y="-44" width="236" height="6"/><rect x="428" y="-58" width="6" height="20"/><rect x="538" y="-58" width="6" height="20"/><rect x="646" y="-58" width="6" height="20"/></g>
  <rect x="664" y="-63" width="12" height="46" fill="#26282d"/><rect x="654" y="-19" width="32" height="6" fill="#26282d"/>
  <rect x="-4" y="-68" width="74" height="16" fill="#17181c"/><rect x="0" y="-74" width="10" height="8" fill="#c0262b"/><rect x="12" y="-74" width="10" height="8" fill="#e19a2a"/>
  <path d="M158 -60a42 42 0 0 1 84 0M246 -60a42 42 0 0 1 84 0M332 -60a42 42 0 0 1 84 0" stroke="#24262b" stroke-width="7" fill="none"/>
  <path d="M706 -64a44 44 0 0 1 84 0" stroke="#1f2125" stroke-width="7" fill="none"/>
  <use id="tCont" href="#sideDef" y="-254"/>
  <rect x="898" y="-268" width="11" height="180" rx="3" fill="#9ea4ac"/><rect x="896" y="-272" width="15" height="8" rx="2" fill="#6d727a"/>
  <path d="M914 -56V-234Q914 -248 929 -248H1050Q1071 -248 1080 -231L1095 -196Q1101 -181 1101 -160L1104 -92V-56Z" fill="url(#cabRib)"/>
  <path d="M914 -56V-234Q914 -248 929 -248H1050Q1071 -248 1080 -231L1095 -196Q1101 -181 1101 -160L1104 -92V-56Z" fill="url(#cabG)" opacity=".55"/>
  <path d="M1000 -222H1060Q1068 -222 1072 -214L1084 -184H1000Z" fill="#9aa6b2"/><path d="M1004 -218H1058L1070 -188H1004Z" fill="#c9d2da" opacity=".45"/>
  <path d="M1080 -228L1096 -194L1100 -168L1092 -168L1078 -218Z" fill="#59616d"/>
  <rect x="1098" y="-214" width="16" height="50" rx="4" fill="#0d0e10"/><rect x="1090" y="-196" width="10" height="4" fill="#0d0e10"/>
  <path d="M990 -230V-62" stroke="#0a0a0c" stroke-width="2"/><rect x="1006" y="-150" width="22" height="5" rx="2" fill="#3b3e45"/>
  <rect x="930" y="-112" width="66" height="54" fill="#22242a"/><rect x="936" y="-96" width="54" height="4" fill="#5d626b"/><rect x="936" y="-78" width="54" height="4" fill="#5d626b"/>
  <rect x="1058" y="-98" width="50" height="42" rx="4" fill="#2b2d33"/><rect x="1094" y="-116" width="12" height="9" rx="2" fill="#dfe5ea"/><rect x="1070" y="-128" width="8" height="5" fill="#e48a28"/>
  ${wh(200,34)}${wh(288,34)}${wh(374,34)}${wh(748,36)}${wh(1006,36)}`;
})();

/* ================= 3D reach stacker ================= */
const D3=5200, EYEU=170, DD=441;
const COL={
  body:{side:'#219bd6',end:'#1683bc',top:'#5cc0ea',bot:'#0d5a84'},
  body2:{side:'#1a8cc6',end:'#13739f',top:'#4fb4df',bot:'#0d5a84'},
  cab:{side:'#121417',end:'#16181c',top:'#22252b',bot:'#0b0c0e'},
  boom:{side:'#1c2028',end:'#252a33',top:'#323844',bot:'#101217'},
  head:{side:'#16181d',end:'#1d2026',top:'#2b2f37',bot:'#0e0f12'},
  cyl:{side:'#2b2f37',end:'#3a3f48',top:'#8d939c',bot:'#1d2026'}
};
function mkP(psi,s,cx,gy){return{c:Math.cos(psi),sn:Math.sin(psi),s,cx,gy,eyeY:gy-EYEU*s}}
function pj(P,f,l,u){const x=(f-DD)*P.c+l*P.sn,z=l*P.c-(f-DD)*P.sn,k=D3/(D3+z*P.s);return[P.cx+x*P.s*k,P.eyeY+(P.gy-u*P.s-P.eyeY)*k,z]}
function vis(P,n,q){const nx=n[0]*P.c+n[1]*P.sn,nz=n[1]*P.c-n[0]*P.sn,x=(q[0]-DD)*P.c+q[1]*P.sn,z=q[1]*P.c-(q[0]-DD)*P.sn;
  return nx*(-x)+nz*(-D3/P.s-z)+n[2]*(EYEU-q[2])>0}
const avg3=cs=>{let a=0,b=0,c=0;for(const q of cs){a+=q[0];b+=q[1];c+=q[2]}return[a/cs.length,b/cs.length,c/cs.length]};
function face(out,P,n,cs,fill,win){
  const cen=avg3(cs);if(!vis(P,n,cen))return;
  const pts=cs.map(q=>pj(P,q[0],q[1],q[2]));let z=0;for(const p of pts)z+=p[2];z/=pts.length;
  out.push({z,pts,fill});
  if(win){const Q=(a,b)=>{const t=cs[0].map((v,i)=>lerp(v,cs[1][i],a)),bt=cs[3].map((v,i)=>lerp(v,cs[2][i],a));return t.map((v,i)=>lerp(v,bt[i],b))};
    const w=[Q(.13,.1),Q(.87,.1),Q(.87,.6),Q(.13,.6)].map(q=>pj(P,q[0],q[1],q[2]));out.push({z:z-.5,pts:w,fill:'#b6c5d0'})}
}
function box(out,P,f0,f1,l0,l1,u0,u1,c,win){
  face(out,P,[0,-1,0],[[f0,l0,u1],[f1,l0,u1],[f1,l0,u0],[f0,l0,u0]],c.side,win);
  face(out,P,[0,1,0],[[f1,l1,u1],[f0,l1,u1],[f0,l1,u0],[f1,l1,u0]],c.side,win);
  face(out,P,[1,0,0],[[f1,l0,u1],[f1,l1,u1],[f1,l1,u0],[f1,l0,u0]],c.end,win);
  face(out,P,[-1,0,0],[[f0,l1,u1],[f0,l0,u1],[f0,l0,u0],[f0,l1,u0]],c.end,win);
  face(out,P,[0,0,1],[[f0,l0,u1],[f1,l0,u1],[f1,l1,u1],[f0,l1,u1]],c.top);
  face(out,P,[0,0,-1],[[f0,l0,u0],[f1,l0,u0],[f1,l1,u0],[f0,l1,u0]],c.bot);
}
function beam(out,P,a,b,th,w,lc,c){
  const df=b[0]-a[0],du=b[1]-a[1],L=Math.hypot(df,du),tf=df/L,tu=du/L,nf=-tu,nu=tf,h=th/2,l0=lc-w/2,l1=lc+w/2;
  const A1=[a[0]+nf*h,a[1]+nu*h],A2=[a[0]-nf*h,a[1]-nu*h],B1=[b[0]+nf*h,b[1]+nu*h],B2=[b[0]-nf*h,b[1]-nu*h];
  const q=(p,l)=>[p[0],l,p[1]];
  face(out,P,[0,-1,0],[q(A1,l0),q(B1,l0),q(B2,l0),q(A2,l0)],c.side);
  face(out,P,[0,1,0],[q(B1,l1),q(A1,l1),q(A2,l1),q(B2,l1)],c.side);
  face(out,P,[nf,0,nu],[q(A1,l0),q(B1,l0),q(B1,l1),q(A1,l1)],c.top);
  face(out,P,[-nf,0,-nu],[q(A2,l1),q(B2,l1),q(B2,l0),q(A2,l0)],c.bot);
  face(out,P,[tf,0,tu],[q(B1,l0),q(B2,l0),q(B2,l1),q(B1,l1)],c.end);
}
const WN=14,RING=[...Array(WN)].map((_,i)=>[Math.cos(i/WN*2*Math.PI),Math.sin(i/WN*2*Math.PI)]);
function wheel(out,P,fc,r,l0,l1){
  for(let i=0;i<WN;i++){const p=RING[i],q=RING[(i+1)%WN];
    face(out,P,[(p[0]+q[0])/2,0,(p[1]+q[1])/2],[[fc+r*p[0],l0,r+r*p[1]],[fc+r*q[0],l0,r+r*q[1]],[fc+r*q[0],l1,r+r*q[1]],[fc+r*p[0],l1,r+r*p[1]]],'#0d0e10')}
  for(const[L,nl]of[[l0,-1],[l1,1]]){const cen=[fc,L,r];if(!vis(P,[0,nl,0],cen))continue;
    const pts=RING.map(p=>pj(P,fc+r*p[0],L,r+r*p[1]));let z=0;for(const p of pts)z+=p[2];z/=pts.length;
    out.push({z,pts,fill:'#131417'});
    out.push({z:z-.4,pts:RING.map(p=>pj(P,fc+r*.5*p[0],L+nl,r+r*.5*p[1])),fill:'#2a2d33'});
    out.push({z:z-.8,pts:RING.map(p=>pj(P,fc+r*.2*p[0],L+nl*2,r+r*.2*p[1])),fill:'#0d0e10'});}
}
const poly=a=>a.map(f=>`<polygon points="${f.pts.map(p=>f1(p[0])+','+f1(p[1])).join(' ')}" fill="${f.fill}"/>`).join('');
function mat(el,P,TL,TR,BL,w,h){
  const a=pj(P,...TL),b=pj(P,...TR),c=pj(P,...BL);
  el.setAttribute('transform',`matrix(${((b[0]-a[0])/w).toFixed(4)} ${((b[1]-a[1])/w).toFixed(4)} ${((c[0]-a[0])/h).toFixed(4)} ${((c[1]-a[1])/h).toFixed(4)} ${f1(a[0])} ${f1(a[1])})`);
}
const show=(el,v)=>{el.style.display=v?'':'none'};

function crane(T){
  const on=T<5.32;show($('c3b'),on);show($('c3f'),on);if(!on)return;
  const psi=kPsi(T)*RAD,s=kS(T),gy=T<4.5?904:kGy(T),cx=kCx(T),Ut=kUs(T);
  const P=mkP(psi,s,cx,gy),out=[];
  wheel(out,P,0,37,-96,-56);wheel(out,P,0,37,56,96);wheel(out,P,256,36,-96,-56);wheel(out,P,256,36,56,96);
  box(out,P,-40,292,-74,74,22,80,COL.body);
  box(out,P,-44,54,-74,74,80,126,COL.body);
  box(out,P,-6,44,-34,34,80,164,COL.body2);
  box(out,P,92,156,-74,-14,80,156,COL.cab,true);
  const B0=[16,166],B1=[DD-22,Ut+82];
  beam(out,P,B0,B1,26,46,0,COL.boom);
  const m=[lerp(B0[0],B1[0],.25),lerp(B0[1],B1[1],.25)];
  beam(out,P,[207,79],m,13,13,-30,COL.cyl);beam(out,P,[207,79],m,13,13,30,COL.cyl);
  out.sort((a,b)=>b.z-a.z);
  $('c3b').innerHTML=poly(out);
  const fade=1-seg(T,5.05,5.3);
  $('c3b').setAttribute('opacity',fade);$('c3f').setAttribute('opacity',fade);
  // container (held between hook-up and landing)
  const held=T>=2.25&&T<4.42;
  const cD=$('uDoor'),cS=$('uSide'),cB=$('cBot');
  if(held){
    const cu=Ut-174,dV=vis(P,[0,-1,0],[DD,-432,Ut-87]),sV=vis(P,[1,0,0],[DD+74,0,Ut-87]),bV=vis(P,[0,0,-1],[DD,0,cu]);
    show(cD,dV);show(cS,sV);show(cB,bV);
    if(dV)mat(cD,P,[DD-74,-432,Ut],[DD+74,-432,Ut],[DD-74,-432,cu],148,174);
    if(sV)mat(cS,P,[DD+74,-432,Ut],[DD+74,432,Ut],[DD+74,-432,cu],864,174);
    if(bV)cB.setAttribute('points',[[DD-74,-432],[DD+74,-432],[DD+74,432],[DD-74,432]].map(q=>{const p=pj(P,q[0],q[1],cu);return f1(p[0])+','+f1(p[1])}).join(' '));
  }else{show(cD,false);show(cS,false);show(cB,false)}
  // spreader
  const eV=vis(P,[0,-1,0],[DD,-436,Ut+11]),lV=vis(P,[1,0,0],[DD+75,0,Ut+11]);
  show($('uSpE'),eV);show($('uSpS'),lV);
  if(eV)mat($('uSpE'),P,[DD-75,-436,Ut+22],[DD+75,-436,Ut+22],[DD-75,-436,Ut],150,22);
  if(lV)mat($('uSpS'),P,[DD+75,-436,Ut+22],[DD+75,436,Ut+22],[DD+75,-436,Ut],872,22);
  const o2=[];
  box(o2,P,DD-30,DD+24,-44,44,Ut+22,Ut+92,COL.head);
  box(o2,P,DD-12,DD+12,-14,14,Ut+92,Ut+108,COL.head);
  box(o2,P,DD-60,DD+60,-20,20,Ut+22,Ut+38,COL.head);
  o2.sort((a,b)=>b.z-a.z);$('c3fh').innerHTML=poly(o2);
}

/* ================= hero stack + truck ================= */
function heroStack(T){
  const on=T<4.3;show($('stack'),on);if(!on)return;
  const s=T<2.85?1.126:kS(T),x=T<2.83?1000:kStX(T);
  $('stack').setAttribute('transform',`translate(${f1(x)} 904) scale(${s.toFixed(4)})`);
  show($('stGrey'),T<2.25);
}
function truck(T){
  const ts=$('truckSide'),tt=$('truckTop');
  const on=T>=3.7&&T<8.34;show(ts,on);if(!on){show(tt,false);return}
  const s=kS(T),x=kTr(T);show($('tCont'),T>=4.42);
  if(T<7.66){const gy=T<4.5?904:kGy(T);
    ts.setAttribute('transform',`translate(${f1(x)} ${f1(gy)}) scale(${s.toFixed(4)})`);show(tt,false);return}
  const phi=kPhi(T)*RAD,c=Math.cos(phi),sn=Math.sin(phi);
  const B=kMy(T)-(174*c-213*sn)*s/2;
  ts.setAttribute('transform',`translate(${f1(x)} ${f1(B+254*s*c)}) scale(${s.toFixed(4)} ${(s*c).toFixed(4)})`);
  show(ts,c>.02);show(tt,sn>.02);
  tt.setAttribute('transform',`translate(${f1(x)} ${f1(B)}) scale(${s.toFixed(4)} ${(s*sn).toFixed(4)})`);
}

/* ================= ground / dark band ================= */
function ground(T){
  let top,strip=1100;
  if(T<4.5)top=904;else if(T<7.66)top=kGy(T);else{top=kRoadT(T);strip=kStrip(T)}
  $('dark').setAttribute('y',f1(top));$('strip').setAttribute('y',f1(strip));
  const on=T<8.34;show($('dark'),on);show($('strip'),on);show($('bg'),on);
}

/* ================= services ================= */
const svc=$('svc'),SV=[];
SV.push({el:$('hl'),x:0,y:490});SV.push({el:$('hp'),x:968,y:560});
CARDS.forEach((c,i)=>{const d=document.createElement('div');d.className='it card';
  d.innerHTML=`<svg viewBox="0 0 24 24">${ICONS[c[0]]}</svg><h3 class="disp">${c[1]}</h3><p>${c[2]}</p>`;svc.appendChild(d);SV.push({el:d,x:2027+i*392,y:500})});
function ghosting(el,g,seed,dark){
  g*=GM;
  if(g<=.01){if(el._gh){el.style.textShadow='';el._gh=''}return}
  const j=Math.sin(T*57+seed)*.5+.5,j2=Math.sin(T*41+seed*2.3);
  const dx=g*(.8+.7*j),dy=g*.25*j2,a=(.55*g).toFixed(2);
  const v='var(--sh,0 0 0 transparent),'+(dark?`${(-dx).toFixed(2)}cqw ${(dy-.3*g).toFixed(2)}cqw 0 rgba(20,20,30,${(.35*g).toFixed(2)}),${(dx*.5).toFixed(2)}cqw 0 0 rgba(50,70,255,${a})`
    :`${(-dx).toFixed(2)}cqw ${dy.toFixed(2)}cqw 0 rgba(235,238,255,${a}),${(dx*.55).toFixed(2)}cqw 0 0 rgba(60,80,255,${a})`);
  if(v!==el._gh){el.style.textShadow=v;el._gh=v}   // var(--sh) is the element's own 3D lettering
}
function services(T){
  const on=T>5.25&&T<8.25;show(svc,on);show($('tint'),on);show($('pill'),T>5.4&&T<7.75);show($('ghost'),T>5.25&&T<7.8);
  if(T>5.25&&T<7.8){$('ghost').setAttribute('x',f1(kGh(T)));$('ghost').setAttribute('fill-opacity',(.06*(1-seg(T,7.6,7.72))).toFixed(3))}
  if(T>5.4&&T<7.75){const p=$('pill');p.style.top=U(902);p.style.opacity=seg(T,5.45,5.6)*(1-seg(T,7.62,7.72));p.style.borderColor=`rgba(255,255,255,${(.8*seg(T,5.6,5.75)).toFixed(2)})`}
  if(!on)return;
  const top=T<7.66?kGy(T):kRoadT(T);
  const sb=T<7.6?1000:kStrip(T);$('tint').style.clipPath=`inset(${(top/10).toFixed(2)}% 0 ${Math.max(0,(1000-sb)/10).toFixed(2)}% 0)`;
  const S=kSv(T);
  for(let i=0;i<SV.length;i++){const o=SV[i],x=o.x-S;
    const vis=x>-460&&x<1640;o.el.style.display=vis?'':'none';if(!vis)continue;
    o.el.style.transform=`translate(${U(x)},${U(o.y)})`;
    const g=clamp((x-900)/500)+clamp((180-x)/320)*.7+(T>7.9?seg(T,7.9,8.1):0);
    ghosting(o.el,Math.min(g,1),i*1.9);
    o.el.style.opacity=(1-seg(T,7.95,8.15)).toFixed(2);}
}

/* ================= road map ================= */
function pathPos(sP){ // straight y=306 to x=500, arc (c=500,606 r=300), then down x=800
  if(sP<=0)return[500+sP,306,0];
  const L=300*Math.PI/2;
  if(sP<L){const a=sP/300;return[500+300*Math.sin(a),606-300*Math.cos(a),a/RAD]}
  return[800,606+(sP-L),90];
}
let camYf=0;
function map(T){
  const on=T>=8.33&&T<10.9;show($('map'),on);if(!on)return;
  const z=Math.exp(kZ(T));let sP=T<9.25?kPath(T):1352+2000*(T-9.25);
  const p=pathPos(sP);let camX=kCamX(T),camY;
  const P=T>10.08?kP(T):0;
  if(T<9.25)camY=kCamY(T);else{camY=p[1]-(kTsy(T)-500)}
  $('map').setAttribute('transform',`translate(800 ${f1(500-P)}) scale(${z.toFixed(4)}) translate(${f1(-camX)} ${f1(-camY)})`);
  // the truck holds its screen position while the panels scroll away: its container lands exactly on the ship's white container
  $('mTruck').setAttribute('transform',`translate(${f1(p[0])} ${f1(p[1]+P/z)}) rotate(${f1(p[2])})`);
  const gq=sm(seg(T,8.75,9.25));
  $('mTU').setAttribute('transform',`scale(${lerp(.228,.259,gq).toFixed(4)} ${lerp(.228,.244,gq).toFixed(4)}) translate(-552 106.5)`);
}

/* ================= reliability ================= */
const RI=[];
RELS.forEach((r,i)=>{const d=document.createElement('div');d.className='it ri';d.innerHTML=`<svg viewBox="0 0 24 24">${ICONS[r[0]]}</svg><h4 class="disp">${r[1]}</h4><p>${r[2]}</p>`;$('rel').appendChild(d);RI.push(d)});
function reliab(T){
  const on=T>8.85&&T<10.8;show($('rel'),on);if(!on)return;
  const P=T>10.08?kP(T):0;
  const h=$('relH');h.style.transform=`translate(${U(40)},${U(152-P)})`;
  const gh=1-seg(T,8.88,9.12);h.style.opacity=seg(T,8.86,8.95);
  [...h.children].forEach((c,i)=>ghosting(c,clamp(gh*1.4-i*.15),i*3,true));
  const p=$('relP');p.style.transform=`translate(${U(36)},${U(832-P)})`;p.style.opacity=seg(T,9.3,9.42);ghosting(p,1-seg(T,9.32,9.5),7,true);
  const R=1100*(T-9.25)+P;
  RI.forEach((d,i)=>{const y=520+i*480-R;const v=y>-420&&y<1000;d.style.display=v?'':'none';if(!v)return;
    d.style.transform=`translate(${U(1096)},${U(y)})`;d.style.opacity=clamp((900-y)/120);ghosting(d,clamp((y-380)/360),i*5,true)});
}

/* ================= ocean ================= */
function noise2(seed,Px,Py){const r=new Float32Array(Px*Py);let s=seed;for(let i=0;i<Px*Py;i++){s=(s*16807)%2147483647;r[i]=s/2147483647}
  return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
    const i0=((xi%Px)+Px)%Px,j0=((yi%Py)+Py)%Py,i1=(i0+1)%Px,j1=(j0+1)%Py,a=r[j0*Px+i0],b=r[j0*Px+i1],c=r[j1*Px+i0],d=r[j1*Px+i1];
    return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}}
function fbm2(seed,bx,by,oct){const ns=[];for(let o=0;o<oct;o++)ns.push(noise2(seed+o*101,bx<<o,by<<o));
  return(x,y)=>{let s=0,a=.5,n=0;for(let o=0;o<oct;o++){s+=a*ns[o](x*(1<<o),y*(1<<o));n+=a;a*=.5}return s/n}}
/* seamless water tile: large dark/light patches + domain-warped wave crests + fine ripples */
const WATER=(function waterTexture(){
  const W=512,c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d'),im=g.createImageData(W,W),d=im.data;
  const A=fbm2(7,4,4,4),B=fbm2(13,4,4,4),C=fbm2(19,8,20,4),Dn=fbm2(29,4,4,3),E=fbm2(37,48,72,2);
  for(let y=0;y<W;y++)for(let x=0;x<W;x++){
    const u=x/W,v=y/W,wx=A(u*4,v*4)-.5,wy=B(u*4,v*4)-.5;
    const n=C(u*8+wx*2.2,v*20+wy*3.4),r=1-Math.abs(2*n-1),cr=Math.pow(r,7);
    const t=.35+.3*(Dn(u*4,v*4)-.5),f=E(u*48,v*72)-.5,k=(y*W+x)*4;
    d[k]=lerp(1,8,t)+cr*18+f*5;d[k+1]=lerp(9,32,t)+cr*46+f*11;d[k+2]=lerp(82,172,t)+cr*60+f*22;d[k+3]=255}
  g.putImageData(im,0,0);return c;
})();
(function glitter(){const W=256,c=document.createElement('canvas');c.width=c.height=W;const g=c.getContext('2d');let s=99;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
  for(let i=0;i<300;i++){const x=R()*W,y=R()*W,l=1+R()*4,a=.2+R()*.8;g.fillStyle=`rgba(215,232,255,${a.toFixed(2)})`;g.fillRect(x,y,l,1+R()*1.2)}
  $('oGlit').firstElementChild.style.backgroundImage=`url(${c.toDataURL()})`})();
/* churning foam + turquoise glow around the hull and the wake behind the stern (ship model space) */
let FOAMS=null;
const FOAM=(function(){
  const S=1.6,X0=-115,Y0=-260,W=Math.round(230*S),H=Math.round(790*S),c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d'),im=g.createImageData(W,H),d=im.data,im2=g.createImageData(W,H),d2=im2.data,N1=fbm2(41,64,64,4),N2=fbm2(53,128,128,3);
  for(let py=0;py<H;py++){const Y=Y0+py/S,hw=Y<4||Y>462?0:Y<372?50:50*(1-Math.pow((Y-372)/90,1.6)),inHull=Y>=4&&Y<=462;
    for(let px=0;px<W;px++){const X=X0+px/S,ax=Math.abs(X),dx=ax-hw,k=(py*W+px)*4;
      let side=0,glow=0,wake=0;
      if(Y>-6&&Y<470&&hw>0){const w=15+9*clamp((Y-200)/220),st=sm(clamp((Y-4)/70));side=dx<-3?0:Math.exp(-Math.max(dx,0)/w)*(.35+.65*st);glow=Math.exp(-Math.max(dx,0)/30)*.42*st}
      if(Y<462&&Y>60){const dl=Math.abs(ax-(462-Y)*.5);side=Math.max(side,Math.exp(-dl/7)*Math.exp(-(462-Y)/70)*.95)}
      if(Y<20){const ww=44+(4-Y)*.12;wake=Math.exp(-Math.max(ax-ww*.5,0)/14)*Math.exp((Y-4)/230)*clamp((Y+258)/150);glow=Math.max(glow,wake*.55)}
      const v=1-Math.abs(2*N1((X+200)/4.5,(Y+300)/11)-1),veins=v*v*v*v,m=N2((X+200)/3.2,(Y+300)/5);
      let aF=clamp(Math.max(side,wake*.7)*(.08+1.7*veins)*(.45+.85*m)*1.6-.2);
      if(inHull&&dx<-2)aF=0;
      const aG=inHull&&dx<0?0:glow,A=aF+aG*(1-aF);
      let aS=clamp(Math.max(side,wake*.7)*.88-.12);if(inHull&&dx<-2)aS=0;const A2=aS+aG*(1-aS);   // smooth version for a distant ship
      if(A2>.003){d2[k]=(225*aS+50*aG*(1-aS))/A2;d2[k+1]=(238*aS+140*aG*(1-aS))/A2;d2[k+2]=255;d2[k+3]=A2*255}
      if(A<=.003){d[k+3]=0;continue}
      d[k]=(225*aF+50*aG*(1-aF))/A;d[k+1]=(238*aF+140*aG*(1-aF))/A;d[k+2]=255;d[k+3]=A*255}}
  g.putImageData(im,0,0);
  const s2=document.createElement('canvas');s2.width=W;s2.height=H;const q=s2.getContext('2d');q.putImageData(im2,0,0);FOAMS=s2;return c;
})();
/* long soft wake behind the stern (ship model space x -440..440, y -1100..20), painted once */
const WAKE=(function(){
  const S=.5,W=Math.round(880*S),H=Math.round(1120*S),c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d'),im=g.createImageData(W,H),d=im.data,N=fbm2(71,8,20,2),K=Math.tan(19.5*Math.PI/180);
  for(let py=0;py<H;py++){const Y=-1100+py/S,dY=Math.max(0,-Y),fade=Math.exp(-dY/520)*clamp((20-Y)/30);
    for(let px=0;px<W;px++){const X=-440+px/S,ax=Math.abs(X),n=N((X+440)/110,(Y+1100)/56),k=(py*W+px)*4;
      const hw=34+dY*.07,core=Math.exp(-Math.pow(ax/hw,2)*1.6)*(.45+.75*n);
      const aw=5+dY*.025,arm=Math.exp(-Math.pow((ax-(44+dY*K))/aw,2))*.55*Math.exp(-dY/700)*(.4+.9*n);
      const a=clamp((core+arm)*fade*.6);d[k]=226;d[k+1]=238;d[k+2]=255;d[k+3]=a*255}}
  g.putImageData(im,0,0);return c;
})();
/* the ship is drawn once as vector art, then kept as bitmaps at halving sizes so it stays sharp at every zoom */
const SHIP=[];   // [{c:canvas, s:pixels per ship unit}], largest first; covers ship space x -60..60, y 0..470
const shipReady=(function buildShip(){
  const pal={b:'#1f3fe0',r:'#ff1b25',l:'#3a8fff',w:'#e6e3dd',p:'#ff2f8c',o:'#ff9b19',g:'#18b33f'};
  const bays=['brlrw','grblr','bpwro','wblrp','orwog'];       // same colour order as the ship in the recording
  let h=`<defs><pattern id="sRib" width="12" height="1.6" patternUnits="userSpaceOnUse"><rect width="12" height=".45" fill="#000" opacity=".16"/></pattern></defs>`;
  h+=`<path d="M-50 4H50V372Q50 420 0 462Q-50 420 -50 372Z" fill="#020c4a" opacity=".35" transform="translate(4 3)"/>`;
  h+=`<path d="M-50 4H50V372Q50 420 0 462Q-50 420 -50 372Z" fill="#2160ad"/>`;
  h+=`<path d="M-46 8H46V372Q46 414 0 452Q-46 414 -46 372Z" fill="#2c72c6"/>`;
  h+=`<rect x="-47.5" y="8" width="3.5" height="366" fill="#8fd2f5"/><rect x="44" y="8" width="3.5" height="366" fill="#8fd2f5"/>`;
  for(let b=0;b<5;b++){const y=50+b*64;
    h+=`<rect x="-46" y="${y-6}" width="92" height="6" fill="#16337a"/><rect x="-46" y="${y-6}" width="92" height="1.4" fill="#6a9ad8"/><rect x="-7" y="${y-5}" width="14" height="4" fill="#0b1d4d"/><circle cx="0" cy="${y-3}" r="1.2" fill="#dfe9f5"/>`;
    [...bays[b]].forEach((k,i)=>{const x=-34+i*14;h+=`<rect x="${x}" y="${y+1}" width="12" height="52" fill="${pal[k]}"/><rect x="${x}" y="${y+1}" width="12" height="52" fill="url(#sRib)"/><rect x="${x}" y="${y+1}" width="1.6" height="52" fill="#fff" opacity=".25"/><rect x="${x+10.6}" y="${y+1}" width="1.4" height="52" fill="#000" opacity=".2"/>`});}
  h+=`<rect x="-46" y="364" width="92" height="6" fill="#16337a"/><rect x="-46" y="364" width="92" height="1.4" fill="#6a9ad8"/>`;
  [['p',-20],['r',-6],['l',8]].forEach(([k,x])=>h+=`<rect x="${x}" y="372" width="12" height="36" fill="${pal[k]}"/><rect x="${x}" y="372" width="12" height="36" fill="url(#sRib)"/>`);
  h+=`<path d="M-30 412H30Q24 432 0 448Q-24 432 -30 412Z" fill="#9cc4e6"/><rect x="-5" y="416" width="10" height="9" fill="#e9f2fa"/>`;
  h+=`<rect x="-44" y="6" width="88" height="40" rx="4" fill="#9fc6ea"/><rect x="-36" y="10" width="72" height="30" rx="3" fill="#f1f4f8"/><rect x="-30" y="14" width="60" height="6" fill="#2b4fa8"/><rect x="-14" y="24" width="28" height="12" rx="2" fill="#fff"/><path d="M-6 28h12l-6 6z" fill="#e2362b"/><rect x="-48" y="18" width="5" height="16" rx="2" fill="#ff7b1c"/><rect x="43" y="18" width="5" height="16" rx="2" fill="#ff7b1c"/>`;
  const img=new Image();
  img.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="3760" viewBox="-60 0 120 470">${h}</svg>`);
  return img.decode().then(()=>{
    for(let src=img,k=8;k>=.5;k/=2){const c=document.createElement('canvas');c.width=120*k;c.height=470*k;
      const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,c.width,c.height);SHIP.push({c,s:k});src=c}
  });
})();
const FT=FEATS.map((f,i)=>{const d=document.createElement('div');d.className='it ft '+(f[0]<0?'l':f[0]>0?'r':'c');
  d.innerHTML=`<svg viewBox="0 0 24 24">${ICONS[f[2]]}</svg><h3 class="disp">${f[3]}</h3><p>${f[4]}</p>`;$('oText').appendChild(d);return{el:d,side:f[0],base:f[1]}});
/* Sea and ship are painted on two canvases. (Resizing a CSS background every frame snaps to whole pixels,
   which made the water shake, and forced a full repaint of the stage.) */
const seaC=$('oSea'),shipC=$('oShip'),sea=seaC.getContext('2d',{alpha:false}),shp=shipC.getContext('2d'),seaPat=sea.createPattern(WATER,'repeat');
let drift=0,seaS=1;   // drift: extra water travel in real time, so the ship keeps sailing while the copy is held
function sizeSea(){
  const r=$('frame').getBoundingClientRect(),w=Math.max(1,Math.min(2560,Math.round(r.width*Math.min(2,devicePixelRatio||1)))),h=Math.max(1,Math.round(w*r.height/(r.width||1)));
  if(seaC.width===w&&seaC.height===h)return false;
  seaC.width=shipC.width=w;seaC.height=shipC.height=h;return true;
}
function paintSea(T){
  const w=kShipW(T),cy=kShipY(T),k=w/100,q=seaC.width/1600;
  const ts=seaS=Math.max(.34,Math.pow(w/433,.55)),sz=560*ts,m=sz*q/WATER.width;
  seaPat.setTransform(new DOMMatrix([m,0,0,m,(800-sz*.37)*q,(cy-sz*.6-T*75*ts-drift)*q]));
  sea.imageSmoothingQuality='high';sea.fillStyle=seaPat;sea.fillRect(0,0,seaC.width,seaC.height);
  shp.setTransform(1,0,0,1,0,0);shp.clearRect(0,0,shipC.width,shipC.height);
  shp.imageSmoothingQuality='high';shp.setTransform(k*q,0,0,k*q,800*q,(cy-230*k)*q);
  const put=(c,a,x,y,W,H)=>{if(a>0){shp.globalAlpha=a;shp.drawImage(c,x,y,W,H)}};
  const fs=clamp((170-w)/70);
  put(WAKE,clamp((260-w)/90),-440,-1100,880,1120);
  put(FOAM,1-fs,-115,-260,230,790);put(FOAMS,fs,-115,-260,230,790);
  let b=SHIP[0];for(const l of SHIP)if(l.s>=k*q)b=l;
  if(b)put(b.c,1,-60,0,120,470);
}
function ocean(T){
  const on=T>10.08&&T<=T1;show($('ocean'),on);if(!on)return;
  const top=1006-kP(T);$('ocean').style.clipPath=top>0?`inset(${(top/10).toFixed(2)}% 0 0 0)`:'';
  paintSea(T);
  const go=seg(T,12.7,13.4)*.85*(1-seg(T,14.05,14.4)),gl=$('oGlit');show(gl,go>0);
  if(go>0){gl.style.opacity=go.toFixed(3);gl.firstElementChild.style.transform=`translateY(${U(-((T*70+drift)%256))})`}
  $('oHaze').style.opacity=seg(T,12.9,13.7)*.9-seg(T,14.0,14.6)*.45;
  // copy
  const Sf=kSf(T),gap=kGap(T);
  const ly=-716-Sf;$('logi').style.transform=`translate(-50%,0) translate(${U(800)},${U(ly)})`;$('logi').style.left='0';
  $('why').style.transform=`translate(-50%,0) translate(${U(800)},${U(ly-40)})`;
  const lv=ly>-400&&ly<1000;show($('logi'),lv);show($('why'),lv);
  if(lv){ghosting($('logi'),clamp((ly-300)/600)*.9+.15,2)}
  FT.forEach((f,i)=>{const y=f.base-Sf,v=y>-300&&y<990;show(f.el,v);if(!v)return;
    const x=f.side<0?800-gap-352:f.side>0?800+gap-4:800-176;
    f.el.style.transform=`translate(${U(x)},${U(y-90)})`;
    f.el.style.opacity=(1-seg(T,14.15,14.4)).toFixed(2);
    ghosting(f.el,clamp((y-420)/500)*.9+.12,i*2.7);});
}

/* ================= clouds over the ship ================= */
const CL=[];
(function cloudLayers(){
  let s=5,seedC=61;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
  const boxB=(A,W,H,r)=>{const T=new Float32Array(W*H);for(let y=0;y<H;y++){let acc=0;const o=y*W;for(let x=-r;x<=r;x++)acc+=A[o+Math.min(W-1,Math.max(0,x))];for(let x=0;x<W;x++){T[o+x]=acc/(2*r+1);acc+=A[o+Math.min(W-1,x+r+1)]-A[o+Math.max(0,x-r)]}}
    for(let x=0;x<W;x++){let acc=0;for(let y=-r;y<=r;y++)acc+=T[Math.min(H-1,Math.max(0,y))*W+x];for(let y=0;y<H;y++){A[y*W+x]=acc/(2*r+1);acc+=T[Math.min(H-1,y+r+1)*W+x]-T[Math.max(0,y-r)*W+x]}}};
  const mk=(regions,soft,ero,pb,shA)=>{const W=1040,H=650,OX=120,OY=75,Hf=new Float32Array(W*H),P=[];
    for(const rg of regions)for(let i=0;i<rg.n;i++){const x=OX+rg.x0+R()*(rg.x1-rg.x0),y=OY+rg.y0+R()*(rg.y1-rg.y0);const r=rg.r0+R()*(rg.r1-rg.r0);P.push([x,y,r,0]);
      const kids=3+Math.floor(R()*4);for(let j=0;j<kids;j++){const an=R()*6.283,dd=r*(.5+.42*R()),rr=r*(.28+.3*R()),kx=x+Math.cos(an)*dd,ky=y+Math.sin(an)*dd;P.push([kx,ky,rr,r*.22]);
        for(let q=0;q<2;q++)if(R()<.6){const a2=R()*6.283,r3=rr*(.35+.3*R());P.push([kx+Math.cos(a2)*rr*.75,ky+Math.sin(a2)*rr*.75,r3,r*.22+rr*.25])}}}
    for(const[x,y,r,z]of P){const x0=Math.max(0,Math.floor(x-r)),x1=Math.min(W-1,Math.ceil(x+r)),y0=Math.max(0,Math.floor(y-r)),y1=Math.min(H-1,Math.ceil(y+r)),r2=r*r;
      for(let yy=y0;yy<=y1;yy++){const dy=yy-y;for(let xx=x0;xx<=x1;xx++){const dx=xx-x,q=r2-dx*dx-dy*dy;if(q<=0)continue;const h=z+Math.sqrt(q),k=yy*W+xx;if(h>Hf[k])Hf[k]=h}}}
    const N=fbm2(seedC+=17,10,6,5),M=fbm2(seedC+=17,40,25,3);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(Hf[k]>0)Hf[k]+=(N(x/W*10,y/H*6)-.5)*ero*34}
    const Hs=Float32Array.from(Hf);boxB(Hs,W,H,4);boxB(Hs,W,H,3);const Hb=Float32Array.from(Hf);boxB(Hb,W,H,22);
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),im=g.createImageData(W,H),d=im.data;
    const Lx=-.5,Ly=-.62,Lz=.6,ln=Math.hypot(Lx,Ly,Lz);
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=y*W+x,h=Hs[k];if(h<=0)continue;
      const gx=(Hs[k+1]-Hs[k-1])*.5,gy=(Hs[k+W]-Hs[k-W])*.5,nl=Math.hypot(gx,gy,1.6),lam=(-gx*Lx-gy*Ly+1.6*Lz)/(nl*ln);
      const ao=clamp(.62+(h-Hb[k])/34),hs=clamp(h/110);
      let t=clamp((lam+.05)/.8)*(.62+.38*ao)*(.84+.16*hs);t=clamp(t*1.1);
      const m=.96+.07*M(x/W*40,y/H*25),o=k*4;
      // lavender shadow -> lilac mid -> warm cream highlight
      let R0,G0,B0;if(t<.5){const u=t/.5;R0=lerp(176,236,u);G0=lerp(166,226,u);B0=lerp(214,232,u)}else{const u=(t-.5)/.5;R0=lerp(236,255,u);G0=lerp(226,249,u);B0=lerp(232,226,u)}
      d[o]=Math.min(255,R0*m);d[o+1]=Math.min(255,G0*m);d[o+2]=Math.min(255,B0*(.99+.03*m));d[o+3]=255*clamp((h-4)/soft)}
    g.putImageData(im,0,0);
    const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.filter=`blur(${pb}px)`;g2.drawImage(c,0,0);
    const cf=document.createElement('canvas');cf.width=W;cf.height=H;const gf=cf.getContext('2d');
    gf.filter='brightness(0) blur(10px)';gf.globalAlpha=shA;gf.drawImage(c2,17,17);gf.filter='none';gf.globalAlpha=1;gf.drawImage(c2,0,0);
    cf.className='cl';$('clouds').appendChild(cf);return cf};
  CL.push(mk([{x0:-170,x1:170,y0:40,y1:640,n:12,r0:90,r1:165},{x0:120,x1:260,y0:330,y1:580,n:5,r0:40,r1:75}],34,1.2,5,.3));          // mass on the left
  CL.push(mk([{x0:120,x1:660,y0:-90,y1:20,n:10,r0:50,r1:95},{x0:460,x1:720,y0:10,y1:90,n:5,r0:25,r1:50}],34,1.2,5,.26));                // band across the top
  CL.push(mk([{x0:500,x1:920,y0:380,y1:660,n:14,r0:70,r1:140},{x0:660,x1:930,y0:200,y1:400,n:6,r0:50,r1:95}],26,1,3,.3));            // bank bottom-right
  CL.push(mk([{x0:200,x1:420,y0:200,y1:300,n:7,r0:38,r1:66}],34,1.3,9,.45));                                                          // thin wisp that drifts over the ship
})();
const setL=(i,op,tx,ty,sc)=>{const e=CL[i];e.style.opacity=op.toFixed(3);e.style.transform=`translate(${tx.toFixed(2)}%,${ty.toFixed(2)}%) scale(${sc.toFixed(3)})`};
function clouds(T){
  const on=T>13.78;show($('clouds'),on);show($('cta'),T>14.85);if(!on)return;
  $('veil').style.opacity=(seg(T,13.8,14.0)*.22-seg(T,14.2,14.6)*.12).toFixed(3);
  const a=sm(seg(T,13.82,14.1)),b=sm(seg(T,13.95,14.2)),c=sm(seg(T,14.05,14.4)),dr=seg(T,14.1,T1);
  setL(0,a*.95,-16+16*a-3*dr,8-8*a,1+.07*dr,.3);
  setL(1,b*.92,5-5*b+2*dr,-14+14*b,1+.06*dr,.26);
  setL(2,c,14-14*c+2*dr,14-14*c,1+.06*dr,.3);
  const w=seg(T,14.3,T1);setL(3,sm(seg(T,14.3,14.8))*.85*(1-seg(T,16.2,16.55)),-34+70*w,-3+5*w,1,.45);
  if(T>14.85){const k=sm(seg(T,14.85,15.25)),cta=$('cta');cta.style.opacity=k.toFixed(3);cta.style.transform=`translateY(${(1.6*(1-k)).toFixed(2)}cqw)`;
    ghosting(cta.querySelector('h2'),(1-seg(T,14.9,15.3))*.9,4)}
}

/* ================= chrome ================= */
const TS=[1.3,4.6,9.0,10.45,11.8],TST=[...document.querySelectorAll('#trk .st')];
function chrome(T){
  const tk=$('trk');tk.style.opacity=(seg(T,1.1,1.5)).toFixed(3);
  let p=1;for(let i=0;i<4;i++)if(T<TS[i+1]){p=T<TS[0]?0:(i+(T-TS[i])/(TS[i+1]-TS[i]))/4;break}
  $('trkF').style.transform=`scaleX(${p.toFixed(4)})`;
  let cur=-1;TST.forEach((e,i)=>{const o=T>=TS[i];if(o)cur=i;e.classList.toggle('on',o)});TST.forEach((e,i)=>e.classList.toggle('cur',i===cur));
  const on=T>4.4&&T<10.5;show($('spd'),on);if(!on)return;
  let v=T<4.8?0:T<5.6?Math.round(lerp(0,23,seg(T,4.8,5.6))):Math.round(27+4*Math.sin(T*2.1)+2*Math.sin(T*5.3));
  $('spd').textContent=String(v).padStart(2,'0')+' KM/H';
}

let T=T0;
function render(t){T=t;GM=clamp(rate(t)*1.6);crane(t);heroStack(t);truck(t);ground(t);services(t);map(t);reliab(t);ocean(t);clouds(t);chrome(t)}

/* ================= playback =================
   Plays by itself, with no viewer controls (no pause, speed, rewind, keyboard or click), like the
   Greenfield Farms hero: it plays through once, holds the finished screen with the quote button, fades out,
   and starts again. It only stops while the hero is scrolled out of view, to save battery.
   Visitors with "reduce motion" turned on see the finished screen and can press Play themselves. */
const HOLD=6, FADE=.7;   // seconds on the finished screen, and for each half of the fade between rounds
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const go=$('go'),veil=$('fade'),bar=$('pbar'),replay=$('replay');
let t=T0,phase='play',phaseT=0,last=performance.now(),heroOn=true,drawn=-1;
new IntersectionObserver(([e])=>{heroOn=e.isIntersecting}).observe($('frame'));

function finish(){t=T1;phase=reduce?'done':'hold';phaseT=0;
  if(reduce){replay.textContent='\u21bb Replay';replay.classList.add('on')}}
function step(dt){
  if(phase==='play'){for(let k=0;k<8;k++)t+=dt/8*rate(t);if(t>=T1)finish()}
  else if(phase==='hold'){if((phaseT+=dt)>=HOLD){phase='out';phaseT=0}}
  else if(phase==='out'){veil.style.opacity=clamp((phaseT+=dt)/FADE);if(phaseT>=FADE){t=T0;drift=0;phase='in';phaseT=0}}
  else if(phase==='in'){veil.style.opacity=1-clamp((phaseT+=dt)/FADE);if(phaseT>=FADE){veil.style.opacity=0;phase='play'}}
  go.classList.toggle('on',t>14.85);   // quote button arrives together with the closing copy above it
  bar.style.transform=`scaleX(${((t-T0)/(T1-T0)).toFixed(5)})`;
}
function tick(now){const dt=clamp((now-last)/1000,0,.05);last=now;
  if(ready&&WARM.length){render(WARM.shift());drawn=-1;
    if(!WARM.length){drift=0;if(reduce)veil.style.opacity=0;else phase='in'}
    requestAnimationFrame(tick);return}
  if(heroOn&&ready){step(dt);
    if(!reduce||phase==='play')drift+=dt*45*seaS;
    if(t!==drawn){render(t);drawn=t}
    else if(!reduce&&(phase==='hold'||phase==='out'))paintSea(t)}   // the ship keeps sailing on the finished screen
  requestAnimationFrame(tick)}

if(reduce){finish();replay.textContent='\u25b6 Play the animation';replay.classList.add('on');step(0)}
replay.addEventListener('click',()=>{replay.classList.remove('on');veil.style.opacity=0;t=T0;phase='play';phaseT=0});
/* start once the ship bitmaps exist; the stage stays covered until then */
let ready=false;
// one frame of every scene is drawn behind the cream cover (#fade) before playback, so none of them stutters on first show
const WARM=[3,4.2,5.2,5.6,6.2,7.06,7.65,8.1,8.5,9,9.55,10.2,10.5,12,12.75,12.9,13.13,13.51,13.9,14.3,14.95,15.5,T1];
sizeSea();
new ResizeObserver(()=>{if(sizeSea())drawn=-1}).observe($('frame'));
shipReady.catch(()=>{}).then(()=>{ready=true;drawn=-1});
requestAnimationFrame(tick);
})();
