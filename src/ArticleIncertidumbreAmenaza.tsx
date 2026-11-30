import { useEffect } from 'react';
import { Header } from '../Header';
import { Footer } from '../Footer';

export function ArticleIncertidumbreAmenaza() {
  useEffect(() => {
    document.title =
      'Incertidumbre, ansiedad y sensación de amenaza ante cambios sociales | Cuidado Emocional';

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Cómo gestionar la incertidumbre, la ansiedad y la sensación de amenaza tras escenarios políticos o sociales tensos con herramientas prácticas de TCC y PNL.'
      );
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute(
      'href',
      'https://www.cuidadoemocional.com/incertidumbre-amenaza-ansiedad'
    );

    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-32 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white shadow-sm mt-8 mb-12 rounded-2xl">
        <div className="mb-10 border-b border-gray-100 pb-8">
          <p className="text-emerald-600 font-semibold mb-3 tracking-wide uppercase text-sm">
            Gestión Emocional
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Incertidumbre, ansiedad y sensación de amenaza: cómo regular el malestar ante lo que ocurre fuera
          </h1>
          <p className="text-gray-600 text-sm">Cuidado Emocional • Noviembre 2026</p>
        </div>

        <div className="prose prose-lg prose-emerald max-w-none text-gray-700 space-y-6">
          <p className="text-xl leading-relaxed text-gray-600">
            Cuando el clima social o político cambia de forma brusca o polarizada, muchas personas notan un nudo en el estómago, inquietud constante o la sensación de que algo importante está en riesgo.
          </p>
          <p>
            Esa mezcla de <strong>incertidumbre, ansiedad y sensación de amenaza</strong> no surge de la nada: aparece cuando el cerebro percibe que se ven comprometidos aspectos sensibles como la seguridad, los derechos, la convivencia o los valores propios, al tiempo que falta certeza sobre lo que vendrá después.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Por qué el ruido externo dispara la ansiedad interna
          </h2>
          <p>
            Ante una situación percibida como amenazante, es habitual buscar alivio intentando predecirlo todo o vigilando cada novedad. Sin embargo, el consumo continuo de noticias, opiniones polarizadas y debates en redes mantiene al sistema nervioso en estado de vigilancia, dificultando el descanso y alimentando el catastrofismo.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4">
            Herramientas prácticas desde la TCC y la PNL
          </h2>

          <h3 className="text-2xl font-semibold text-emerald-800 mt-8 mb-3">
            1. Pon límites claros a la sobreexposición informativa
          </h3>
          <p>
            Estar conectada o conectado todo el día no te da más control sobre el futuro, pero sí agota tu capacidad de regulación. Define uno o dos momentos breves al día para informarte en fuentes fiables y evita leer comentarios o discusiones en momentos de cansancio o antes de dormir.
          </p>

          <h3 className="text-2xl font-semibold text-emerald-800 mt-8 mb-3">
            2. Separa lo que no puedes controlar de tu círculo de influencia
          </h3>
          <p>
            Desde la <strong>Terapia Cognitivo-Conductual (TCC)</strong>, resulta muy útil diferenciar entre los escenarios amplios o futuros que escapan a tu decisión individual y las acciones concretas que sí están en tu mano hoy: cómo cuidas tu sueño, qué conversaciones eliges sostener, cómo te relacionas con tu entorno cercano y qué hábitos protegen tu equilibrio.
          </p>

          <h3 className="text-2xl font-semibold text-emerald-800 mt-8 mb-3">
            3. Vuelve al cuerpo y al presente inmediato
          </h3>
          <p>
            La sensación de amenaza proyecta la mente hacia el futuro, mientras que tu cuerpo vive el momento presente. Tomar conciencia del apoyo de los pies en el suelo, alargar suavemente la exhalación al respirar durante un par de minutos y orientar la atención hacia una tarea cotidiana concreta ayuda a reducir la activación física y a recuperar claridad.
          </p>

          <div className="bg-emerald-50 p-8 rounded-xl border-l-4 border-emerald-600 my-10 not-prose">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Un espacio para ordenar lo que te genera inquietud
            </h2>
            <p className="text-gray-700 mb-6">
              Si la incertidumbre o la ansiedad te están pasando factura en tu día a día, en{' '}
              <strong>Cuidado Emocional</strong> trabajamos con herramientas prácticas de{' '}
              <strong>TCC y PNL</strong>, de forma presencial en <strong>Girona</strong> y{' '}
              <strong>online</strong>, tanto en castellano como en catalán.
            </p>
            <div className="flex flex-wrap gap-3 items-center">
              <button
                onClick={() => {
                  sessionStorage.setItem('scrollToContact', 'true');
                  window.location.href = '/';
                }}
                className="inline-block bg-emerald-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                Solicitar información
              </button>
              <a
                href="/terapia-girona"
                className="inline-block bg-white text-emerald-800 border border-emerald-600 font-medium px-5 py-3 rounded-lg hover:bg-emerald-100 transition-colors"
              >
                Terapia en Girona →
              </a>
              <a
                href="/terapia-online"
                className="inline-block bg-white text-emerald-800 border border-emerald-600 font-medium px-5 py-3 rounded-lg hover:bg-emerald-100 transition-colors"
              >
                Terapia online →
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
