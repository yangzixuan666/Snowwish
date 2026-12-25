function runSnowwish(){
'use strict';

// All the masks, crystals and frosted needles are painted once at startup.
const TAU=Math.PI*2, {sin,cos,pow,sqrt,abs,min,max,exp,floor,PI}=Math;
let seed=456127;
function rand(){seed=Math.imul(seed,1664525)+1013904223|0; return (seed>>>0)/4294967296}
function range(a,b){return a+(b-a)*rand()}
function pick(a){return a[Math.floor(rand()*a.length)]}
function bell(){return rand()+rand()+rand()-1.5}
function sat(a){return max(0,min(1,a))}
function smooth(a,b,x){let p=sat((x-a)/(b-a));return p*p*(3-2*p)}
function sheet(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'));return c}
function disc(c,x,y,r,clr){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=clr;c.fill()}
function stops(g,colors){colors.forEach((e,i)=>Array.isArray(e)?g.addColorStop(e[0],e[1]):g.addColorStop(i/(colors.length-1),e));return g}
function halo(rgb,f=0){
 return sheet(128,128,c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64);
 for(let i=0;i<=32;i++){let v=i/32,k=f===1?.85*exp(-v*v*82)+.46*exp(-v*v*9):f===2?exp(-v*v*7.2):.37*exp(-v*v*10)+.7*exp(-v*v*120);g.addColorStop(v,'rgba('+rgb+','+min(1,k*(1-v*v))+')')}
 c.fillStyle=g;c.fillRect(0,0,128,128)})
}
const blush=halo('255,57,126',2),honey=halo('255,145,47',2),pink=halo('255,62,115',1),ivory=halo('255,201,117'),ice=halo('210,224,255',2);
function flare(tint,spikes=4){
 return sheet(160,160,c=>{
 c.globalAlpha=.44;c.drawImage(tint,0,0,160,160);c.globalAlpha=1;
 c.translate(80,80);
 for(let j=0;j<spikes;j++){
 let l=j%2?52:79;
 const g=stops(c.createLinearGradient(0,0,0,l),['#fff',[.18,'#fffbeecc'],'#ffdaaf00']);
 c.fillStyle=g;c.beginPath();c.moveTo(-11,0);c.quadraticCurveTo(-2.3,4,0,l);c.quadraticCurveTo(2.3,4,11,0);c.fill();c.rotate(TAU/spikes)
 }
 disc(c,0,0,5.5,'#fff')
 })
}
const flash=flare(ivory),whiteFlash=flare(ice),pinkFlash=flare(pink);
const crystal=sheet(96,96,c=>{
 c.translate(48,48);c.strokeStyle='#fff5eb';c.lineWidth=3;c.lineCap='round';c.lineJoin='round';
 for(let i=0;i<6;i++){c.rotate(TAU/6); c.beginPath();c.moveTo(0,0);c.lineTo(0,41);c.moveTo(0,12);c.lineTo(9,15.6);c.lineTo(10.4,6);for(let h=23;h<38;h+=8){c.moveTo(-7,h+6);c.lineTo(0,h);c.lineTo(7,h+6)}c.stroke();disc(c,0,41,2.2,'#fff')}
});
function star(isPink=false){
 return sheet(218,218,c=>{
 c.translate(109,109);let pts=[];
 for(let i=0;i<=10;i++){let a=TAU*i/10-PI*.5,r=i%2?46:105;pts.push([r*cos(a),r*sin(a)])}
 for(let i=0;i<10;i++){
  const b=pts[i],d=pts[i+1];
  let k=i%2?b:d;let g=c.createLinearGradient(0,0,k[0]*2,k[1]*2);
  stops(g,i%2?['#fffbe1','#fff1ba','#ffc777']:['#ffbe59','#df6328','#ffefad'])
  c.beginPath();c.moveTo(0,0);c.lineTo(...b);c.lineTo(...d);c.closePath();c.fillStyle=g;c.fill();c.lineWidth=1.4;c.strokeStyle='#fff3b9';c.stroke()
 }
 c.beginPath();pts.forEach(p=>c.lineTo(...p));c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#fffceb';c.stroke()
 })
}
const topper=star();
function bead(type){
return sheet(100,100,c=>{
 const cols=[['#fffaf0','#ffdd8f','#f1a44a','#89311a','#ffc86e'],['#fff4e4','#ff9aaf','#ff4976','#9c1645','#ff94b3'],['#fff4f3','#ff6179','#c6093c','#680323','#f93762'],['#fff','#fff7f5','#f4d3de','#af597c','#ffd0c9']][type];
 const grad=stops(c.createRadialGradient(36,31,0,50,52,46),cols)
 c.fillStyle='#f9c37e';c.fillRect(41,0,18,11);disc(c,50,52,45,grad);
 c.lineWidth=1.85;c.strokeStyle='#fff5dfbb';c.stroke()
 c.beginPath();c.ellipse(39,28,20,12,-.45,0,TAU);c.fillStyle='#fff8f86b';c.fill()
 disc(c,31,27,7,'#fff');disc(c,45,22,3,'#fff7ef')
 c.beginPath();c.arc(50,52,38,.21,1);c.strokeStyle='#ffeba6aa';c.lineWidth=3;c.stroke()
 for(let j=0;j<17;j++){let a=range(.24,2.75),r=range(19,43);disc(c,50+r*cos(a),52+r*sin(a),range(.7,2.5),'#ffeda56f')}
})}
const baubles=[0,1,2,3].map(bead);
const heartGem=sheet(120,120,c=>{
 c.beginPath();c.moveTo(60,109);c.bezierCurveTo(-52,39,35,-17,60,29);c.bezierCurveTo(85,-17,172,39,60,109);
 c.fillStyle=stops(c.createLinearGradient(38,8,66,110),['#fff4db','#ff839a','#e91c50','#901339','#ff8595']);c.fill();c.strokeStyle='#ffdc9c';c.lineWidth=3;c.stroke();
 c.beginPath();c.ellipse(31,28,12,6,-.58,0,TAU);c.fillStyle='#fffadd';c.fill();disc(c,24,36,3,'#fff')
});
function frond(level){
 return sheet(192,112,c=>{
  const palette=[['#19091f','#45122d','#841c47','#bd3863','#ef7a8d'],['#3b0e2b','#70163c','#a82555','#e83f78','#ffa0b1'],['#630e38','#9f1846','#d03c6a','#fb7798','#ffcebf'],['#911740','#d82d5d','#fa688a','#ffb3b7','#ffebda']][level];
  const tint=(k)=>palette[max(0,min(4,floor(k)))];
  c.lineCap='round';
  function stroke(x,y,q,r,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(q,r);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  stroke(14,56,160,56,6,tint(0));
  for(let j=0;j<46;j++){
   let f=rand(),x=10+131*f,y=56+bell()*10;
   let s=rand()>.5?-1:1;
   let dx=range(20,42),dy=s*range(5,36)*(1-.5*f),b=f+rand()*.9+(s<0?.52:-.45);
   stroke(x,y,x+dx,y+dy,range(2.5,6.3),tint(b-.5));
   for(let k=0;k<15;k++){
    let u=rand(),a=x+dx*u,e=y+dy*u;
    let tx=a+range(1,15),ty=e+bell()*10+dy*.23;
    stroke(a,e,tx,ty,range(1.2,2.6),tint(b+u*1.5+bell()*.83));
    if(rand()<.24)disc(c,tx,ty,range(.6,1.75),tint(b+u*1.8+rand()*1.55))
   }
  }
 })
}
const needles=Array.from({length:24},(_,i)=>frond(i%4));
const pearl=sheet(16,16,c=>disc(c,8,8,7.7,'white'));

const whiteTree=document.getElementById('stage').dataset.theme==='white';
const canvas=document.getElementById('scene'),bitmap=canvas.getContext('2d',{alpha:false});let ctx=bitmap;

let W,H,S,D,portrait,C,Y,B,scale,X,rx,ry,turn=0,spin=0,heartStart=-100,age=0,when=-100,hitX=0,hitY=0,low=false;
const limbs=[],glitter=[],gems=[],lamps=[],rings=[],sky=[],sparkles=[],drift=[],splash=[],stream=[];
const tint=['#ffccab','#ff8098','#ffdcda','#f9538c','#ffb7c1','#ffeedb','#fff6d7'];
const layers=[128,201,281,371,470,579,697,825,963];
function radius(h){return (13+h*.353)*(1+.015*cos(h*.009))}
// Sample by arc length so the heart stays evenly lit at both cusps.
const heartPath=[];
{
 let total=0,prevX=0,prevY=0,line=[];
 for(let j=0;j<=1440;j++){
  let a=TAU*j/1440,x=16*sin(a)**3,y=-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)+2.1);
  if(j)total+=Math.hypot(x-prevX,y-prevY);
  line.push([x,y,total]);prevX=x;prevY=y;
 }
 let k=0;
 for(let j=0;j<1024;j++){while(k<1440&&line[k][2]<total*j/1024)k++;heartPath.push(line[k])}
}
function particle(dest,phi,r,y,q={}){
 const [ax,ay]=pick(heartPath),f=1-pow(rand(),3.25)*.91;
 dest.push({a:phi,r,y,phase:TAU*rand(),f:rand(),hx:ax*23*f+bell()*24,hy:430+ay*23*f+bell()*26,hz:bell()*170,delay:rand()*.3,...q});
}
let U=1,opening=0,skipStart=0,art=false;
const rose=halo((whiteTree ? '146,217,255' : '255,114,176')),sugar=halo((whiteTree ? '220,239,255' : '255,206,222')),shell=halo((whiteTree ? '126,181,249' : '250,131,168'),2);
const pinPink=sheet(24,24,c=>disc(c,12,12,11.7,(whiteTree ? '#a7e6ff' : '#ffa1c6')));
const pinPale=sheet(24,24,c=>disc(c,12,12,11.7,(whiteTree ? '#e5f7ff' : '#ffdae8')));
const diamond=flare(sugar);
const haze=sheet(64,64,c=>{
 const g=stops(c.createRadialGradient(32,32,0,32,32,32),['#ffffff',[.12,'#ffe9f4e3'],[.29,(whiteTree ? '#bde6ff46' : '#ffbedb46')],[.54,(whiteTree ? '#92c8ff12' : '#ff8cba12')],'#ff9fbd00']);
 c.fillStyle=g;c.fillRect(0,0,64,64)
});
const silk=sheet(128,128,c=>{
 const g=stops(c.createRadialGradient(64,64,0,64,64,64),['#fff9ff',[.17,'#fff2ffb1'],[.46,(whiteTree ? '#d3eaff44' : '#ffacce44')],'#ff739c00']);
 c.fillStyle=g;c.fillRect(0,0,128,128)
});
// A miniature box in isometric perspective. The lid, ribbons and base move separately.
function boxArt(lid){
 return sheet(432,410,c=>{
  c.translate(216,211);c.lineJoin='round';
  const lin=(a,b,l)=>stops(c.createLinearGradient(a,0,b,0),l);
  const poly=(color,...v)=>{c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(v[j],v[j+1]);c.closePath();c.fillStyle=color;c.fill()};
  const band=lin(-170,168,[(whiteTree ? '#d3ab6f' : '#ffb4c6'),'#fff0f8',(whiteTree ? '#eacda2' : '#fca9be'),'#fff0f8',(whiteTree ? '#f2be67' : '#ff83a5')]);
  if(!lid){
   poly('#f6f1f3',-175,-60,8,-93,175,-57,0,-6);
   poly('#705366',-144,-53,0,-84,147,-55,0,-21);
   for(let d of [-1,1]){
    c.save();c.scale(d,1);
    poly(lin(0,176,d===1?['#fff8fc','#fff6f9','#ffcadd']:['#bca6b5','#e4cbd3','#ad95a9']),0,-6,175,-57,175,113,0,173);
    poly(lin(59,108,[(whiteTree ? '#d09c66' : '#de6788'),(whiteTree ? '#fff4d0' : '#ffdfed'),(whiteTree ? '#ffdd92' : '#ff98b4'),(whiteTree ? '#fcc270' : '#f195b5')]),59,-22,109,-38,109,136,59,152);
    poly('#46082559',0,-7,175,-57,175,-29,0,25);
    c.restore()
   }
  }else{
   for(let d of [-1,1]){
    c.save();c.scale(d,1);
    poly(lin(0,186,d==-1?['#c6b5c6','#e2d2e1','#d3bcca']:['#fffaff','#fff2fc','#ffe9f3']),0,-26,185,-76,185,-35,0,21);
    poly(band,61,-46,115,-58,115,-13,61,3);c.restore()
   }
   poly('#fff5f9',-185,-76,4,-116,185,-76,0,-26);
   poly((whiteTree ? '#ffd293' : '#ffb4c9'),-115,-57,-61,-41,115,-91,55,-103);
   poly((whiteTree ? '#ffebc7' : '#ffd3e3'),-102,-95,-54,-105,115,-57,61,-41);
   for(let d of [-1,1]){
    c.save();c.scale(d,1);c.translate(0,-73);
    c.beginPath();c.moveTo(-8,-1);c.bezierCurveTo(40,-52,76,-137,121,-95);
    c.bezierCurveTo(178,-28,71,1,-8,-1);c.bezierCurveTo(68,-12,137,-51,103,-78);c.bezierCurveTo(84,-98,47,-39,17,-1);
    c.fillStyle=stops(c.createLinearGradient(40,-100,74,3),['#fff4fc',(whiteTree ? '#d18643' : '#f987a5'),(whiteTree ? '#ffdb93' : '#ffc0da'),'#fff2fb',(whiteTree ? '#ae691d' : '#d8507d')]);c.fill('evenodd');
    c.strokeStyle='#ffe8ef';c.lineWidth=2.7;c.stroke();c.restore()
   }
   disc(c,0,-80,18,(whiteTree ? '#ffdc86' : '#ffc7db'));disc(c,-3,-85,10,'#ffeaf7')
  }
 })
}
const tea=halo('255,208,135'),moon=halo('255,242,193'),sun=flare(moon,8);
// The same glass jewel appears in the falling sparks and on the crown.
const hopIcon=sheet(224,224,c=>{
 c.translate(112,112);c.lineJoin='round';c.lineCap='round';
 const fill=stops(c.createLinearGradient(-30,-90,22,100),whiteTree?['#fffef0','#fff4af','#ffbd43','#fff2c2']:['#fff5fb','#ffaccd','#f94589','#ffb5cf']);
 c.beginPath();
 const points=[];
 if(whiteTree){
  for(let i=0;i<10;i++){
   let a=TAU*i/10,r=i%2?49:104,x=r*sin(a),y=5-r*cos(a);
   points.push([x,y]);c.lineTo(x,y)
  }
 }else{
  c.moveTo(0,94);c.bezierCurveTo(-12,85,-102,29,-102,-32);
  c.bezierCurveTo(-102,-89,-42,-113,0,-60);
  c.bezierCurveTo(42,-113,102,-89,102,-32);c.bezierCurveTo(102,29,12,85,0,94);
 }
 c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=7;c.strokeStyle='#fffaf5';c.stroke();
 c.clip();
 if(whiteTree){
  for(let i=0;i<10;i++){
   c.beginPath();c.moveTo(0,5);c.lineTo(...points[i]);c.lineTo(...points[(i+1)%10]);c.closePath();
   c.fillStyle=['#ffffffb3','#ffbd3170','#ffffff66','#bc610b50','#fff7b577','#cf81004c','#ffffffcc','#ffe48255','#ffffffcc','#ffe7aa99'][i];c.fill()
  }
 }else{
  c.fillStyle=stops(c.createRadialGradient(-26,-31,5,-15,-24,101),['#fff1faac','#ff76a7a6','#fa266c47','#fff5fa61']);c.fillRect(-112,-112,224,224);
  c.lineWidth=11;c.strokeStyle='#fff9fcdf';c.beginPath();c.moveTo(-78,-26);c.quadraticCurveTo(-76,-60,-47,-62);c.stroke();
  c.lineWidth=4;c.beginPath();c.moveTo(75,6);c.quadraticCurveTo(68,20,46,37);c.stroke();
  disc(c,-77,-7,5,'#fff8ff')
 }
});

