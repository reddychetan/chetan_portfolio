// Cloudflare Worker: serves your site and handles GitHub login for /admin.
// You do not need to edit this file.
async function auth(request, env) {
  const url = new URL(request.url);
  const state = crypto.randomUUID();
  const params = new URLSearchParams({
    client_id: env.GITHUB_OAUTH_ID,
    redirect_uri: url.origin + '/callback',
    scope: 'repo,user',
    state: state
  });
  return new Response(null, {
    status: 302,
    headers: {
      Location: 'https://github.com/login/oauth/authorize?' + params.toString(),
      'Set-Cookie': 'oauth_state=' + state + '; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=600'
    }
  });
}

async function callback(request, env) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const m = (request.headers.get('Cookie') || '').match(/oauth_state=([^;]+)/);
  let status = 'error';
  let content = { message: 'Login failed. Please try again.' };

  if (code && m && m[1] === state) {
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'User-Agent': 'decap-pages-oauth' },
      body: JSON.stringify({ client_id: env.GITHUB_OAUTH_ID, client_secret: env.GITHUB_OAUTH_SECRET, code: code })
    });
    const d = await r.json();
    if (d.access_token) { status = 'success'; content = { token: d.access_token, provider: 'github' }; }
    else if (d.error_description) content = { message: d.error_description };
  }

  const msg = 'authorization:github:' + status + ':' + JSON.stringify(content);
  const safe = JSON.stringify(msg).replace(/</g, '\\u003c');
  const html = '<!doctype html><html><body><script>(function(){' +
    'function receive(e){window.opener.postMessage(' + safe + ',e.origin);window.removeEventListener("message",receive,false);}' +
    'window.addEventListener("message",receive,false);' +
    'window.opener.postMessage("authorizing:github","*");})();</script></body></html>';
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Set-Cookie': 'oauth_state=; Max-Age=0; Path=/' }
  });
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/auth') return auth(request, env);
    if (path === '/callback') return callback(request, env);
    return env.ASSETS.fetch(request);
  }
};
