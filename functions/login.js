export async function onRequestPost({ request }) {
  const { login, password } = await request.json().catch(() => ({}));
  if (login === '123' && password === '123') {
    const headers = new Headers({
      'Content-Type': 'application/json',
      'Set-Cookie': 'session=ok; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=28800'
    });
    return new Response(JSON.stringify({ ok: true }), { headers });
  }
  return new Response(JSON.stringify({ error: 'bad_credentials' }), { status: 401 });
}
