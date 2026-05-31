import './globals.css';

export const metadata = {
  title: 'Service Led — Iluminacao LED no Rio de Janeiro',
  description: 'Instalacao profissional de iluminacao LED residencial, comercial e para eventos no Rio de Janeiro. Orcamento em 24 horas.',
  openGraph: {
    title: 'Service Led — Iluminacao LED no Rio de Janeiro',
    description: 'Transforme qualquer ambiente com iluminacao LED profissional. Atendemos todo o RJ.',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
