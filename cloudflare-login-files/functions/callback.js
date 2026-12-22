// Step 2 of GitHub login: GitHub sends you back here; we swap the code for a token
// and hand it to the editor window.
export async function onRequestGet({ request, env }) {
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
