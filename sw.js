// Cache only published, static files. Never retain arbitrary query strings or external requests.
const CACHE_NAME = 'doping-app-shared1';
const local = path => new URL(path, self.registration.scope).href;
const HOME = local('./');
const CORE = [
  './', './css/styles.css?v=shared1', './js/data.js?v=shared1',
  './js/app.js?v=shared1', './js/drug-lookup.js?v=shared1',
  './js/search.js?v=shared1', './manifest.json'
].map(local);
const OPTIONAL = ['quiz','competition'].map(name=>local('./js/'+name+'.js?v=lite1'));
const STATIC = new Set(CORE.concat(OPTIONAL,[
  './js/rxnorm-index.json?v=uzmed1', './js/local-products.json?v=uzmed1',
  './assets/img/hero-banner.webp', './assets/img/favicon.png',
  ...['rahbar','murabbiy','sportchi','metodist'].map(role=>'./assets/img/icon-'+role+'.webp'),
  ...['inter-latin','inter-latin-ext','inter-cyrillic','space-grotesk-latin','space-grotesk-latin-ext']
    .map(name=>'./assets/fonts/'+name+'-wght-normal.woff2')
].map(local)));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('doping-app-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
    await self.clients.claim();
    // Optional visuals must not delay activation or block offline search on failure.
    if (self.navigator.connection?.saveData) return;
    const cache=await caches.open(CACHE_NAME);
    const extras=[...STATIC].filter(url=>!CORE.includes(url) && !OPTIONAL.includes(url) && !url.endsWith('.json?v=uzmed1'));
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
    if(!await cache.match(url))await cache.add(new Request(url,{cache:'force-cache'}));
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
      const response=await fetch(request);
      if (page && response.status>=500 && stored) return stored;
      if (cache && response.status===200 && response.type==='basic' && !response.redirected &&
          !/no-store|private/i.test(response.headers.get('cache-control')||'') &&
          (!page || request.url===HOME)) {
        await cache.put(page?HOME:request,response.clone()).catch(()=>{});
      }
      return response;
    } catch(error) {
      if (stored) return stored;
      throw error;
    }
  })());
});
