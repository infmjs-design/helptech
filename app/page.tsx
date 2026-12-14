import Image from "next/image";
import OpenNow from "./components/OpenNow";

const WHATSAPP_URL =
  "https://wa.me/558186669219?text=Ol%C3%A1!%20Quero%20solicitar%20um%20diagn%C3%B3stico%20da%20HelpTech.";

const MANUTENCAO = [
  {
    titulo: "Informática",
    descricao: "Manutenção e melhoria de computadores para casa e empresa.",
    itens: ["PC e notebook", "Upgrade", "Formatação"],
  },
  {
    titulo: "Redes",
    descricao: "Internet funcionando bem em todos os cômodos e setores.",
    itens: ["Wi-Fi", "Roteadores", "Cabeamento"],
  },
  {
    titulo: "Eletroeletrônicos",
    descricao: "Reparo de aparelhos eletrônicos do dia a dia.",
    itens: ["Fontes", "Monitores", "Câmeras"],
  },
  {
    titulo: "Eletrodomésticos",
    descricao: "Conserto de aparelhos da casa e da cozinha.",
    itens: ["Liquidificador", "Micro-ondas", "Ventiladores"],
  },
  {
    titulo: "Comercial",
    descricao: "Equipamentos do comércio e do escritório em dia.",
    itens: ["PDV", "Impressoras", "Balanças"],
  },
  {
    titulo: "Academias e clínicas",
    descricao: "Manutenção de equipamentos de academias e clínicas.",
    itens: ["Esteiras", "Escadas", "Bikes"],
  },
];

const DIGITAL = [
  {
    titulo: "Aplicativos, sistemas e sites",
    descricao:
      "Desenvolvimento e manutenção de aplicativos, sistemas e sites para o seu negócio.",
    itens: ["Aplicativos", "Sistemas", "Sites"],
  },
  {
    titulo: "Tráfego e marketing digital",
    descricao:
      "Divulgação do seu negócio na internet para atrair mais clientes.",
    itens: ["Tráfego", "Marketing digital", "Presença online"],
  },
  {
    titulo: "Automação e agentes de IA",
    descricao:
      "Automação do atendimento e agentes de IA para organizar o trabalho repetitivo.",
    itens: ["WhatsApp", "n8n", "CRM"],
  },
];

