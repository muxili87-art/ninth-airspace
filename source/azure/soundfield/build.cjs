const fs=require('fs'),root='../../../projects/azure/soundfield/'
const data=f=>fs.readFileSync(f).toString('base64')
fs.writeFileSync(root+'assets.js','const hullData=["'+data('web.glb')+'","'+data('cloud.png')+'"]')
require('esbuild').buildSync({entryPoints:['main.js'],nodePaths:(process.env.NODE_PATH||"").split(':'),bundle:true,minify:true,loader:{'.glsl':'text'},outfile:root+'flight.js'})
const bank=Object.fromEntries(fs.readdirSync('audio').filter(n=>n.endsWith('.mp3')).map(n=>[n.slice(0,-4),data('audio/'+n)]))
fs.appendFileSync(root+'assets.js',';globalThis.airSounds='+JSON.stringify(bank))
