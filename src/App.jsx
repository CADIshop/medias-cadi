import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';

const phone = '51930967608';
const models = [
  ['Taloneras', 'Altura de la media que cubre hasta el talón del pie.'],
  ['Tobilleras', 'Puño de la media más alto que cubre hasta el tobillo del pie.'],
  ['Quarter 2/4', 'Media de altura intermedia entre la tobillera y la 3/4.'],
  ['Crew 3/4', 'Media que llega hasta la mitad de la pantorrilla.'],
  ['Futsaleras / Largas', 'Cubren totalmente la pierna llegando hasta debajo de la rodilla. Disponibles en 2 variantes: (1) Todo en Nylon/Lycra y (2) Nylon/Lycra en la caña con planta de algodón.'],
];
const types = [['Medias de color entero','color-entero.webp'],['Medias en tejido Jacquard','tejido-jacquard.webp'],['Medias con bordado','bordado.webp'],['Medias con estampado DTF','estampado-dtf.webp']];
const links = [['#personalizacion','Personalización'],['#modelos','Modelos'],['#cotizacion','Cotización']];
const button = 'inline-flex items-center justify-center gap-2 rounded-sm bg-[#C9A66B] px-6 py-3 font-bold text-[#0F3D47] transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';
const field = 'w-full min-w-0 rounded-xl border border-[#0F3D47]/25 bg-[#F4F8FA] px-4 py-3 text-[#0F3D47] focus:outline focus:outline-2 focus:outline-[#0F3D47]';
function FabricationCarousel() {
 const track = useRef(null);
 const paused = useRef(false);
 const cycle = el => el.children[types.length].offsetLeft - el.children[0].offsetLeft;
 useEffect(() => {
   const el = track.current;
   if (!el) return;
   const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
   el.scrollLeft = cycle(el);
   let frame, last = 0, position = el.scrollLeft;
   const tick = now => {
     const dt = last ? Math.min(now-last, 50) : 0;
     last = now;
     if (!reduced.matches && !paused.current) {
       if (Math.abs(el.scrollLeft-position)>1) position=el.scrollLeft;
       position += dt * 0.035;
       const width=cycle(el);
       if (width) { while(position>=width*2) position-=width; while(position<width) position+=width; }
       el.scrollLeft=position;
     } else position=el.scrollLeft;
     frame=requestAnimationFrame(tick);
   };
   frame=requestAnimationFrame(tick);
   return ()=>cancelAnimationFrame(frame);
 }, []);
 return <section id="personalizacion" className="scroll-mt-24 overflow-hidden py-10 md:py-14">
   <div className="px-5 text-center">
     <p className="text-xs font-bold uppercase tracking-[.2em]">Tu diseño. Nuestra fabricación.</p>
     <h2 className="mt-2 text-4xl font-black uppercase tracking-[-.05em] md:text-5xl">Tipos de fabricación</h2>
   </div>
   <div ref={track} onMouseEnter={()=>{if(window.matchMedia('(hover: hover) and (pointer: fine)').matches)paused.current=true;}} onMouseLeave={()=>{paused.current=false;}} tabIndex={0} role="region" aria-label="Carrusel infinito de tipos de fabricación" className="mx-auto mt-7 flex max-w-[1440px] relative gap-4 overflow-x-auto px-5 pb-3 md:px-8" style={{scrollbarWidth:'none',maskImage:'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',WebkitMaskImage:'linear-gradient(to right, transparent, black 5%, black 95%, transparent)'}}>
     {[...types,...types,...types,...types].map(([title,file],i)=><article key={`${file}-${i}`} aria-hidden={i>=4?true:undefined} className="group relative isolate aspect-[3/4] w-[76%] shrink-0 overflow-hidden rounded-lg bg-[#0F3D47] sm:w-[44%] md:w-[29%] lg:w-[27%]">
       <img src={`/${file}`} alt={title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" onError={e=>{e.currentTarget.style.visibility='hidden';}}/>
       <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F3D47] via-[#0F3D47]/10 to-transparent"/>
       <div className="absolute inset-x-0 bottom-0 p-5 text-[#F4F8FA]"><h3 className="text-xl font-black uppercase leading-tight md:text-2xl">{title}</h3></div>
     </article>)}
   </div>
 </section>;
}

const modelImages = [
 '/modelo-taloneras.webp',
 '/tobilleras-acanalado-v2.webp',
 '/quarter-acanalado-v2.webp',
 '/crew-acanalado-v2.webp',
 '/modelo-futsaleras.webp',
];
function SockThicknessArtwork({cushioned=false}) {
 const id=cushioned?'felpa':'liso';
 return <svg viewBox="0 0 460 380" className="h-full w-full" role="img" aria-label={cushioned?'Ilustración de una media con planta afelpada y acolchada':'Ilustración de una media delgada de tejido liso'}>
  <defs>
   <linearGradient id={id+'-sock'} x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stopColor={cushioned?'#184E58':'#F7FAFB'}/><stop offset="100%" stopColor={cushioned?'#0F3D47':'#DAE7E9'}/>
   </linearGradient>
   <pattern id={id+'-rib'} width={cushioned?'8':'5'} height="12" patternUnits="userSpaceOnUse">
    <path d="M1 0V12" stroke={cushioned?'#76A0A6':'#8FAFB5'} strokeOpacity={cushioned?'.36':'.45'} strokeWidth="1.5"/>
   </pattern>
   <clipPath id={id+'-clip'}><path d="M253 61L340 64L330 223Q325 246 304 264L235 319Q209 339 176 335L111 332Q84 330 78 305Q71 278 100 263L196 217Q217 205 220 180Z"/></clipPath>
  </defs>
  <circle cx="231" cy="186" r="153" fill={cushioned?'#C9A66B':'#0F3D47'} opacity=".065"/>
  <path d="M253 61L340 64L330 223Q325 246 304 264L235 319Q209 339 176 335L111 332Q84 330 78 305Q71 278 100 263L196 217Q217 205 220 180Z" fill={'url(#'+id+'-sock)'} stroke={cushioned?'#0F3D47':'#A5C0C5'} strokeWidth="2.5"/>
  <g clipPath={'url(#'+id+'-clip)'}><path d="M204 57H350V226L234 319L75 336L81 288L210 205Z" fill={'url(#'+id+'-rib)'} opacity=".9"/>
   {cushioned?<path d="M77 299Q79 331 119 337L184 344Q213 345 241 325L314 268Q328 257 332 236L321 232Q319 248 302 259L231 314Q207 330 178 324L117 322Q93 320 88 294Z" fill="#C9A66B" opacity=".95"/>:<path d="M79 304Q95 321 125 322" stroke="#C9A66B" strokeWidth="4" fill="none" opacity=".9"/>}
  </g>
  <path d="M248 77L339 79" stroke={cushioned?'#C9A66B':'#0F3D47'} strokeWidth="4" strokeLinecap="round"/>
  {cushioned?<g fill="none" stroke="#C9A66B" strokeWidth="3" strokeLinecap="round" opacity=".95">
    <path d="M110 357q13 -12 26 0t26 0t26 0t26 0"/><path d="M134 373q13 -12 26 0t26 0t26 0"/>
  </g>:<g fill="none" stroke="#0F3D47" strokeWidth="2" strokeLinecap="round" opacity=".6">
    <path d="M49 184Q78 174 97 189"/><path d="M33 205Q67 193 97 209"/><path d="M42 226Q71 216 90 230"/>
  </g>}
  <circle cx="372" cy="111" r="30" stroke="#C9A66B" strokeWidth="1.8" strokeDasharray="4 6" fill="none" opacity=".85"/>
  <g transform="translate(372 111)" stroke="#C9A66B" strokeWidth="2" strokeLinecap="round">
   {cushioned?<><path d="M-18 -4Q-9 -13 0 -4T18 -4"/><path d="M-18 7Q-9 -2 0 7T18 7"/></>:<><path d="M-15 -10L16 10"/><path d="M-15 10L16 -10"/></>}
  </g>
 </svg>;
}
function GrosoresSection() {
 const options=[
  {title:'Liso',sub:'Ligero y fresco',tag:'TEJIDO DELGADO',desc:'Tejido ligero que favorece la frescura y la ventilación. Ideal para uso diario y climas cálidos.',cushioned:false},
  {title:'Felpa',sub:'Suavidad acolchada',tag:'PLANTA AFELPADA',desc:'Planta interior afelpada que brinda mayor suavidad y amortiguación al caminar. Ideal para actividad y uso prolongado.',cushioned:true}
 ];
 return <section id="grosores" aria-labelledby="grosores-titulo" className="relative isolate overflow-hidden bg-[#F4F8FA] px-5 py-14 text-[#0F3D47] md:px-8 md:py-20">
  <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:'radial-gradient(ellipse at 8% 8%, rgba(201,166,107,.14), transparent 40%),radial-gradient(ellipse at 94% 86%, rgba(15,61,71,.08), transparent 45%)'}}/>
  <div className="relative mx-auto max-w-6xl">
   <div className="max-w-3xl">
    <p className="text-xs font-black uppercase tracking-[.21em] text-[#0F3D47]/70">EL DETALLE QUE HACE LA DIFERENCIA</p>
    <h2 id="grosores-titulo" className="mt-3 text-[clamp(36px,6vw,72px)] font-black leading-[.97] tracking-[-.065em]">Elige el <span className="text-[#0F3D47]/55">grosor ideal.</span></h2>
    <p className="mt-4 max-w-xl text-sm leading-relaxed md:text-base">Dos acabados para distintas necesidades de comodidad.</p>
   </div>
   <div className="mt-8 grid gap-4 md:mt-11 md:grid-cols-2 md:gap-6">
    {options.map((o,i)=><motion.article key={o.title} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.55,delay:i*.12}} className="group relative overflow-hidden rounded-[1.5rem] border border-[#0F3D47]/10 bg-white/70 shadow-[0_12px_35px_rgba(15,61,71,.04)]">
     <div className="relative h-[225px] overflow-hidden bg-[#E8F0F2] sm:h-[270px] md:h-[300px]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-4 top-2 text-[clamp(100px,18vw,190px)] font-black leading-none tracking-[-.09em] text-[#0F3D47]/[.045]">{i===0?'01':'02'}</div>
      <motion.div className="relative mx-auto h-full max-w-[450px]" initial={{y:12,rotate:-3}} whileInView={{y:0,rotate:0}} viewport={{once:true}} transition={{duration:.75}}><SockThicknessArtwork cushioned={o.cushioned}/></motion.div>
      <div className="absolute left-4 top-4 rounded-full border border-[#0F3D47]/10 bg-[#F4F8FA]/90 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.14em] backdrop-blur-sm">{o.tag}</div>
     </div>
     <div className="p-5 sm:p-7">
      <div className="flex items-start justify-between gap-3"><div><h3 className="text-3xl font-black tracking-[-.05em] md:text-4xl">{o.title} <span className="text-lg font-semibold tracking-normal text-[#0F3D47]/55">{o.cushioned?'(gruesa)':'(delgada)'}</span></h3><p className="mt-1 text-sm font-bold text-[#B48C4F]">{o.sub}</p></div><span aria-hidden="true" className="mt-1 text-2xl text-[#C9A66B]">✳</span></div>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#0F3D47]/85 md:text-base">{o.desc}</p>
     </div>
    </motion.article>)}
   </div>
  </div>
 </section>;
}
function ModelosScroll() {
 const section = useRef(null);
 const [active,setActive] = useState(0);
 const [progress,setProgress] = useState(0);
 const visible = useRef(0);
 useEffect(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  const update = () => {
   frame = 0;
   const el=section.current;
   if(!el) return;
   const view=Math.max(300,window.innerHeight-82);
   const total=Math.max(1,el.offsetHeight-view);
   const start=el.getBoundingClientRect().top-82;
   const p=Math.max(0,Math.min(1,-start/total));
   setProgress(p);
   const step=Math.min(models.length-1,Math.floor((p+0.00001)*models.length));
   if(visible.current!==step) {visible.current=step;setActive(step);}
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  update();
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);if(frame)cancelAnimationFrame(frame);};
 },[]);
 const navigate=(index)=>{
  const el=section.current;if(!el)return;
  const view=Math.max(300,window.innerHeight-82);
  const available=Math.max(1,el.offsetHeight-view);
  const p=(index+0.35)/models.length;
  window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top-82+available*p,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 return (
 <section ref={section} id="modelos" aria-label="Modelos de medias" className="relative h-[calc(100svh+850px)] scroll-mt-[82px] bg-[#F4F8FA] md:h-[410vh] md:min-h-[2300px]">
  <div className="sticky top-[82px] flex h-[calc(100svh-82px)] min-h-[460px] items-center overflow-hidden">
   <div className="mx-auto grid h-full w-full max-w-[1380px] grid-cols-[minmax(110px,.85fr)_minmax(0,1.7fr)] items-center gap-3 px-4 py-6 md:grid-cols-[minmax(220px,.85fr)_minmax(270px,1.2fr)_minmax(240px,.9fr)] md:gap-9 md:px-10">
    <div className="self-center">
     <p className="mb-2 text-[10px] font-black uppercase tracking-[.21em] text-[#0F3D47]/70 md:text-xs">Nuestros modelos</p>
     <h2 className="text-[clamp(24px,3.3vw,53px)] font-black leading-[.99] tracking-[-.06em]">Modelos<br/>de medias</h2>
     <p className="mt-3 hidden max-w-[200px] text-sm leading-relaxed md:block">Descubre la altura ideal para tu producto.</p>
     <div className="relative mt-6 pl-4 md:mt-9 md:pl-6">
      <div aria-hidden="true" className="absolute bottom-[16px] left-[5px] top-[16px] w-[2px] bg-[#0F3D47]/20 md:left-[9px]"/>
      <div aria-hidden="true" className="absolute left-[5px] top-[16px] w-[2px] bg-[#C9A66B] transition-[height] duration-200 md:left-[9px]" style={{height:`calc((100% - 32px) * ${progress})`}}/>
      {models.map(([name],i)=>(
       <button key={name} type="button" onClick={()=>navigate(i)} aria-current={active===i?'step':undefined} className="relative flex min-h-12 w-full items-center py-2 text-left md:min-h-[68px]">
        <span aria-hidden="true" className={`absolute -left-[14px] h-[13px] w-[13px] rounded-full border-2 md:-left-[20px] md:h-[20px] md:w-[20px] ${active===i?'border-[#C9A66B] bg-[#C9A66B] shadow-[0_0_0_4px_#C9A66B44]':'border-[#0F3D47] bg-[#F4F8FA]'}`}/>
        <span className={`rounded-full px-2 py-1 text-[11px] font-bold leading-tight transition-all md:px-3 md:py-2 md:text-sm ${active===i?'bg-[#C9A66B] text-[#0F3D47]':'text-[#0F3D47]/75 hover:text-[#0F3D47]'}`}>{name}</span>
       </button>
      ))}
     </div>
    </div>
    <div className="relative col-start-2 flex min-h-0 h-[min(44svh,400px)] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#F4F8FA] md:col-start-2 md:h-[min(75svh,700px)]">
      {models.map(([name],i)=>(
       <img key={name} src={modelImages[i]} alt={name+' de color entero'} loading={i===0?'eager':'lazy'} className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-500 motion-reduce:transition-none ${active===i?'scale-[1.16] opacity-100':'pointer-events-none scale-[1.12] opacity-0'}`} aria-hidden={active!==i}/>
      ))}
    </div>
    <div className="col-span-2 self-center md:col-span-1 md:col-start-3">
     <p className="text-xs font-black uppercase tracking-[.25em] text-[#C9A66B]">MODELO {String(active+1).padStart(2,'0')}</p>
     <div aria-live="polite" aria-atomic="true">
      <h3 className="mt-2 text-3xl font-black tracking-[-.05em] md:text-[clamp(32px,3.5vw,58px)] md:leading-[1.02]">{models[active][0]}</h3>
      <p className="mt-3 max-w-lg text-sm leading-relaxed md:mt-6 md:text-lg">{models[active][1]}</p>
     </div>
     <button type="button" onClick={()=>active<models.length-1?navigate(active+1):document.getElementById('cotizacion')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})} className="mt-5 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[.14em] text-[#0F3D47] transition-colors hover:text-[#C9A66B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"><span>SIGUIENTE</span><span aria-hidden="true">↓</span></button>
    </div>
   </div>
  </div>
 </section>);
}

export default function CadiTextil(){
 const [menu,setMenu]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 useEffect(()=>{
   const updateHeader=()=>setScrolled(window.scrollY>36);
   updateHeader();
   window.addEventListener('scroll',updateHeader,{passive:true});
   return ()=>window.removeEventListener('scroll',updateHeader);
 },[]);
 const [data,setData]=useState({nombre:'',modelo:'Taloneras',fabricacion:'',cantidad:'',unidad:'',variante:''});
 const update=e=>setData(p=>({...p,[e.target.name]:e.target.value}));
 const submit=e=>{e.preventDefault();if(!data.nombre.trim()||!data.fabricacion||!data.unidad||!data.cantidad||(data.modelo==='Futsaleras / Largas'&&!data.variante))return;const message=['Hola, quiero cotizar un pedido de medias.','Nombre: '+data.nombre.trim(),'Modelo: '+data.modelo,...(data.modelo==='Futsaleras / Largas'?['Variante: '+data.variante]:[]),'Tipo de fabricación: '+data.fabricacion,'Cantidad estimada: '+data.cantidad+' '+data.unidad].join('\n');window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');};
 return <div className="min-h-screen bg-[#F4F8FA] text-[#0F3D47] antialiased selection:bg-[#C9A66B]">
 <header className={`sticky top-0 z-40 transition-[background-color,color,border-color,box-shadow] duration-300 ${scrolled?'border-b border-[#F4F8FA]/10 bg-[#0F3D47]/95 text-[#F4F8FA] shadow-sm backdrop-blur-md':'border-b border-transparent bg-transparent text-[#0F3D47]'}`}>
 <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8 md:py-6"><a href="#inicio" className="flex items-center gap-3 font-black text-lg"><img src="/logo-cadi.png" alt="" className="h-10 w-10 object-contain"/>Cadi Textil</a><nav aria-label="Navegación principal" className="hidden items-center gap-7 text-sm font-semibold md:flex">{links.map(([href,label])=><a key={href} href={href} className="hover:underline">{label}</a>)}</nav><a href="#cotizacion" className={`${button} hidden md:inline-flex`}>Cotizar pedido</a><button type="button" aria-expanded={menu} aria-label={menu?'Cerrar menú':'Abrir menú'} onClick={()=>setMenu(!menu)} className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-current/35 md:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6">{menu?<path d="M6 6l12 12M18 6L6 18"/>:<path d="M4 6h16M4 12h16M4 18h16"/>}</svg></button></div>
 {menu&&<nav className="grid gap-4 border-t border-[#F4F8FA]/15 bg-[#0F3D47]/95 px-5 py-4 text-[#F4F8FA] shadow-lg backdrop-blur-md md:hidden">{links.map(([href,label])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}</nav>}
 </header>
 <main id="inicio" className="-mt-[64px] scroll-mt-24 md:-mt-[88px]">
 <section className="relative isolate overflow-hidden bg-[#F4F8FA] text-[#0F3D47]" style={{backgroundImage:'radial-gradient(ellipse at 77% 12%, rgba(255,255,255,.98), transparent 42%), radial-gradient(ellipse at 12% 80%, rgba(191,214,219,.46), transparent 48%), linear-gradient(150deg, #F4F8FA 10%, #E8F1F4 65%, #F4F8FA 100%)'}}>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={{opacity:.58,backgroundImage:'radial-gradient(circle, rgba(15,61,71,.18) 1px, transparent 2px),radial-gradient(circle, rgba(255,255,255,.96) 2px, transparent 3px),radial-gradient(circle, rgba(15,61,71,.10) 1px, transparent 2px)',backgroundSize:'118px 130px, 173px 193px, 229px 211px',backgroundPosition:'19px 28px, 45px 75px, 118px 12px'}}/>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
  {[[8,24,22],[86,16,28],[91,72,20],[7,83,26],[63,90,16]].map(([x,y,size],i)=><svg key={i} className="absolute text-[#0F3D47]" style={{left:x+'%',top:y+'%',width:size,height:size,opacity:.10}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07M9 5l3 3 3-3M9 19l3-3 3 3M5 9l3 3-3 3M19 9l-3 3 3 3"/></svg>)}
 </div>
 <div className="relative mx-auto max-w-[1440px] px-5 pb-8 pt-[86px] sm:pt-[96px] md:min-h-[808px] md:px-12 md:pt-[95px]">
 <p className="relative z-20 text-[10px] font-bold uppercase tracking-[.14em] text-[#0F3D47] sm:text-xs sm:tracking-[.24em]">CADI / Edición navideña 2026</p>
 <motion.div aria-hidden="true" initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="pointer-events-none absolute inset-x-0 top-[105px] sm:top-[116px] md:top-[78px] text-center font-black leading-none tracking-[-.075em] text-[#0F3D47]" style={{fontSize:'clamp(62px, 20vw, 280px)'}}>NAVIDAD</motion.div>
 <motion.div initial={{y:18}} animate={{y:0}} transition={{duration:.9}} className="relative z-10 mx-auto mt-8 h-[290px] w-full sm:h-[380px] md:absolute md:right-[80px] md:top-[12%] md:mt-0 md:h-[80%] md:w-[60%]">
 <img src="/navidad-portada.png" alt="Medias de la colección navideña CADI" className="h-full w-full object-contain object-center md:object-right" style={{opacity:1,maskImage:'none',WebkitMaskImage:'none'}}/>
 </motion.div>
 <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.2}} className="relative z-20 max-w-[470px] md:mt-[245px] md:w-[40%]">
 <p className="text-xs font-bold uppercase tracking-[.2em] text-[#0F3D47]">6 diseños disponibles · Solo diciembre</p>
   <h1 className="mt-2 text-4xl font-black leading-none tracking-tight md:text-5xl">¡Una oferta de locura!</h1>
 <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3 md:max-w-[390px]">
 <div className="rounded-xl border border-[#0F3D47]/20 bg-[#0F3D47]/[.10] px-4 py-2 backdrop-blur-sm sm:px-5 sm:py-2.5"><p className="text-sm">1 par</p><p className="text-2xl font-black sm:text-3xl">S/ 15.00</p></div>
 <div className="rounded-xl border border-[#0F3D47]/20 bg-[#0F3D47]/[.10] px-4 py-2 backdrop-blur-sm sm:px-5 sm:py-2.5"><p className="text-sm">3 pares</p><p className="text-2xl font-black sm:text-3xl">S/ 25.00</p></div>
 <div className="col-span-2 rounded-xl border border-[#C9A66B]/60 bg-[#C9A66B]/[.38] px-4 py-2.5 text-[#0F3D47] backdrop-blur-md sm:px-5 sm:py-3"><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-black uppercase tracking-wider">1 docena</p><p className="text-xs font-bold">AHORRA 25%</p></div><div className="mt-1 flex flex-wrap items-baseline gap-x-4"><p className="text-4xl font-black tracking-tight sm:text-5xl">S/ 45.00</p><p className="text-sm line-through">S/ 60.00</p></div></div>
 </div>
 <p className="mt-4 text-sm font-semibold">Lima: desde 1 par · Provincias: desde 1 docena.</p>
 <a href={`https://wa.me/${phone}?text=${encodeURIComponent('Hola, quiero conocer los 6 diseños de medias navideñas y realizar un pedido.')}`} target="_blank" rel="noopener noreferrer" className={`${button} mt-4 w-full sm:w-auto`}>Pedir por WhatsApp ↗</a>
 <p className="mt-3 text-xs leading-relaxed">Válido hasta el 31 de diciembre de 2026. Solo diseños navideños disponibles, no personalizables.</p>
 </motion.div>
 </div></section>
 <FabricationCarousel/>
 <GrosoresSection/>
 <ModelosScroll/>
 <section id="cotizacion" className="relative isolate scroll-mt-24 overflow-hidden bg-[#F4F8FA] text-[#0F3D47]" style={{backgroundImage:'radial-gradient(ellipse at 12% 10%, rgba(201,166,107,.14), transparent 40%), radial-gradient(ellipse at 94% 85%, rgba(15,61,71,.10), transparent 48%), linear-gradient(145deg,#F4F8FA,#EAF2F4)'}}>
  <div aria-hidden="true" className="pointer-events-none absolute right-[-2%] top-2 select-none text-[clamp(100px,20vw,330px)] font-black leading-none tracking-[-.09em] text-[#0F3D47]/[.035]">COTIZA</div>
  <div className="relative mx-auto grid max-w-6xl gap-5 px-5 py-10 md:grid-cols-[.75fr_1.25fr] md:items-center md:gap-12 md:px-8 md:py-20">
   <div className="relative">
    <p className="mb-2 text-xs font-black uppercase tracking-[.22em] text-[#0F3D47]/70 md:mb-4">FABRICAMOS PARA TU MARCA</p>
    <h2 className="text-4xl font-black leading-[.98] tracking-[-.065em] sm:text-5xl md:text-[clamp(46px,5vw,75px)]">Cotiza<br/><span className="text-[#0F3D47]/60">tu pedido.</span></h2>
    <p className="mt-3 max-w-sm text-base leading-snug md:mt-5 md:max-w-xs md:leading-relaxed">Elige tu modelo y una cantidad aproximada. Te atenderemos directamente por WhatsApp.</p>
    <div className="mt-5 hidden h-[3px] w-16 rounded-full bg-[#C9A66B] md:mt-8 md:block"/>
    <div className="mt-4 hidden gap-2 text-sm md:mt-7 md:grid md:gap-3">
     <a href={`https://wa.me/${phone}`} className="font-bold text-[#0F3D47] hover:underline">+51 930 967 608</a>
     <a href="mailto:ventas@caditextil.com" className="hover:underline">ventas@caditextil.com</a>
     <span>Perú</span>
    </div>
   </div>
   <form onSubmit={submit} className="relative grid gap-5 rounded-3xl border border-[#0F3D47]/15 bg-white/75 p-5 shadow-[0_20px_65px_rgba(15,61,71,.08)] backdrop-blur-md sm:grid-cols-2 sm:p-8">
    <div aria-hidden="true" className="absolute inset-x-8 top-0 h-[3px] rounded-b-full bg-[#C9A66B]"/>
    <div className="sm:col-span-2">
     <p className="text-[11px] font-black uppercase tracking-[.18em] text-[#0F3D47]/65">SOLICITUD DE COTIZACIÓN</p>
     <h3 className="mt-1 text-xl font-black tracking-tight">Cuéntanos qué necesitas</h3>
    </div>
    <label className="grid gap-2 text-sm font-bold sm:col-span-2">Nombre o empresa<input className={field} name="nombre" autoComplete="name" value={data.nombre} onChange={update} required placeholder="Tu nombre o empresa"/></label>
    <label className="grid gap-2 text-sm font-bold sm:col-span-2">Modelo de medias<select className={field} name="modelo" value={data.modelo} onChange={update}>{models.map(([x])=><option key={x}>{x}</option>)}</select></label>
    {data.modelo==='Futsaleras / Largas'&&<label className="grid gap-2 text-sm font-bold sm:col-span-2">Variante de futsaleras<select className={field} name="variante" value={data.variante} onChange={update} required><option value="" disabled>Seleccionar variante</option><option>Todo en Nylon/Lycra</option><option>Nylon/Lycra en la caña con planta de algodón</option></select></label>}
    <label className="grid gap-2 text-sm font-bold sm:col-span-2">Tipo de fabricación<select className={field} name="fabricacion" value={data.fabricacion} onChange={update} required><option value="" disabled>Selecciona un tipo de fabricación</option>{["Medias de color entero","Tejido Jacquard","Diseño Bordado","Estampado DTF"].map(x=><option key={x} value={x}>{x}</option>)}</select></label>
    <fieldset className="sm:col-span-2">
     <legend className="mb-2 text-sm font-bold">¿En qué unidad deseas cotizar?</legend>
     <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#0F3D47]/[.06] p-1.5">
      {[['pares','Pares'],['docenas','Docenas']].map(([value,label])=><button key={value} type="button" onClick={()=>setData(p=>({...p,unidad:value,cantidad:''}))} aria-pressed={data.unidad===value} className={`rounded-xl px-4 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D47] ${data.unidad===value?'bg-[#0F3D47] text-[#F4F8FA] shadow-sm':'text-[#0F3D47] hover:bg-white/70'}`}>{label}</button>)}
     </div>
    </fieldset>
    {data.unidad&&<label className="grid gap-2 text-sm font-bold sm:col-span-2">Cantidad estimada ({data.unidad})<select className={field} name="cantidad" value={data.cantidad} onChange={update} required>
     <option value="" disabled>Selecciona una cantidad aproximada</option>
     {(data.unidad==='pares'?['50 a 120','121 a 300','301 a 600','601 a 1,000','Más de 1,000']:['5 a 10','11 a 25','26 a 50','51 a 100','Más de 100']).map(x=><option key={x} value={x}>{x} {data.unidad}</option>)}
    </select></label>}

    <button type="submit" disabled={!data.unidad||!data.cantidad||!data.fabricacion} className={`${button} min-h-12 rounded-xl text-base disabled:cursor-not-allowed disabled:opacity-45 sm:col-span-2`}>Solicitar cotización por WhatsApp <span aria-hidden="true">↗</span></button>
    <p className="text-center text-xs text-[#0F3D47]/65 sm:col-span-2">La cantidad es aproximada; podrás confirmarla al solicitar tu cotización.</p>
   </form>
       <div className="mt-2 h-[3px] w-16 rounded-full bg-[#C9A66B] md:hidden"/>
   <div className="mt-1 grid gap-2 px-1 text-sm md:hidden">
     <a href={`https://wa.me/${phone}`} className="font-bold text-[#0F3D47] hover:underline">+51 930 967 608</a>
     <a href="mailto:ventas@caditextil.com" className="hover:underline">ventas@caditextil.com</a>
     <span>Perú</span>
    </div>
  </div>
 </section>
 </main>
 <footer className="relative isolate overflow-hidden border-t border-[#0F3D47]/10 bg-[#F4F8FA] text-[#0F3D47]" style={{backgroundImage:'radial-gradient(ellipse at 12% 10%, rgba(201,166,107,.17), transparent 43%),radial-gradient(ellipse at 90% 100%, rgba(15,61,71,.10), transparent 45%),linear-gradient(150deg,#F4F8FA 15%,#EAF2F4 100%)'}}>
 <div aria-hidden="true" className="pointer-events-none absolute -right-10 top-2 select-none text-[clamp(110px,21vw,340px)] font-black leading-none tracking-[-.09em] text-[#0F3D47]/[.035]">CADI</div>
 <div className="relative mx-auto max-w-6xl px-5 pb-6 pt-12 md:px-8 md:pb-7 md:pt-16">
  <div className="grid gap-7 md:grid-cols-[1.3fr_.7fr] md:items-end md:gap-10">
   <div>
    <p className="text-[11px] font-black uppercase tracking-[.24em] text-[#0F3D47]/70">CADI TEXTIL / FABRICACIÓN PERUANA</p>
    <h2 className="mt-4 max-w-2xl text-[clamp(36px,5vw,66px)] font-black leading-[.96] tracking-[-.065em]">Tu próxima idea, <span className="text-[#0F3D47]/55">la fabricamos.</span></h2>
    <p className="mt-4 max-w-lg text-sm leading-relaxed md:text-base">Medias de algodón peinado y deportivas para marcas, tiendas y emprendedores.</p>
   </div>
   <div className="flex flex-col gap-3 md:items-end">
    <p className="text-xs font-bold uppercase tracking-[.16em] text-[#0F3D47]/70">¿Tienes un proyecto en mente?</p>
    <a href={`https://wa.me/${phone}?text=${encodeURIComponent('Hola, quiero cotizar la fabricación de medias con Cadi Textil.')}`} target="_blank" rel="noopener noreferrer" className={`${button} w-full rounded-xl px-6 py-4 text-center text-base shadow-[0_8px_24px_rgba(201,166,107,.22)] sm:w-auto`}>Hablemos por WhatsApp <span aria-hidden="true">↗</span></a>
   </div>
  </div>
  <div className="mt-9 h-[2px] w-full bg-gradient-to-r from-[#C9A66B] via-[#C9A66B]/55 to-transparent md:mt-11"/>
  <div className="grid gap-7 py-7 md:grid-cols-[1fr_1fr_1fr] md:items-start md:gap-8">
   <a href="#inicio" className="inline-flex w-fit items-center gap-3 text-lg font-black tracking-tight"><img src="/logo-cadi.png" alt="" className="h-11 w-11 object-contain"/>Cadi Textil</a>
   <nav aria-label="Enlaces rápidos del pie de página" className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">{links.map(([href,label])=><a key={href} href={href} className="transition-colors hover:text-[#B48C4F] focus-visible:underline">{label}</a>)}</nav>
   <div className="grid gap-2 text-sm md:justify-items-end">
    <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer" className="font-bold hover:underline">+51 930 967 608</a>
    <a href="mailto:ventas@caditextil.com" className="hover:underline">ventas@caditextil.com</a>
    <span>Perú</span>
   </div>
  </div>
  <div className="flex flex-col gap-3 border-t border-[#0F3D47]/15 pt-5 text-xs text-[#0F3D47]/75 md:flex-row md:items-center md:justify-between md:gap-8">
   <span>© {new Date().getFullYear()} CORPORACION TEXTIL CADI S.A.C.</span>
   <nav aria-label="Políticas de Cadi Textil" className="flex flex-wrap gap-x-5 gap-y-2">{[['envios','Envíos'],['devoluciones','Devoluciones'],['privacidad','Privacidad'],['cookies','Cookies']].map(([slug,label])=><a key={slug} href={`/politica-de-${slug}.html`} className="hover:underline">{label}</a>)}</nav>
  </div>
 </div>
</footer>
 </div>;
}
createRoot(document.getElementById('root')).render(<CadiTextil/>);
