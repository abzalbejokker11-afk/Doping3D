// Update data pins first, then the page and finally its offline snapshot.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const hash=bytes=>'sha384-'+createHash('sha384').update(bytes).digest('base64');
const changes=new Map();
const source=name=>changes.get(name)??read(name);
const digest=name=>hash(source(name));
function pinData(script,variable,file){
  const marker='const '+variable+"='";
  if(!source(script).includes(marker))throw Error('Missing marker for '+file);
  JSON.parse(read(file));
  changes.set(script,source(script).replace(new RegExp(marker+"[^']*'"),marker+digest(file)+"'"));
}
pinData('js/drug-lookup.js','indexIntegrity','js/rxnorm-index.json');
pinData('js/drug-lookup.js','productsIntegrity','js/local-products.json');
pinData('js/app.js','transcriptIntegrity','audio/transcripts.json');

const input=read('index.html');
const boot=input.match(/<script id="nx-early">([^<]+)<\/script>/)[1];
const hashes=[hash(boot)];
const scripts=[];
let output=input.replace(/<script src="(js\/[a-z-]+\.js)(\?[^"]*)?"(?: integrity="[^"]*")? defer><\/script>/g,
  (_,src,version='')=>{
    const integrity=digest(src);
    hashes.push(integrity);
    scripts.push(src);
    return '<script src="'+src+version+'" integrity="'+integrity+'" defer></script>';
  });
const css='css/styles.css';
output=output.replace(/<link rel="stylesheet" href="(css\/styles\.css[^"]*)"(?: integrity="[^"]*")?>/,
  (_,href)=>'<link rel="stylesheet" href="'+href+'" integrity="'+digest(css)+'">');
if(!output.includes(digest(css)))throw Error('Missing stylesheet integrity');
for(const name of ['competition','quiz']){
  const marker='<meta name="integrity-'+name+'" content="';
  if(!output.includes(marker))throw Error('Missing digest for '+name);
  output=output.replace(new RegExp(marker+'[^"]*">'),marker+digest('js/'+name+'.js')+'">');
}
if(hashes.length!==5)throw Error('Review the list of expected scripts');
output=output.replace(/; script-src [^;]+;/, "; script-src 'self' 'strict-dynamic' "+hashes.map(h=>"'"+h+"'").join(' ')+';');
if(!output.includes("'strict-dynamic'"))throw Error('Missing CSP');
const sitekey=output.match(/<meta name="turnstile-sitekey" content="([^"]*)">/)[1];
if(sitekey&&!/^[a-zA-Z0-9_-]{8,100}$/.test(sitekey))throw Error('Invalid public site key');
const frame=sitekey?'https://antidoni-tg.abzalbejokker11.workers.dev/challenge':"'none'";
output=output.replace(/; frame-src [^;]+;/,'; frame-src '+frame+';');
changes.set('index.html',output);
const files=['index.html',css,...scripts,'manifest.json','js/quiz.js','js/competition.js',
  'js/rxnorm-index.json','js/local-products.json','audio/transcripts.json'];
const pins=JSON.stringify(Object.fromEntries(files.map(file=>[file,digest(file)])),null,2);
const revision=createHash('sha256').update(pins).digest('hex').slice(0,20);
const block='// Generated asset pins start\nconst PINS = Object.freeze('+pins+');\n'+
  "const CACHE_NAME = 'doping-app-"+revision+"';\n// Generated asset pins end";
const sw=read('sw.js').replace(/\/\/ Generated asset pins start[\s\S]*?\/\/ Generated asset pins end/,block);
if(!sw.includes(block))throw Error('Missing service worker digest block');
changes.set('sw.js',sw);
const changed=[...changes].filter(([file,text])=>read(file)!==text);
if(process.argv.includes('--check')){
  if(changed.length)throw Error('Refresh integrity before publishing '+changed.map(([name])=>name).join(', '));
  console.log('Verified page and '+files.length+' release files.');
}else for(const [file,text] of changed)fs.writeFileSync(path.join(root,file),text);
