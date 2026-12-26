const projects = [
  {
    id: 'editor',
    title: 'Editor de programas académicos',
    type: 'Full Stack',
    tech: ['Next.js', 'TypeScript', 'WordPress', 'WooCommerce'],
    icon: 'M3 4H21V20H3ZM3 9H21M9 9V20M6 6.5H7',
    intro: 'Desarrollé un editor para que el equipo comercial de cuatro países pudiera gestionar inscripciones, temarios y avisos desde un solo lugar.',
    problem: 'Cada vez que Comercial necesitaba abrir inscripciones o actualizar la ficha de un programa, tenía que pedir el cambio a TI.',
    work: 'Validé la maqueta con Comercial y conecté el editor en Next.js a la API REST de cada sitio. Habilité la edición de programas publicados en WooCommerce y la validación en el servidor del HTML de los avisos.',
    result: 'Los equipos de Chile, México, Colombia y Argentina pueden actualizar la disponibilidad, la descripción, los objetivos, el público, el temario y su PDF, además del aviso superior de cada ficha.'
  },
  {
    id: 'payments',
    title: 'Confirmación de pagos',
    type: 'Backend',
    tech: ['PHP', 'Laravel', 'Webhooks', 'n8n'],
    icon: 'M2 5H22V19H2ZM2 10H22M6 15H10',
    intro: 'Corregí el cálculo de cuotas pagadas para que un intento de cobro rechazado quedara fuera del total.',
    problem: 'El contador del proveedor incluía todos los intentos de cobro de una suscripción. Si el primer intento fallaba y el segundo se aprobaba, ambos podían contar como pagos.',
    work: 'Implementé la verificación en Laravel. Cuando llega un webhook, el backend usa el identificador recibido para consultar el detalle de la operación y comprobar su estado antes de enviar los datos a n8n.',
    result: 'El flujo de cobranza cuenta solo los pagos aprobados. En el caso de un rechazo seguido de un cobro exitoso, registra una sola cuota pagada.'
  },
  {
    id: 'crm',
    title: 'Integración del catálogo con HubSpot',
    type: 'Backend',
    tech: ['Python', 'FastAPI', 'Pydantic', 'pytest'],
    icon: 'M3 3H10V10H3ZM14 14H21V21H14ZM10 6H18V14M14 18H6V10',
    intro: 'Incorporé un nuevo tipo de programa académico en el sitio web, la librería compartida, la API y el CRM.',
    problem: 'El catálogo necesitaba una nueva categoría de programa. Para que llegara a HubSpot, cada componente de la integración tenía que reconocerla.',
    work: 'Actualicé el sitio, la librería compartida en PHP, el servicio en Python y la configuración del CRM. Comparé los esquemas de datos y usé pruebas automatizadas con pytest para detectar diferencias entre los sistemas.',
    result: 'El equipo pudo clasificar el nuevo tipo de programa en el catálogo web y conservar esa misma categoría en HubSpot.'
  },
  {
    id: 'receipts',
    title: 'Lectura de comprobantes',
    type: 'Datos',
    tech: ['n8n', 'OCR', 'BigQuery'],
    icon: 'M5 2H15L20 7V22H5ZM14 2V8H20M9 12H16M9 16H14',
    intro: 'Automaticé la extracción de folios, montos y fechas desde archivos PDF para que Finanzas pudiera revisar los casos incompletos antes de la carga.',
    problem: 'Al leer ciertos comprobantes, el reconocimiento óptico de caracteres (OCR) separaba los encabezados y los datos en dos tablas. El texto contenía el monto, pero el flujo no siempre lo encontraba.',
    work: 'Comparé ejecuciones de n8n paso a paso. Ajusté la extracción para buscar la fila de datos también en la tabla siguiente y normalicé las fechas para BigQuery.',
    result: 'El flujo recupera los datos de las tablas divididas. Si falta el monto o la fecha, detiene la carga para que Finanzas revise el comprobante.'
  }
];

const cards = document.querySelector('#cards');
const dialog = document.querySelector('dialog');
const filters = document.querySelectorAll('.filters button');
const story = document.querySelector('#story');

function openProject(project) {
  dialog.querySelector('#category').textContent = 'ADIPA · ' + project.type;
  dialog.querySelector('#caseTitle').textContent = project.title;
  story.replaceChildren();

  for (const [title, description] of [
    ['El problema', project.problem],
    ['Mi aporte', project.work],
    ['Resultado', project.result]
  ]) {
    const heading = document.createElement('h3');
    heading.textContent = title;
    const paragraph = document.createElement('p');
    paragraph.textContent = description;
    story.append(heading, paragraph);
  }

  const tech = document.createElement('p');
  tech.className = 'tools';
  tech.textContent = project.tech.join(' · ');
  story.append(tech);
  dialog.showModal();
  dialog.scrollTop = 0;
}

function showProjects(filter) {
  cards.replaceChildren();
  for (const project of projects) {
    if (filter !== 'Todos' && filter !== project.type) continue;
    const card = document.createElement('button');
    card.className = 'card ' + project.id;
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', 'Ver proyecto · ' + project.title);
    card.innerHTML = `
      <span class="headcard">
        <span class="icon">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="27" fill="none"
               stroke="currentColor" stroke-width="1.65" stroke-linejoin="round">
            <path d="${project.icon}"/>
          </svg>
        </span>
        <span class="meta">${project.type}</span>
      </span>
      <span class="title">${project.title}</span>
      <span class="desc">${project.intro}</span>
      <span class="tools">${project.tech.join(' · ')}</span>
      <span class="more">Ver proyecto
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"
             fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 12h17m-7-7 7 7-7 7"/>
        </svg>
      </span>`;
    card.addEventListener('click', () => openProject(project));
    cards.append(card);
  }
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
    showProjects(filter.textContent);
  });
}

dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
showProjects('Todos');
