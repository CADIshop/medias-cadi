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
   <div ref={track} onMouseEnter={()=>{if(window.matchMedia('(hover: hover) and (pointer: fine)').matches)paused.current=true;}} onMouseLeave={()=>{paused.current=false;}} tabIndex={0} role="region" aria-label="Carrusel infinito de tipos de fabricación" className="relative mx-auto flex max-w-[1440px] gap-4 overflow-x-auto px-5 pb-10 pt-12 md:gap-5 md:px-8 md:pb-14 md:pt-14" style={{scrollbarWidth:'none',maskImage:'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',WebkitMaskImage:'linear-gradient(to right, transparent, black 4%, black 96%, transparent)'}}>
     {[...types,...types,...types,...types].map(([title,file],i)=><article key={`${file}-${i}`} aria-hidden={i>=4?true:undefined} className="group relative isolate aspect-[3/4] w-[72%] shrink-0 overflow-hidden rounded-[1.5rem] border border-white/20 bg-[#EAF2F4] shadow-[0_20px_50px_rgba(0,0,0,.22)] transition-[transform,box-shadow] duration-500 ease-out motion-safe:hover:-translate-y-2 motion-safe:hover:shadow-[0_32px_65px_rgba(0,0,0,.35)] sm:w-[43%] md:w-[29%] lg:w-[27%]">
       <img src={`/${file}`} alt={title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" onError={e=>{e.currentTarget.style.visibility='hidden';}}/>
       <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09272F]/95 via-[#09272F]/10 to-transparent"/>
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
 return <section id="grosores" aria-labelledby="grosores-titulo" className="relative isolate overflow-hidden bg-[#F4F8FA] px-5 py-16 text-[#0F3D47] md:px-8 md:py-24">
  <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:'radial-gradient(ellipse at 8% 8%, rgba(255,255,255,.80), transparent 40%),radial-gradient(ellipse at 94% 86%, rgba(15,61,71,.045), transparent 45%)'}}/>
  <div className="relative mx-auto max-w-6xl">
   <div className="max-w-3xl">
    <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[.21em] text-[#0F3D47]/70"><span aria-hidden="true" className="h-[2px] w-8 bg-[#C9A66B]"/>EL DETALLE QUE HACE LA DIFERENCIA</p>
    <h2 id="grosores-titulo" className="mt-3 text-[clamp(36px,6vw,72px)] font-black leading-[.97] tracking-[-.065em]">La comodidad <span className="text-[#8D9E9E]">se siente.</span></h2>
    <p className="mt-4 max-w-xl text-sm leading-relaxed md:text-base">Dos acabados para distintas necesidades de comodidad.</p>
   </div>
   <div className="mt-8 grid gap-4 md:mt-11 md:grid-cols-2 md:gap-6">
    {options.map((o,i)=><motion.article key={o.title} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.55,delay:i*.12}} className="group relative overflow-hidden rounded-[1.75rem] bg-[#F4F8FA] shadow-[0_22px_55px_rgba(15,61,71,.11)] transition-[transform,box-shadow] duration-500 motion-safe:hover:-translate-y-1.5 motion-safe:hover:shadow-[0_30px_65px_rgba(15,61,71,.20)]">
     <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E8F0F2] md:aspect-auto md:h-[340px]">
      <motion.img src={o.image} alt={o.cushioned?'Fotografía de media con planta afelpada y detalle de su tejido interior':'Fotografía de media de tejido liso y delgado'} loading="lazy" decoding="async" className={`absolute inset-0 block h-full w-full object-cover object-center transition-transform duration-700 ${o.cushioned?"origin-center":"motion-safe:group-hover:scale-[1.035]"}`} initial={{scale:o.cushioned?1.16:1.035,opacity:.75}} whileInView={{scale:o.cushioned?1.12:1.01,opacity:1}} viewport={{once:true}} transition={{duration:.75}}/>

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
function ModelosSelector() {
 const [selected,setSelected]=useState(0);
 return <section aria-label="Modelos de medias" className="relative overflow-hidden bg-[#ECEBE5] px-4 py-14 text-[#0F3D47] md:px-8 md:py-20">
  <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-4 select-none text-[125px] font-black leading-none tracking-[-.1em] text-[#0F3D47]/[.035] md:text-[280px]">05</div>
  <div className="relative mx-auto max-w-[1380px] md:grid md:grid-cols-[minmax(190px,.85fr)_minmax(300px,1.2fr)_minmax(230px,.9fr)] md:items-center md:gap-8 lg:gap-12">
   <div className="md:self-center">
    <p className="relative flex items-center gap-2 text-[11px] font-black uppercase tracking-[.2em] text-[#0F3D47]/70"><span className="h-[2px] w-8 bg-[#C9A66B]"/>Nuestros modelos</p>
    <h2 className="relative mt-3 text-[clamp(40px,5vw,68px)] font-black leading-[.9] tracking-[-.075em]">Una altura.<br/><span className="text-[#779196]">Tu estilo.</span></h2>
    <p className="mt-3 text-sm leading-relaxed">Toca un modelo para conocer sus características.</p>
    <nav aria-label="Selecciona el modelo" className="relative mt-6 hidden pl-5 md:block">
     <div aria-hidden="true" className="absolute bottom-5 left-[6px] top-5 w-[2px] bg-[#0F3D47]/20"/>
     <div aria-hidden="true" className="absolute left-[6px] top-5 w-[2px] bg-[#C9A66B] transition-[height] duration-300" style={{height:`calc((100% - 40px) * ${selected/(models.length-1)})`}}/>
     {models.map(([name],i)=><button key={name} type="button" onClick={()=>setSelected(i)} aria-pressed={selected===i} className="relative flex min-h-[68px] w-full items-center py-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D47]">
      <span aria-hidden="true" className={`absolute -left-[20px] h-[14px] w-[14px] rounded-full border-2 transition-colors ${selected===i?'border-[#C9A66B] bg-[#C9A66B] shadow-[0_0_0_4px_#C9A66B44]':'border-[#0F3D47] bg-[#F4F8FA]'}`}/>
      <span className={`rounded-full px-3 py-2 text-sm font-bold leading-tight transition-colors ${selected===i?'bg-[#C9A66B] text-[#0F3D47]':'text-[#0F3D47]/75 hover:text-[#0F3D47]'}`}>{name}</span>
     </button>)}
    </nav>
   </div>
   <div className="mt-6 grid grid-cols-[minmax(118px,.8fr)_minmax(0,1.2fr)] items-center gap-3 md:mt-0 md:block">
    <nav aria-label="Selecciona el modelo en móvil" className="relative pl-5 md:hidden">
     <div aria-hidden="true" className="absolute bottom-5 left-[6px] top-5 w-[2px] bg-[#0F3D47]/20"/>
     <div aria-hidden="true" className="absolute left-[6px] top-5 w-[2px] bg-[#C9A66B] transition-[height] duration-300" style={{height:`calc((100% - 40px) * ${selected/(models.length-1)})`}}/>
     {models.map(([name],i)=><button key={name} type="button" onClick={()=>setSelected(i)} aria-pressed={selected===i} className="relative flex min-h-[58px] w-full items-center py-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D47]">
      <span aria-hidden="true" className={`absolute -left-[20px] h-[14px] w-[14px] rounded-full border-2 transition-colors ${selected===i?'border-[#C9A66B] bg-[#C9A66B] shadow-[0_0_0_4px_#C9A66B44]':'border-[#0F3D47] bg-[#F4F8FA]'}`}/>
      <span className={`rounded-full px-2.5 py-2 text-[11px] font-bold leading-tight transition-colors ${selected===i?'bg-[#C9A66B] text-[#0F3D47]':'text-[#0F3D47]/75'}`}>{name}</span>
     </button>)}
    </nav>
    <div className="relative aspect-[3/4] min-h-[280px] overflow-hidden rounded-[1.75rem] border-[5px] border-white/80 bg-[#E7EEF0] shadow-[0_22px_55px_rgba(15,61,71,.20)] md:aspect-[4/5] md:max-h-[640px] md:border-[8px]">
     {models.map(([name],i)=><img key={name} src={modelImages[i]} alt={name+' de color entero'} loading={i===0?'eager':'lazy'} aria-hidden={selected!==i} className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 motion-reduce:transition-none ${selected===i?'opacity-100':'pointer-events-none opacity-0'}`}/>)}
    </div>
   </div>
   <div className="relative mt-5 rounded-2xl border border-[#0F3D47]/10 bg-[#F4F8FA]/75 p-5 shadow-sm md:mt-0 md:rounded-3xl md:border-white/80 md:p-6 md:shadow-[0_16px_50px_rgba(15,61,71,.08)]" aria-live="polite" aria-atomic="true">
    <h3 className="mt-1 text-3xl font-black tracking-[-.05em] md:text-[clamp(32px,3.4vw,56px)] md:leading-[1.02]">{models[selected][0]}</h3>
    <p className="mt-2 text-sm leading-relaxed md:mt-5 md:text-lg">{models[selected][1]}</p>
   </div>
  </div>
 </section>;
}
export default function CadiTextil(){
 const [showFloatingWhatsApp,setShowFloatingWhatsApp]=useState(false);
 useEffect(()=>{
  const timeout=window.setTimeout(()=>setShowFloatingWhatsApp(true),5000);
  return ()=>window.clearTimeout(timeout);
 },[]);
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
 <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8 md:py-6"><a href="#inicio" className="flex items-center gap-3 font-black text-lg"><img src="/logo-cadi.png" alt="" className="h-10 w-10 object-contain"/>Cadi Textil</a><nav aria-label="Navegación principal" className="hidden items-center gap-7 text-sm font-semibold md:flex">{links.map(([href,label])=><a key={href} href={href} className="relative py-2 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#C9A66B] after:transition-[width] after:duration-300 hover:text-[#C9A66B] hover:after:w-full focus-visible:after:w-full">{label}</a>)}</nav><a href={`https://wa.me/${phone}?text=${encodeURIComponent("Hola, quisiera información sobre las medias de Cadi Textil.")}`} target="_blank" rel="noopener noreferrer" className="hidden items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-bold text-[#073C28] shadow-[0_7px_20px_rgba(0,0,0,.14)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#20BC59] hover:shadow-[0_12px_24px_rgba(0,0,0,.20)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:inline-flex"><svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11.7 11.7 0 0 0 12.1 0C5.5 0 .2 5.2.2 11.7c0 2.1.6 4.2 1.7 6L0 24l6.5-1.7a12.1 12.1 0 0 0 5.6 1.4c6.6 0 11.9-5.2 11.9-11.7 0-3.1-1.2-6.1-3.5-8.5ZM12.1 21.7a10 10 0 0 1-5.1-1.4l-.4-.2-3.8 1 1-3.6-.3-.4a10 10 0 1 1 8.6 4.6Zm5.5-7.5c-.3-.1-1.8-.9-2.1-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5a9 9 0 0 1-1.6-2c-.2-.4 0-.6.2-.8l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.3 3.3 1.4 3.5c.2.2 2.5 3.9 6 5.3.8.3 1.4.5 1.9.6.8.1 1.6.1 2.2-.1.7-.2 1.8-.8 2.1-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4Z"/></svg>WhatsApp</a><button type="button" aria-expanded={menu} aria-label={menu?'Cerrar menú':'Abrir menú'} onClick={()=>setMenu(!menu)} className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-current/35 md:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6">{menu?<path d="M6 6l12 12M18 6L6 18"/>:<path d="M4 6h16M4 12h16M4 18h16"/>}</svg></button></div>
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
   <h1 className="mt-2 max-w-[12ch] text-[clamp(40px,5vw,70px)] font-black leading-[.94] tracking-[-.065em]">¡Navidad en cada paso!</h1>

 <p className="mt-4 text-sm font-semibold">Lima: desde 1 par · Provincias: desde 1 docena.</p>
 <a href={`https://wa.me/${phone}?text=${encodeURIComponent('Hola, quiero conocer los 6 diseños de medias navideñas y realizar un pedido.')}`} target="_blank" rel="noopener noreferrer" className={`${button} mt-4 w-full sm:w-auto`}>Pedir por WhatsApp ↗</a>
 <p className="mt-3 text-xs leading-relaxed">Válido hasta el 31 de diciembre de 2026. Solo diseños navideños disponibles, no personalizables.</p>
 </motion.div>
 </div></section>
 <FabricationCarousel/>
 <div id="modelos" className="scroll-mt-[82px]"><ModelosSelector/></div>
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
 {showFloatingWhatsApp&&<a href={`https://wa.me/${phone}?text=${encodeURIComponent("Hola, quisiera información sobre las medias de Cadi Textil.")}`} target="_blank" rel="noopener noreferrer" aria-label="Consultar por WhatsApp" title="Consultar por WhatsApp" className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-50 inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-white shadow-[0_10px_32px_rgba(0,0,0,.26)] transition-[transform,box-shadow] duration-200 hover:scale-105 hover:shadow-[0_14px_38px_rgba(0,0,0,.32)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D47] md:hidden"><svg aria-hidden="true" className="h-9 w-9" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11.7 11.7 0 0 0 12.1 0C5.5 0 .2 5.2.2 11.7c0 2.1.6 4.2 1.7 6L0 24l6.5-1.7a12.1 12.1 0 0 0 5.6 1.4c6.6 0 11.9-5.2 11.9-11.7 0-3.1-1.2-6.1-3.5-8.5ZM12.1 21.7a10 10 0 0 1-5.1-1.4l-.4-.2-3.8 1 1-3.6-.3-.4a10 10 0 1 1 8.6 4.6Zm5.5-7.5c-.3-.1-1.8-.9-2.1-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5a9 9 0 0 1-1.6-2c-.2-.4 0-.6.2-.8l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.3 3.3 1.4 3.5c.2.2 2.5 3.9 6 5.3.8.3 1.4.5 1.9.6.8.1 1.6.1 2.2-.1.7-.2 1.8-.8 2.1-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4Z"/></svg></a>}
 </div>;
}
createRoot(document.getElementById('root')).render(<CadiTextil/>);
