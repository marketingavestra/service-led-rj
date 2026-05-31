import { NextResponse } from 'next/server';
import { sanitizeText, sanitizePhone } from '@/lib/security';

const ALLOWED_ORIGINS = ['https://serviceled.com.br', 'http://localhost:3000'];

export async function POST(request) {
  const origin = request.headers.get('origin') || '';
  if (!ALLOWED_ORIGINS.includes(origin) && process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const nome = sanitizeText(body.nome || '');
  const whatsapp = sanitizePhone(body.whatsapp || '');
  const servico = sanitizeText(body.servico || '');
  const mensagem = sanitizeText(body.mensagem || '');

  if (!nome || !whatsapp) {
    return NextResponse.json({ error: 'Nome e WhatsApp obrigatórios' }, { status: 400 });
  }

  if (process.env.MAKE_WEBHOOK_URL) {
    try {
      await fetch(process.env.MAKE_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, whatsapp, servico, mensagem }),
      });
    } catch {
      // falha silenciosa — não expor detalhes ao cliente
    }
  }

  return NextResponse.json({ success: true });
}
