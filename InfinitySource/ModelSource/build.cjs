const esbuild=require('esbuild'),fs=require('fs')
const result=esbuild.buildSync({entryPoints:['core.js'],bundle:true,format:'iife',globalName:'FormaNative',target:'safari15',write:false,minify:true,legalComments:'none'})
fs.writeFileSync('FormaCore.js',result.outputFiles[0].text+'\n/*\n'+fs.readFileSync('node_modules/three/LICENSE','utf8')+'\n'+fs.readFileSync('FFLATE-LICENSE.txt','utf8')+'\n*/\n')
