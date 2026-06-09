const weeklyMenu = [
  {
    day: 'Lunes',
    title: 'Pollo grillado con vegetales',
    description: 'Pechuga marinada, mix de hojas frescas, batatas al horno y dressing de limón.',
    kcal: '520 kcal',
    badge: 'Alta proteína',
  },
  {
    day: 'Miércoles',
    title: 'Wok de ternera y arroz integral',
    description: 'Cubos de carne salteados con vegetales crocantes y salsa suave de soja.',
    kcal: '610 kcal',
    badge: 'Energía sostenida',
  },
  {
    day: 'Viernes',
    title: 'Tarta mediterránea de verduras',
    description: 'Masa liviana, mix de vegetales asados, queso suave y ensalada de estación.',
    kcal: '470 kcal',
    badge: 'Opción veggie',
  },
];

const benefits = [
  'Menús equilibrados diseñados para jornadas largas de trabajo.',
  'Entrega puntual en oficinas, locales o domicilios particulares.',
  'Opciones clásicas, vegetarianas y sin TACC bajo pedido.',
  'Suscripciones flexibles por semana o por mes.',
];

const testimonials = [
  {
    name: 'Paula, RR. HH.',
    quote: 'Ordenamos para todo el equipo y nos resolvió almuerzos sin perder tiempo ni calidad.',
  },
  {
    name: 'Martín, freelancer',
    quote: 'Las porciones son abundantes y el menú cambia lo suficiente como para no aburrirme.',
  },
];

function App() {
  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="topbar">
          <div>
            <p className="brand">Sabores de Oficina</p>
            <p className="tagline">Viandas frescas para equipos y hogares</p>
          </div>
          <a className="ghost-button" href="#menu">
            Ver menú
          </a>
        </nav>

        <div className="hero-grid">
          <section className="hero-copy">
            <span className="eyebrow">Comida rica, práctica y hecha en serio</span>
            <h1>Viandas frescas para que comer bien no te corte el día.</h1>
            <p className="lead">
              Armamos menús semanales con ingredientes de estación, porciones completas y una
              experiencia simple para pedir desde la oficina o desde casa.
            </p>

            <div className="cta-row">
              <a className="primary-button" href="#suscripcion">
                Pedir viandas
              </a>
              <a className="secondary-button" href="#contacto">
                Hablar con ventas
              </a>
            </div>

            <ul className="metrics" aria-label="Indicadores del servicio">
              <li>
                <strong>24 h</strong>
                <span>de preparación y despacho</span>
              </li>
              <li>
                <strong>+15</strong>
                <span>opciones semanales</span>
              </li>
              <li>
                <strong>100%</strong>
                <span>ingredientes frescos</span>
              </li>
            </ul>
          </section>

          <aside className="hero-card">
            <p className="card-label">Menú destacado</p>
            <div className="menu-highlight">
              <span className="menu-badge">Hoy</span>
              <h2>Box ejecutivo</h2>
              <p>Entrada, plato principal, opción saludable y postre liviano.</p>
              <div className="price-row">
                <strong>$8.500</strong>
                <span>por unidad</span>
              </div>
            </div>

            <div className="delivery-note">
              <p>Entregas de lunes a viernes entre 11:30 y 14:00.</p>
            </div>
          </aside>
        </div>
      </header>

      <main>
        <section className="section" id="menu">
          <div className="section-heading">
            <span className="eyebrow">Menú semanal</span>
            <h2>Opciones pensadas para rotar sabores sin complicarte.</h2>
          </div>

          <div className="menu-grid">
            {weeklyMenu.map((item) => (
              <article className="menu-card" key={item.day}>
                <div className="card-top">
                  <span>{item.day}</span>
                  <span>{item.badge}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <footer>
                  <strong>{item.kcal}</strong>
                  <span>por porción</span>
                </footer>
              </article>
            ))}
          </div>
        </section>

        <section className="section split-section">
          <div>
            <span className="eyebrow">Por qué elegirnos</span>
            <h2>Servicio ágil para empresas que cuidan la pausa del mediodía.</h2>
            <p className="section-copy">
              Nuestro objetivo es resolver almuerzos con una propuesta confiable, sabrosa y
              visualmente clara para decidir rápido.
            </p>
          </div>

          <ul className="benefits-list">
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </section>

        <section className="section" id="suscripcion">
          <div className="section-heading">
            <span className="eyebrow">Planes</span>
            <h2>Suscripciones simples para ordenar en pocos pasos.</h2>
          </div>

          <div className="pricing-grid">
            <article className="pricing-card">
              <h3>Plan semanal</h3>
              <p>Ideal para probar el servicio o cubrir algunos días de trabajo.</p>
              <strong>$38.000</strong>
              <span>5 viandas</span>
            </article>
            <article className="pricing-card featured">
              <h3>Plan empresa</h3>
              <p>Diseñado para equipos con entrega coordinada y factura mensual.</p>
              <strong>Consultar</strong>
              <span>Desde 10 viandas</span>
            </article>
            <article className="pricing-card">
              <h3>Plan mensual</h3>
              <p>La opción más conveniente para rutina estable y mejor organización.</p>
              <strong>$136.000</strong>
              <span>20 viandas</span>
            </article>
          </div>
        </section>

        <section className="section testimonials-section">
          <div className="section-heading">
            <span className="eyebrow">Experiencia real</span>
            <h2>Lo que valoran quienes ya encargan viandas con nosotros.</h2>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <figure className="testimonial-card" key={testimonial.name}>
                <blockquote>“{testimonial.quote}”</blockquote>
                <figcaption>{testimonial.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="cta-banner" id="contacto">
          <div>
            <span className="eyebrow">Contacto</span>
            <h2>Armemos una propuesta para tu empresa o grupo de trabajo.</h2>
          </div>

          <a className="primary-button dark" href="mailto:ventas@saboresdeoficina.com">
            Solicitar presupuesto
          </a>
        </section>
      </main>
    </div>
  );
}

export default App;