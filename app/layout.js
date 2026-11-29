import './globals.css';

export const metadata = {
  title: 'Em construção | TabNews clone',
  description:
    'Estamos reconstruindo o TabNews, um lugar para conteúdos de tecnologia com valor concreto.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
