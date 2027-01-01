// Cache only published, static files. Never retain arbitrary query strings or external requests.
// Generated asset pins start
const PINS = Object.freeze({
  "index.html": "sha384-QAqAsbzd3VaY9NAkQMpBn4LJgKbQScz7610u/LhATsHC5fRyXpm42M4R+knOQCuX",
  "css/styles.css": "sha384-ePpKD56WkSEBA9hsDr6gLoTCw3ckgsT16CBmQ+0PR4cd1IGUYWd7m6LMHBwNEk/v",
  "js/data.js": "sha384-3ZIwmIYJsiJalfGtvhfhKCdet3/md4QAajSsVIyn/blvZF3v93Zos6VeltFf0GuT",
  "js/app.js": "sha384-G7d3Hnc7i2gA77q747MEZKmqFFvNlvG9D4u9Nbh+o1m33MjziH+jduMw8DoI/Z3E",
  "js/drug-lookup.js": "sha384-QvnJlUMcXwHb69MuYZSzcyPG8bO/hjwK9pT4Mq5y8DDogVSdkzzKXjRR/Jlj6fFq",
  "js/search.js": "sha384-2hbnLL62YVPeaTrwYOqzJKuv3oOVDuEM2E7WOoYX9glCksOjb3JT2A3hKDitVB/d",
  "manifest.json": "sha384-jfbUDdeMMmfuMzOTf4Is+ESUQlLryFBLpjJ73vnvzOHzVnuP7i3lMF7/27KqcLdM",
  "js/quiz.js": "sha384-jQruekLExr/WsYFso+tTWr2Jd5horNZJkf7+IVQ7XYHqWadhBIfqlR+ZFupBWvYw",
  "js/competition.js": "sha384-MwlEmY56aje1LuYgTCRHk/A/hPrrAbej3n6qi35VNBoF6k+bMXHoU0FbVAXNHvqI",
  "js/rxnorm-index.json": "sha384-JaqJF2PI0uPEe2RrR2pP364VDR7VHS1sJ4geYQNTD2vyFaArB1OOlL1NDDfw3BU9",
  "js/local-products.json": "sha384-k0+xg0Bn4h8PUhg134R1hqAj/pzGpVMnEKg3AegjwPjof6k6BrBaSYQmM1czcUCI",
  "audio/transcripts.json": "sha384-CbMy10dgqkbXauZMJGoZosAD2If9DdkBJ1nAmw/r5pDpNe3WDEpMTTnCDZK3qXos"
});
const CACHE_NAME = 'doping-app-1a2bfdf007756d29a296';
// Generated asset pins end
const local = path => new URL(path, self.registration.scope).href;
const HOME = local('./');
const CORE = [
  './', './css/styles.css?v=hero2', './js/data.js?v=audit1',
  './js/app.js?v=hero1', './js/drug-lookup.js?v=audit1',
  './js/search.js?v=audit1', './manifest.json'
].map(local);
const OPTIONAL = ['quiz','competition'].map(name=>local('./js/'+name+'.js?v=audit1'));
const STATIC = new Set(CORE.concat(OPTIONAL,[
  './audio/transcripts.json?v=audit1', './js/rxnorm-index.json?v=uzmed1', './js/local-products.json?v=audit1',
  './assets/athletes/Diyora.webp','./assets/athletes/Sindarov.webp','./assets/athletes/Baxodir.jpg','./assets/athletes/Madrimov.jpg', './assets/img/favicon.png',
  ...['rahbar','murabbiy','sportchi','metodist'].map(role=>'./assets/img/icon-'+role+'.webp'),
  ...['inter-latin','inter-latin-ext','inter-cyrillic','space-grotesk-latin','space-grotesk-latin-ext']
    .map(name=>'./assets/fonts/'+name+'-wght-normal.woff2')
].map(local)));

function releaseRequest(url,cache){
  const file=url.slice(HOME.length).split('?')[0] || 'index.html';
  if(!PINS[file])throw new Error('Missing release digest');
  return new Request(url,{mode:'same-origin',credentials:'omit',redirect:'error',integrity:PINS[file],cache});
}
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE.map(url=>releaseRequest(url,'no-cache')))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('doping-app-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
    await self.clients.claim();
    // Optional visuals must not delay activation or block offline search on failure.
    if (self.navigator.connection?.saveData) return;
    const cache=await caches.open(CACHE_NAME);
    const extras=[...STATIC].filter(url=>!CORE.includes(url) && !OPTIONAL.includes(url) && !url.includes('.json?'));
    await Promise.allSettled(extras.map(async url=>{
      if(!await cache.match(url)) await cache.add(new Request(url,{cache:'force-cache'}));
    }));
  })());
});
// Only replay a first-visit request that ran before this worker could serve it.
self.addEventListener('message',event=>{
  const name=event.data?.cacheFeature;
  if(name!=='quiz' && name!=='competition')return;
  const url=local('./js/'+name+'.js?v=audit1');
  event.waitUntil(caches.open(CACHE_NAME).then(async cache=>{
    if(!await cache.match(url))await cache.add(releaseRequest(url,'force-cache'));
  }).catch(()=>{}));
});
self.addEventListener('fetch', event => {
  const request=event.request;
  if (request.method!=='GET' || request.headers.has('range')) return;
  const url=new URL(request.url);
  if (url.origin!==self.location.origin) return;
  const page=request.mode==='navigate' && [HOME,local('index.html')].includes(url.origin+url.pathname);
  if (!page && !STATIC.has(request.url)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME).catch(()=>null);
    const stored=await cache?.match(page?HOME:request).catch(()=>null);
    if (!page && stored) return stored;
    try {
      // Online navigation can move ahead of this worker. Only the verified install
      // snapshot is eligible for offline navigation until the next worker activates.
      const file=request.url.slice(HOME.length).split('?')[0];
      const response=await fetch(!page && PINS[file] ? releaseRequest(request.url,'default') : request);
      if (page && response.status>=500 && stored) return stored;
      if (!page && cache && response.status===200 && response.type==='basic' && !response.redirected &&
          !/no-store|private/i.test(response.headers.get('cache-control')||'')) {
        await cache.put(request,response.clone()).catch(()=>{});
      }
      return response;
    } catch(error) {
      if (stored) return stored;
      throw error;
    }
  })());
});
