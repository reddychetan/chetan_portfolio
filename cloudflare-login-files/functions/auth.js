// Step 1 of GitHub login for the /admin editor (Cloudflare Pages Function).
// Opened in the pop-up when you click "Login with GitHub".
export async function onRequestGet({ request, env }) {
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
