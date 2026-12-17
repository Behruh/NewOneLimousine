# New One Limousine

Sito statico in cinque lingue per il noleggio con e senza conducente. Richiede Node.js 22 o successivo e npm.

## Build

Eseguire `npm ci`, poi `npm run build`. Pubblicare il contenuto della cartella generata `dist/` su un host statico HTTPS. Per una verifica locale si può usare `npx serve dist`. Le pagine sono index.html, en.html, es.html, ru.html e zh.html.

## Modifiche

- `src/page.mjs` contiene testi, collegamenti di contatto, riferimenti privacy e struttura delle pagine. Le traduzioni sono in `src/locales.mjs`.
- `src/data.mjs` contiene flotta, tratte di esempio e scene. L'ultimo campo dei veicoli è 0 per NCC e 1 per il noleggio senza conducente.
- `src/scene.js` utilizza Three.js, dati Natural Earth tramite world-atlas e una proiezione su Canvas per i browser senza WebGL2.
- `src/app.js` gestisce galleria, filtri, preventivo, navigazione e accessibilità.
- `public/fleet` contiene immagini ottimizzate dal sito aziendale. Le tre scene ambientate sono illustrazioni generate, indipendenti dalla scheda dei mezzi.
- `public/logo.webp` contiene il logo Art Déco fornito. I font sono distribuiti localmente. Il file licenses.txt della build riporta le licenze.

## Contatti

Il modulo compone un messaggio per info@newonelimousine.com nell'app di posta del visitatore. Il visitatore deve inviarlo. È disponibile anche la copia del testo. Nessun dato viene conservato dal sito. Il collegamento WhatsApp apre la chat aziendale. Nessuna disponibilità o prenotazione è confermata automaticamente.

Prima di sostituire il sito pubblico verificare l'inventario attuale, la casella destinataria e la pagina privacy del dominio.
