// Render on a separate origin. Only the public site key, purpose and token
// cross the iframe boundary. No form data or medicine name enters this page.
const mount = String.raw`(function mount() {
  const origin = 'https://doping.uz';
  const report = token => parent.postMessage({type:'doping-challenge',token}, origin);
  function start(event) {
    const params = event.data;
    if (event.origin !== origin || event.source !== parent ||
        params?.type !== 'doping-config' || !['drug_parse','telegram'].includes(params.action) ||
        !/^[A-Za-z0-9_-]{8,100}$/.test(params.sitekey)) return;
    removeEventListener('message',start);
    const fail = () => { report(null); return true; };
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onerror = fail;
    script.onload = () => {
      try {
        window.turnstile.render('#check',{
          sitekey:params.sitekey, action:params.action, size:'compact', theme:'auto',
          callback:report, 'error-callback':fail, 'expired-callback':fail,
          'timeout-callback':fail, 'unsupported-callback':fail, retry:'never'
        });
      } catch { fail(); }
    };
    document.head.append(script);
  }
  addEventListener('message',start);
  parent.postMessage({type:'doping-ready'},origin);
})();`;

export function serveChallenge() {
  const nonce = crypto.randomUUID().replaceAll('-','');
  const html = `<!doctype html><html lang="uz"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Turnstile</title><body><div id="check"></div><script nonce="${nonce}">${mount}</script></body></html>`;
  return new Response(html,{headers:{
    'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store',
    'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':`default-src 'none'; base-uri 'none'; frame-ancestors https://doping.uz; form-action 'none'; script-src 'nonce-${nonce}' 'strict-dynamic' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; connect-src 'self' https://challenges.cloudflare.com; style-src 'unsafe-inline'; img-src data: https://challenges.cloudflare.com`
  }});
}
