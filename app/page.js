import Confetti from './confetti';
import { getPublishedContentCount } from './content-count';

export const revalidate = 60;

export default async function Home() {
  let count;

  try {
    count = await getPublishedContentCount();
  } catch (error) {
    console.error('Não foi possível consultar os conteúdos do TabNews:', error);
  }

  return (
    <main className="page">
      <Confetti />
      <div className="page-content">
        <header className="header">
          <span className="wordmark">
            TabNews<span>.</span>
          </span>
          <span className="header-label">Um projeto em reconstrução</span>
        </header>

        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">
            <span aria-hidden="true" /> Ainda estamos por aqui
          </p>
          <h1 id="page-title">
            Em construção<span>.</span>
          </h1>
          <p className="description">
            Estamos neste exato momento reconstruindo o TabNews, um lugar na internet para quem
            trabalha com tecnologia e precisa consumir conteúdos com valor concreto
          </p>

          <div className="count">
            {count === undefined ? (
              <p>Não foi possível consultar o total de conteúdos agora.</p>
            ) : (
              <>
                <strong>{count.toLocaleString('pt-BR')}</strong>
                <p>conteúdos publicados no TabNews</p>
              </>
            )}
          </div>

          <a className="official-link" href="https://www.tabnews.com.br/">
            Acessar o TabNews oficial <span aria-hidden="true">↗</span>
          </a>
        </section>

        <footer className="footer">
          <span>Feito para quem constrói.</span>
          <span>TabNews clone</span>
        </footer>
      </div>
    </main>
  );
}