const present=boxArt(false),bow=boxArt(true),extras=[hopIcon,tea,moon,sun,rose,sugar,shell,pinPink,pinPale,diamond,haze,silk,present,bow];
const grove=[],jewels=[],ties=[],shards=[],crown=[],pollen=[];
function needle(ang,r,h,edge,lum,w,seed0){
 const x=r*sin(ang),z=r*cos(ang);
 const p={x,z,h,r,edge,lum,w,seed0,k:rand(),j:rand(),f:rand(),phi:TAU*rand()};
 grove.push(p);
 if(p.k>.974)jewels.push(p)
}
// A continuous skirt of curved, tapering boughs, sampled along individual sprays.
for(let j=0;j<4200;j++){
 let q=rand(),v=.012+.988*pow(q,.702),base=8+v*403;
 const top=rand()<.144;
 if(top){v=.993+bell()*.009;base=410}
 const az=top?TAU*rand():1.74-v*TAU*6.27;
 const length=min(46+v*191,993*v)*range(.85,1.13);
 const bend=bell()*.09,phase=rand();
 const end=1000*v+(9+v*20)*bell()+6*sin(az*6);
 const reach=base*(.985+.029*bell()+.019*cos(az*7));
 for(let k=0;k<19;k++){
  const f=1-pow(rand(),1.5),d=bell(),r=reach*(1-.56*(1-f))+d*(1.3+8*v);
  const y=end-length*pow(1-f,1.26)+bell()*(5+v*13);
  const a=az+(1-f)*bend+bell()*(.018+.033*(1-f));
  const size=.99+rand()**3*3.33;
  const outer=f**4;
  needle(a,r,y,outer,(.27+outer*.33+rand()*.46)*(phase*.47+.73)*(.61+1.84*v),size,rand())
 }
}
for(let j=0;j<8100;j++){
 const v=pow(rand(),.75),r=(9+v*377)*sqrt(rand());
 needle(TAU*rand(),r,992*v,0,.23+.36*rand(),.82+rand()*2,rand())
}
for(let j=grove.length-1;j>0;j--){const k=floor(rand()*(j+1)),x=grove[j];grove[j]=grove[k];grove[k]=x}
for(let j=0;j<6100;j++){
 const p=grove[j];
 particle(glitter,Math.atan2(p.x,p.z),p.r,p.h,{size:range(1.5,4.34),co:pick(tint),hot:rand()>.5,major:j%5===0})
}
for(let j=0;j<308;j++){
 const p=grove[j+1001];
 particle(lamps,Math.atan2(p.x,p.z),p.r,p.h,{size:range(4,10),warm:rand()>.36,star:rand()>.69})
}
for(let j=0;j<7700;j++){
 const u=rand(),d=rand()>.18?7:17;
 ties.push({u,a:bell()*.027,y:bell()*d,r:bell()*d,ph:TAU*rand(),size:range(1.45,6),shine:rand()})
}
for(let j=0;j<1300;j++)shards.push({u:rand(),x:bell(),y:bell(),q:rand(),s:range(1,6),ph:TAU*rand()});
for(let j=0;j<1770;j++){
 const [x,y]=pick(heartPath),f=1-.88*rand()**2.3;
 crown.push({x:x*f*4+bell()*2.7,y:y*f*3.65+bell()*2,z:bell()*16,ph:TAU*rand(),s:range(1.6,5.3)})
}
for(let j=0;j<3200;j++){
 const d=rand()**1.55;
 pollen.push({x:rand(),y:rand(),d,wind:rand(),s:.6+3.9*d,ph:TAU*rand(),v:.02+.062*d})
}
for(let j=0;j<5580;j++)rings.push({r:range(46,840),a:TAU*rand(),h:bell()*13,sz:range(.67,3.4),phase:TAU*rand()});
for(let i=0;i<60;i++)splash.push({a:TAU*rand(),d:range(45,237),sp:range(.76,1.28),s:range(2,9)})
let economy=false,mode=1,dh=1;
function resolution(w,h){
 const native=window.devicePixelRatio||1;
 if(economy)return min(2,native,sqrt(2100000/(w*h)));
 // Render fine points at native pixel density or supersample the narrow axis.
 return min(3.2,max(native,min(w,h)<720?1080/min(w,h):1.55),sqrt(2980000/(w*h)),4200/max(w,h))
}
function resize(width=innerWidth,height=innerHeight,dpr=resolution(width,height)){
 W=width;H=height;D=dpr;
 const four=arguments.length===0&&mode===2;
 if(four)D=(W>H?3840:2160)/W;
 const sw=Math.round(W*D),sh=four?(W>H?2160:3840):Math.round(H*D);
 dh=sh/H;
 if(canvas.width!==sw)canvas.width=sw;if(canvas.height!==sh)canvas.height=sh;
 portrait=W/H<1.24; S=min(H,1.98*W);C=W*.5;Y=H*(portrait?.259:.247);B=H*(portrait?.75:.761);scale=(B-Y)/1000;
 U=min(H,W/1.766);
 C=W*.5;
 if(!portrait){scale=U*.711/1000;Y=H*.5-U*.333}
 else{
   const preview=arguments.length===0;
   const ui=preview&&!immersive;
   scale=min(W*1.008,H*(ui?.455:.478))/1000;Y=H*(ui?.459:.464)-scale*458;
  }
 B=Y+scale*1000;ry=scale;rx=portrait?min(.001004*W,1.135*ry):ry;X=min(rx,ry);layoutName();
}
function draw(tex,x,y,size,height=size){ctx.drawImage(tex,x-size*.5,y-height*.5,size,height)}
function spangle(tex,x,y,size,theta=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(theta);draw(tex,0,0,size);ctx.restore()
}
const panorama=document.createElement('canvas');
let bgKey='';
function project(p,theta,h){
 const a=p.a+theta,dx=sin(a),z=p.r*cos(a),q=1+z*.00027;
 const x=p.r*dx*q,y=p.y+z*(.097+p.y*.000052);
 p.z=z;p.q=q;p.dx=dx;
 if(h<=0){p.x=x;p.sy=y;p.blend=0;return}
 let l=smooth(0,.7,h-p.delay),wave=sin(l*PI);
 p.blend=l;
 let beat=1+.037*sin(age*4)+.016*sin(age*8);
 p.x=x*(1-l)+p.hx*l*beat+wave*(cos(p.phase+age*1.8)*p.hz*2);
 p.sy=y*(1-l)+(p.hy-423)*l*beat+l*479+wave*(sin(p.phase+age*1.8)*p.hz*1.73-76)
}
function treeSpace(){const d=ctx===bitmap?dh:D;ctx.setTransform(D*rx,0,0,d*ry,C*D,Y*d)}
function screenSpace(){ctx.setTransform(D,0,0,ctx===bitmap?dh:D,0,0)}
function burst(t){
 if(t-when>1.5||t<when)return;
 ctx.globalCompositeOperation='lighter';
 for(const p of splash){
  let v=sat((t-when)*p.sp*.9),r=(1-(1-v)**3)*p.d*scale,x=hitX+r*cos(p.a),y=hitY+r*sin(p.a)+v*v*103*scale;
  ctx.globalAlpha=(1-v**2);draw(p.d>142?flash:pinkFlash,x,y,p.s*scale*7)
 }ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}

// Coordinates for the name are sampled from the glyphs on the current device.
// The same particles travel from branches to the name, then to a snow crystal.
const moteList=glitter.concat(lamps);
let letterInk=null,skyName='',nameWidth=1,nameHeight=1,ink=1,centerY=0,phrase=0,bloom=0,write=0,phaseTime=30;
function chunksFor(text){
 if(typeof Intl!=='undefined'&&Intl.Segmenter)return Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text),g=>g.segment);
 return Array.from(text)
}
function constellation(raw){
 if(skyName===raw)return;
 const glyphs=chunksFor(raw),latin=/^[\u0020-\u024f]+$/u.test(raw),font=latin?'italic 700 210px Georgia,"Times New Roman",serif':'600 190px "Songti SC","Noto Serif CJK SC","PingFang SC","Microsoft YaHei",sans-serif';
 const gap=latin?2:16,mask=document.createElement('canvas');
 let c=mask.getContext('2d',{willReadFrequently:true});c.font=font;
 const advance=ch=>c.measureText(ch).width+gap;
 const lineWidth=a=>a.reduce((n,ch)=>n+advance(ch),0)-gap;
 let lines=[glyphs];
 if(lineWidth(glyphs)>1350&&glyphs.length>5){
  let n=Math.ceil(glyphs.length/2);
  if(glyphs.slice(2,-2).includes(' '))n=glyphs.indexOf(' ',2);
  lines=[glyphs.slice(0,n),glyphs.slice(n)].map(r=>chunksFor(r.join('').trim())).filter(r=>r.length)
 }
 const tw=Math.ceil(Math.max(...lines.map(lineWidth))+120),sampleRate=tw<=360?6:tw<=585?4:tw<=860?3:2;
 mask.width=tw*sampleRate;mask.height=(lines.length*252+56)*sampleRate;
 c.scale(sampleRate,sampleRate);c.font=font;c.fillStyle='#fff';c.textBaseline='middle';
 for(let j=0;j<lines.length;j++){
  let x=(tw-lineWidth(lines[j]))/2;
  for(let ch of lines[j]){c.fillText(ch,x,154+j*252);x+=advance(ch)}
 }
 const {width:w,height:h}=mask;let bitmap=c.getImageData(0,0,w,h).data;
 let samples=[],x1=w,y1=h,x2=0,y2=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let id=x+y*w;
  if(bitmap[(id<<2)+3]>96){
   samples.push(id);x1=min(x,x1);x2=max(x,x2);y1=min(y,y1);y2=max(y,y2)
  }
 }
 if(!samples.length){if(raw!=='你')return constellation('你');return}
 skyName=raw;nameWidth=x2-x1+1;nameHeight=y2-y1+1;ink=samples.length;
 // Retain a fine scattering of light in the hairlines and along the rims of the strokes.
 const density=sqrt(ink/moteList.length);
 letterInk=sheet(nameWidth,nameHeight,d=>{
  const im=d.createImageData(nameWidth,nameHeight),pixels=im.data;
  const stride=max(1,Math.round(min(density*.32,2.9)));
  for(let y=0;y<nameHeight;y++){
   for(let x=0;x<nameWidth;x++){
    const off=((x+x1)+(y+y1)*w)*4+3,coverage=bitmap[off];
    if(!coverage)continue;
    const rim=255-min(bitmap[off-4*stride],bitmap[off+4*stride],bitmap[off-4*stride*w],bitmap[off+4*stride*w]);
    const u=sin(PI*y/nameHeight),lum=cos(x*.008-y*.009);
    let i=(x+y*nameWidth)*4;
    if(whiteTree){pixels[i]=183+41*u;pixels[i+1]=209+35*u;pixels[i+2]=255;}
    else{pixels[i]=255;pixels[i+1]=176+43*lum+u*29;pixels[i+2]=214+36*u;}
    pixels[i+3]=(48+rim*.33+rand()*27)*coverage/255
   }
  }
  d.putImageData(im,0,0)
 });
 // A jittered grid avoids clumps while preserving the exact number of moving stars.
 const pitch=max(1,density*.986);
 let points=[];
 for(let yy=y1;yy<=y2;yy+=pitch)for(let xx=x1;xx<=x2;xx+=pitch){
   const ix=floor(xx+pitch*(.17+.66*rand())),iy=floor(yy+pitch*(.17+.66*rand())),id=ix+iy*w;
   if(bitmap[id*4+3]>101)points.push(id)
 }
 while(points.length<moteList.length)points.push(pick(samples));
 for(let j=points.length-1;j>0;j--){
  let k=floor(rand()*(j+1)),v=points[j];points[j]=points[k];points[k]=v
 }
 let count=moteList.length;
 for(let k=0;k<count;k++){
  let id=points[k];
  let p=moteList[k];p.nx=(id%w-x1+.5+bell()*.17)/nameWidth-.5;
  p.ny=(floor(id/w)-y1+.5+bell()*.17)/nameHeight-.5
 }
 layoutName()
}
let inkSize=1,glyphW=1,glyphH=1;
function layoutName(){
 if(!W)return;
 let factor=min(W*.844/nameWidth,H*.93/nameWidth,H*.255/nameHeight,W*.46/nameHeight);
 glyphW=nameWidth*factor;glyphH=nameHeight*factor;inkSize=sqrt(ink/moteList.length)*factor;
 centerY=portrait?H*.445:H*.49
}
function plan(ht){
 phaseTime=ht;
 // A wave crosses the screen, then settles on the letters for three seconds.
 write=smooth(.04,2.94,ht);bloom=smooth(6.0,9.62,ht);phrase=smooth(13.96,16.08,ht);
 return smooth(0,1.87,ht)*(1-smooth(13.96,16.08,ht))
}
// Distribute the motes along a sixfold dendritic snow crystal.
const iceLines=[];
function frostLine(a,b,c,d,w=1){
 const length=Math.hypot(c-a,d-b);
 for(let i=0;i<length*w*.85;i++){
  let f=i/(length*w*.85);
  iceLines.push([a+(c-a)*f,b+(d-b)*f])
 }
}
frostLine(0,0,0,402,1.8);
for(const d of [-1,1]){
 frostLine(0,91,d*79,46);
 frostLine(0,136,d*60,104);
 frostLine(d*60,104,d*79,46);
 frostLine(d*60,104,d*87,151);
 for(const [r,z] of [[152,112],[221,100],[294,63],[351,30]]){
  frostLine(0,r,d*z,r+z*.81,1.24);
  if(z>70){
   frostLine(d*z*.56,r+z*.455,d*z*.6,r+z*.89);
   frostLine(d*z*.56,r+z*.455,d*z*.91,r+z*.42)
  }
 }
 frostLine(0,395,d*13,373);
 frostLine(0,350,d*13,373)
}
function iceSpark(t,m){
 if(m<.003)return;
 ctx.save();ctx.globalCompositeOperation='lighter';
 ctx.globalAlpha=.4*m;draw(rose,0,486,1010);draw(sugar,0,486,346);
 const rot=.09*sin(t*.82),b=1+.018*sin(1.53*t);
 for(let j=0;j<6;j++){
  const a=rot+j*PI/3;
  const ca=cos(a),sa=sin(a);
  for(let i=0;i<iceLines.length;i+=low?5:3){
   const [x,y]=iceLines[i],px=b*(x*ca+y*sa),py=486+b*(x*sa-y*ca);
   ctx.globalAlpha=m*(.5+.21*cos(i*.041-4*t))*(low?1.29:1);
   draw(sugar,px,py,14);
   draw(pinPale,px,py,3.05);
   if(i%9===0)draw(rose,px,py,38)
  }
  for(const [x,y] of [[0,402],[0,220],[0,90],[87,151],[112,243],[-112,243]]){
   const px=b*(x*cos(a)+y*sin(a)),py=486+b*(x*sin(a)-y*cos(a));
   const light=.66+.29*sin(t*3+j*5+y*.13);
   ctx.globalAlpha=light*m;
   draw(sugar,px,py,81);draw(diamond,px,py,(y===402?112:62)*light)
  }
 }
 ctx.globalAlpha=m*.88;draw(diamond,0,486,169);draw(silk,0,486,610,8);
 ctx.restore()
}

