const projetos = [
  {
    titulo: 'Landing page de evento',
    oQueE: 'Tela Inicial',
    papelTitulo: 'O que eu fiz',
    papel: 'Tela para os testes (GET, PUSH, PUT, DELETE, etc)',
    tecnologias: 'React, Vite, Tailwind CSS, PWA',
    link: '(o da Vercel)',
    codigo: 'https://github.com/munhozmiguel873/notificacoes-api4-front',
  },
  {
    titulo: 'Sistema de Notificações (projeto em grupo)',
    oQueE: 'Sitema de Notificações JS',
    papelTitulo: 'A minha parte',
    papel: 'Testes',
    tecnologias: 'JS, JSX',
  },
]

export default function Projetos() {
  return (
    <section
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="py-12 border-t border-border"
    >
      <h2
        id="titulo-projetos"
        className="font-display text-2xl sm:text-3xl font-bold text-accent mb-6"
      >
        Projetos
      </h2>

      <ul className="divide-y divide-border">
        {projetos.map((projeto) => (
          <li key={projeto.titulo} className="py-6 first:pt-0 last:pb-0">
            <h3 className="font-display text-xl font-semibold text-accent mb-3">
              {projeto.titulo}
            </h3>

            <dl className="space-y-2 text-base text-text">
              <div>
                <dt className="inline font-semibold text-accent">O que é: </dt>
                <dd className="inline">{projeto.oQueE}</dd>
              </div>

              <div>
                <dt className="inline font-semibold text-accent">
                  {projeto.papelTitulo}:{' '}
                </dt>
                <dd className="inline">{projeto.papel}</dd>
              </div>

              <div>
                <dt className="inline font-semibold text-accent">
                  Tecnologias:{' '}
                </dt>
                <dd className="inline font-mono text-sm bg-surface px-2 py-0.5 rounded">
                  {projeto.tecnologias}
                </dd>
              </div>

              {projeto.link && (
                <div>
                  <dt className="inline font-semibold text-accent">Link: </dt>
                  <dd className="inline">
                    {projeto.link.startsWith('http') ? (
                      <a
                        href={projeto.link}
                        target="_blank"
                        rel="noreferrer"
                        className="break-all underline decoration-accent/50 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
                      >
                        {projeto.link}
                      </a>
                    ) : (
                      <span>{projeto.link}</span>
                    )}
                  </dd>
                </div>
              )}

              {projeto.codigo && (
                <div>
                  <dt className="inline font-semibold text-accent">Código: </dt>
                  <dd className="inline">
                    <a
                      href={projeto.codigo}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all underline decoration-accent/50 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
                    >
                      {projeto.codigo}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  )
}
