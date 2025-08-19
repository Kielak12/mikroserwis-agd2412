export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => null);
  if (!body) return new Response(JSON.stringify({ error: 'bad_json' }), { status: 400 });

  const { name, phone, email, model, message, date } = body;
  if (!name || !phone || !email || !model || !message) {
    return new Response(JSON.stringify({ error: 'missing_fields' }), { status: 400 });
  }

  const created_at = new Date().toISOString();
  await env.DB.prepare(
    'INSERT INTO reservations (name, phone, email, model, message, date, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).bind(name, phone, email, model, message, date || null, created_at).run();

  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function onRequestGet({ request, env }) {
  const cookie = request.headers.get('Cookie') || '';
  const isAdmin = /session=ok/.test(cookie);
  if (!isAdmin) return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401 });

  const { results } = await env.DB.prepare(
    'SELECT id, name, phone, email, model, message, date, created_at FROM reservations ORDER BY id DESC LIMIT 500'
  ).all();

  return new Response(JSON.stringify(results || []), {
    headers: { 'Content-Type': 'application/json' },
  });
}