for(const p of moteList){
 p.dx0=rand()*2-1;p.dy0=rand()*2-1;p.twist=bell()*2;
 const [a,b]=pick(iceLines),phi=floor(rand()*6)*PI/3,r=bell()*5.6;
 p.hx=a*cos(phi)+b*sin(phi)+r;p.hy=a*sin(phi)-b*cos(phi)+bell()*6;
 p.ng=rand();p.nm=rand()
}
function moveStar(p,theta){
 const a=p.a+theta,dx=sin(a),z=p.r*cos(a),q=1+z*.00027;
 const x=p.r*dx,y=p.y+z*.109;
 p.z=z;p.dx=dx;p.q=q;p.x=x;p.sy=y;
 if(phaseTime<0||phaseTime>=16.08)return;
 const delay=p.delay*1.72+(p.nx+.5)*.32;
 const u=smooth(.06,2.26,phaseTime-delay),v=smooth(6.04,9.03,phaseTime-p.delay*1.84),w=smooth(13.96,15.78,phaseTime-p.delay);
 const nx=(p.nx*glyphW+cos(p.phase+age*1.34)*min(.16,inkSize*.12))/rx,ny=(centerY-Y+p.ny*glyphH+sin(p.phase+age*1.88)*min(.16,inkSize*.12))/ry;
 const pulse=1+.018*sin(1.53*age),rot=.09*sin(age*.82);
 const hx=(p.hx*cos(rot)-p.hy*sin(rot))*pulse,hy=486+(p.hx*sin(rot)+p.hy*cos(rot))*pulse;
 let px,py;
 if(!v){
  const wave=sin(PI*u),phi=PI*u+p.twist;
  let bx=p.dx0*min(W*.69,H*1.04),by=p.dy0*H*.49;
  px=x+(nx-x)*u+wave*(bx+cos(phi)*W*.12)/rx;
  py=y+(ny-y)*u+wave*(by+sin(phi)*H*.111)/ry
 }else{
  const wave=sin(PI*v),theta=p.phase+v*3.3;
  px=nx+(hx-nx)*v+wave*(cos(theta)*134+p.dx0*102+Math.sign(nx)*96);
  py=ny+(hy-ny)*v+wave*(sin(theta)*160+p.dy0*36-36)
 }
 let exit=sin(w*PI);
 p.x=px+(x-px)*w+exit*p.dx0*206;
 p.sy=py+(y-py)*w+exit*(p.dy0*172-82)
}
const stardust=[(whiteTree ? '#ffe8ad' : '#ffcbe2'),'#fffcf3',(whiteTree ? '#acddff' : '#ff90ce'),'#ffe4c7','#fff7e7',(whiteTree ? '#b0d4ff' : '#ff91d1')].map(color=>sheet(28,28,c=>disc(c,14,14,13.1,color)));
const nightSilk=halo('15,6,42',2);
function pin(tex,x,y,s){ctx.drawImage(tex,x-s*.5,y-s*.5,s,s)}
function fairy(t,theta,m){
 ctx.globalCompositeOperation='lighter';
 let showName=smooth(1.15,2.8,phaseTime)*(1-smooth(6.08,7.7,phaseTime));
 
 let spread=sin(PI*write);
 const solid=smooth(2.39,2.96,phaseTime)*(1-smooth(6.06,6.63,phaseTime));
 if(showName>0){
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.83*showName;
  draw(nightSilk,0,(centerY-Y)/ry,max(glyphW*2.4,W*1.39)/rx,max(glyphH*3.45,H*.43)/ry);
  if(solid&&letterInk){
   ctx.globalAlpha=solid;
   draw(letterInk,0,(centerY-Y)/ry,glyphW/rx,glyphH/ry);
  }
  ctx.globalCompositeOperation='lighter'
 }
 for(let j=0;j<glitter.length;j++){
  const p=glitter[j];if(low&&!p.major&&j%2===0&&m<.001)continue;
  moveStar(p,theta);
  let vis=p.z<0&&abs(p.dx)<.86?min(1,m*3):1;
  if(!vis)continue;
  const v=.5+.5*cos(t*2.33+p.phase),s0=p.size*(.36+v*.95)*p.q;
  const charSize=max(.42,min(2.6,inkSize*.91))*(.53+.72*p.ng)*(.79+.32*v)/rx;
  let size=s0*(1-showName)*(.85+.12*spread)+charSize*showName;
  if(m<.05&&size<.99)continue;
  let aa=(.19+.58*v)*(.89-.3*m);
  aa+=(.37+.48*v-aa)*showName;
  ctx.globalAlpha=aa*vis;
  if((p.major||m>.1&&j%13===0)&&size>1.64){
   draw(p.hot?pink:ivory,p.x,p.sy,size*(4.4-1.54*showName+spread))
  }
  if(size*min(rx,ry)*D>2.2){
   pin(stardust[j%6],p.x,p.sy,size)
  }else{
   ctx.fillStyle=showName>.36?'#ffecd2':whiteTree?'#c4eeff':'#ffbade';
   ctx.fillRect(p.x-size*.5,p.sy-size*.5,size,size)
  }
 }
 for(let j=0;j<lamps.length;j++){
  let p=lamps[j];moveStar(p,theta);
  let v=.53+.47*cos(p.phase+t*(1.67+p.f*1.8));
  let s=p.size*(.79+.34*v),vis=smooth(-.24,.16,p.z/p.r);
  
  s=s*(1-showName)*(.84+.08*spread)+max(1.48,min(6,inkSize/rx))*(.78+.59*v)*showName;
  ctx.globalAlpha=(vis*(1-m)+m*.72)*(.41+.43*v);
  if(ctx.globalAlpha<.04)continue;
  let gold=p.warm||showName>.5&&j%3!==0;
  draw(gold?ivory:pink,p.x,p.sy,s*(6.67-showName*2));
  if(showName<.5)draw(gold?honey:blush,p.x,p.sy,s*3.2);
  draw(pearl,p.x,p.sy,s*(.73+showName*.49));
  if((p.star||j%7===0)&&v>.57){
   ctx.globalAlpha*=smooth(.57,.93,v);
   draw(gold?flash:pinkFlash,p.x,p.sy,s*(8+4.4*showName))
  }
 }
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
 if(m<.98)for(let p of gems){
  project(p,theta,0);let a=smooth(-.22,.23,p.z/p.r)*(1-m);
  if(a<.01)continue;
  let s=p.size*p.q*(1-m*.85);
  ctx.globalAlpha=a;
  if(p.tex===crystal||p.tex===topper){draw(pink,p.x,p.sy,s*3);spangle(p.tex,p.x,p.sy,s,.14*sin(t+p.phase))}
  else draw(p.tex,p.x,p.sy,s);
  let f=.5+.5*sin(t*2+p.phase);if(f>.85){ctx.globalAlpha*=smooth(.85,1,f);draw(flash,p.x-s*.17,p.sy-s*.22,s*1.45)}
 }
 ctx.globalAlpha=1
}
const comets=Array.from({length:460},()=>({h:rand(),phase:TAU*rand(),s:range(.5,2.5),u:rand(),d:bell()}));
function nameLights(t){
 const a=smooth(1.11,2.98,phaseTime)*(1-smooth(6.09,7.38,phaseTime));
 if(!a)return;
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*.108;
 let w=min(W*.465,H*.51),h=min(.201*H,max(glyphH*.78,H*.117));
 draw(pink,C,centerY,w*2.95,h*2.99);
 // Two comet trails frame the letters without crossing their strokes.
 for(let k=0;k<2;k++){
  let d=k?1:-1;
  function sample(v,bias){
   return [C+w*v,centerY+d*h*(1.16-.29*v*v)+h*(.228*v+bias*.076+.046*cos(v*5+t*1.37))]
  }
  for(let q=0;q<3;q++){
   let gr=stops(ctx.createLinearGradient(C-w,0,C+w,0),['#ffca8400','#ff996d66',q?'#ffb89033':'#fff8e1a5','#ffc79250','#ffb98000']);
   ctx.strokeStyle=gr;ctx.globalAlpha=a*(q?.35:.84);
   ctx.lineWidth=q?.58:.94;ctx.beginPath();
   for(let i=0;i<=116;i++){let v=i/58-1;ctx.lineTo(...sample(v,q*sin(v*3.2+t)))}
   ctx.stroke()
  }
  let pos=sin((phaseTime-3.6)*.85)*d;
  const [hx,hy]=sample(pos,0);
  ctx.globalAlpha=a;draw(flash,hx,hy,S*.079);draw(ivory,hx,hy,S*.13);
  for(let j=0;j<comets.length;j++){
   let p=comets[j];let v=(p.h*2+.145*d*t+10)%2-1;
   let [x,y]=sample(v,p.d*(1.5+p.u*4));
   ctx.globalAlpha=a*(1-v*v)*(.57+.37*sin(t*2.33+p.phase));
   let size=p.s*S/830;draw(pearl,x,y,size);
   if(j%7===0)draw(j%3?ivory:pink,x,y,11*size);
   if(j%33===0)draw(flash,x,y,17*size)
  }
 }
 ctx.restore()
}
const fireworks=Array.from({length:132},(_,i)=>({a:TAU*rand(),r:.26+.74*sqrt(rand()),tw:rand(),ph:TAU*rand()}));
function bouquet(t){
 if(phaseTime<8.3||phaseTime>14.5)return;
 ctx.save();ctx.globalCompositeOperation='lighter';
 const shows=[[.157,.315,8.65,.145],[.857,.296,9.24,.125],[.06,.605,10.79,.103],[.915,.558,11.27,.153],[.27,.267,12.2,.09]];
 for(let k=0;k<shows.length;k++){
  let [x,y,ts,size]=shows[k],dt=phaseTime-ts;
  if(dt<0||dt>2.1)continue;
  const rad=size*S*(1-exp(-dt*2.78)),alpha=smooth(2.1,.33,dt);
  x*=W;y*=H;
  ctx.globalAlpha=.48*exp(-dt*5);draw(k%2?blush:honey,x,y,S*.22);
  for(let j=0;j<fireworks.length;j++){
   const e=fireworks[j],u=cos(e.a)*e.r,v=sin(e.a)*e.r;
   const qx=x+u*rad,qy=y+v*rad+S*.028*dt*dt;
   ctx.globalAlpha=(.52+.45*sin(t*4.65+e.ph))*alpha;
   draw(pearl,qx,qy,(.97+e.tw*1.69)*S/800);draw(k%2?pink:ivory,qx,qy,(.006+e.tw*.017)*S);
   if(j%13===0)draw(flash,qx,qy,.027*S);
   if(j%3===0&&dt<1.32){
    ctx.strokeStyle=k%2?(whiteTree ? '#a5eaff90' : '#ffc5e790'):'#ffdfa2a3';ctx.lineWidth=.8;
    ctx.beginPath();ctx.moveTo(qx,qy);ctx.lineTo(qx-u*rad*.21,qy-v*rad*.21-dt*4);ctx.stroke()
   }
  }
 }
 ctx.restore()
}