const BAIRROS = [
  "Piedade",
  "Candeias",
  "Barra de Jangada",
  "Prazeres",
  "Massangana",
];

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero" aria-labelledby="titulo-principal">
        <div className="container hero__grid">
          <div>
            <span className="kicker">Piedade • Jaboatão dos Guararapes</span>
            <h1 id="titulo-principal">
              Assistência técnica e{" "}
              <span className="hl">soluções digitais</span> para o seu dia a
              dia
            </h1>
            <p className="hero__lead">
              Informática, redes, eletroeletrônicos, eletrodomésticos,
              equipamentos comerciais e de academias — e soluções digitais
              para o seu negócio: aplicativos, sistemas, sites, tráfego,
              marketing digital, automação e agentes de IA.
            </p>
            <div className="hero__actions">
              <a
                className="btn btn--wa"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar diagnóstico no WhatsApp
              </a>
              <a className="btn btn--ghost" href="#servicos">
                Ver serviços
              </a>
            </div>
            <p className="hero__meta">
              <span>
                <span className="dot" aria-hidden="true" />
                WhatsApp: (81) 8666-9219
              </span>
              <span>Seg a sex, 9h–18h • Sáb, 9h–12h</span>
              <span>Jaboatão praias e adjacências</span>
            </p>
          </div>
          <figure className="hero__figure">
            <Image
              src="/hero.jpg"
              alt="Técnico da HelpTech com multímetro e placas eletrônicas — especialista em eletrônica"
              width={1024}
              height={1536}
              priority
            />
          </figure>
        </div>
      </section>

      {/* ---------- Manutenção ---------- */}
      <section className="section" id="servicos" aria-labelledby="titulo-servicos">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Manutenção e reparos</span>
            <h2 id="titulo-servicos">Serviços de manutenção</h2>
            <p>
              Reparo técnico para quase tudo: do computador ao micro-ondas,
              do Wi-Fi da casa aos equipamentos do comércio, da academia e da
              clínica.
            </p>
          </div>
          <figure className="services-media">
            <Image
              src="/manutencao.jpg"
              alt="Técnico da HelpTech consertando um micro-ondas"
              width={1024}
              height={1536}
            />
          </figure>
          <div className="cards">
            {MANUTENCAO.map((s) => (
              <article className="card" key={s.titulo}>
                <h3>{s.titulo}</h3>
                <p>{s.descricao}</p>
                <ul>
                  {s.itens.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Soluções digitais ---------- */}
      <section
        className="section section--alt"
        id="digital"
        aria-labelledby="titulo-digital"
      >
        <div className="container">
          <div className="section-head">
            <span className="kicker">Soluções digitais</span>
            <h2 id="titulo-digital">Tecnologia para o seu negócio crescer</h2>
            <p>
              Além da manutenção, a HelpTech desenvolve e cuida da parte
              digital do seu negócio — do site ao atendimento automatizado.
            </p>
          </div>
          <div className="cards">
            {DIGITAL.map((s) => (
              <article className="card card--digital" key={s.titulo}>
                <h3>{s.titulo}</h3>
                <p>{s.descricao}</p>
                <ul>
                  {s.itens.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Por que escolher ---------- */}
      <section className="section" id="por-que" aria-labelledby="titulo-por-que">
        <div className="container why__grid">
          <div>
            <span className="kicker">Por que escolher a HelpTech</span>
            <h2 id="titulo-por-que">Atendimento direto, sem enrolação</h2>
            <div className="why__list">
              <div className="why__item">
                <span className="why__icon" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <h3>Diagnóstico claro e transparente</h3>
                  <p>
                    Você entende o que está acontecendo com o seu equipamento
                    antes de decidir o reparo.
                  </p>
                </div>
              </div>
              <div className="why__item">
                <span className="why__icon" aria-hidden="true">
                  💬
                </span>
                <div>
                  <h3>Atendimento rápido no WhatsApp</h3>
                  <p>
                    Orçamento e agendamento direto pelo WhatsApp, sem
                    burocracia.
                  </p>
                </div>
              </div>
              <div className="why__item">
                <span className="why__icon" aria-hidden="true">
                  🏠
                </span>
                <div>
                  <h3>Suporte residencial e empresarial</h3>
                  <p>
                    Atendimento para casas, comércios, academias e clínicas
                    da região.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <figure className="why__figure">
            <Image
              src="/por-que.jpg"
              alt="Técnico da HelpTech ao lado de um micro-ondas consertado"
              width={1024}
              height={1536}
            />
          </figure>
        </div>
      </section>

      {/* ---------- Área e horários ---------- */}
      <section
        className="section section--alt"
        id="area"
        aria-labelledby="titulo-area"
      >
        <div className="container">
          <div className="section-head">
            <span className="kicker">Onde atendemos</span>
            <h2 id="titulo-area">Área de atendimento e horários</h2>
          </div>
          <div className="info-grid">
            <div className="info-card">
              <h3>📍 Área de atendimento</h3>
              <p>
                Atendemos Jaboatão praias e adjacências, em Piedade e
                região:
              </p>
              <ul className="chips" aria-label="Bairros atendidos">
                {BAIRROS.map((b) => (
                  <li className="chip" key={b}>
                    {b}
                  </li>
                ))}
                <li className="chip">e região</li>
              </ul>
            </div>
            <div className="info-card" id="horarios">
              <h3>🕐 Horários de atendimento</h3>
              <table className="hours">
                <tbody>
                  <tr>
                    <th scope="row">Segunda a sexta</th>
                    <td>9h às 18h</td>
                  </tr>
                  <tr>
                    <th scope="row">Sábado</th>
                    <td>9h às 12h</td>
                  </tr>
                  <tr>
                    <th scope="row">Domingo</th>
                    <td>Fechado</td>
                  </tr>
                </tbody>
              </table>
              <OpenNow />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Contato ---------- */}
      <section className="section" id="contato" aria-labelledby="titulo-contato">
        <div className="container cta__grid">
          <figure className="cta__figure">
            <Image
              src="/chama.jpg"
              alt="Técnico da HelpTech dizendo: é só chamar!"
              width={1024}
              height={1536}
            />
          </figure>
          <div>
            <span className="kicker">Contato</span>
            <h2 id="titulo-contato">É só chamar!</h2>
            <p>
              Descreva o problema ou o que você precisa pelo WhatsApp. O
              atendimento é direto e o diagnóstico é feito com transparência.
            </p>
            <ul className="contact-list">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="icon" aria-hidden="true">
                    💬
                  </span>
                  WhatsApp <span>(81) 8666-9219</span>
                </a>
              </li>
              <li>
                <a href="mailto:helptech.pe@gmail.com">
                  <span className="icon" aria-hidden="true">
                    ✉️
                  </span>
                  E-mail <span>helptech.pe@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="#area">
                  <span className="icon" aria-hidden="true">
                    📍
                  </span>
                  Localização <span>Piedade, Jaboatão dos Guararapes — PE</span>
                </a>
              </li>
            </ul>
            <a
              className="btn btn--wa btn--block"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp agora
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
