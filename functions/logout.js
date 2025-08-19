export async function onRequestPost() {
  const headers = new Headers({
    'Content-Type': 'application/json',
    'Set-Cookie': 'session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0'
  });
  return new Response(JSON.stringify({ ok: true }), { headers });
}
