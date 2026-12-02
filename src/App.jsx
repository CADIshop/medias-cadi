import React, { useState } from 'react';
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
const types = [['Medias de color entero','solid'],['Medias en tejido Jacquard','jacquard'],['Medias con bordado','embroidery'],['Medias con estampado DTF','dtf']];
const links = [['#personalizacion','Personalización'],['#modelos','Modelos'],['#cotizacion','Cotización']];
const button = 'inline-flex items-center justify-center gap-2 rounded-sm bg-[#F59E7B] px-6 py-3 font-bold text-[#0F3D47] transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';
const field = 'w-full min-w-0 rounded-xl border border-[#0F3D47]/25 bg-[#F4F8FA] px-4 py-3 text-[#0F3D47] focus:outline focus:outline-2 focus:outline-[#0F3D47]';
function Sock({kind}) {
 return <svg viewBox="0 0 120 120" className="mx-auto h-28 w-28" fill="none" aria-hidden="true"><path d="M48 12h42v62c0 10-5 17-15 22l-29 13c-13 6-25-2-25-13 0-7 4-12 11-16l16-10z" fill={kind==='solid'?'#0F3D47':'#F59E7B'} stroke="#0F3D47" strokeWidth="2.5" strokeLinejoin="round"/><path d="M49 24h40M49 29h40" stroke={kind==='solid'?'#F4F8FA':'#0F3D47'} strokeWidth="2"/>{kind==='jacquard'&&<path d="m49 39 10 9 10-9 10 9 10-9M49 55l10 9 10-9 10 9 10-9" stroke="#0F3D47" strokeWidth="4"/>}{kind==='embroidery'&&<path d="m69 39 4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1z" stroke="#0F3D47" strokeWidth="2" strokeDasharray="2 2"/>}{kind==='dtf'&&<path d="m74 36-16 20h11l-5 16 20-24H72z" fill="#0F3D47"/>}</svg>;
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
 <p className="text-xs font-bold uppercase tracking-[.2em] text-[#F59E7B]">6 diseños disponibles · Solo diciembre</p>
 <h1 className="mt-2 text-4xl font-black leading-none tracking-tight md:text-5xl">¡Una oferta de locura!</h1>
 <div className="mt-5 grid grid-cols-2 gap-3">
 <div className="border border-[#F4F8FA]/30 p-3"><p className="text-sm">1 par</p><p className="text-3xl font-black">S/ 15.00</p></div>
 <div className="border border-[#F4F8FA]/30 p-3"><p className="text-sm">3 pares</p><p className="text-3xl font-black">S/ 25.00</p></div>
 <div className="col-span-2 bg-[#F59E7B] p-4 text-[#0F3D47]"><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-black uppercase tracking-wider">1 docena</p><p className="text-xs font-bold">AHORRA 25%</p></div><div className="mt-1 flex flex-wrap items-baseline gap-x-4"><p className="text-5xl font-black tracking-tight">S/ 45.00</p><p className="text-sm line-through">S/ 60.00</p></div></div>
 </div>
 <p className="mt-4 text-sm font-semibold">Lima: desde 1 par · Provincias: desde 1 docena.</p>
 <a href={`https://wa.me/${phone}?text=${encodeURIComponent('Hola, quiero conocer los 6 diseños de medias navideñas y realizar un pedido.')}`} target="_blank" rel="noopener noreferrer" className={`${button} mt-4 w-full sm:w-auto`}>Pedir por WhatsApp ↗</a>
 <p className="mt-3 text-xs leading-relaxed">Válido hasta el 31 de diciembre de 2026. Solo diseños navideños disponibles, no personalizables.</p>
 </motion.div>
 </div></section>
 <section id="personalizacion" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-8 md:px-8 md:py-12"><h2 className="text-4xl font-black tracking-[-.05em] md:text-5xl">Tipos de fabricación</h2><div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">{types.map(([title,kind])=><div key={kind} className="group relative border border-[#0F3D47]/20 p-4 text-center transition hover:bg-[#F59E7B]/30"><div className="transition duration-500 group-hover:-translate-y-2 group-hover:scale-110"><Sock kind={kind}/></div><h3 className="mt-3 text-sm font-bold md:text-base">{title}</h3></div>)}</div></section>
 <section id="modelos" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-8 md:px-8 md:py-12"><div className="grid gap-5 md:grid-cols-[.75fr_1.25fr]"><div><h2 className="text-4xl font-black tracking-[-.05em] md:text-5xl">Modelos de medias</h2><p className="mt-2 text-sm">Encuentra la altura ideal para tu producto.</p></div><div className="overflow-hidden rounded-2xl border border-[#0F3D47]/20">{models.map(([name,description],i)=><div key={name} className="border-b border-[#0F3D47]/20 last:border-0"><button type="button" id={`model-button-${i}`} aria-expanded={open===i} aria-controls={`model-panel-${i}`} onClick={()=>setOpen(open===i?null:i)} className={`flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-bold ${open===i?'bg-[#F59E7B]/30':''}`}><span>{name}</span><span aria-hidden="true" className="text-xl">{open===i?'−':'+'}</span></button><div id={`model-panel-${i}`} role="region" aria-labelledby={`model-button-${i}`} hidden={open!==i} className="px-5 pb-4 pt-2 text-sm leading-relaxed">{description}</div></div>)}</div></div></section>
 <section id="cotizacion" className="scroll-mt-24 bg-[#0F3D47] text-[#F4F8FA]"><div className="mx-auto grid max-w-6xl gap-7 px-5 py-10 md:grid-cols-[.75fr_1.25fr] md:px-8 md:py-14"><div><h2 className="text-4xl font-black tracking-[-.05em] md:text-5xl md:text-4xl">Cotiza tu pedido.</h2><p className="mt-3 max-w-xs">Completa los datos y coordinamos tu producción por WhatsApp.</p><div className="mt-6 grid gap-3 text-sm"><a href={`https://wa.me/${phone}`} className="font-bold text-[#F59E7B]">+51 930 967 608</a><a href="mailto:ventas@caditextil.com" className="hover:underline">ventas@caditextil.com</a><span>Perú</span></div></div><form onSubmit={submit} className="grid gap-4 rounded-sm bg-[#F4F8FA] p-5 text-[#0F3D47] sm:grid-cols-2 md:p-7">
 <label className="grid gap-2 text-sm font-bold sm:col-span-2">Nombre o empresa<input className={field} name="nombre" autoComplete="name" value={data.nombre} onChange={update} required placeholder="Tu nombre"/></label>
 
 <label className="grid gap-2 text-sm font-bold">Tipo de cliente<select className={field} name="cliente" value={data.cliente} onChange={update}>{['Emprendedor','Tienda','Distribuidor','Empresa','Club deportivo'].map(x=><option key={x}>{x}</option>)}</select></label>
 <label className="grid gap-2 text-sm font-bold">Modelo<select className={field} name="modelo" value={data.modelo} onChange={update}>{models.map(([x])=><option key={x}>{x}</option>)}</select></label>
 {data.modelo==='Futsaleras / Largas'&&<label className="grid gap-2 text-sm font-bold sm:col-span-2">Variante<select className={field} name="variante" value={data.variante} onChange={update} required><option value="" disabled>Seleccionar variante</option><option>Todo en Nylon/Lycra</option><option>Nylon/Lycra en la caña con planta de algodón</option></select></label>}
 <label className="grid gap-2 text-sm font-bold">Cantidad estimada<input className={field} name="cantidad" type="number" min="1" step="1" value={data.cantidad} onChange={update} required placeholder="Ej. 500"/></label>
 <label className="grid gap-2 text-sm font-bold">Unidad<select className={field} name="unidad" value={data.unidad} onChange={update}><option value="pares">Pares</option><option value="docenas">Docenas</option></select></label>
 <label className="grid gap-2 text-sm font-bold sm:col-span-2">Personalización requerida (opcional)<select className={field} name="personalizacion" value={data.personalizacion} onChange={update}><option value="" disabled>Seleccionar si corresponde</option>{['Tejido Jacquard','Estampado DTF','Diseño Bordado'].map(x=><option key={x}>{x}</option>)}</select>{data.personalizacion&&<button type="button" className="justify-self-start text-xs underline" onClick={()=>setData(p=>({...p,personalizacion:''}))}>Quitar selección</button>}</label>
 <button type="submit" className={`${button} sm:col-span-2`}>Cotizar por WhatsApp →</button></form></div></section>
 </main>
 <footer className="mx-auto max-w-6xl px-5 py-6 md:px-8"><div className="flex flex-wrap items-center justify-between gap-5"><a href="#inicio" className="flex items-center gap-2 font-black"><img src="/logo-cadi.png" alt="" className="h-9 w-9 object-contain"/>CADI Textil</a><nav aria-label="Enlaces rápidos" className="flex flex-wrap gap-4 text-sm">{links.map(([href,label])=><a key={href} href={href}>{label}</a>)}</nav><a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" className="font-bold underline">WhatsApp</a></div><div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm"><a href={`https://wa.me/${phone}`}>+51 930 967 608</a><a href="mailto:ventas@caditextil.com">ventas@caditextil.com</a><span>Perú</span></div><div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#0F3D47]/20 pt-4 text-xs"><span>© {new Date().getFullYear()} CORPORACION TEXTIL CADI S.A.C.</span>{[['envios','Envíos'],['devoluciones','Devoluciones'],['privacidad','Privacidad'],['cookies','Cookies']].map(([slug,label])=><a key={slug} href={`/politica-de-${slug}.html`}>{label}</a>)}</div></footer>
 </div>;
}
createRoot(document.getElementById('root')).render(<CadiTextil/>);
