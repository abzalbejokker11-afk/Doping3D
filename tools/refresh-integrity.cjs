// Run after editing a published script, before committing. Use --check in CI.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const root=path.resolve(__dirname,'..');
const file=path.join(root,'index.html');
const input=fs.readFileSync(file,'utf8');
const hash=bytes=>'sha384-'+createHash('sha384').update(bytes).digest('base64');
const boot=input.match(/<script id="nx-early">([^<]+)<\/script>/)[1];
const hashes=[hash(boot)];
let output=input.replace(/<script src="(js\/[a-z-]+\.js)(\?[^"]*)?"(?: integrity="[^"]*")? defer><\/script>/g,
  (_,src,version='')=>{
    const digest=hash(fs.readFileSync(path.join(root,src)));
    hashes.push(digest);
    return '<script src="'+src+version+'" integrity="'+digest+'" defer></script>';
  });
for(const name of ['competition','quiz']){
  const marker='<meta name="integrity-'+name+'" content="';
  if(!output.includes(marker))throw Error('Missing digest for '+name);
  const digest=hash(fs.readFileSync(path.join(root,'js',name+'.js')));
  output=output.replace(new RegExp(marker+'[^"]*">'),marker+digest+'">');
}
if(hashes.length!==5)throw Error('Review the list of expected scripts');
output=output.replace(/; script-src [^;]+;/, "; script-src 'self' 'strict-dynamic' "+hashes.map(h=>"'"+h+"'").join(' ')+';');
if(!output.includes("'strict-dynamic'"))throw Error('Missing CSP');
if(process.argv.includes('--check')){
  if(output!==input) throw Error('Run node tools/refresh-integrity.cjs and commit index.html');
} else if(output!==input)fs.writeFileSync(file,output);
