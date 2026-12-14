// A sequence of elliptical leaves. Each leaf is projected independently.
// The light and rim are painted once on a reusable sheet, even on high-DPI screens.
const { PI, sin, cos, min, max } = Math;
export const materials = [
  {
    name:"Vermilion", ground:"#1f080c", glow:"#630f0c",
    light:["#fff0ce","#ffb58c","#ff6239","#e9371a","#ad1412","#5b060d","#23040b","#150408","#46000b","#c51308","#ff4a14","#ff9b70","#ffe8d0"],
    edge:"#ffbf9c", tone:"#ff5a26"
  },
  {
    name:"Ultramarine", ground:"#040a1e", glow:"#112b73",
    light:["#fffdff","#d5f2ff","#91b0fa","#4359f2","#1f24c5","#0c117c","#090d41","#050723","#0b1671","#173bef","#5980ff","#afdbff","#f9faff"],
    edge:"#cdddfd", tone:"#5075ff"
  },
  {
    name:"Champagne", ground:"#1a120f", glow:"#674332",
    light:["#ffffee","#fffded","#ffe3bc","#d49d77","#a46542","#653b2c","#351b15","#1d110e","#4b2617","#aa643e","#f6bd83","#ffedc8","#fffcfa"],
    edge:"#fff8ee", tone:"#ecbc91"
  }
];
export const stations = [0,.018,.054,.116,.203,.303,.44,.562,.704,.867,.935,.978,1];
export const N=62;
export function pose(t, mode, phase, px=0, py=0){
  const a=t*PI, s=sin(a), slow=phase*.6;
  const swell = sin(phase + a*1.41 + .48*px), drift=cos(slow-2.4*t+.22*py);
  if(mode===0)return [
    1000+430*t+64*drift+px*(46+t*32),
    1000-897*t+48*cos(2*a+phase)+py*(44+72*t),
    603+62*s+48*drift, 149+85*s+35*swell,
    -1.72+2.61*t+.25*sin(2*a+slow)+.19*swell+.105*px
  ];
  if(mode===1)return [
    1010+588*t+61*drift+px*(66-29*t),
    535+113*cos(2.3*a+.6*sin(slow))+47*cos(phase)+py*(37+63*t),
    475+190*s+55*swell,140-20*s+38*drift,
    -1.3+2.86*t+.23*sin(1.5*a+slow)+.19*swell-.1*px
  ];
  return [
    1234+350*(.5-t)+80*swell+px*64,
    1290-1630*t+66*drift+py*(30+45*t),
    655-65*s+72*drift, 227+113*s-38*swell,
    1.55-2.65*t+.17*sin(2*a-slow)+.25*drift+.1*px
  ];
}
export function project(w,h){
  const ratio=w/h;
  if(ratio<.82){
    const scale=min(h/1240,w/706);
    return [w*.66-scale*1150,h*.305-scale*500,scale,-.18];
  }
  const scale=min(w/1290,max(h/1100,w/1600));
  return [w*.744-scale*1190,h*.5-scale*500,scale,0];
}
function makeLeaf(mode){
  const sheet=document.createElement("canvas");
  sheet.width=1728; sheet.height=512;
  const ctx=sheet.getContext("2d");
  const {light,edge}=materials[mode];
  ctx.translate(864,256);
  ctx.beginPath();ctx.ellipse(0,0,858,251,0,0,PI*2);
  const colour=ctx.createLinearGradient(-854,22,854,-22);
  stations.forEach((stop,i)=>colour.addColorStop(stop,light[i]));
  ctx.fillStyle=colour;ctx.fill();
  ctx.save();ctx.clip();
  const shade=ctx.createLinearGradient(0,-251,0,251);
  const shadow=["#120005b5","#12000536","#18061100","#21021117","#0a01026e","#0c0205c0"];
  [0,.08,.25,.65,.92,1].forEach((stop,i)=>shade.addColorStop(stop,shadow[i]));
  ctx.fillStyle=shade;ctx.fillRect(-860,-253,1720,510);
  ctx.restore();
  ctx.lineWidth=1.55;ctx.strokeStyle=edge+"92";ctx.stroke();
  return sheet;
}
export function createPlayer(canvas,region,{paused=false,mode=0}={}){
  const ctx=canvas.getContext("2d",{alpha:true});
  if(!ctx)throw Error("Canvas unavailable");
  const sheets=[];
  let dead=false, visible=true, raf=0, phase=1.35, last=0;
  let toX=0,toY=0,px=0,py=0,from=mode,fade=1;
  const compact=()=>window.innerWidth<800;
  let interval=1000/(compact()?20:24);
  function layer(m) {
    const {width:w,height:h}=canvas;
    const [x,y,scale,rot]=project(w,h);
    const sheet=sheets[m]||(sheets[m]=makeLeaf(m));
    const c=cos(rot), s=sin(rot);
    // Rotate about the centre of the projected object on narrow viewports.
    const X=x+scale*(1150*(1-c)+500*s),Y=y+scale*(500*(1-c)-1150*s);
    for(let i=N;i>=0;i--){
      const [cx,cy,rx,ry,angle]=pose(i/N,m,phase,px,py);
      const ca=cos(angle+rot)*scale,sa=sin(angle+rot)*scale;
      ctx.setTransform(ca,sa,-sa,ca,X+scale*(cx*c-cy*s),Y+scale*(cx*s+cy*c));
      const a=rx*864/858,b=ry*256/251;
      ctx.drawImage(sheet,-a,-b,a*2,b*2);
    }
    ctx.setTransform(1,0,0,1,0,0);
  }
  function paint(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if(fade<.5) layer(from);else layer(mode);
    canvas.style.opacity = fade<1 ? String(.5+.5*cos(fade*2*PI)) : "1";
  }
  const running=()=>!dead && !paused && !document.hidden && visible;
  function tick(now){
    if(!running())return;
    if(!last||now-last>=interval-1){
      const dt=last?min(.1,(now-last)/1000):.02;last=now;
      const ease=1-Math.exp(-dt*3.3);
      px+=(toX-px)*ease;py+=(toY-py)*ease;
      phase+=dt*.46;fade=min(1,fade+dt*1.7);
      paint();
    }
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    if(raf)cancelAnimationFrame(raf);
    last=0;raf=running()?requestAnimationFrame(tick):0;
  }
  function resize(){
    const {width:w,height:h}=canvas.getBoundingClientRect();
    if(w<1||h<1||dead)return;
    // Bound the total fill cost on retina displays.
    const dpi=min(window.devicePixelRatio||1,2,Math.sqrt((compact()?850000:1960000)/(w*h)));
    const W=Math.round(w*dpi),H=Math.round(h*dpi);
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
    interval=1000/(compact()?20:24);
    paint();
  }
  function follow(event){
    if(!running()||event.pointerType==="touch")return;
    const b=region.getBoundingClientRect();
    toX=(event.clientX-b.left)*2/b.width-1;
    toY=(event.clientY-b.top)*2/b.height-1;
  }
  function centre(){toX=toY=0}
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
  const size=new ResizeObserver(resize);
  observer.observe(region);size.observe(canvas);
  document.addEventListener("visibilitychange",sync);
  region.addEventListener("pointermove",follow,{passive:true});
  region.addEventListener("pointerleave",centre);
  resize(); sync();
  return {
    setMode(n){
      if(n===mode)return;
      from=fade<.5?from:mode;mode=n;fade=running()?0:1;paint();
    },
    pause(p){if(paused===p)return;paused=p;if(fade<1){fade=1;paint()}sync()},
    dispose(){
      dead=true;sync();observer.disconnect();size.disconnect();
      region.removeEventListener("pointermove",follow);
      region.removeEventListener("pointerleave",centre);
      document.removeEventListener("visibilitychange",sync);
      for(const sheet of sheets)if(sheet)sheet.width=sheet.height=0;
    }
  };
}
