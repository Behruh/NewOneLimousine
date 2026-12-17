import {vehicles,locations} from './data.mjs'
export function render(en){
 const t=(it,eng)=>en?eng:it
 const icon=name=>`<i data-lucide="${name}" aria-hidden="true"></i>`
 // The three windows use the original square artwork in a 380-unit coordinate system.
 const logo=`<svg class="wordmark" role="img" aria-label="New One Limousine" viewBox="0 0 202 68">
 <defs>
 <image id="art" href="logo.webp" width="380" height="380"/>
 </defs>
 <svg x="0" y="1" width="70" height="66" viewBox="72 75.5 236 220" overflow="hidden"><use href="#art"/></svg>
 <svg x="81" y="5" width="120" height="44" viewBox="105 12 170 63" overflow="hidden"><use href="#art"/></svg>
 <svg x="81" y="53" width="120" height="11" viewBox="75 314 230 20" overflow="hidden"><use href="#art"/></svg>
 </svg>`
 const quote=t('Richiedi preventivo','Request a quote')
 const mode=[t('Con conducente','With driver'),t('Senza conducente','Self-drive')]
 const whatsapp='https://wa.me/message/GRNTBMOPFRPTD1?src=qr'
 const wa=`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 1.6A10.4 10.4 0 0 0 3 17.2L1.5 22.7l5.6-1.5A10.4 10.4 0 1 0 12 1.6Zm0 1.8a8.6 8.6 0 1 1-4.6 15.9l-3.3.9.9-3.3A8.6 8.6 0 0 1 12 3.4Z"/><path d="M8.2 7.1c.3-.1.8-.1 1.1 0 .2 0 .4.3.5.6l.9 2c.2.5-.5 1.2-.9 1.7-.2.2-.1.4 0 .6.9 1.5 2 2.3 3.6 3 .3.1.5.1.7-.2l1-1.2c.2-.2.4-.2.7-.1l2.2 1c.4.2.3 1.3-.2 2-.7.8-1.7 1.2-2.9.9-3.4-.7-6.2-3.3-7.5-5.8-1-2-.5-3.6.8-4.5Z"/></svg>`
 const controls=type=>`<div class="controls">${['left','right'].map((d,i)=>`<button aria-label="${i?t('Successiva','Next'):t('Precedente','Previous')}" data-${type}="${i?1:-1}">${icon('chevron-'+d)}</button>`).join('')}</div>`
 const close=`<button class="close" type="button" aria-label="${t('Chiudi','Close')}">${icon('x')}</button>`
 const nav=[['home','Home'],['servizi',t('Servizi','Services')],['flotta',t('Flotta','Fleet')],['destinazioni',t('Destinazioni','Destinations')],['azienda',t('Chi siamo','About us')]]
 const call=t('Contattaci','Contact us')
 return `<!doctype html><html lang="${en?'en':'it'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>New One Limousine | ${t('NCC e noleggio auto a Milano','Chauffeur & car rental in Milan')}</title>
<meta name="description" content="${t('Dal 1993, noleggio auto con e senza conducente a Milano e Malpensa. Scopri i veicoli e chiedi un preventivo per il tuo viaggio.','Chauffeur and self-drive rentals in Milan and Malpensa since 1993. Explore the fleet and request your quote.')}">
<link rel="icon" href="logo.webp"><meta name="theme-color" content="#ffffff">
<link rel="preload" href="milano.webp" as="image"><link rel="preload" href="fonts/serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css"><script type="module" src="app.js"></script></head>
<body>
<header><div class="wrap head">
<a class="brand" href="#home">${logo}</a>
<nav id="nav">${nav.map(([id,n])=>`<a href="#${id}">${n}</a>`).join('')}<a class="smallOnly" href="#contatti">${call}</a></nav>
<div class="end"><details><summary>${icon('globe')}${en?'EN':'IT'}${icon('chevron-down')}</summary><div><a href="./" lang="it">Italiano</a><a href="en.html" lang="en">English</a></div></details>
<a class="btn primary" href="#contatti">${icon('phone')}${call}</a><button id="menu" class="smallOnly" aria-controls="nav" aria-expanded="false" aria-label="Menu">${icon('menu')}</button></div>
</div></header>
<main>
<section id="home">
<div id="stage" aria-hidden="true"><img src="milano.webp" alt="" fetchpriority="high"></div>
<div class="wrap hero">
<div class="intro">
<p class="eyebrow">${t('Milano &nbsp;·&nbsp; Dal 1993','Milan &nbsp;·&nbsp; Since 1993')}</p>
<h1>${t('Il lusso di<br>viaggiare.','Travel in<br>style.')}</h1>
<p class="subtitle">${t('Noleggio auto con e senza conducente<br>a Milano, in Italia e in Europa.','Chauffeur services and self-drive rentals<br>in Milan, across Italy and Europe.')}</p>
<div class="actions"><button class="btn primary" data-quote>${icon('calendar-days')}${quote}</button><a class="btn outline" href="${whatsapp}" target="_blank" rel="noopener">${wa}WhatsApp</a></div>
</div>
<div class="rail">${controls('slide')}<div class="counter"><span>01</span><div class="track"><i></i></div>03</div>
<div class="place" aria-live="polite">${icon('map-pin')}<span>${t('Milano','Milan')}</span></div></div>
</div>
</section>
<section class="wrap space" id="servizi">
<div class="kicker">${t('I servizi','Our services')}</div><h2>${t('Chi guida, lo scegli tu.','Who drives is up to you.')}</h2>
<div class="services">${mode.map((name,i)=>`<article><img loading="lazy" src="${i?'como':'malpensa'}.webp" alt=""><div><h3>${name}</h3>
<p>${i?t('Dalla city car al van, scegli il mezzo e decidi tu il ritmo del viaggio.','From compact cars to vans, choose your vehicle and travel at your own pace.'):t('Un autista dedicato per trasferimenti in aeroporto, viaggi di lavoro ed eventi.','A dedicated chauffeur for airport transfers, business trips and events.')}</p>
<a class="textLink" href="#flotta" data-mode="${i}">${t('Scopri i veicoli','View vehicles')}</a></div></article>`).join('')}</div>
</section>
<section class="space wrap" id="flotta"><div class="kicker">New One Limousine</div>
<div class="sectionHead"><h2>${t('La flotta','The fleet')}</h2><div class="tabs">${mode.map((n,i)=>`<button data-filter="${i}" aria-pressed="${i===0}">${n}</button>`).join('')}</div></div>
<div class="fleet">${vehicles.map(([n,ids,m],i)=>`<button data-car="${i}" ${m?'hidden':''}><img loading="lazy" alt="" src="fleet/${ids.split(' ')[0]}.webp"><span>${en?n.replace(/Classe (.)/, '$1-Class'):n}${icon('plus')}</span></button>`).join('')}</div></section>
<section id="destinazioni"><div class="wrap space route">
<div><div class="eyebrow">${t('Destinazioni','Destinations')}</div>
<h2>${t('Da Milano, in Europa.','From Milan to Europe.')}</h2>
<p>${t('Dagli arrivi di Malpensa al centro di Milano, fino alle città europee. Scegli una delle tratte proposte o indicaci la tua destinazione.','From Malpensa arrivals to central Milan and cities across Europe. Choose a suggested route or tell us your destination.')}</p>
<div id="cities">${locations.slice(1).map((l,i)=>`<button aria-pressed="${!i}" data-city="${i+1}">${l[+en]}</button>`).join('')}</div>
<button class="btn primary" id="routeQuote">${icon('calendar-days')}${quote}</button></div>
<figure><div id="globe" aria-hidden="true"></div><figcaption aria-live="polite">Milano &nbsp; – &nbsp; ${locations[1][+en]}</figcaption></figure>
</div></section>
<section class="wrap space story" id="azienda">
<img src="autista.webp" width="1402" height="1122" loading="lazy" alt="${t('Autista in completo nero e cravatta prugna accanto a una berlina a Milano','Chauffeur in a black suit and plum tie beside a sedan in Milan')}"><div><div class="kicker">${t('Chi siamo','About us')}</div><h2>${t('In viaggio dal 1993.','On the road since 1993.')}</h2>
<p>${t('La storia di New One Limousine comincia ad Arsago Seprio, a pochi chilometri da Malpensa. Dal 1993 Antonio Deriu e il suo team accompagnano chi viaggia per lavoro, per una vacanza o per un’occasione speciale.','New One Limousine began in Arsago Seprio, just a few kilometres from Malpensa. Since 1993, Antonio Deriu and his team have looked after travellers on business trips, holidays and special occasions.')}</p>
<p>${t('Per organizzare il viaggio parli direttamente con noi. Partiamo dal tuo itinerario, dagli orari e dai bagagli per trovare il mezzo più adatto.','Plan your journey directly with us. We match the vehicle to your itinerary, schedule and luggage.')}</p></div></section>
</main>
<footer id="contatti"><div class="wrap"><div class="foot">
<div><div class="eyebrow">${call}</div><h2>${t('Dove ti portiamo?','Where to?')}</h2><button class="btn primary" data-quote>${quote}</button></div>
<div class="links"><a href="tel:+393287373389">${icon('phone')}+39 328 737 3389</a><a href="tel:+393518344649">${icon('phone')}+39 351 834 4649</a><a href="mailto:info@newonelimousine.com">${icon('mail')}info@newonelimousine.com</a><a href="${whatsapp}" target="_blank" rel="noopener">${wa}WhatsApp</a></div>
<div class="address">New One Limousine S.r.l.<br>Via Pascoli 4<br>21010 Arsago Seprio (VA)<br>P.IVA / C.F. 04065550123<br>SDI WY7PJ6K</div></div>
<div class="legal">© New One Limousine S.r.l. <a href="https://www.newonelimousine.com/privacy-policy/">Privacy Policy</a>
<p class="footer-credit">Made with <span class="heart" aria-hidden="true">♥</span> by
<a href="https://essedi.studio" target="_blank" rel="noopener noreferrer"><img src="essedi-logo.png" alt="" width="15" height="15">Essedi Studio</a></p>
</div></div></footer>
<dialog id="gallery" aria-labelledby="carTitle">${close}<div class="photo"><img alt="">${controls('photo')}</div><div class="galleryFooter"><h3 id="carTitle"></h3><button data-quote class="btn primary">${quote}</button></div></dialog>
<dialog id="request" aria-labelledby="quoteTitle">${close}
<h3 id="quoteTitle">${quote}</h3><form>
<label>${t('Servizio','Service')}<select name="service">${mode.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select></label>
<label>${t('Veicolo','Vehicle')}<select name="vehicle"></select></label>
<label>${t('Partenza','Pick-up')}<input name="start" required maxlength="100" placeholder="${t('Indirizzo o aeroporto','Address or airport')}"></label>
<label><span id="toLabel"></span><input name="end" required maxlength="100"></label>
<label>${t('Data e ora','Pick-up date & time')}<input name="when" type="datetime-local" required></label>
<label><span id="detailLabel"></span><input name="detail" required></label>
<label>${t('Nome e cognome','Full name')}<input name="fullname" autocomplete="name" required maxlength="80"></label>
<label>${t('Telefono','Phone')}<input type="tel" autocomplete="tel" name="tel" maxlength="30" required></label>
<label class="wide">${t('Messaggio (facoltativo)','Message (optional)')}<textarea name="note" rows="2" maxlength="350"></textarea></label>
<p class="wide">${t('Si aprirà la tua app email con la richiesta da controllare e inviare a','Check and send your request in your email app to')} info@newonelimousine.com.</p>
<div class="wide actions"><button class="btn primary">${icon('mail')}${t('Prepara email','Create email')}</button><button type="button" id="copy" class="btn">${t('Copia richiesta','Copy request')}</button></div><output class="wide" aria-live="polite"></output>
</form></dialog>
</body></html>`
}
