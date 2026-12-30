// Cache only published, static files. Never retain arbitrary query strings or external requests.
// Generated asset pins start
const PINS = Object.freeze({
  "index.html": "sha384-68bm8EjToqo72wmcrJi9jtz/xFm3oheM7JeE/IE2LmIZxgCK8LSveilAUpyJ0QFk",
  "css/styles.css": "sha384-ZqSUCTWC7+3eafHRyVxczfcqbDPQiT9LxMznjRVCRJEkX/mLrg1Y0xCMlQAJ71an",
  "js/data.js": "sha384-gjeBW4N0L9QT8/1RSi1kuwaLVxKiuE7VgrWe9lUyJ5EAQH/xODzNSu0ARALQNV//",
  "js/app.js": "sha384-GE/PsMHytICqUB/ztGA4fXxOGQDVScrWY8QMHyfzG/RPUe/yWFDigZrnoC4oTI7k",
  "js/drug-lookup.js": "sha384-PqCJEV/oKa+HMtN1tefEOAcDQgi3NkJp72HxdnHm/GtO8SxSKg+aj5Wv5rlLiU9U",
  "js/search.js": "sha384-UsvP7Ix3vuBFnYr2sslkvY+inooU9RX3EDUU2/6YzxVd0AmvJOfETxZgLW/lxbag",
  "manifest.json": "sha384-163c6F9qU9yT6LPyhTdrwuNvXPME0tA+oQtn3W7+SJyOR/yzPSwH965N0lr8uoas",
  "js/quiz.js": "sha384-Sy8TNZbzjI9YQYEDSppr8gzqr/GfgOtbfm7KPLqg4fsJtJSNhVvTYr23s14B5nTs",
  "js/competition.js": "sha384-L82OkJjPz9xA+IdyIRcd51li92z5Rf+cf346Qr+Ir3U/GvsWYSFlhRL7Yo1+cYC7",
  "js/rxnorm-index.json": "sha384-JaqJF2PI0uPEe2RrR2pP364VDR7VHS1sJ4geYQNTD2vyFaArB1OOlL1NDDfw3BU9",
  "js/local-products.json": "sha384-6gXqinhOJJ7fLuDeXB4x4kuDCDXgsfRNXwb4J7IcUc1Wx7r6AOhDOzgM7wzBMfEJ",
  "audio/transcripts.json": "sha384-4P8Z2AXp4jWjO25UUzSxrJKhDD/VE1czzpU5Pvqs2J0HV3Z++zN5io5Z88NQh+vk"
});
const CACHE_NAME = 'doping-app-1dca6286a6935795c94b';
// Generated asset pins end
const local = path => new URL(path, self.registration.scope).href;
const HOME = local('./');
const CORE = [
  './', './css/styles.css?v=shared1', './js/data.js?v=shared1',
  './js/app.js?v=guard1', './js/drug-lookup.js?v=guard1',
  './js/search.js?v=guard1', './manifest.json'
].map(local);
const OPTIONAL = ['quiz','competition'].map(name=>local('./js/'+name+'.js?v=lite1'));
const STATIC = new Set(CORE.concat(OPTIONAL,[
  './audio/transcripts.json?v=20261112_v14', './js/rxnorm-index.json?v=uzmed1', './js/local-products.json?v=uzmed1',
  './assets/img/hero-banner.webp', './assets/img/favicon.png',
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
  const url=local('./js/'+name+'.js?v=lite1');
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
