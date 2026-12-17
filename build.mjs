import {languages} from './src/locales.mjs'
import {build} from 'esbuild'
import {rm,cp,mkdir,copyFile,readFile,writeFile} from 'node:fs/promises'
import {render} from './src/page.mjs'
await rm('dist',{recursive:true,force:true})
await cp('public','dist',{recursive:true})
const fonts=['@fontsource-variable/manrope','@fontsource/cormorant-garamond']
await mkdir('dist/fonts')
await copyFile('node_modules/'+fonts[0]+'/files/manrope-latin-wght-normal.woff2','dist/fonts/sans.woff2')
await copyFile('node_modules/'+fonts[1]+'/files/cormorant-garamond-latin-500-normal.woff2','dist/fonts/serif.woff2')
const notices = await Promise.all([...fonts,'lucide','three','topojson-client','world-atlas'].map(async name=>name+'\n'+await readFile('node_modules/'+name+'/LICENSE','utf8')))
await writeFile('dist/licenses.txt',notices.join('\n\n'))
await copyFile('node_modules/'+fonts[0]+'/files/manrope-cyrillic-wght-normal.woff2','dist/fonts/sans-ru.woff2')
await copyFile('node_modules/'+fonts[1]+'/files/cormorant-garamond-cyrillic-500-normal.woff2','dist/fonts/serif-ru.woff2')
for (const {code,file} of languages) await writeFile('dist/'+file,render(code))
await build({entryPoints:['src/app.js','src/style.css'],outdir:'dist',external:['*.woff2'],minify:true,bundle:true,format:'esm',splitting:true,target:'es2020',logLevel:'info'})
