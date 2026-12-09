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
const button = 'group inline-flex items-center justify-center gap-2 rounded-xl border border-[#B99456]/40 bg-[#C9A66B] px-6 py-3 font-bold text-[#0F3D47] shadow-[0_6px_16px_rgba(15,61,71,.10)] transition-[transform,box-shadow,background-color] duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#D5B57F] hover:shadow-[0_12px_26px_rgba(15,61,71,.15)] active:translate-y-0 motion-reduce:transform-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';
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
 return <section id="personalizacion" className="relative isolate scroll-mt-24 overflow-hidden bg-[#0F3D47] py-16 text-[#F4F8FA] md:py-24">
   <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-16 select-none text-[clamp(180px,24vw,390px)] font-black leading-none tracking-[-.1em] text-white/[.035]">CADI</div>
   <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:'radial-gradient(ellipse at 90% 10%, rgba(201,166,107,.20), transparent 45%),radial-gradient(ellipse at 5% 92%, rgba(155,212,217,.12), transparent 42%)'}}/>
   <div className="relative mx-auto mb-10 grid max-w-6xl gap-5 px-5 md:mb-14 md:grid-cols-[1.15fr_.85fr] md:items-end md:px-8">
    <div>
      <p className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[.22em] text-[#D5B57F]"><span aria-hidden="true" className="h-[2px] w-8 bg-[#C9A66B]"/>HECHO A TU MEDIDA</p>
      <h2 className="mt-5 max-w-3xl text-[clamp(44px,6.5vw,88px)] font-black uppercase leading-[.9] tracking-[-.075em]">Una media.<br/><span className="text-[#C9A66B]">Infinitas ideas.</span></h2>
    </div>
    <div className="md:pb-2">
      <p className="max-w-sm text-base leading-relaxed text-[#DCE9EB]">Cuatro formas de llevar tu diseño del concepto al tejido.</p>
      <div className="mt-5 flex items-center gap-3 text-[11px] font-black uppercase tracking-[.16em] text-[#C9A66B]"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#C9A66B]"/> TIPOS DE FABRICACIÓN <span aria-hidden="true" className="h-px flex-1 bg-white/20"/></div>
    </div>
   </div>
   <div ref={track} onMouseEnter={()=>{if(window.matchMedia('(hover: hover) and (pointer: fine)').matches)paused.current=true;}} onMouseLeave={()=>{paused.current=false;}} tabIndex={0} role="region" aria-label="Carrusel infinito de tipos de fabricación" className="relative mx-auto flex max-w-[1440px] gap-4 overflow-x-auto px-5 pb-8 md:gap-5 md:px-8" style={{scrollbarWidth:'none',maskImage:'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',WebkitMaskImage:'linear-gradient(to right, transparent, black 4%, black 96%, transparent)'}}>
     {[...types,...types,...types,...types].map(([title,file],i)=><article key={`${file}-${i}`} aria-hidden={i>=4?true:undefined} className="group relative isolate aspect-[3/4] w-[72%] shrink-0 overflow-hidden rounded-[1.5rem] border border-white/20 bg-[#EAF2F4] shadow-[0_20px_50px_rgba(0,0,0,.22)] transition-[transform,box-shadow] duration-500 ease-out motion-safe:hover:-translate-y-2 motion-safe:hover:shadow-[0_32px_65px_rgba(0,0,0,.35)] sm:w-[43%] md:w-[29%] lg:w-[27%]">
       <img src={`/${file}`} alt={title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" onError={e=>{e.currentTarget.style.visibility='hidden';}}/>
       <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09272F]/95 via-[#09272F]/10 to-transparent"/>
       <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-[#F4F8FA]/90 text-xs font-black text-[#0F3D47] backdrop-blur-sm">{String(i%types.length+1).padStart(2,'0')}</div>
       <div className="absolute inset-x-0 bottom-0 p-6 text-[#F4F8FA]"><div className="mb-3 h-[3px] w-8 rounded-full bg-[#C9A66B] transition-[width] duration-500 group-hover:w-16"/><h3 className="max-w-[15ch] text-2xl font-black uppercase leading-[1.05] tracking-[-.03em] md:text-3xl">{title}</h3></div>
     </article>)}
   </div>
   <div className="relative mx-auto mt-1 flex max-w-6xl items-center justify-between gap-3 px-5 text-[10px] font-bold uppercase tracking-[.2em] text-[#F4F8FA]/55 md:px-8"><span>Diseña lo que imaginas.</span><span className="inline-flex items-center gap-2 text-[#C9A66B]"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C9A66B]"/> CADI TEXTIL</span></div>
 </section>;
}

const modelImages = [
 '/modelo-taloneras.webp',
 '/tobilleras-acanalado-v2.webp',
 '/quarter-acanalado-v2.webp',
 '/crew-acanalado-v2.webp',
 '/modelo-futsaleras.webp',
];
function GrosoresSection() {
 const options=[
  {title:'Liso',sub:'Ligero y fresco',tag:'TEJIDO DELGADO',desc:'Tejido ligero que favorece la frescura y la ventilación. Ideal para uso diario y climas cálidos.',cushioned:false,image:'/grosor-liso-detalle.webp'},
  {title:'Felpa',sub:'Suavidad acolchada',tag:'PLANTA AFELPADA',desc:'Planta interior afelpada que brinda mayor suavidad y amortiguación al caminar. Ideal para actividad y uso prolongado.',cushioned:true,image:'/grosor-felpa-detalle.webp'}
 ];
 return <section id="grosores" aria-labelledby="grosores-titulo" className="relative isolate overflow-hidden bg-[#F6F0E7] px-5 py-16 text-[#0F3D47] md:px-8 md:py-24">
  <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:'radial-gradient(ellipse at 8% 8%, rgba(201,166,107,.14), transparent 40%),radial-gradient(ellipse at 94% 86%, rgba(15,61,71,.08), transparent 45%)'}}/>
  <div className="relative mx-auto max-w-6xl">
   <div className="max-w-3xl">
    <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[.21em] text-[#0F3D47]/70"><span aria-hidden="true" className="h-[2px] w-8 bg-[#C9A66B]"/>EL DETALLE QUE HACE LA DIFERENCIA</p>
    <h2 id="grosores-titulo" className="mt-3 text-[clamp(36px,6vw,72px)] font-black leading-[.97] tracking-[-.065em]">La comodidad <span className="text-[#8D9E9E]">se siente.</span></h2>
    <p className="mt-4 max-w-xl text-sm leading-relaxed md:text-base">Dos acabados para distintas necesidades de comodidad.</p>
   </div>
   <div className="mt-8 grid gap-4 md:mt-11 md:grid-cols-2 md:gap-6">
    {options.map((o,i)=><motion.article key={o.title} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.55,delay:i*.12}} className="group relative overflow-hidden rounded-[1.75rem] border border-white/90 bg-[#F4F8FA] shadow-[0_22px_55px_rgba(15,61,71,.11)] transition-[transform,box-shadow] duration-500 motion-safe:hover:-translate-y-1.5 motion-safe:hover:shadow-[0_30px_65px_rgba(15,61,71,.20)]">
     <div className="relative h-[250px] overflow-hidden bg-[#E8F0F2] sm:h-[300px] md:h-[340px]">
      <motion.img src={o.image} alt={o.cushioned?'Fotografía de media con planta afelpada y detalle de su tejido interior':'Fotografía de media de tejido liso y delgado'} loading="lazy" decoding="async" className="h-full w-full object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-[1.045]" initial={{scale:1.05,opacity:.75}} whileInView={{scale:1,opacity:1}} viewport={{once:true}} transition={{duration:.75}}/>

     </div>
     <div className="p-5 sm:p-7">
      <div className="flex items-start justify-between gap-3"><div><h3 className="text-3xl font-black tracking-[-.05em] md:text-4xl">{o.title} <span className="text-lg font-semibold tracking-normal text-[#0F3D47]/55">{o.cushioned?'(gruesa)':'(delgada)'}</span></h3><p className="mt-1 text-sm font-bold text-[#B48C4F]">{o.sub}</p></div><span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#EAF2F4] text-[#0F3D47]">
       {o.cushioned?<svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"><path d="M24 6 41 15 24 24 7 15 24 6Z"/><path d="m7 23 17 9 17-9M7 31l17 9 17-9"/></svg>:<svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 17h23c11 0 10-14 1-14-5 0-7 3-7 6M4 25h31c10 0 10 13 1 13-5 0-7-3-7-6M6 33h14c9 0 9 10 2 10"/></svg>}
      </span></div>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#0F3D47]/85 md:text-base">{o.desc}</p>
     </div>
    </motion.article>)}
   </div>
  </div>
 </section>;
}
function ModelosMobile() {
 const [selected,setSelected]=useState(0);
 return <section aria-label="Modelos de medias" className="relative overflow-hidden bg-[#ECEBE5] px-4 py-14 text-[#0F3D47] md:hidden">
  <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-4 select-none text-[125px] font-black leading-none tracking-[-.1em] text-[#0F3D47]/[.035]">05</div>
  <p className="relative flex items-center gap-2 text-[11px] font-black uppercase tracking-[.2em] text-[#0F3D47]/70"><span className="h-[2px] w-8 bg-[#C9A66B]"/>Nuestros modelos</p>
  <h2 className="relative mt-3 text-[clamp(40px,11vw,60px)] font-black leading-[.9] tracking-[-.075em]">Una altura.<br/><span className="text-[#779196]">Tu estilo.</span></h2>
  <p className="mt-3 text-sm leading-relaxed">Toca un modelo para conocer sus características.</p>
  <div className="mt-6 grid grid-cols-[minmax(118px,.8fr)_minmax(0,1.2fr)] items-center gap-3">
   <nav aria-label="Selecciona el modelo" className="relative pl-5">
    <div aria-hidden="true" className="absolute bottom-5 left-[6px] top-5 w-[2px] bg-[#0F3D47]/20"/>
    <div aria-hidden="true" className="absolute left-[6px] top-5 w-[2px] bg-[#C9A66B] transition-[height] duration-300" style={{height:`calc((100% - 40px) * ${selected/(models.length-1)})`}}/>
    {models.map(([name],i)=><button key={name} type="button" onClick={()=>setSelected(i)} aria-pressed={selected===i} className="relative flex min-h-[58px] w-full items-center py-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D47]">
     <span aria-hidden="true" className={`absolute -left-[20px] h-[14px] w-[14px] rounded-full border-2 transition-colors ${selected===i?'border-[#C9A66B] bg-[#C9A66B] shadow-[0_0_0_4px_#C9A66B44]':'border-[#0F3D47] bg-[#F4F8FA]'}`}/>
     <span className={`rounded-full px-2.5 py-2 text-[11px] font-bold leading-tight transition-colors ${selected===i?'bg-[#C9A66B] text-[#0F3D47]':'text-[#0F3D47]/75'}`}>{name}</span>
    </button>)}
   </nav>
   <div className="relative aspect-[3/4] min-h-[280px] overflow-hidden rounded-[1.75rem] border-[5px] border-white/80 bg-[#E7EEF0] shadow-[0_22px_55px_rgba(15,61,71,.20)]">
    {models.map(([name],i)=><img key={name} src={modelImages[i]} alt={name+' de color entero'} loading={i===0?'eager':'lazy'} aria-hidden={selected!==i} className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-300 motion-reduce:transition-none ${selected===i?'opacity-100':'pointer-events-none opacity-0'}`}/>)}
   </div>
  </div>
  <div className="relative mt-5 rounded-2xl border border-[#0F3D47]/10 bg-[#F4F8FA]/75 p-5 shadow-sm" aria-live="polite" aria-atomic="true">
   <p className="text-[11px] font-black uppercase tracking-[.17em] text-[#B48C4F]">MODELO {String(selected+1).padStart(2,'0')}</p>
   <h3 className="mt-1 text-3xl font-black tracking-[-.05em]">{models[selected][0]}</h3>
   <p className="mt-2 text-sm leading-relaxed">{models[selected][1]}</p>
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
 <section ref={section} aria-label="Modelos de medias con desplazamiento" className="relative hidden bg-[#ECEBE5] md:block md:h-[410vh] md:min-h-[2300px]">
  <div className="sticky top-[82px] flex h-[calc(100svh-82px)] min-h-[460px] items-center overflow-hidden" style={{backgroundImage:"radial-gradient(ellipse at 68% 45%, rgba(201,166,107,.16), transparent 52%), linear-gradient(125deg,#ECEBE5,#F4F8FA)"}}>
   <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 text-[clamp(170px,25vw,400px)] font-black leading-none tracking-[-.1em] text-[#0F3D47]/[.035]">MODELOS</div>
   <div className="mx-auto grid h-full w-full max-w-[1380px] grid-cols-[minmax(110px,.85fr)_minmax(0,1.7fr)] items-center gap-3 px-4 py-6 md:grid-cols-[minmax(220px,.85fr)_minmax(270px,1.2fr)_minmax(240px,.9fr)] md:gap-9 md:px-10">
    <div className="self-center">
     <p className="mb-3 flex items-center gap-2 text-[10px] font-black uppercase tracking-[.21em] text-[#0F3D47]/70 md:text-xs"><span className="h-[2px] w-7 bg-[#C9A66B]"/>Nuestros modelos</p>
     <h2 className="text-[clamp(30px,4vw,60px)] font-black leading-[.91] tracking-[-.07em]">Una altura.<br/><span className="text-[#779196]">Tu estilo.</span></h2>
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
    <div className="relative col-start-2 flex min-h-0 h-[min(44svh,400px)] items-center justify-center overflow-hidden rounded-[2rem] border-[8px] border-white/80 bg-[#F4F8FA] shadow-[0_28px_75px_rgba(15,61,71,.22)] md:col-start-2 md:h-[min(75svh,700px)]">
      {models.map(([name],i)=>(
       <img key={name} src={modelImages[i]} alt={name+' de color entero'} loading={i===0?'eager':'lazy'} className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-500 motion-reduce:transition-none ${active===i?'scale-[1.16] opacity-100':'pointer-events-none scale-[1.12] opacity-0'}`} aria-hidden={active!==i}/>
      ))}
    </div>
    <div className="relative col-span-2 self-center md:col-span-1 md:col-start-3 md:rounded-3xl md:border md:border-white/80 md:bg-[#F4F8FA]/70 md:p-6 md:shadow-[0_16px_50px_rgba(15,61,71,.08)] md:backdrop-blur-md">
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
 <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8 md:py-6"><a href="#inicio" className="flex items-center gap-3 font-black text-lg"><img src="/logo-cadi.png" alt="" className="h-10 w-10 object-contain"/>Cadi Textil</a><nav aria-label="Navegación principal" className="hidden items-center gap-7 text-sm font-semibold md:flex">{links.map(([href,label])=><a key={href} href={href} className="relative py-2 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#C9A66B] after:transition-[width] after:duration-300 hover:text-[#C9A66B] hover:after:w-full focus-visible:after:w-full">{label}</a>)}</nav><a href="#cotizacion" className={`${button} hidden md:inline-flex`}>Cotizar pedido</a><button type="button" aria-expanded={menu} aria-label={menu?'Cerrar menú':'Abrir menú'} onClick={()=>setMenu(!menu)} className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-current/35 md:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6">{menu?<path d="M6 6l12 12M18 6L6 18"/>:<path d="M4 6h16M4 12h16M4 18h16"/>}</svg></button></div>
 {menu&&<nav className="grid gap-4 border-t border-[#F4F8FA]/15 bg-[#0F3D47]/95 px-5 py-4 text-[#F4F8FA] shadow-lg backdrop-blur-md md:hidden">{links.map(([href,label])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}</nav>}
 </header>
 <main id="inicio" className="-mt-[64px] scroll-mt-24 md:-mt-[88px]">
 <section className="relative isolate overflow-hidden bg-[#F4F8FA] text-[#0F3D47]" style={{backgroundImage:'radial-gradient(ellipse at 77% 12%, rgba(255,255,255,.98), transparent 42%), radial-gradient(ellipse at 12% 80%, rgba(191,214,219,.46), transparent 48%), linear-gradient(150deg, #F4F8FA 10%, #E8F1F4 65%, #F4F8FA 100%)'}}>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={{opacity:.58,backgroundImage:'radial-gradient(circle, rgba(15,61,71,.18) 1px, transparent 2px),radial-gradient(circle, rgba(255,255,255,.96) 2px, transparent 3px),radial-gradient(circle, rgba(15,61,71,.10) 1px, transparent 2px)',backgroundSize:'118px 130px, 173px 193px, 229px 211px',backgroundPosition:'19px 28px, 45px 75px, 118px 12px'}}/>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
  {[[8,24,22],[86,16,28],[91,72,20],[7,83,26],[63,90,16]].map(([x,y,size],i)=><svg key={i} className="absolute text-[#0F3D47]" style={{left:x+'%',top:y+'%',width:size,height:size,opacity:.10}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07M9 5l3 3 3-3M9 19l3-3 3 3M5 9l3 3-3 3M19 9l-3 3 3 3"/></svg>)}
 </div>
 <div aria-hidden="true" className="pointer-events-none absolute -right-[16%] top-[17%] z-0 h-[420px] w-[420px] rounded-full border-[45px] border-[#C9A66B]/10 blur-[2px] md:right-[1%] md:h-[700px] md:w-[700px] md:border-[65px]"/>
 <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-[86px] sm:pt-[96px] md:min-h-[808px] md:px-12 md:pb-16 md:pt-[95px]">
 <p className="relative z-20 inline-flex items-center gap-2 rounded-full border border-[#0F3D47]/15 bg-white/70 px-3 py-2 text-[10px] font-black uppercase tracking-[.11em] text-[#0F3D47] shadow-[0_4px_22px_rgba(15,61,71,.06)] backdrop-blur-sm sm:text-xs sm:tracking-[.2em]">CADI / Edición navideña 2026</p>
 <motion.div aria-hidden="true" initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="pointer-events-none absolute inset-x-0 top-[120px] sm:top-[131px] md:top-[78px] text-center font-black leading-none tracking-[-.075em] text-[#0F3D47]" style={{fontSize:'clamp(62px, 20vw, 280px)'}}>NAVIDAD</motion.div>
 <motion.div initial={{y:18}} animate={{y:0}} transition={{duration:.9}} className="relative z-10 mx-auto mt-8 h-[290px] w-full sm:h-[380px] md:absolute md:right-[80px] md:top-[12%] md:mt-0 md:h-[80%] md:w-[60%]">
 <img src="/navidad-portada.png" alt="Medias de la colección navideña CADI" className="h-full w-full object-contain object-center md:object-right" style={{opacity:1,maskImage:'none',WebkitMaskImage:'none'}}/>
 </motion.div>
 <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.2}} className="relative z-20 max-w-[470px] md:mt-[245px] md:w-[40%]">
 <div className="mb-3 flex items-center gap-2"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#C9A66B] shadow-[0_0_0_5px_#C9A66B33]"/><p className="text-[11px] font-black uppercase tracking-[.17em] text-[#0F3D47]">6 diseños disponibles · Solo diciembre</p></div>
   <h1 className="mt-2 max-w-[12ch] text-[clamp(40px,5vw,70px)] font-black leading-[.94] tracking-[-.065em]">¡Una oferta de locura!</h1>
 <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3 md:max-w-[390px]">
 <div className="rounded-2xl border border-white/70 bg-white/65 px-4 py-3 shadow-[0_12px_30px_rgba(15,61,71,.10)] backdrop-blur-xl sm:px-5 sm:py-3"><p className="text-sm">1 par</p><p className="text-2xl font-black sm:text-3xl">S/ 15.00</p></div>
 <div className="rounded-2xl border border-white/70 bg-white/65 px-4 py-3 shadow-[0_12px_30px_rgba(15,61,71,.10)] backdrop-blur-xl sm:px-5 sm:py-3"><p className="text-sm">3 pares</p><p className="text-2xl font-black sm:text-3xl">S/ 25.00</p></div>
 <div className="col-span-2 rounded-2xl border border-[#C9A66B]/80 bg-[#C9A66B]/75 px-4 py-3 text-[#0F3D47] shadow-[0_14px_40px_rgba(15,61,71,.13)] backdrop-blur-md sm:px-5 sm:py-4"><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-black uppercase tracking-wider">1 docena</p><p className="text-xs font-bold">AHORRA 25%</p></div><div className="mt-1 flex flex-wrap items-baseline gap-x-4"><p className="text-4xl font-black tracking-tight sm:text-5xl">S/ 45.00</p><p className="text-sm line-through">S/ 60.00</p></div></div>
 </div>
 <p className="mt-4 text-sm font-semibold">Lima: desde 1 par · Provincias: desde 1 docena.</p>
 <a href={`https://wa.me/${phone}?text=${encodeURIComponent('Hola, quiero conocer los 6 diseños de medias navideñas y realizar un pedido.')}`} target="_blank" rel="noopener noreferrer" className={`${button} mt-4 w-full sm:w-auto`}>Pedir por WhatsApp ↗</a>
 <p className="mt-3 text-xs leading-relaxed">Válido hasta el 31 de diciembre de 2026. Solo diseños navideños disponibles, no personalizables.</p>
 </motion.div>
 </div></section>
 <FabricationCarousel/>
 <div id="modelos" className="scroll-mt-[82px]"><ModelosMobile/><ModelosScroll/></div>
 <GrosoresSection/>
 <section id="cotizacion" className="relative isolate scroll-mt-24 overflow-hidden bg-[#0F3D47] text-[#F4F8FA]" style={{backgroundImage:'radial-gradient(ellipse at 8% 12%, rgba(201,166,107,.17), transparent 44%),radial-gradient(ellipse at 85% 86%, rgba(110,168,177,.18), transparent 45%),linear-gradient(125deg,#0F3D47,#092B34)'}}>
  <div aria-hidden="true" className="pointer-events-none absolute right-[-2%] top-2 select-none text-[clamp(120px,20vw,330px)] font-black leading-none tracking-[-.09em] text-white/[.045]">COTIZA</div>
  <div className="relative mx-auto grid max-w-6xl gap-9 px-5 py-16 md:grid-cols-[.85fr_1.15fr] md:items-center md:gap-14 md:px-8 md:py-24">
   <div className="relative">
    <p className="mb-4 flex items-center gap-3 text-xs font-black uppercase tracking-[.22em] text-[#C9A66B] md:mb-5"><span aria-hidden="true" className="h-[2px] w-8 bg-[#C9A66B]"/>FABRICAMOS PARA TU MARCA</p>
    <h2 className="text-[clamp(48px,6vw,86px)] font-black leading-[.92] tracking-[-.075em]">Hagamos<br/><span className="text-[#C9A66B]">tu idea real.</span></h2>
    <p className="mt-6 max-w-sm text-base leading-relaxed text-[#DCE9EB] md:mt-7">Elige tu modelo y una cantidad aproximada. Te atenderemos directamente por WhatsApp.</p>
    <div className="mt-5 hidden h-[3px] w-16 rounded-full bg-[#C9A66B] md:mt-8 md:block"/>
    <div className="mt-4 hidden gap-2 text-sm text-[#DCE9EB] md:mt-7 md:grid md:gap-3">
     <a href={`https://wa.me/${phone}`} className="font-bold text-[#C9A66B] hover:underline">+51 930 967 608</a>
     <a href="mailto:ventas@caditextil.com" className="hover:underline">ventas@caditextil.com</a>
     <span>Perú</span>
    </div>
   </div>
   <form onSubmit={submit} className="relative grid gap-5 rounded-[2rem] border border-white/80 bg-[#F4F8FA] p-5 text-[#0F3D47] shadow-[0_32px_85px_rgba(0,0,0,.28)] sm:grid-cols-2 sm:p-8 md:rotate-[.35deg]">
    <div aria-hidden="true" className="absolute inset-x-8 top-0 h-[5px] rounded-b-full bg-[#C9A66B]"/>
    <div className="sm:col-span-2">
     <p className="text-[11px] font-black uppercase tracking-[.18em] text-[#0F3D47]/65">SOLICITUD DE COTIZACIÓN</p>
     <h3 className="mt-2 text-2xl font-black tracking-[-.04em] md:text-3xl">Cuéntanos qué necesitas</h3>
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
   <div className="mt-1 grid gap-2 px-1 text-sm text-[#DCE9EB] md:hidden">
     <a href={`https://wa.me/${phone}`} className="font-bold text-[#C9A66B] hover:underline">+51 930 967 608</a>
     <a href="mailto:ventas@caditextil.com" className="hover:underline">ventas@caditextil.com</a>
     <span>Perú</span>
    </div>
  </div>
 </section>
 </main>
 <footer className="relative isolate overflow-hidden border-t-[8px] border-[#C9A66B] bg-[#F4F8FA] text-[#0F3D47]" style={{backgroundImage:'radial-gradient(ellipse at 86% 15%, rgba(255,255,255,.85), transparent 48%),radial-gradient(ellipse at 6% 90%, rgba(15,61,71,.045), transparent 40%),linear-gradient(125deg,#F4F8FA,#F4F8FA)'}}>
 <div aria-hidden="true" className="pointer-events-none absolute -right-10 top-2 select-none text-[clamp(150px,27vw,440px)] font-black leading-none tracking-[-.09em] text-[#0F3D47]/[.055]">CADI</div>
 <div className="relative mx-auto max-w-6xl px-5 pb-7 pt-16 md:px-8 md:pb-9 md:pt-24">
  <div className="grid gap-7 md:grid-cols-[1.3fr_.7fr] md:items-end md:gap-10">
   <div>
    <p className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[.24em] text-[#0F3D47]/70"><span aria-hidden="true" className="h-[2px] w-8 bg-[#0F3D47]"/>CADI TEXTIL / FABRICACIÓN PERUANA</p>
    <h2 className="mt-5 max-w-2xl text-[clamp(44px,6vw,82px)] font-black leading-[.91] tracking-[-.075em]">Tu próxima idea, <span className="text-[#718B90]">la fabricamos.</span></h2>
    <p className="mt-4 max-w-lg text-sm leading-relaxed md:text-base">Medias de algodón peinado y deportivas para marcas, tiendas y emprendedores.</p>
   </div>
   <div className="flex flex-col gap-3 md:items-end">
    <p className="text-xs font-bold uppercase tracking-[.16em] text-[#0F3D47]/70">¿Tienes un proyecto en mente?</p>
    <a href={`https://wa.me/${phone}?text=${encodeURIComponent('Hola, quiero cotizar la fabricación de medias con Cadi Textil.')}`} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#0F3D47] px-7 py-4 text-center text-base font-bold text-[#F4F8FA] shadow-[0_14px_28px_rgba(15,61,71,.24)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_rgba(15,61,71,.30)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto">Hablemos por WhatsApp <span aria-hidden="true">↗</span></a>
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
