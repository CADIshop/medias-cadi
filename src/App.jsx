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
const types = [['Medias de color entero','tobilleras-1.jpg'],['Medias en tejido Jacquard','medias-3-4-2.jpg'],['Medias con bordado','medias-3-4-3.jpg'],['Medias con estampado DTF','medias-3-4-4.jpg']];
const links = [['#personalizacion','Personalización'],['#modelos','Modelos'],['#cotizacion','Cotización']];
const button = 'inline-flex items-center justify-center gap-2 rounded-sm bg-[#F59E7B] px-6 py-3 font-bold text-[#0F3D47] transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';
const field = 'w-full min-w-0 rounded-xl border border-[#0F3D47]/25 bg-[#F4F8FA] px-4 py-3 text-[#0F3D47] focus:outline focus:outline-2 focus:outline-[#0F3D47]';
function FabricationCarousel() {
 const track = useRef(null);
 const paused = useRef(false);
 const touching = useRef(false);
 const resumeAt = useRef(0);
 const [stopped, setStopped] = useState(false);
 const cycle = el => el.children[types.length].offsetLeft - el.children[0].offsetLeft;
 const normalize = el => {
   const width = cycle(el);
   if (!width) return;
   if (el.scrollLeft >= width * 2) el.scrollLeft -= width;
   else if (el.scrollLeft < width) el.scrollLeft += width;
 };
 useEffect(() => {
   const el = track.current;
   if (!el) return;
   const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
   el.scrollLeft = cycle(el);
   let frame, last = 0, position = el.scrollLeft;
   const tick = now => {
     const dt = last ? Math.min(now-last, 50) : 0;
     last = now;
     if (!stopped && !reduced.matches && !paused.current && !touching.current && now >= resumeAt.current) {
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
 }, [stopped]);
 const move = direction => {
   const el=track.current;
   if (!el) return;
   normalize(el);
   resumeAt.current=performance.now()+1000;
   el.scrollBy({left:direction*(el.children[1].offsetLeft-el.children[0].offsetLeft),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 };
 return <section id="personalizacion" className="scroll-mt-24 overflow-hidden py-10 md:py-14">
   <div className="px-5 text-center">
     <p className="text-xs font-bold uppercase tracking-[.2em]">Tu diseño. Nuestra fabricación.</p>
     <h2 className="mt-2 text-4xl font-black uppercase tracking-[-.05em] md:text-5xl">Tipos de fabricación</h2>
     <div className="mt-5 flex justify-center gap-2">
       {[-1,1].map(direction => <button key={direction} type="button" aria-label={direction < 0 ? 'Anterior' : 'Siguiente'} onClick={()=>move(direction)} className="flex h-11 w-11 items-center justify-center rounded-md border border-[#0F3D47]/25 text-xl transition hover:bg-[#F59E7B] focus-visible:outline focus-visible:outline-2">{direction < 0 ? '‹' : '›'}</button>)}
       <button type="button" onClick={()=>setStopped(v=>!v)} aria-label={stopped?'Reproducir carrusel':'Pausar carrusel'} className="h-11 rounded-md border border-[#0F3D47]/25 px-3 text-sm font-bold hover:bg-[#F59E7B]">{stopped?'▶':'Ⅱ'}</button>
     </div>
   </div>
   <div ref={track} onMouseEnter={()=>{paused.current=true;}} onMouseLeave={()=>{paused.current=false;}} onTouchStart={()=>{touching.current=true;}} onTouchEnd={()=>{touching.current=false;resumeAt.current=performance.now()+1500;}} onTouchCancel={()=>{touching.current=false;}}  tabIndex={0} role="region" aria-label="Carrusel de tipos de fabricación" className="mx-auto mt-7 flex max-w-[1440px] relative gap-4 overflow-x-auto px-5 pb-3 md:px-8" style={{scrollbarWidth:'none',maskImage:'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',WebkitMaskImage:'linear-gradient(to right, transparent, black 5%, black 95%, transparent)'}}>
     {[...types,...types,...types,...types].map(([title,file],i)=><article key={`${file}-${i}`} aria-hidden={i>=4?true:undefined} className="group relative isolate aspect-[3/4] w-[76%] shrink-0 overflow-hidden rounded-lg bg-[#0F3D47] sm:w-[44%] md:w-[29%] lg:w-[27%]">
       <img src={`/${file}`} alt={title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" onError={e=>{e.currentTarget.style.visibility='hidden';}}/>
       <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F3D47] via-[#0F3D47]/10 to-transparent"/>
       <span className="absolute left-4 top-4 rounded-sm bg-[#0F3D47]/80 px-2 py-1 text-xs font-bold text-[#F4F8FA]">0{(i%types.length)+1} / IMAGEN REFERENCIAL</span>
       <div className="absolute inset-x-0 bottom-0 p-5 text-[#F4F8FA]"><h3 className="text-xl font-black uppercase leading-tight md:text-2xl">{title}</h3></div>
     </article>)}
   </div>
 </section>;
}
export default function CadiTextil(){
 const [menu,setMenu]=useState(false);
 const [open,setOpen]=useState(null);
 const [data,setData]=useState({nombre:'',cliente:'Emprendedor',modelo:'Taloneras',cantidad:'',unidad:'pares',personalizacion:'',variante:''});
 const update=e=>setData(p=>({...p,[e.target.name]:e.target.value}));
 const submit=e=>{e.preventDefault();const message=['Hola, quiero cotizar un pedido de medias.','Nombre: '+data.nombre,'Tipo de cliente: '+data.cliente,'Modelo: '+data.modelo,...(data.modelo==='Futsaleras / Largas'&&data.variante?['Variante: '+data.variante]:[]),'Cantidad estimada: '+data.cantidad+' '+data.unidad,'Personalización: '+(data.personalizacion||'Sin personalización')].join('\n');window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');};
 return <div className="min-h-screen bg-[#F4F8FA] text-[#0F3D47] antialiased selection:bg-[#F59E7B]">
 <header className="sticky top-0 z-40 border-b border-[#0F3D47]/15 bg-[#F4F8FA]">
 <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8"><a href="#inicio" className="flex items-center gap-3 font-black text-lg"><img src="/logo-cadi.png" alt="" className="h-10 w-10 object-contain"/>CADI Textil</a><nav aria-label="Navegación principal" className="hidden items-center gap-7 text-sm font-semibold md:flex">{links.map(([href,label])=><a key={href} href={href} className="hover:underline">{label}</a>)}</nav><a href="#cotizacion" className={`${button} hidden md:inline-flex`}>Cotizar pedido</a><button type="button" aria-expanded={menu} aria-label="Menú" onClick={()=>setMenu(!menu)} className="rounded-lg border border-[#0F3D47]/25 px-3 py-2 md:hidden">{menu?'Cerrar':'Menú'}</button></div>
 {menu&&<nav className="grid gap-4 border-t border-[#0F3D47]/15 px-5 py-4 md:hidden">{links.map(([href,label])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}</nav>}
 </header>
 <main id="inicio" className="scroll-mt-24">
 <section className="relative isolate overflow-hidden bg-[#0F3D47] text-[#F4F8FA]">
 <div className="relative mx-auto max-w-[1440px] px-5 pb-8 pt-7 md:min-h-[720px] md:px-12 md:pt-10">
 <p className="relative z-20 text-xs font-bold uppercase tracking-[.24em] text-[#F59E7B]">CADI / Edición navideña 2026</p>
 <motion.div aria-hidden="true" initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="pointer-events-none absolute inset-x-0 top-14 text-center font-black leading-none tracking-[-.075em] text-[#F4F8FA]" style={{fontSize:'clamp(62px, 20vw, 280px)'}}>NAVIDAD</motion.div>
 <motion.div initial={{y:18}} animate={{y:0}} transition={{duration:.9}} className="relative z-10 mx-auto mt-8 h-[290px] w-full sm:h-[380px] md:absolute md:right-[80px] md:top-[12%] md:mt-0 md:h-[80%] md:w-[60%]">
 <img src="/navidad-portada.png" alt="Medias de la colección navideña CADI" className="h-full w-full object-contain object-center md:object-right" style={{opacity:1,maskImage:'none',WebkitMaskImage:'none'}}/>
 </motion.div>
 <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.2}} className="relative z-20 max-w-[470px] md:mt-[220px] md:w-[40%]">
