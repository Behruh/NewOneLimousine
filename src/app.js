import {createIcons,CalendarDays,Menu,Phone,Globe,ChevronDown,ChevronLeft,ChevronRight,MapPin,Plus,Mail,X} from 'lucide'
import {vehicles,scenes,locations} from './data.mjs'
createIcons({icons:{CalendarDays,Menu,Phone,Globe,ChevronDown,ChevronLeft,ChevronRight,MapPin,Plus,Mail,X}})
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const en=document.documentElement.lang==='en', t=(it,eng)=>en?eng:it
function on(selector,fn){all(selector).forEach(el=>el.addEventListener('click',()=>fn(el)))}
const closeMenu=()=>{$('header').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
on('#menu',b=>b.setAttribute('aria-expanded',$('header').classList.toggle('open')))
on('header a',closeMenu)
document.addEventListener('click',ev=>{
 if(!ev.target.closest('details'))$('details').open=false
 if(!ev.target.closest('header'))closeMenu()
})
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){closeMenu();$('details').open=false}})
const links=all('nav a')
function sync(){
 $('header').classList.toggle('scrolled',scrollY>35)
 const active=links.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.38).pop()
 links.forEach(a=>a.classList.toggle('active',a===active))
}
sync();addEventListener('scroll',sync,{passive:true})
let slide=0,sceneChange,routeChange,city=1
const labels=[t('Milano','Milan'),t('Malpensa','Malpensa'),t('Lago di Como','Lake Como')]
function showSlide(dir){
 slide=(slide+dir+3)%3
 const img=$('#stage img')
 img.src=scenes[slide]+'.webp'
 if(!sceneChange&&!reduced)img.animate([{opacity:.55,transform:'scale(1.02)'},{opacity:1,transform:'scale(1)'}],{duration:510,easing:'ease-out'})
 sceneChange?.(slide,dir)
 $('.place span').textContent=labels[slide]
 $('.counter span').textContent='0'+(slide+1)
 $('.track i').style.transform='translateX('+slide*100+'%)'
}
on('[data-slide]',b=>showSlide(+b.dataset.slide))
function swipe(el,cb){
 let x,y
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
 el.addEventListener('touchend',e=>{const p=e.changedTouches[0],dx=p.clientX-x;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(p.clientY-y)*1.5)cb(dx<0?1:-1)},{passive:true})
}
swipe($('#home'),showSlide)
function route(i){
 city=i
 all('[data-city]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.city===i))
 $('figcaption').textContent=locations[0][+en]+'  –  '+locations[i][+en]
 routeChange?.(i)
}
on('[data-city]',b=>route(+b.dataset.city));route(1)
function filter(m){
 all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.filter===m))
 all('[data-car]').forEach(b=>b.hidden=vehicles[b.dataset.car][2]!==m)
}
on('[data-filter],[data-mode]',b=>filter(+(b.dataset.mode??b.dataset.filter)))
const gallery=$('#gallery'), request=$('#request'), form=$('form'), f=form.elements
let car,photos=[],index=0
function photo(dir){
 index=(index+dir+photos.length)%photos.length
 $('.photo img').src='fleet/'+photos[index]+'.webp'
 $('.photo img').alt=$('#carTitle').textContent+' ('+(index+1)+'/'+photos.length+')'
}
on('[data-car]',b=>{
 car=+b.dataset.car
 photos=vehicles[car][1].split(' ')
 $('#carTitle').textContent=b.textContent.trim()
 $('.photo .controls').hidden=photos.length===1
 index=0;photo(0);gallery.showModal()
})
on('[data-photo]',b=>photo(+b.dataset.photo));swipe($('.photo'),photo)
on('.close',b=>b.closest('dialog').close())
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 const r=d.getBoundingClientRect()
 if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
}))
addEventListener('keydown',e=>{
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
 const dir=e.key==='ArrowRight'?1:-1
 if(gallery.open)photo(dir)
 else if(!request.open&&$('#home').getBoundingClientRect().bottom>innerHeight*.6)showSlide(dir)
})
function changeMode(){
 const self=+f.service.value
 f.vehicle.replaceChildren(new Option(t('Nessuna preferenza','No preference'),''))
 vehicles.forEach((v,i)=>{if(v[2]===self)f.vehicle.add(new Option($('[data-car="'+i+'"]').textContent.trim(),String(i)))})
 $('#toLabel').textContent=self?t('Riconsegna','Drop-off'):t('Destinazione','Destination')
 f.end.placeholder=self?t('Luogo di riconsegna','Drop-off location'):t('Indirizzo o città','Address or city')
 $('#detailLabel').textContent=self?t('Data e ora di riconsegna','Return date & time'):t('Passeggeri','Passengers')
 f.detail.type=self?'datetime-local':'number'
 f.detail.min=self?f.when.value||f.when.min:'1'
 f.detail.value=self?'':'1'
 f.detail.setCustomValidity('')
}
f.service.onchange=changeMode
function dates(){
 if(+f.service.value){
  f.detail.min=f.when.value||f.when.min
  f.detail.setCustomValidity(f.detail.value&&f.detail.value<=f.when.value?t('Scegli un orario successivo alla partenza.','Choose a return time after departure.'):'')
 }
}
form.oninput=()=>{dates();$('output').textContent=''}
on('[data-quote],#routeQuote',b=>{
 const chosen=gallery.open
 if(chosen)gallery.close()
 form.reset()
 f.when.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)
 f.service.value=chosen?vehicles[car][2]:0
 changeMode()
 if(chosen)f.vehicle.value=car
 if(b.id==='routeQuote'){f.start.value=locations[0][+en];f.end.value=locations[city][+en]}
 request.showModal();request.scrollTop=0
})
function message(){
 return [t('Buongiorno, vorrei un preventivo.','Hello, I would like a quote.'),...all('form label').map(label=>{
  const field=label.querySelector('input,select,textarea')
  const name=label.firstChild.textContent.trim()
  const value=field.selectedOptions?field.selectedOptions[0].textContent:field.value.replace(/(\d{4}-\d\d-\d\d)T/,'$1 ')
  return value?name+': '+value:''
 })].join('\n')
}
form.onsubmit=e=>{
 e.preventDefault()
 location.href='mailto:info@newonelimousine.com?subject='+encodeURIComponent(t('Richiesta preventivo','Quote request')+' | New One Limousine')+'&body='+encodeURIComponent(message())
 $('output').textContent=t('Se l’app non si apre, copia la richiesta e incollala nella tua email.','If your app does not open, copy the request and paste it into your email.')
}
on('#copy',async()=>{
 if(!form.reportValidity())return
 try{await navigator.clipboard.writeText(message());$('output').textContent=t('Richiesta copiata.','Request copied.')}
 catch{const box=document.createElement('textarea');box.value=message();box.readOnly=true;$('output').replaceChildren(box);box.select()}
})
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function fallback(){
 $('#stage canvas')?.remove()
 $('#globe').innerHTML='<img src="como.webp" alt="">'
 $('#globe').classList.add('still')
}
import('./scene.js').then(({carousel,planet,canvasPlanet})=>{
 const webgl=!!document.createElement('canvas').getContext('webgl2')
 if(webgl&&!reduced)sceneChange=carousel($('#stage'),slide)
 const observer=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){
   observer.disconnect()
   try{routeChange=(webgl?planet:canvasPlanet)($('#globe'),city,reduced)}catch{routeChange=canvasPlanet($('#globe'),city,reduced)}
  }
 },{rootMargin:'350px'})
 observer.observe($('#destinazioni'))
}).catch(fallback)