let curtains=true;
const sheets=new Map();
function cache(key,w,h,paint){
 if(sheets.has(key))return sheets.get(key);
 let pic=sheet(w,h,paint);pic.code=key;sheets.set(key,pic);return pic
}
function printPic(pic,x,y,w,h,alpha=1,q=1){
 if(alpha<.002||q<=0)return;
 q=min(1,q);
 if(ctx===bitmap){
  ctx.globalAlpha=alpha;ctx.drawImage(pic,0,0,pic.width*q,pic.height,x,y,w*q,h);ctx.globalAlpha=1
 }else ctx.label(pic,x,y,w,h,alpha,q)
}
function getHorizon(){
 return cache("haven",2560,1440,g=>{
  let seed=6203;const random=()=>{seed=Math.imul(seed,1103515245)+12345|0;return (seed>>>0)/4294967296};
  const sky=stops(g.createLinearGradient(0,0,0,1440),['#030411',[.32,'#050a17'],[.6,'#11162a'],[.71,'#2b2941'],[.78,'#070a14'],[.9,'#0b0d1a'],'#060714']);
  g.fillStyle=sky;g.fillRect(0,0,2560,1440);
  const peaks=(base,rise,i,color)=>{
   let up=0;g.fillStyle=color;g.beginPath();g.moveTo(0,1096);
   let heights=[];
   for(let x=0;x<=2560;x+=4){
    up=up*.955+(random()-.5)*9;
    const r=abs(x-1280)/1280,am=(.23+.7*r)*rise;
    const f=.74+.17*sin(x*.0132+i*1.87)+.11*cos(x*.0301+i*4.96)+.07*sin(x*.045+i)+up/194+.23*sin(x*.005+i);
    const y=base-am*f;
    g.lineTo(x,y);heights.push(y)
   }
   g.lineTo(2560,1096);g.closePath();g.fill();
   if(i===1){
    for(let j=5;j<heights.length-5;j++){
     const y=heights[j];if(heights[j-1]<y||heights[j+1]<y||j%3)continue;
     g.fillStyle='#65728a19';g.beginPath();g.moveTo(j*4,y);g.lineTo(j*4+42+random()*36,y+63);g.lineTo(j*4+5,y+19);g.lineTo(j*4-26,y+47);g.fill()
    }
   }
  };
  peaks(1026,212,1,'#171e35');peaks(1050,137,2,'#10172a');peaks(1079,92,3,'#050912');
  g.fillStyle='#101524';g.fillRect(0,1083,2560,357);
  let fade=stops(g.createLinearGradient(0,1082,0,1440),['#1b1932','#0a101f','#030613']);g.fillStyle=fade;g.fillRect(0,1082,2560,358);
  for(let i=0;i<35000;i++){
   let x=random()*2560,y=random()**1.6;
   g.fillStyle=i%4?'#7e87ba0a':'#00000014';g.fillRect(x,1082+358*y,6+random()*128*y,random()*2)
  }
  for(let i=0;i<72;i++){
   let x=random()*2560;
   for(let j=0;j<4+random()*14;j++){
    let ix=x+(random()-.5)*140,y=1081-random()**2*22,s=(.45+random()**3*4);
    g.globalAlpha=.25+random()*.7;g.fillStyle=j%4?'#ffc698':'#ffadbb';
    g.fillRect(ix,y,s,s*.73);g.drawImage(ivory,ix-s*4,y-s*4,s*8,s*8);
    for(let k=0;k<12;k++){
     let t=random()**2;g.globalAlpha=(1-t)*random()*.11;
     g.fillRect(ix+(random()-.5)*t*27,1087+t*153,s+t*14,s*.77)
    }
   }
  }
  g.globalAlpha=1
 })
}
function polar(index){
 return cache('polar'+index,2360,569,g=>{
  const tones=index?[(whiteTree ? '#577bbb' : '#cd68b6'),(whiteTree ? '#44bbbd' : '#ae6dcc'),'#407ec0','#48dfdc','#8e6dee',(whiteTree ? '#6a5cdc' : '#f95aab')]:['#5490d9','#46d2cb','#8469e1',(whiteTree ? '#4fdccf' : '#ff80ce'),'#6dd3e5','#7095ff'];
  for(let x=0;x<2360;x++){
   let k=x/2360,s=sin(13*k+index*1.9),wave=sin(23*k+1.5*index)+.18*cos(k*55+index)+.1*sin(k*84-index);
   let y=274+62*s+47*wave+30*cos(3*k)+13*sin(x*.0022);
   let len=255+41*sin(x*.0172)+16*cos(x*.052)+29*sin(x*.0092);
   const glow=stops(g.createLinearGradient(0,y-len,0,y+85),[[0,'#ffffff00'],[.46,'#ffffff3c'],[.72,'#ffffffd4'],[.76,'#ffffffd2'],[.82,'#ffffff47'],[1,'#ffffff00']]);
   g.fillStyle=glow;g.globalAlpha=(.6+.1*sin(k*17)+.13*cos(k*41))*(.84+.08*sin(x*.51)+.065*sin(x*2.27));
   g.fillRect(x,y-len,1,len+86)
  }
  g.globalAlpha=1;g.globalCompositeOperation='source-in';
  g.fillStyle=stops(g.createLinearGradient(0,0,2360,0),tones);g.fillRect(0,0,2360,569)
 })
}
function backdrop(t,b){
 if(ctx===bitmap){ctx.fillStyle='#020407';ctx.fillRect(0,0,W,H)}
 let amt=curtains?1:0;
 if(amt){
  const base=H*(portrait?.747:.755),h=base/.751;
  const w=max(W,h*1.47);
  printPic(getHorizon(),C-w*.5,0,w,h,(whiteTree?.84:.68)*amt);
  for(let i=0;i<2;i++){
   let ct=polar(i),w2=W*1.53,x=C-w2*.5+W*.21*sin(t*.108+i*3),height=H*(portrait?.223:.306);
   let y=(-.059+.03*cos(t*.28+i*3.42))*H;
   printPic(ct,x,y,w2,height*(1+.15*sin(.21*t+i)),amt*(i?.34:.49));
   printPic(ct,x,H*.807,w2,H*.237,amt*(i?.062:.087))
  }
 }
 sparkSnow(t,.74+.26*smooth(5.66,10.2,b));
 for(let j=0;j<2;j++){
  const q=(t*.178+j*.52+.04)%1;if(q>.142)continue;
  let u=q/.142,xx=W*(j?.38:.95)-u*.225*H,yy=H*(j?.038:.053)+u*.112*H;
  ctx.save();ctx.translate(xx,yy);ctx.rotate(-.462);ctx.globalCompositeOperation='lighter';
  ctx.globalAlpha=sin(PI*u)*.89;
  let w=H*.145;
  let g=stops(ctx.createLinearGradient(0,0,w,0),['#ffe7f4','#fb9bda88','#fb9bda00']);
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,-.63);ctx.lineTo(w,0);ctx.lineTo(0,.63);ctx.fill();
  draw(diamond,0,0,S*.037);draw(rose,0,0,S*.051);ctx.restore()
 }
}
function reflection(t,a,weight){
 if(weight<.002)return;
 ctx.globalCompositeOperation='lighter';
 ctx.globalAlpha=.28*weight;draw(rose,0,1127,1202,256);
 for(let i=0;i<1090;i++){
  const p=grove[i],v=1-min(1,p.h*.001);
  const x=sin(a)*p.z+cos(a)*p.x+v*(62*cos(i+t)+32*sin(t*3+i*113));
  const y=1088+v*505+sin(i*1.6+t*.87)*7;
  ctx.globalAlpha=weight*(1-v)**2*(.12+.11*sin(i+t*2.51));
  draw(i%3?sugar:rose,x,y,18+v*77,1.8+v*8)
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
const $=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let titleReady=false,subtitle='',clock=0,locked=false,last=0;
const heartShade=halo('31,6,30',2);
const brush='"Kaiti SC",KaiTi,"STKaiti","AR PL UKai CN",Snow,"Songti SC",serif';
const lines=[
 [0,'// Christmas Eve'],[.15,'const tree = new Pine();'],[.44,''],[.53,(whiteTree ? 'const light = star();' : 'const light = heart();')],[1.25,'await light.jump();'],[2.18,'await light.bounce();'],[3.82,'await light.spiral();'],[4.25,'const dust = light.trail();'],[4.65,''],[5.07,'tree.formFrom(dust);'],[7.86,''],[8.14,'await dust.trace(ribbon);'],[10.35,(whiteTree ? 'tree.tip = star(dust);' : 'tree.tip = heart(dust);')],[11,'write("Merry Christmas");']
];
function typeline(key,str,font,px,color=(whiteTree ? '#eff9ff' : '#ffedf2'),code=false){
 return cache(key,Math.ceil(px*1.45*(str.length+1)),Math.ceil(px*1.89),g=>{
  g.font=font.replace('@',px);const w=g.measureText(str).width;
  g.canvas.width=Math.ceil(w+.52*px);
  g.font=font.replace('@',px);g.textBaseline='middle';
  g.fillStyle=color;g.shadowColor=(whiteTree ? '#9dceff81' : '#ffafcc63');g.shadowBlur=px*.09;
  if(!code)g.fillText(str,px*.21,px*.965);
  else{
   let x=px*.21;
   const words=str.match(/(\/\/.*|"[^"]*"|\w+|.)/g)||[];
   for(const word of words){
    g.fillStyle=/^\/\//.test(word)?'#adbdc1':/^(const|new|await)$/.test(word)?(whiteTree ? '#9cd9fb' : '#ffb5cf'):/^"/.test(word)?(whiteTree ? '#fff1c3' : '#ffdaea'):/^(gift|dust|tree|ribbon|light)$/.test(word)?'#c6dfed':'#eee5f2';
    g.fillText(word,x,px*.965);x+=g.measureText(word).width
   }
  }
 })
}
function line(key,str,x,y,size,color,maxW=Infinity,alpha=1,p=1,centered=false,style='serif'){
 if(!str||p<=0||alpha<=.003)return 0;
 const code=style==='code',ms=code?36:style==='script'?176:72;
 const font=code?'@px "SFMono-Regular",Consolas,"DejaVu Sans Mono",monospace':style==='script'?'@px Vibes,cursive':'@px '+brush;
 const pic=typeline(key,str,font,ms,color,code);
 let width=min(pic.width*size/ms,maxW),height=width*pic.height/pic.width;
 printPic(pic,x-(centered?width/2:0),y-height*.5,width,height,alpha,p);
 return width
}
function consoleSnow(t,age,opacity){
 const mobile=portrait;
 const f=mobile?min(W*.029,H*.015):U*.0193;
 const left=mobile?W*.052:C-U*.845,top=mobile?H*.087:H*.5-U*.417;
 const maxW=mobile?W*.84:U*.398;
 if(opacity<.01)return;
 if(mobile&&t>11){
  const k=smooth(11,12.7,t)*opacity,sz=min(W*.018,H*.0102);
  for(let j=0;j<lines.length;j++){
   line('source'+j,lines[j][1],W*.031,H*.243+j*sz*1.63,sz,'#ecdbe6',W*.305,(.248+.078*sin(.55*age+.76*j))*k,1,false,'code');
  }
  opacity*=1-smooth(11,11.57,t);if(opacity<.01)return;
 }
 const hd=mobile?(whiteTree ? 'frost.js  /  12.25' : 'noel.js  /  12.25'):(whiteTree ? 'frost.js' : 'noel.js');
 line(mobile?'fileP':'file',hd,left,top,f*1.21,(whiteTree ? '#daf0ff' : '#ffdeed'),maxW,.77*opacity,1,false,'code');
 ctx.fillStyle='#f0afc5';ctx.globalAlpha=.24*opacity;ctx.fillRect(left,top+f*1.14,mobile?f*12.1:maxW*.92,.66);ctx.globalAlpha=1;
 let current=0;
 for(let j=1;j<lines.length;j++)if(t>=lines[j][0])current=j;
 let start=mobile?max(0,current-1):0;
 if(mobile&&(!lines[start][1]))start++;
 for(let i=start;i<=current;i++){
  const [at,str]=lines[i];
  const y=top+f*(3.02+1.759*(i-start));
  const q=min(1,max(0,(t-at)/max(.27,min(.77,str.length*.023))),i===current?1:1);
  const active=i===current;
  let a=opacity*(.45+.096*sin(.93*age+i*.44)+.042*cos(age*.53+.72*i)+.39*(active?1:0));
  if(!mobile)a*=.86;
  line('ln'+i,String(i+1).padStart(2,' '),left,y,f*.82,'#d5acbe',f*1.57,a*.67,1,false,'code');
  const x=left+f*2.24;
  const w=line('source'+i,str,x,y,f,'#ecdbe6',maxW-2.1*f,a,q,false,'code');
  if(active){
   ctx.fillStyle=(whiteTree ? '#b4edff' : '#ffb2d1');ctx.globalAlpha=opacity*(.54+.37*cos(6.1*age));
   ctx.fillRect(left-f*.37,y-f*.57,max(.76,f*.119),f*1.16);
   ctx.fillRect(x+w*q,y-.52*f,max(.7,.09*f),f*1.02);
   ctx.globalAlpha=1
  }
 }
}
let memo='',bodyLines=[];
function wrapText(text){
 const rows=[];
 const blocks=text.split(/\n+/).map(s=>s.trim()).filter(Boolean);
 for(const block of blocks){
  let str='',l=0;
  for(const ch of chunksFor(block)){
   const n=/^[\x00-\xff]+$/.test(ch)?.54:1;
   if(l+n>15&&!/^[，。！？、；」…,.!]/.test(ch)){rows.push(str);str='';l=0}
   str+=ch;l+=n
  }
  if(str)rows.push(str)
 }
 if(rows.length>10){
  let rest=rows.join('');rows.length=0;
  const a=chunksFor(rest);for(let j=0;j<a.length;j+=14)rows.push(a.slice(j,j+14).join(''))
 }
 return rows
}
function script(t,age,m,film){
 const key=JSON.stringify(message);
 if(memo!==key){
  for(let k of sheets.keys())if(k[0]==='@')sheets.delete(k);
  memo=key;bodyLines=wrapText(message[1])
 }
 const op=1-smooth(.01,.75,m),title=sat((t-10.93)/1.67);
 if(portrait){phoneScript(t,age,m,film);return}
 consoleSnow(t,age,op);
 if(!title||!op)return;
 if(!portrait){
  const x=C+U*.311,top=H*.5-U*.303;
  line('english','Merry Christmas',x-U*.023,top,U*.087,(whiteTree ? '#ffeccb' : '#fff3f4'),U*.55,op,title,false,'script');
  if(message[0]!==defaults[0])line('@to','To. '+message[0],x,top+.128*U,U*.042,(whiteTree ? '#ffedc5' : '#ffd2df'),U*.52,op,sat((t-12.54)*1.65));
  const n=bodyLines.length,L=min(U*.052,U*.401/max(1,n)),fs=min(.0322*U,L*.71);
  for(let j=0;j<n;j++){
   const p=sat((t-13.22)*n/5.48-j);
   line('@p'+j,bodyLines[j],x,top+.218*U+L*j,fs,(whiteTree ? '#ebf7ff' : '#ffedf0'),U*.528,op,p)
  }
  if(message[2])line('@from','—— '+message[2],x+U*.109,top+.239*U+L*n,.03*U,(whiteTree ? '#fff0c1' : '#ffc2d9'),U*.381,op,sat((t-18.69)*1.39))
 }else{
  const tw=min(W*.148,H*.068);
  line('english','Merry Christmas',C,H*.112,tw,(whiteTree ? '#fff4d7' : '#fff4f6'),W*.88,op,title,true,'script');
  if(message[0]!==defaults[0])line('@to','To. '+message[0],C,H*.174,min(.058*W,.0275*H),(whiteTree ? '#ffedc5' : '#ffd2df'),.85*W,op,sat((t-12.51)*1.71),true);
  const l=min(2,bodyLines.length),n0=film?floor(max(0,t-13.32)/3.47)*2:0;
  for(let i=0;i<l;i++){
   let j=min(n0,max(0,bodyLines.length-2))+i;
   line('@p'+j,bodyLines[j],C,H*(.775+i*.031),min(.044*W,.0219*H),(whiteTree ? '#edf8ff' : '#ffe1e8'),W*.93,op,sat((t-13.16-n0*1.735-i*1.14)/1.07),true)
  }
  if(film)if(message[2])line('@from','—— '+message[2],C,H*.884,H*.021,(whiteTree ? '#fff1cc' : '#ffb5d5'),W*.65,op,sat(t-18.55),true)
 }
}
function snowGreeting(t){
 const alpha=smooth(9.03,10.14,phaseTime)*(1-smooth(13.87,14.83,phaseTime));
 if(alpha>0)line('@snow','圣诞快乐，平安喜乐',C,portrait?H*.79:Y+ry*971,min(W*.046,H*.031),whiteTree?'#e2f4ff':'#ffdeea',W*.83,alpha,1,true)
}
// Main timeline. Tree formation and the snowflake burst have independent clocks.
function render(t,angle,ht,film=false){
 age=t;let m=plan(ht),b=film===true?t*1.435:film===2?21.5:reduced?21.5:max(0,t-opening)*1.435;
 if(m>.001&&!film)b=max(b,20);
 screenSpace();backdrop(t,b);
 treeSpace();
 let a=1-smooth(0,.65,m);
 floorDust(t,(.34+.66*smooth(2.48,5.07,b))*(1-.84*m));reflection(t,angle,a*smooth(3.98,6.27,b));
 const offset=-PI/2+(angle-(film===true?1.02:.33)-min(arrival,b)/1.435*(film===true?.169:.155))*smooth(takeoff,takeoff+1.55,b);
 boughs(b,angle,t,a);ribbon(b,offset,t,a);leap(b,offset,a,t);
  if(whiteTree&&b>9.3&&a>0){
   for(let i=0;i<75;i++){
    const h=188+((i*193)%755),phi=angle+i*2.39996,vis=smooth(.0,.5,cos(phi))*a*smooth(9.28,11.63,b)*smooth(0,.08,climb(b)-(1041-h)/1116);
    if(vis<.01)continue;
    const x=sin(phi)*(.4*h+9),y=h+cos(phi)*h*.103;
    ctx.globalAlpha=.92*vis;
    draw(i%7===0?baubles[2]:i%4===0?baubles[0]:crystal,x,y,9+.011*h);
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha=vis*.57;draw(i%7===0?pink:tea,x,y,48);
    ctx.globalCompositeOperation='source-over'
   }
   ctx.globalAlpha=1
  }
 if(m>.001){fairy(t,angle,m);iceSpark(t,m*bloom)}
 screenSpace();script(b,t,m,film);nameLights(t);if(phaseTime>8&&phaseTime<14.6)bouquet(t);snowGreeting(t);burst(t)
}
// This small live editor is part of the drawing, so it survives the MP4 export.
function liveCode(t,age,m){
 const f=min(.0248*W,.0138*H),x=W*.035;
 const cursive=whiteTree?'#bfe4ff':'#ffb6cf';
 const top=H*(.207-.052*m),step=f*(1.59-.29*m);
 const seq=[
  [0,'// Christmas Eve'],[.45,whiteTree?'let s = star();':'let s = heart();'],[1.1,'s.jump();'],[2.18,'s.bounce();'],[3.16,'glow(ice);'],[3.85,'s.spiral();'],[5.09,'tree.grow();'],[6.86,'snow.fall();'],[8.19,'wrap(ribbon);'],[10.29,whiteTree?'tip = star();':'tip = heart();'],[11.17,'tree.glow();'],[12.54,'write("Noël");'],[14.28,'light(ice);'],[16.57,'send(wish);'],[18.45,'// Let it snow'],[20.21,'stars.twinkle();']
 ];
 if(phaseTime<16.08&&phaseTime>=0){
  seq.push([22.65,'stars.rise();'],[23.57,'spell(name);'],[25.7,'sparkle();'],[28.85,'makeFlake();'],[31.91,'letItSnow();']);
  t=22.6+phaseTime
 }else if(t>22.69){
  t=18.6+(t-18.6)%4.09
 }
 // The scroll follows the last typed line. Text fades near the crown.
 let k=0;for(let i=1;i<seq.length;i++)if(t>=seq[i][0])k=i;
 const start=max(0,k-7),shift=k<8?0:1-smooth(0,.32,t-seq[k][0]);
 const opacity=(.96-.3*m)*(.91+.09*cos(age*.89));
 line('mobileFile',whiteTree?'frost.js':'noel.js',x,top,f*1.1,cursive,W*.31,opacity*.67,1,false,'code');
 ctx.globalAlpha=.22*opacity;ctx.fillStyle=cursive;ctx.fillRect(x,top+.97*f,W*.288,.55);ctx.globalAlpha=1;
 for(let j=max(0,start-1);j<=k;j++){
  const [at,s]=seq[j],r=j-start+shift,y=top+f*2.51+r*step;
  if(r<-.98)continue;
  const active=k===j,p=active?sat((t-at)/.56):1;
  const a=(1-smooth(4.38,6.38,r)*m)*opacity*(.42+.13*sin(age*1.12-j*.63)+.048*cos(age*.42+j)+.24*active)*smooth(-.98,.05,r);
  line('id'+j,String(j+1).padStart(2,'0'),x,y,f*.76,cursive,1.19*f,a*.52,1,false,'code');
  const xx=x+1.68*f;
  const len=line('mc'+j,s,xx,y,f,cursive,W*(.326-.006*max(0,r)),a,p,false,'code');
  if(active&&m<.78){
   ctx.fillStyle=cursive;ctx.globalAlpha=(.5+.38*sin(age*6.1))*opacity;
   ctx.fillRect(xx+len*p,y-.53*f,max(.65,f*.11),f*1.05);ctx.globalAlpha=1
  }
 }
}
function phoneScript(t,age,m,film){
 liveCode(t,age,m);
 const card=film===2,clip=film===true;
 const light=whiteTree?'#fff1ce':'#ffd6e6',paper=whiteTree?'#edf8ff':'#ffeff6';
 const title=clip?sat((age-.06)/2.04):sat((t-.13)/2.49);
 const th=clip?.082:card?.088:immersive?.095:(H<635?.113:.108);
 const unit=min(.047*W,.025*H),visible=1-smooth(.02,.76,m);
 const scriptSize=min(W*.150,H*(clip?.076:.062));
 line('english','Merry Christmas',C,H*th,scriptSize,light,W*.883,1,title,true,'script');
 const toAlpha=(message[0]===defaults[0]?0:1)*(1-smooth(.01,.78,m))*smooth(6.08,7.47,t);
 const w=line('@to','To. '+message[0],C,H*(clip?.145:card?.15:.164),min(.05*W,.026*H),paper,W*.77,toAlpha,1,true);
 if(toAlpha>.002){
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=toAlpha*(.51+.29*cos(age*1.56));
  for(let side of [-1,1])draw(whiteTree?flash:diamond,C+(w*.5+unit*.74)*side,H*(clip?.145:card?.15:.164),unit*1.14);
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
 }
 if(card||visible<=.002)return;
 if(message[0]===defaults[0]&&!message[2]&&message[1]===defaults[1]){
  if(!immersive||clip)line('@winter','圣 诞 快 乐',C,H*(clip?.86:H<642?.783:.809),min(.05*W,H*.024),light,W*.82,visible*smooth(10.94,12.38,t),1,true);
  if(clip&&age>15.2){let save=phaseTime;phaseTime=8+(age-15.2)*.74;bouquet(age);phaseTime=save}
  return
 }
 const n=bodyLines.length;
 if(!n)return;
 // Divide into readable pages instead of clipping long notes at the bottom.
 const leaves=clip?Math.ceil(n/3):Math.ceil(n/2);
 const span=clip?8.64/leaves:4.15;
 const start=clip?age-7.05:t-10.96;
 if(start<0)return;
 const pass=clip?start:start%(span*leaves);
 const page=min(leaves-1,floor(pass/span)),u=pass-page*span;
 const first=floor(page*n/leaves),last=floor((page+1)*n/leaves);
 const rows=last-first;
 const alpha=(1-smooth(span-.34,span,u))*visible;
 const mid=clip?.852:immersive?.86:H<642?.785:.812;
 const h=min(.048*W,H*(clip?.024:.022));
 for(let j=first;j<last;j++){
  const index=j-first;
  let phase=smooth(.03+index*.13,.55+index*.13,u);
  let y=H*mid+(index-(rows-1)*.5)*h*1.48+(1-phase)*h*.43;
  line('@p'+j,bodyLines[j],C,y,h,paper,W*.894,alpha*phase,1,true)
 }
 if(clip&&message[2]&&page===leaves-1)line('@by','—— '+message[2],C,H*.928,unit*.91,light,W*.76,alpha*smooth(.57,1.1,u),1,true)
}
// The shareable movie plays the tap sequence automatically. A still uses film=2.
function reelTime(t){return message[0]===defaults[0]||t<15.8?27:(t-15.8)*1.655}
function movie(t){render(t,1.02+t*.169,reelTime(t),true)}

function sparkSnow(t,k){
 if(k<=0)return;
 ctx.globalCompositeOperation='lighter';
 const n=portrait?(low?720:1400):low?1480:2600;
 for(let j=0;j<n;j++){
  const p=pollen[j],u=(p.y+p.v*t)%1,y=H*(u*1.08-.04),x=W*((p.x+1+.014*sin(1.18*t+p.ph)+.011*p.wind*t)%1);
  let alpha=(.06+.38*p.d)*(.63+.37*cos(p.ph+2.7*t))*k;
  if(!portrait&&abs(x-C)>U*.328&&u<.72)alpha*=.54;
  ctx.globalAlpha=alpha;
  const w=(portrait?scale*1.29:scale)*p.s;
  draw(pinPale,x,y,w);
  if(p.d>.6)draw(sugar,x,y,w*4.9)
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function floorDust(t,amount){
 if(amount<.002)return;
 ctx.globalCompositeOperation='lighter';
 ctx.globalAlpha=amount*.42;draw(shell,0,1084,1540,205);
 ctx.globalAlpha=amount*.48;draw(sugar,0,1084,885,154);draw(sugar,0,1084,628,36);
 for(let j=0;j<rings.length;j+=low?2:1){
  const p=rings[j],a=p.a+.081*t,r=p.r;
  const x=sin(a)*r,y=1085+cos(a)*r*.111+p.h;
  ctx.globalAlpha=amount*(.24+.24*cos(t*2.5+p.phase))*(1-r/1150);
  draw(j%3?pinPale:pinPink,x,y,p.sz);
  if(!(j%14))draw(rose,x,y,23)
 }
 for(let i=0;i<4;i++){
  ctx.globalAlpha=amount*(.15-i*.032);
  ctx.lineWidth=1.2;ctx.strokeStyle=(whiteTree ? '#c9efff' : '#ffadcc');ctx.beginPath();
  ctx.ellipse(0,1084,160+136*i,18+15*i,0,0,TAU);ctx.stroke()
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
// One clock and one spiral for the ornament, its stream of sparks and the lasting garland.
const landings=[[-.82,545,444],[.82,155,331],[2.18,-145,178],[3.13,-332,76],[3.76,-418,0]];
const takeoff=3.76,arrival=10.69;
function climb(t){
 const p=sat((t-takeoff)/(arrival-takeoff));
 return p*(.65+.35*p)
}
function lightPosition(t,offset){
 if(t<takeoff){
  let i=1;while(t>landings[i][0])i++;
  const [t0,x0,h]=landings[i-1],[t1,x1]=landings[i],k=sat((t-t0)/(t1-t0));
  return [x0+(x1-x0)*(i===4?k+.59*k*k*(1-k):k),1041-4*k*(1-k)*h,1,.278*sin(TAU*k),0]
 }
 const level=climb(t),theta=offset+level*TAU*4.57,rad=418*(1-level);
 const depth=cos(theta);
 return [sin(theta)*rad,1041-1116*level+rad*depth*.106,depth,(1-level)*depth*.4,level]
}
function leap(t,offset,alpha,time){
 if(alpha<.001)return;
 const gold=whiteTree,glow=gold?tea:rose,soft=gold?moon:sugar;
 const [x,y,z,q,u]=lightPosition(t,offset);
 const end=smooth(arrival-.04,arrival+.62,t);
 const sparkle=1+.046*sin(time*5.4);
 const hit=1041-y;
 let squash=0;
 ctx.globalCompositeOperation='lighter';
 if(t<takeoff+.95){
  const shadow=(1-smooth(takeoff,takeoff+.95,t))*alpha;
  const weight=1-.84*sat(hit/475);
  ctx.globalAlpha=weight*shadow;draw(glow,x,1086,460,51);draw(soft,x,1086,180,14);
  ctx.globalAlpha=.52*weight*shadow;draw(glow,x,1114,188,98);draw(hopIcon,x,1127+hit*.18,92,-73);
  for(let j=0;j<54;j++){
   let p=shards[j],v=p.u;
   ctx.globalAlpha=weight*shadow*(1-v)*(.51+.32*cos(time*7+p.ph));
   draw(soft,x+p.x*47*(.16+v),1088+v*185,13+76*p.q,1+v*6)
  }
  for(let i=1;i<landings.length;i++){
   const [start,cx]=landings[i],d=t-start;
   squash=max(squash,1-smooth(.002,.112,abs(d)));
   if(d<0||d>1.3)continue;
   const f=d/1.3,m=alpha*(1-f)**2;
   ctx.globalAlpha=m;
   draw(glow,cx,1083,565,87);draw(soft,cx,1082,338,24);
   for(let k=0;k<2;k++){
    const r=(21+268*sqrt(f))*(1-.35*k);
    ctx.globalAlpha=m*(.82-.26*k);ctx.strokeStyle=gold?'#fff2bd':'#ffc6e1';ctx.lineWidth=2.25;
    ctx.beginPath();ctx.ellipse(cx,1083,r,r*.116,0,0,TAU);ctx.stroke()
   }
   for(let j=0;j<119;j++){
    let p=shards[120*i+j],l=f/(.35+.65*p.u);if(l>1)continue;
    const xx=cx+232*p.x*l,yy=1082-4*l*(1-l)*(20+138*p.q)+p.y*32*l;
    ctx.globalAlpha=alpha*(1-l)*(.55+.43*cos(l*12+p.ph));
    if(j%13===0)spangle(hopIcon,xx,yy,14+p.s*1.6,l*1.5-.48);
    else draw(j%4?pinPale:soft,xx,yy,j%4?p.s:33)
   }
  }
 }
 if(t<arrival+1.35){
  // Sample backward along the exact trajectory, with a soft tail and separated glitter.
  const num=low?118:264;
  for(let i=num;i>0;i--){
   const l=i/num,when=t-.64*l;
   if(when>arrival||when<-.24)continue;
   const [xx,yy,zz]=lightPosition(when,offset),v=1-l;
   ctx.globalAlpha=alpha*v*v*(.12+.035*zz)*(low?1.92:1);
   draw(glow,xx,yy,33+v*43);draw(soft,xx,yy,9+v*6)
  }
  for(let j=0;j<(low?245:570);j++){
   const p=shards[j],f=(p.u+t*.91)%1,when=t-f*1.03;
   if(when>arrival||when<-.17)continue;
   const [xx,yy,zz]=lightPosition(when,offset),w=11+77*f*f;
   const xx1=xx+w*p.x,yy1=yy+w*p.y+108*f*f;
   const tw=.58+.42*cos(p.ph+t*8);
   ctx.globalAlpha=(1-f)*alpha*(.79+.2*zz)*tw;
   if(j%35===0)spangle(hopIcon,xx1,yy1,10+p.s*1.7,p.x+.48*sin(t*2+p.ph));
   else if(j%17===0)draw(gold?flash:diamond,xx1,yy1,27+p.q*31);
   else draw(j%5?pinPale:soft,xx1,yy1,j%5?p.s:24+p.s)
  }
 }
 if(t>arrival&&t<arrival+2.7){
  const d=(t-arrival)/2.7;
  ctx.globalAlpha=(1-d)**5*alpha;draw(soft,0,-75,830);draw(silk,0,-75,1280,16);
  for(let i=0;i<380;i++){
   const p=shards[i],r=(1-(1-d)**3)*(35+367*p.q);
   const xx=r*cos(p.ph),yy=-75+r*sin(p.ph)*.74+280*d*d;
   ctx.globalAlpha=alpha*(1-d)*(.5+.48*cos(p.u*14+d*24));
   if(i%19===0)spangle(hopIcon,xx,yy,12+p.s*2.1,d*2+p.x);
   else draw(i%5?pinPale:soft,xx,yy,i%5?p.s:26)
  }
 }
 const s=(102-14*u+z*10*(1-u)+end*39)*sparkle;
 const a=alpha*(.86+.14*z*(1-u)+.14*u);
 ctx.globalAlpha=a*.92;draw(glow,x,y,409+149*end);draw(glow,x,y,192);
 ctx.globalAlpha=a*(.62+.22*cos(t*6));draw(silk,x,y,386+99*end,7);
 ctx.globalCompositeOperation='source-over';
 ctx.globalAlpha=a;ctx.save();ctx.translate(x,y);ctx.rotate(q+end*.052*sin(time*1.94));
 draw(hopIcon,0,8*squash,s*(1+.22*squash),s*(1-.2*squash));ctx.restore();
 ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*(.56+.37*sin(time*4));
 draw(gold?sun:diamond,x-s*.245,y-s*.218,64+end*41);
 if(gold){ctx.globalAlpha=.6*a;draw(moon,x,y,62);draw(sun,x,y,124*end)}
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}

function boughs(t,angle,time,energy){
 const rise=climb(t);if(!rise||energy<.001)return;
 ctx.globalCompositeOperation='lighter';
 const ca=cos(angle),sa=sin(angle);
 const count=ctx===bitmap?(low?7800:21800):0;
 if(ctx!==bitmap)ctx.dust(rise,angle,time,energy);
 
 for(let j=0;j<count;j++){
  const p=grove[j],x=p.x*ca+p.z*sa,z=p.z*ca-p.x*sa;
  let y=p.h+z*.108,px=x;
  const u=smooth(-.019,.078,rise+.032*p.f-(1041-p.h)/1116);
  const pulse=.5+.5*sin(time*(2.2+2.85*p.f)+p.phi);
  let sz=p.w*1.58,b=(.44+.45*pulse)*p.lum*(.71+.29*z/(p.r+44));
  if(!u)continue;y+=39*(1-u);
  ctx.globalAlpha=min(.99,b*energy*u*(low?1.72:1));
  draw(p.j>.48?pinPale:pinPink,px,y,sz)
 }
 for(let j=0;j<104;j++){
  let y=18+9.55*j,w=(y*.88+13),z=smooth(0,.091,rise-(1041-y)/1116);
  ctx.globalAlpha=z*energy*(.064+.059*j/104);
  draw(rose,0,y,w*1.26,77);
 }
 for(let j=0;j<jewels.length;j+=low?2:1){
  const p=jewels[j],x=p.x*ca+p.z*sa,z=p.z*ca-p.x*sa;
  const y=p.h+z*.108;
  const u=smooth(-.019,.078,rise+.032*p.f-(1041-p.h)/1116);
  if(u<=0)continue;
  const pulse=.51+.49*sin(time*(2.2+2.85*p.f)+p.phi);
  let hot=pulse**6;
  let a=u*energy*p.lum*(.76+.24*z/(p.r+44))*(.198+.55*hot);
  ctx.globalAlpha=min(.99,a);
  draw(j%3?rose:sugar,x,y,23+29*hot);
  draw(haze,x,y,(14+p.w*3)*(1+.61*hot));
  if(j%7===0&&hot>.42){
   ctx.globalAlpha=min(1,a*1.65);draw(diamond,x,y,27+33*hot)
  }
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function ribbon(t,angle,time,alpha){
 const extent=climb(t);if(!extent||alpha<.002)return;
 ctx.globalCompositeOperation='lighter';
 const a0=angle;
 const N=low?920:2080;
 for(let j=0;j<N*extent;j++){
  const u=j/N,r=418*(1-u),b=a0+u*TAU*4.57,c=cos(b);
  if(c<-.12)continue;
  const x=sin(b)*r,y=1041-u*1116+r*c*.106;
  const q=smooth(-.12,.5,c)*smooth(0,.07,u)*(.95-.88*u)*alpha*(low?2:1);
  ctx.globalAlpha=.14*q;draw(whiteTree?tea:rose,x,y,62);
  ctx.globalAlpha=.35*q;draw(whiteTree?tea:rose,x,y,22);
  ctx.globalAlpha=.55*q;draw(whiteTree?moon:pinPale,x,y,whiteTree?14:5);
 }
 for(let j=0;j<ties.length;j+=low?2:1){
  const p=ties[j],u=p.u;
  if(u>extent)continue;
  const z1=1-u,r=418*z1+p.r,b=a0+u*TAU*4.57+p.a,c=cos(b),x=sin(b)*r;
  if(c<-.18)continue;
  const y=1041-u*1116+r*c*.106+p.y;
  const beat=.65+.35*sin(time*3+p.ph);
  const q=smooth(-.11,.39,c)*alpha*smooth(0,.023,extent-u)*(.13+.9*sqrt(z1));
  ctx.globalAlpha=q*(.25+.18*beat);
  draw(whiteTree?pearl:pinPale,x,y,p.size);
  if(j%3===0){ctx.globalAlpha=q*.16;draw(whiteTree?tea:rose,x,y,29+16*p.shine)}
  if(j%19===0){ctx.globalAlpha=q*(.15+.13*beat);draw(whiteTree?moon:silk,x,y,47+26*p.shine)}
  if(j%53===0&&beat>.63){ctx.globalAlpha=q*beat;draw(diamond,x,y,56*beat)}
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over"
}

// Preserve the same particle choreography in the GPU and the Canvas 2D renderer.
// The GPU receives compact instance records. A premultiplied output with alpha
// zero lets additive stars and opaque ornaments share one ordered sprite batch.
let gpu=null;
function makeGPU(){
 const surface=document.createElement('canvas');
 const gl=surface.getContext('webgl2',{alpha:false,depth:false,stencil:false,antialias:false,preserveDrawingBuffer:false,failIfMajorPerformanceCaveat:true});
 if(!gl)return null;
 const limit=min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
 if(limit<4096)return null;
 function shader(type,body){
  let id=gl.createShader(type);gl.shaderSource(id,'#version 300 es\n'+body);
  gl.compileShader(id);
  if(!gl.getShaderParameter(id,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(id));
  return id
 }
 const program=gl.createProgram();
 gl.attachShader(program,shader(gl.VERTEX_SHADER,`
 precision highp float;
 layout(location=0) in vec4 pos;
 layout(location=1) in vec4 axis;
 layout(location=2) in vec4 box;
 layout(location=3) in vec4 tint;
 uniform vec2 inv;
 out highp vec2 uv;
 out lowp vec4 color;
 void main(){
  vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));
  vec2 pixel=pos.xy+axis.xy*q.x+axis.zw*q.y;
  gl_Position=vec4(pixel*inv+vec2(-1.,1.),0.,1.);
  uv=box.xy+q*box.zw;
  color=vec4(tint.rgb*pos.z,tint.a*pos.w);
 }`));
 gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 uniform sampler2D tex;
 in highp vec2 uv;
 in lowp vec4 color;
 out vec4 frag;
 void main(){frag=texture(tex,uv)*color;}`));
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const inv=gl.getUniformLocation(program,'inv');
 const capacity=24576,batch=new Float32Array(capacity*16);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 gl.bufferData(gl.ARRAY_BUFFER,batch.byteLength,gl.STREAM_DRAW);
 for(let i=0;i<4;i++){
  gl.enableVertexAttribArray(i);
  gl.vertexAttribPointer(i,4,gl.FLOAT,false,64,16*i);
  gl.vertexAttribDivisor(i,1)
 }
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 function texture(src,existing=null){
  const handle=existing||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,handle);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  return handle
 }
 const white=sheet(8,8,c=>{c.fillStyle='white';c.fillRect(0,0,8,8)});
 const ray=sheet(32,16,c=>{c.fillStyle=stops(c.createLinearGradient(0,0,0,16),['#ffffff00',[.32,'white'],[.68,'white'],'#ffffff00']);c.fillRect(0,0,32,16)});
 const meteor=sheet(384,16,c=>{
  c.fillStyle=stops(c.createLinearGradient(0,0,384,0),['#fff7e5','#ffadaa86','#fff6d700']);
  c.beginPath();c.moveTo(0,0);c.lineTo(384,8);c.lineTo(0,16);c.fill()
 });
 const trunk=sheet(342,520,c=>{c.fillStyle='#360e28';c.scale(.6,.56);c.beginPath();c.moveTo(285,0);c.lineTo(0,887);c.quadraticCurveTo(285,958,570,887);c.fill()});
 const side=2048,tiles=document.createElement('canvas');tiles.width=2048;tiles.height=side;
 const g=tiles.getContext('2d');
 const sources=[...needles,topper,...baubles,crystal,heartGem,flash,whiteFlash,pinkFlash,pink,blush,honey,ivory,ice,pearl,nightSilk,heartShade,...stardust,...extras,white,ray,meteor,trunk];
 let tx=2,ty=2,lh=0;
 for(const src of sources.sort((a,b)=>b.height-a.height)){
  if(tx+src.width+2>2048){tx=2;ty+=lh+4;lh=0}
  if(ty+src.height>side)throw new Error('atlas full');
  g.drawImage(src,tx,ty);
  src.region=[tx/2048,ty/side,src.width/2048,src.height/side];
  tx+=src.width+4;lh=max(lh,src.height)
 }
 const atlas=texture(tiles),whiteUV=white.region;
 whiteUV[0]+=2/2048;whiteUV[1]+=2/side;whiteUV[2]*=.5;whiteUV[3]*=.5;
 tiles.width=tiles.height=1;
 let used=0,active=atlas,bg=null,key='',inkTex=null,inkSource=null,labels='',sub=[],glyph=[];
 const full=[0,0,1,1],plain=[1,1,1,1],colors=Object.create(null);
 function tint(s){
  if(colors[s])return colors[s];
  const a=s.length>7?parseInt(s.slice(7,9),16)/255:1;
  return colors[s]=[parseInt(s.slice(1,3),16)/255*a,parseInt(s.slice(3,5),16)/255*a,parseInt(s.slice(5,7),16)/255*a,a]
 }
 function flush(){
  if(!used)return;
  gl.bindTexture(gl.TEXTURE_2D,active);
  gl.bufferSubData(gl.ARRAY_BUFFER,0,batch,0,used);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,used>>4);used=0
 }
 function quad(reg,x,y,a,b,c,d,alpha,add,co=plain){
  if(alpha<.002)return;
  if(used===batch.length)flush();
  let k=used;
  batch[k]=x;batch[k+1]=y;batch[k+2]=alpha;batch[k+3]=add?0:alpha;
  batch[k+4]=a;batch[k+5]=b;batch[k+6]=c;batch[k+7]=d;
  batch[k+8]=reg[0];batch[k+9]=reg[1];batch[k+10]=reg[2];batch[k+11]=reg[3];
  batch[k+12]=co[0];batch[k+13]=co[1];batch[k+14]=co[2];batch[k+15]=co[3];
  used=k+16
 }
 function flat(tex,x,y,w,h,opacity=1){
  flush();active=tex;
  quad(full,x,y,w,0,0,h,opacity,false);flush();active=atlas
 }
 let ax=1,ay=0,bx=0,by=1,tx0=0,ty0=0,add=false;
 const stack=[],line=new Float32Array(8192);
 let count=0,trail=false;
 // Static 3D vertex buffers for the entire crown. Only the clock and projection change.
 const dustProgram=gl.createProgram();
 gl.attachShader(dustProgram,shader(gl.VERTEX_SHADER,`
 precision highp float;
 layout(location=0) in vec4 xyz;
 layout(location=1) in vec4 param;
 layout(location=2) in vec4 noise;
 uniform vec4 clock;
 uniform vec4 world;
 uniform vec2 px;
 out lowp vec4 hue;
 void main(){
  float t=clock.x,rot=clock.y,time=clock.z;
  float x=xyz.x*cos(rot)+xyz.y*sin(rot);
  float z=xyz.y*cos(rot)-xyz.x*sin(rot);
  float y=xyz.z+.108*z;
  float tw=0.5+0.5*sin(time*(2.2+2.85*noise.y)+noise.z);
  float hot=pow(tw,5.);
  float shine=(.39+.276*tw+.515*hot)*param.x*(.74+.26*z/(xyz.w+44.));
  float d=param.y*(.89+.28*tw)+.23;
  float brightness=1.;
  vec3 col=mix(${whiteTree ? 'vec3(.52,.79,1.),vec3(.93,.97,1.)' : 'vec3(1.,.27,.55),vec3(1.,.75,.88)'},param.z*.95);
  float level=(1041.-xyz.z)/1116.;
  float reveal=smoothstep(level-.019,level+.078,t+.032*noise.y);
  if(reveal<=0.){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;hue=vec4(0.);return;}
  shine*=reveal;
  y+=39.*(1.-reveal);
  gl_Position=vec4(world.xy+vec2(x,y)*world.zw,0.,1.);
  float sz=d*px.x;
  gl_PointSize=max(1.35,sz*2.85);
  hue=vec4(col*shine*brightness*clock.w*px.y,0.);
 }`));
 gl.attachShader(dustProgram,shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 in lowp vec4 hue;
 out vec4 frag;
 void main(){
  vec2 q=gl_PointCoord-vec2(.5);
  float d=dot(q,q);
  frag=hue*(.79*exp(-d*48.)+.145*exp(-d*13.));
 }`));
 gl.linkProgram(dustProgram);
 if(!gl.getProgramParameter(dustProgram,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(dustProgram));
 const dustVA=gl.createVertexArray();gl.bindVertexArray(dustVA);
 const data=new Float32Array(grove.length*12);
 for(let j=0;j<grove.length;j++){
  let p=grove[j];data.set([p.x,p.z,p.h,p.r,p.lum,p.w,p.seed0,p.k,p.j,p.f,p.phi,p.edge],j*12)
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 for(let j=0;j<3;j++){gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,4,gl.FLOAT,false,48,16*j)}
 const tickUniform=gl.getUniformLocation(dustProgram,'clock'),mapUniform=gl.getUniformLocation(dustProgram,'world'),pxUniform=gl.getUniformLocation(dustProgram,'px');
 gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 function dust(t,angle,time,weight){
  flush();gl.useProgram(dustProgram);gl.bindVertexArray(dustVA);
  gl.uniform4f(tickUniform,t,angle,time,weight);
  gl.uniform4f(mapUniform,C*2/W-1,1-Y*2/H,rx*2/W,-ry*2/H);
  gl.uniform2f(pxUniform,scale*sqrt(D*dh),low?1.58:1);
  gl.drawArrays(gl.POINTS,0,low?47300:grove.length);
  gl.bindVertexArray(null);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 }
 const shelf=Object.create(null);
 function label(pic,x,y,w,h,opacity,portion){
  let entry=shelf[pic.code];
  if(!entry||entry.pic!==pic){entry=shelf[pic.code]={pic,tex:texture(pic,entry?entry.tex:null)}}
  flush();active=entry.tex;
  quad([0,0,portion,1],x*D,y*D,w*D*portion,0,0,h*D,opacity,false);flush();active=atlas
 }

 const R={
  label,dust,
  surface,gl,globalAlpha:1,fillStyle:'#ffffff',strokeStyle:'#ffffff',lineWidth:1,
  set globalCompositeOperation(op){add=op==='lighter'},
  setTransform(a,b,c,d,e,f){ax=a;ay=b;bx=c;by=d;tx0=e;ty0=f},
  save(){stack.push([ax,ay,bx,by,tx0,ty0,add,this.globalAlpha])},
  restore(){const q=stack.pop();ax=q[0];ay=q[1];bx=q[2];by=q[3];tx0=q[4];ty0=q[5];add=q[6];this.globalAlpha=q[7]},
  translate(x,y){tx0+=x*ax+y*bx;ty0+=x*ay+y*by},
  rotate(t){const s=sin(t),c=cos(t),a=ax,b=ay;ax=a*c+bx*s;ay=b*c+by*s;bx=bx*c-a*s;by=by*c-b*s},
  drawImage(src,x,y,w,h){
   if(src===letterInk){
    if(inkSource!==src){flush();inkTex=texture(src,inkTex);inkSource=src}
    flat(inkTex,tx0+ax*x,ty0+by*y,w*ax,h*by,this.globalAlpha);return
   }
   quad(src.region,tx0+ax*x+bx*y,ty0+ay*x+by*y,w*ax,w*ay,h*bx,h*by,this.globalAlpha,add)
  },
  fillRect(x,y,w,h){
   const u=w*ax,v=h*by;
   quad(whiteUV,tx0+ax*x,ty0+by*y,max(1,u),0,0,max(1,v),this.globalAlpha*min(u,1)*min(v,1),add,tint(this.fillStyle))
  },
  beginPath(){count=0;trail=false},
  moveTo(x,y){line[count++]=x;line[count++]=y;line[count++]=0},
  lineTo(x,y){line[count++]=x;line[count++]=y;line[count++]=1},
  quadraticCurveTo(){trail=true},
  closePath(){},
  fill(){
   if(trail)this.drawImage(trunk,-285,29,570,929);
   else this.drawImage(meteor,0,-.8,line[3],1.6)
  },
  createLinearGradient(){return {addColorStop(){}}},
  ellipse(x,y,w,h){for(let i=0;i<=160;i++){let a=i*TAU/160;this.lineTo(x+w*cos(a),y+h*sin(a))}},
  stroke(){
   let grad=typeof this.strokeStyle!=='string',co=grad?tint('#ffcd9f8b'):tint(this.strokeStyle);
   const width=this.lineWidth*(ax+by)*.5,th=max(width*1.44,1.36);
   const alpha=this.globalAlpha*min(1,width/1.0);
   if(alpha<.003)return;
   for(let j=3;j<count;j+=3){
    if(!line[j+2])continue;
    const x=line[j-3]*ax+tx0,y=line[j-2]*by+ty0;
    const dx=(line[j]-line[j-3])*ax,dy=(line[j+1]-line[j-2])*by;
    const len=sqrt(dx*dx+dy*dy);if(len<.0001)continue;
    const a=-dy*th/len,b=dx*th/len;
    quad(ray.region,x-a*.5,y-b*.5,dx,dy,a,b,alpha*(grad?sin(PI*j/count):1),add,co)
   }
  },
  begin(){
   let sw=canvas.width,sh=canvas.height;
   if(sw>limit||sh>limit)throw new Error('texture too large');
   if(surface.width!==sw||surface.height!==sh){surface.width=sw;surface.height=sh}
   gl.viewport(0,0,sw,sh);gl.uniform2f(inv,2/(W*D),-2/(H*D));
   this.globalAlpha=1;add=false;
   gl.clearColor(.006,.014,.019,1);gl.clear(gl.COLOR_BUFFER_BIT)
  },flush
 };
 if(gl.getError()!==gl.NO_ERROR)throw new Error('initialization failed');
 surface.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 surface.setAttribute('aria-hidden','true');
 surface.addEventListener('webglcontextlost',()=>{if(gpu===R)disableGPU()});
 canvas.after(surface);return R
}
function disableGPU(){
 if(gpu)gpu.surface.remove();
 gpu=null;ctx=bitmap;dirty=true;if(mode===2){mode=1;resize();refreshQuality()}
}
function display(t,a,h,film=false){
 if(gpu){
  const r=gpu;
  try{
   ctx=r;r.begin();render(t,a,h,film);r.flush();return r.surface
  }catch(e){disableGPU();console.warn('Using 2D renderer',e.message)}
  finally{ctx=bitmap}
 }
 render(t,a,h,film);return canvas
}

// A card is stored in the link fragment. Treat incoming strings as plain text.
const defaults=['圣诞快乐','愿这个冬天，平安喜乐，万事顺意。',''];
const base=location.href.split(/[?#]/)[0];
const giftRecord=JSON.parse($('addressBook').textContent);
const pristine=[$('stage'),$('overlay'),$('notice'),$('announce')].map(n=>n.outerHTML).join('\n');
let message=defaults,shared=base,isGift=false,previewing=false,created=false,opened=false;
let activeExport=false,abortMovie=false,filmBlob=null,mediaURL='',movieFile=null;
const sendIcon='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z" fill="#ffeab7"/><path d="M19 2v6m-3-3h6M4 16v6m-3-3h6"/></svg>';
const letterIcon=$('letter').querySelector('svg').outerHTML;
function cta(){
 const recipient=isGift||previewing;
 $('letter').querySelector('svg').outerHTML=recipient&&!opened?sendIcon:letterIcon;
 $('mainLabel').textContent=recipient?(opened?'查看贺卡':'点亮圣诞树'):(created?'分享贺卡':'写张圣诞贺卡');
 $('hint').textContent=recipient?(opened?'轻点画面，重温圣诞祝福':'轻点树身，收下这份惊喜'):'轻点树身，看星光变成雪花';
 $('editLabel').textContent=previewing?'返回分享':created&&!isGift?'改贺卡':'看贺卡';
 $('edit').setAttribute('aria-label',$('editLabel').textContent)
}
function pack(fields){
 const data=JSON.stringify(fields.map((v,i)=>v===defaults[i]?'':v));
 return base+'#s='+btoa(unescape(encodeURIComponent(data))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
}

function loadGreeting(){
 message=defaults;shared=base;isGift=false;
 const hash=String(giftRecord||location.hash).split('&')[0];
 if(hash.startsWith('#s=')&&hash.length<1400){
  try{
   const a=JSON.parse(decodeURIComponent(escape(atob(hash.slice(3).replace(/-/g,'+').replace(/_/g,'/')))));
   if(Array.isArray(a)&&a.length===3&&a.every((v,i)=>typeof v==='string'&&v.length<=(i===1?120:12))){
    message=a.map((v,j)=>v.trim()||defaults[j]);shared=pack(message);isGift=true
   }
  }catch(e){}
 }
 setSalutation();cta()
}
function setSalutation(){
 if(titleReady)constellation(message[0]);document.title=isGift?(whiteTree ? '有一棵白色圣诞树，想送给你' : '有一棵粉色圣诞树，想送给你'):(whiteTree ? '星跃白雪 · 竖屏圣诞树' : '粉雪圣诞 · 竖屏圣诞树')
}
loadGreeting();
window.addEventListener('hashchange',()=>{if(!activeExport){previewing=created=opened=false;heartStart=-100;loadGreeting();dismiss()}});
let toastTimer;
function toast(text){
 $('notice').hidden=false;$('notice').textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('notice').hidden=true,2900)
}
let held=false,firstX,firstY,lastX,timeX,travelled,dragId,dirty=true;

let phaseStep=-1;
function wish(x=C,y=Y+400*ry,force=false){constellation(message[0]);
 
 if(clock-heartStart>=16.1||force){
  opening=min(opening,clock-21);heartStart=clock;spin=0;opened=true;phaseStep=-1;markTime(0);cta();
 }
 hitX=x;hitY=y;when=clock;dirty=true
}
function markTime(h){
 const step=h<0||h>=16.1?0:h<2.96?1:h<6.08?2:h<9.48?3:4;
 if(phaseStep===step)return;
 phaseStep=step;
 let hidden=step>0&&step<4;
 $('stage').classList.toggle('playing',hidden);
 $('letter').disabled=hidden;
 $('announce').textContent=step===2?message[0]:step===4?'圣诞快乐，平安喜乐':'';
 if(step===4)$('hint').textContent='轻触雪花，重温圣诞祝福';
 if(step===0)cta()
}
canvas.addEventListener('pointerdown',e=>{
 if(held||e.button!==0)return;
 dragId=e.pointerId;held=true;travelled=false;firstX=lastX=e.clientX;firstY=e.clientY;timeX=performance.now();spin=0;
 try{canvas.setPointerCapture(dragId)}catch(e){}
});
canvas.addEventListener('pointermove',e=>{
 if(!held||e.pointerId!==dragId)return;
 let x=e.clientX,now=performance.now(),dx=x-lastX;
 if(Math.hypot(x-firstX,e.clientY-firstY)>6)travelled=true;
 if(travelled){
  let d=dx*4.2/min(W,B-Y);turn+=d;
  spin=max(-4,min(4,d*1000/max(12,now-timeX)));dirty=true
 }
 lastX=x;timeX=now
});
canvas.addEventListener('pointerup',e=>{
 if(!held||dragId!==e.pointerId)return;
 held=false;
 if(!travelled){if(clock-opening<7.5&&!reduced){dirty=true}else wish(e.clientX,e.clientY)}
 else if(performance.now()-timeX>85)spin=0
});
canvas.addEventListener('pointercancel',()=>{held=false;spin=0});
canvas.addEventListener('keydown',e=>{
 if(e.key==='Enter'||e.key===' '){e.preventDefault();wish()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn+=(e.key==='ArrowLeft'?-1:1)*.37;dirty=true}
});
canvas.addEventListener('click',e=>{if(!window.PointerEvent||e.detail===0)wish()});
const overlay=$('overlay'),modal=$('modal');
let preFocus,historyMode='',panel='';
function show(id){
 if(!panel){preFocus=document.activeElement;$('notice').hidden=true}
 historyMode=panel;panel=id;overlay.hidden=false;
 $('stage').setAttribute('aria-hidden','true');$('stage').inert=true;
 modal.classList.toggle('night',id!=='read');
 for(let key of ['compose','share','read','links'])$(key).hidden=key!==id;
 modal.setAttribute('aria-labelledby',{read:'to',compose:'editorTitle',share:'shareTitle',links:'linksTitle'}[id]);
 modal.scrollTop=0;$('close').focus({preventScroll:true});
}
function dismiss(){
 if(!panel)return;
 $('watch').pause();panel='';overlay.hidden=true;$('stage').removeAttribute('aria-hidden');$('stage').inert=false;
 if(preFocus&&preFocus.focus)preFocus.focus({preventScroll:true});
 dirty=true
}
function closePanel(){if(activeExport){abortMovie=true;return}if(panel==='links'){show('share');return}dismiss()}
$('close').onclick=closePanel;
overlay.onclick=e=>{if(e.target===overlay)closePanel()};
document.addEventListener('keydown',e=>{
 if(!panel)return;
 if(e.key==='Escape')closePanel();
 if(e.key==='Tab'){
 const focusable=Array.from(modal.querySelectorAll('button,input,textarea,select')).filter(o=>o.getClientRects().length);
 const head=focusable[0],tail=focusable[focusable.length-1];
 if(e.shiftKey&&document.activeElement===head){e.preventDefault();tail.focus()}
 else if(!e.shiftKey&&document.activeElement===tail){e.preventDefault();head.focus()}
 }
});
function openLetter(){
 
 $('to').textContent=message[0]===defaults[0]?'圣诞快乐':'给'+message[0];$('by').textContent=message[2]?'—— '+message[2]:'';$('bodyText').textContent=message[1];show('read')
}

$('letter').onclick=()=>{
 if(previewing||isGift){if(!opened)wish();else openLetter()}
 else if(created)show('share');else edit()
};
$('wish').onclick=()=>{dismiss();wish(C,Y,true)};
function count(){
 $('count').textContent=$('note').value.length+' / 120';
 $('note').setCustomValidity($('note').value.trim()?'':'写一句想说的话吧')
}
function cleanName(s){return s.replace(/[\u0000-\u001F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g,'').trim()}
$('note').oninput=count;
function edit(){
 $('who').value=created&&message[0]!==defaults[0]?message[0]:'';
 $('from').value=created?message[2]:'';
 $('note').value=message[1];
 for(const field of [$('who'),$('from')])field.setCustomValidity('');
 count();show('compose');preparePoster().catch(()=>{})
}
$('edit').onclick=()=>{
 if(previewing){previewing=false;heartStart=-100;markTime(20);cta();show('share')}
 else if(created&&!isGift)edit();
 else openLetter()
};
$('revise').onclick=edit;
function box(c,x,y,w,h,r){
 c.beginPath();c.moveTo(x+r,y);
 c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()
}
function posterURL(link){
 const prev=[W,H,D],oldWhen=when,oldAge=age,oldQuality=low;low=false;
 let out='';
 try{
  resize(540,960,2);
  when=-100;render(21.3,3.26,20,2);
  ctx.fillStyle=stops(ctx.createLinearGradient(0,689,0,960),['#08091a00',[.2,'#08091b'],[1,'#10091b']]);
  ctx.fillRect(0,689,540,271);
  const code=qrcode(0,'M');code.addData(link);code.make();
  const n=code.getModuleCount(),px=floor(356/(n+8)),dim=(n+8)*px;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);
  let left=830-floor(dim/2),top=1678-floor(dim/2);
  ctx.fillStyle='#fffaf4';box(ctx,left,top,dim,dim,19);ctx.fill();
  ctx.fillStyle='#170e25';
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(code.isDark(j,i))ctx.fillRect(left+(4+i)*px,top+(4+j)*px,px,px);
  ctx.restore();
  ctx.save();ctx.textAlign='left';ctx.textBaseline='middle';
  ctx.fillStyle='#ffe2c5';ctx.font='27px Snow,serif';
  ctx.fillText(message[0]===defaults[0]?'圣诞快乐':'给'+message[0],44,831,214);
  ctx.fillStyle='#efd3c1';ctx.font='17px Snow,serif';
  ctx.fillText('长按识别，点亮你的圣诞树',44,878);
  ctx.fillStyle=stops(ctx.createLinearGradient(44,0,265,0),['#ffcb8999','#ffbe6500']);ctx.fillRect(44,791,223,.86);
  draw(flash,50,791,28);draw(diamond,279,828,38);
  ctx.restore();
  out=canvas.toDataURL('image/jpeg',.95);
 }finally{
  low=oldQuality;resize();age=oldAge;when=oldWhen;if(!gpu)render(clock,turn,clock-heartStart);else{bgKey="";panorama.width=panorama.height=1}dirty=true
 }
 return out
}
$('address').addEventListener('click',()=>{$('address').select()});
$('download').onclick=()=>{
 if(/MicroMessenger/i.test(navigator.userAgent)){$('linkResult').textContent='请长按上方海报，选择「保存图片」。';return}
 const a=document.createElement('a');a.download='写给你的星光.jpg';a.href=$('poster').src;document.body.appendChild(a);a.click();a.remove();
 $('linkResult').textContent='若未开始下载，请长按海报保存。'
};
const qPick=$('quality'),qPanel=$('qPanel'),speedLabel=$('speed'),pinRate=$('showRate');
let measureStart=0,measured=0,drawnAt=0;
function readRate(ms){
 if(!measureStart||ms-drawnAt>650){measureStart=ms;measured=0}
 else measured++;
 drawnAt=ms;
 if(ms-measureStart>=850){
  let speed=(measured*1000/(ms-measureStart)).toFixed(0)+' FPS';
  $('qRate').textContent=speed;
  speedLabel.textContent=speed;
  measureStart=ms;measured=0
 }
}
function refreshQuality(){
 qPick.querySelector('span').textContent=['流畅','超清','4K'][mode];
 $('qSize').textContent=canvas.width+' × '+canvas.height;
 for(const b of qPanel.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(+b.dataset.mode===mode));
}
function toggleQuality(open){
 qPanel.hidden=!open;qPick.setAttribute('aria-expanded',String(open))
}
qPick.onclick=()=>{refreshQuality();toggleQuality(qPanel.hidden)};
qPanel.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
 mode=+b.dataset.mode;economy=low=mode===0;
 resize();refreshQuality();measureStart=0;
 $('qRate').textContent=speedLabel.textContent='测量中';
 toggleQuality(false);dirty=true;
 toast(['流畅','超清','4K'][mode]+' · '+canvas.width+' × '+canvas.height)
});
pinRate.onchange=()=>{speedLabel.hidden=!pinRate.checked};
document.addEventListener('pointerdown',e=>{if(!qPanel.hidden&&!qPanel.contains(e.target)&&!qPick.contains(e.target))toggleQuality(false)},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!qPanel.hidden){toggleQuality(false);qPick.focus()}});
function rewind(){
 previewing=previewing&&created;heartStart=-100;opened=false;
 phaseStep=-1;opening=clock;turn=.33;spin=0;dirty=true;markTime(32);cta();

 
}
$('again').onclick=rewind;
$('aurora').onchange=()=>{curtains=$('aurora').checked;dirty=true};
// When a web view declines the native fullscreen request, the same control
// still provides a clean player with an exit button and no editor chrome.
let immersive=false;
const screenButton=$('expand');
function setPlayer(next){
 immersive=next;toggleQuality(false);$('stage').classList.toggle('immersive',next);
 screenButton.setAttribute('aria-pressed',String(next));screenButton.setAttribute('aria-label',next?'退出全屏':'全屏欣赏');
 screenButton.title=next?'退出全屏':'全屏欣赏';
 if(!activeExport){resize();refreshQuality();dirty=true}
}
function realScreen(){return document.fullscreenElement||document.webkitFullscreenElement}
function leavePlayer(){
 setPlayer(false);
 if(realScreen())try{const exit=document.exitFullscreen||document.webkitExitFullscreen;if(exit)Promise.resolve(exit.call(document)).catch(()=>{})}catch(e){}
}
screenButton.onclick=()=>{
 if(immersive){leavePlayer();return}
 const root=document.documentElement;setPlayer(true);
 try{
  const enter=root.requestFullscreen||root.webkitRequestFullscreen;
  if(enter)Promise.resolve(enter.call(root)).catch(()=>{});
 }catch(e){}
};
for(let evt of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(evt,()=>setPlayer(!!realScreen()));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&immersive&&!panel)leavePlayer()});

let deadline=0;
function tick(ms){
 if(locked)return;requestAnimationFrame(tick);
 if(panel||activeExport||document.hidden){last=ms;measureStart=0;return}
 let delta=ms-last;
 const step=1000/240;
 if(!dirty&&ms<deadline-.28)return;
 deadline=deadline&&ms-deadline<step?deadline+step:ms+step;
 const dt=max(0,min(.36,delta/1000));last=ms;clock+=dt;markTime(clock-heartStart);
 if(reduced){
  const ht=clock-heartStart,still=ht<6.5?4.5:ht<14?11:20;
  if(dirty||lastHeart!==still){display(1.4,turn,still);lastHeart=still;dirty=false;$('qRate').textContent=speedLabel.textContent='减弱动态'}
  return
 }
 if(!held){turn+=dt*.155;spin*=Math.exp(-dt*3.2);turn+=spin*dt}

 display(clock,turn,clock-heartStart);readRate(ms);dirty=false
}
function decoded(pic){if(pic.decode)return pic.decode().catch(()=>{});if(pic.complete)return Promise.resolve();return new Promise(res=>{pic.onload=res;pic.onerror=res})}
let lastHeart=false;
const ready=document.fonts?Promise.race([document.fonts.load('42px Vibes').catch(()=>{}),new Promise(r=>setTimeout(r,110))]):Promise.resolve();
function showFirstFrame(){
 titleReady=true;turn=.33;opening=0;
 try{gpu=makeGPU()}catch(e){gpu=null}
 mode=gpu?1:0;economy=low=!gpu;resize();refreshQuality();
 display(0,turn,20);
 if(gpu){
  try{
   const gl=gpu.gl,px=new Uint8Array(16*16*4);
   gl.readPixels((gl.drawingBufferWidth>>1)-8,(gl.drawingBufferHeight>>1)-8,16,16,gl.RGBA,gl.UNSIGNED_BYTE,px);
   let lit=0;
   for(let i=0;i<px.length;i+=4)lit=max(lit,px[i]+px[i+1]+px[i+2]);
   if(lit<15||gl.isContextLost())throw Error('no frame')
  }catch(e){
   disableGPU();mode=0;economy=low=true;resize();refreshQuality();display(0,turn,20)
  }
 }
 last=performance.now();
 const intro=$('dawn');
 if(intro){intro.style.pointerEvents='none';intro.style.opacity='0';setTimeout(()=>intro.remove(),390)}
 requestAnimationFrame(tick);
 setTimeout(()=>{if(!panel&&!activeExport)constellation(message[0])},580);

}
function start(){
 ready.then(showFirstFrame).catch(()=>{
  try{disableGPU();mode=0;low=economy=true;resize();refreshQuality();display(0,.33,25);if($('dawn'))$('dawn').remove();last=performance.now();requestAnimationFrame(tick)}catch(e){if($('dawn'))$('dawn').lastChild.textContent='加载未完成，请稍后重试'}
 })
}
window.addEventListener('resize',()=>{if(activeExport)return;resize();refreshQuality();dirty=true;if(panel)display(reduced?1.4:clock,turn,clock-heartStart)});
start();

if(giftRecord){$('offline').hidden=true;$('other').hidden=true}
const canFilm=!giftRecord&&!!window.VideoEncoder&&!!window.VideoFrame;
function saveAs(blob,filename){
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),75000)
}
function cardStill(){
 const quality=low;let oldWhen=when;low=false;
 try{
  resize(420,463,3);when=-100;render(21,3.18,25,2);
  let shot=document.createElement('canvas');shot.width=1260;shot.height=942;
  shot.getContext('2d').drawImage(canvas,0,228,1260,942,0,0,1260,942);
  return shot.toDataURL('image/jpeg',.98)
 }finally{
  when=oldWhen;low=quality;resize();if(!gpu)render(clock,turn,clock-heartStart);else{bgKey="";panorama.width=panorama.height=1}dirty=true
 }
}
function chooseMode(){
 $('videoMode').hidden=!canFilm;
 if(!canFilm)return;
 const high=$('format').value==='240';
 $('film').textContent=high?'制作 4K 原片':'制作微信视频';
 $('filmHint').textContent=high?'24 秒无声竖屏，逐帧生成 5,760 帧。文件可能超过 1 GB，推荐用电脑制作。':'24 秒无声竖屏视频。建议使用支持视频编码的桌面浏览器。'
}
$('format').onchange=chooseMode;
$('onlineCopy').onclick=()=>copyLink($('result'));
function resetExport(){
 $('onlineCopy').hidden=!canFilm;if(canFilm)$('film').classList.add('alt');
 $('look').hidden=false;$('movieWrap').hidden=true;$('watch').pause();$('watch').removeAttribute('src');
 if(mediaURL)URL.revokeObjectURL(mediaURL);
 filmBlob=movieFile=null;mediaURL='';$('saves').hidden=true;
 $('film').hidden=false;$('encoding').hidden=true;
 $('result').textContent='';$('filmHint').textContent=canFilm?'微信推荐发视频，24 秒竖屏，无声。对方无需打开网页。':'复制专属链接发给对方。对方打开后，轻点圣诞树就能看到贺卡。';
 if(!canFilm)$('film').textContent='复制专属链接';chooseMode()
}
$('form').onsubmit=async e=>{
 e.preventDefault();count();if(!$('note').checkValidity())return;
 const values=[cleanName($('who').value),$('note').value.trim(),cleanName($('from').value)];
 if(!values[0])values[0]=defaults[0];
 $('make').disabled=true;
 try{
  await ready;created=true;previewing=false;message=values;shared=pack(message);
  heartStart=-100;opened=false;markTime(20);cta();setSalutation();
  $('address').hidden=true;$('address').value=shared;$('linkResult').textContent='';
  $('personal').textContent=message[2]?message[2]+'  →  '+message[0]:message[0];
  resetExport();$('still').src=cardStill();show('share')
 }finally{$('make').disabled=false}
};
$('look').onclick=()=>{
 dismiss();previewing=true;rewind()
};
const remote=Object.create(null);
function resource(file){
 if(!remote[file])remote[file]=new Promise((ok,fail)=>{
  const n=document.createElement('script');n.src=file;n.async=true;
  n.onload=ok;n.onerror=()=>{delete remote[file];fail(Error('load'))};
  document.head.appendChild(n)
 });
 return remote[file]
}
function preparePoster(){return typeof qrcode==='function'?Promise.resolve():resource('qr.js')}
$('other').onclick=async()=>{
 $('watch').pause();$('linkResult').textContent='正在生成二维码…';$('address').hidden=true;
 $('poster').hidden=true;$('download').hidden=true;show('links');
 try{await preparePoster();if(panel!=='links')return;
  $('poster').src=posterURL(shared);$('poster').hidden=false;$('download').hidden=false;
  if($('linkResult').textContent==='正在生成二维码…')$('linkResult').textContent=''
 }catch(e){$('address').hidden=false;$('linkResult').textContent='可直接复制链接发送。'}
};
$('back').onclick=()=>show('share');
$('offline').onclick=()=>{
 try{
 const stop='</scr'+'ipt>';
 const safeHead=[...document.querySelectorAll('meta:not([property]),title,style#baseStyle,link[rel=icon]')].map(e=>e.outerHTML).join('');
 const packed=JSON.stringify(shared.slice(base.length));
 // Embed the same engine and typeface in the downloadable card.
 const data='<!DOCTYPE html><html lang="zh-CN"><head>'+safeHead+'</head><body>'+pristine+
   '<script id="addressBook" type="application/json">'+packed+stop+
   '<script>('+runSnowwish.toString()+')()'+stop+$('licenses').outerHTML+'</bo'+'dy></html>';
 saveAs(new Blob([data],{type:'text/html;charset=utf-8'}),'送给你的星光.html');
 $('result').textContent='用浏览器打开下载的 HTML 文件，就能离线看动画和祝福。'
 }catch(e){$('result').textContent='保存未完成，请重试或复制专属链接。'}
};
$('copy').onclick=()=>copyLink($('linkResult'));
async function copyLink(target){
 let ok=false;
 try{await navigator.clipboard.writeText(shared);ok=true}catch(e){}
 if(!ok){
  if(panel!=='links')$('other').click();
  target=$('linkResult');
  let el=$('address');el.hidden=false;el.focus();el.select();el.setSelectionRange(0,shared.length);
  try{ok=document.execCommand('copy')}catch(e){}
  el.hidden=ok
 }
 target.textContent=ok?'链接已复制，去微信粘贴给对方吧。':'请长按链接，选择「复制」。'
}
$('film').onclick=async()=>{
 if(!canFilm){await copyLink($('result'));return}
 if(activeExport)return;
 activeExport=true;abortMovie=false;
 let quality=low,mark=when;const high=$('format').value==='240';$('videoMode').hidden=true;
 $('film').hidden=true;$('encoding').hidden=false;$('row').hidden=true;
 $('look').disabled=true;$('result').textContent='';
 $('progress').value=0;$('pct').textContent='正在点亮星星…';
 $('filmHint').textContent='正在本机制作视频，请保持页面打开。';
 canvas.style.visibility='hidden';when=-100;low=false;
 const check=()=>{if(abortMovie)throw new Error('cancelled')};
 let wake;
 try{
  if(navigator.wakeLock)navigator.wakeLock.request('screen').then(w=>{if(activeExport)wake=w;else w.release()}).catch(()=>{});
  const paint=(t,w,h,force2d=false)=>{
   if(canvas.width!==w||canvas.height!==h||W!==405)resize(405,720,w/405);
   if(force2d){movie(t);return canvas}
   return display(t,1.02+t*.169,reelTime(t),true)
  };
  const progress=(v,local)=>{let n=Math.round(v*99);$('pct').textContent=(local?'兼容模式，正在制作视频 ':'正在制作视频 ')+n+'%';$('progress').value=n};
  if(typeof makeMovie!=='function'||!window.Mp4Muxer){
   $('pct').textContent='正在加载视频制作工具…';
   await Promise.all([resource('mux.js'),resource('movie.js')]);check()
  }
  constellation(message[0]);filmBlob=await makeMovie(paint,canvas,progress,check,high);
  check();
  mediaURL=URL.createObjectURL(filmBlob);
  $('watch').src=mediaURL;$('look').hidden=true;$('movieWrap').hidden=false;
  $('saves').hidden=false;$('sendMovie').hidden=true;
  try{
   movieFile=new File([filmBlob],(whiteTree ? '星跃白雪-手机竖屏.mp4' : '粉雪圣诞-手机竖屏.mp4'),{type:'video/mp4'});
   $('sendMovie').hidden=!(navigator.canShare&&navigator.canShare({files:[movieFile]}))
  }catch(e){}
  $('filmHint').textContent=high?'4K 240 帧视频已生成。若预览无法播放，请保存原片，用支持该规格的播放器打开。':'视频已做好。保存后，在微信聊天中选择这个视频发送。';
 }catch(e){
  $('film').hidden=false;$('videoMode').hidden=false;
  $('filmHint').textContent=abortMovie?'制作已取消，随时可以重新制作。':high?'此设备无法完成 4K 240 帧编码。请用电脑上的 Chrome 或 Edge 打开，或选择 1080p。':'当前设备无法导出。可以复制专属链接，或用电脑上的 Chrome 制作视频。';
  if(!abortMovie)console.error(e)
 }finally{
  if(wake)wake.release().catch(()=>{});
  $('encoding').hidden=true;$('row').hidden=false;$('look').disabled=false;
  low=quality;when=mark;resize();display(clock,turn,clock-heartStart);canvas.style.visibility='';
  activeExport=false;dirty=true
 }
};
$('cancelFilm').onclick=()=>{abortMovie=true};
$('saveMovie').onclick=()=>{
 if(!filmBlob)return;
 saveAs(filmBlob,(whiteTree ? '星跃白雪-手机竖屏.mp4' : '粉雪圣诞-手机竖屏.mp4'));
 $('result').textContent='若没有下载，请在浏览器中打开制作页，或使用播放器的保存选项。'
};
$('sendMovie').onclick=async()=>{
 try{await navigator.share({files:[movieFile]})}catch(e){if(e.name!=='AbortError')$('result').textContent='请先保存视频，再到微信发送。'}
};

if(!isGift&&new URLSearchParams(location.search).get('write')==='1')edit();
}
runSnowwish();
