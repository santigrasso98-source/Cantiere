/* ==========================================================================
   Datos centralizados de Cantiere, Arquitectura & Construcción
   Para sumar fotos, descripciones o nuevas obras solo editá este archivo.
   ========================================================================== */

window.CANTIERE_DATA = {
  site: {
    whatsappDisplay: '+54 9 11 5833 9630',
    whatsappUrl: 'https://wa.me/5491158339630',
    email: 'cantiere.obra@gmail.com',
    emailUrl: 'mailto:cantiere.obra@gmail.com',
    instagramHandle: '@cantiere.arquitectura',
    instagramUrl: 'https://instagram.com/cantiere.arquitectura',

    // URL de tu Web App de Google Apps Script (ver SETUP-FORMULARIO.md)
    formEndpoint: 'https://script.google.com/macros/s/AKfycbzlzdGFFJNKIS0r5cWQTADj_1nuCzhUn-aarxZBU5SKbwj9VBlos2BnMFNidkcFJUv6BQ/exec',

    // Fotos especiales de la home (dejar '' si todavía falta subir la imagen)
    heroDeskFoto: 'fotos/sevilla-01.jpg',
    heroDeskAlt: 'Contrafrente con patio y jardín en Sevilla 2954, Barrio Parque',
    heroMovilFoto: 'fotos/bc-santo-tomas-02.jpg',
    heroMovilAlt: 'Casa ST-332 en obra al atardecer, Pilar',
    directorFoto: 'fotos/santiago-grasso.jpg',
    directorAlt: 'Arq. Santiago Grasso, director de Cantiere'
  },

  // Orden = orden "Destacadas"
  obras: [
    {
      slug: 'sevilla-2954',
      nombre: 'Sevilla 2954',
      barrio: 'Barrio Parque, CABA',
      zona: 'CABA',
      estado: 'Entregada',
      tipo: 'Reforma / Ampliación',
      descripcion: 'Reforma integral y ampliación de 90 m² en Barrio Parque, con intervención en todos los ambientes de la casa. Renovamos todas las instalaciones, integramos la cocina con el comedor y construimos desde cero tres baños completos, un baño de servicio y un toilette. Además rediseñamos el contrafrente para abrir el estar al patio y al jardín con carpinterías negras de piso a techo, sumamos una lucarna vidriada para ganar luz natural y terminamos los interiores con pisos de madera en espiga, revestimientos piedra y griferías negras.',
      fotos: [
        { src: 'fotos/sevilla-01.jpg', pos: '52%', alt: 'Sevilla 2954, contrafrente con patio y jardín en Barrio Parque, CABA' },
        { src: 'fotos/sevilla-02.jpg', pos: '50%', alt: 'Sevilla 2954, fachada de terraza y carpinterías en Barrio Parque, CABA' },
        { src: 'fotos/sevilla-03.jpg', pos: '50%', alt: 'Sevilla 2954, lucarna vidriada en Barrio Parque, CABA' },
        { src: 'fotos/sevilla-04.jpg', pos: '58%', alt: 'Sevilla 2954, baño con bañera exenta y revestimiento piedra en Barrio Parque, CABA' },
        { src: 'fotos/sevilla-05.jpg', pos: '50%', alt: 'Sevilla 2954, estar con arco de carpintería negra, piso de madera en espiga y vista al jardín en Barrio Parque, CABA' }
      ]
    },
    {
      slug: 'casa-st-332',
      nombre: 'Casa ST-332',
      barrio: 'Pilar, GBA',
      zona: 'Zona Norte',
      estado: 'En obra',
      tipo: 'Obra nueva',
      etapa: 'Terminaciones',
      entrega: 'Febrero 2027',
      descripcion: 'Diseño y construcción desde cero de una casa en una planta en Pilar, sobre un lote de 500 m², con 140 m² cubiertos y 40 m² semicubiertos. El programa resuelve cocina, estar y comedor integrados, lavadero independiente, dos dormitorios con baño compartido y dormitorio principal en suite. Ejecutada en construcción tradicional, actualmente en etapa de terminaciones.',
      // 4 fotos disponibles (falta la 5° foto: render). 1° losa al atardecer.
      fotos: [
        { src: 'fotos/bc-santo-tomas-02.jpg', pos: '50%', alt: 'Casa ST-332, losa en obra al atardecer en Pilar' },
        { src: 'fotos/bc-santo-tomas-01.jpg', pos: '50%', alt: 'Casa ST-332, paredes de ladrillo con escalera' },
        { src: 'fotos/bc-santo-tomas-03.jpg', pos: '50%', alt: 'Casa ST-332, estructura de columnas y vigas' },
        { src: 'fotos/bc-santo-tomas-04.jpg', pos: '50%', alt: 'Casa ST-332, muros y viguetas de techo' }
      ]
    },
    {
      slug: 'malabia-2360',
      nombre: 'Malabia 2360',
      barrio: 'Palermo, CABA',
      zona: 'CABA',
      estado: 'Entregada',
      tipo: 'Reforma / Ampliación',
      descripcion: 'Reforma integral de baños en Palermo. Revestimos pisos y paredes en porcelanato símil mármol blanco vetado, diseñamos vanitories en madera con mesadas blancas a medida e incorporamos mamparas de vidrio, bañera exenta, nichos iluminados y tiras LED perimetrales en cielorraso.',
      fotos: [
        { src: 'fotos/malabia-01.jpg', pos: '58%', alt: 'Malabia 2360, baño con ducha en Palermo, CABA' },
        { src: 'fotos/malabia-02.jpg', pos: '65%', alt: 'Malabia 2360, vanitory y espejo iluminado en Palermo, CABA' },
        { src: 'fotos/malabia-03.jpg', pos: '55%', alt: 'Malabia 2360, baño con bañera exenta y nichos iluminados en Palermo, CABA' },
        { src: 'fotos/malabia-04.jpg', pos: '48%', alt: 'Malabia 2360, vanitory de madera y mesada blanca en Palermo, CABA' }
      ]
    },
    {
      slug: 'coronel-diaz-2142',
      nombre: 'Coronel Díaz 2142',
      barrio: 'Palermo, CABA',
      zona: 'CABA',
      estado: 'Entregada',
      tipo: 'Reforma / Ampliación',
      descripcion: 'Reforma completa de baño en Palermo. Renovamos instalaciones, revestimientos en porcelanato claro y piedra gris, vanitory a medida con mesada blanca y espejo retroiluminado, sumando ducha con mampara de vidrio, desagüe lineal y nichos iluminados.',
      fotos: [
        { src: 'fotos/coronel-diaz-01.jpg', pos: '65%', alt: 'Coronel Díaz 2142, Palermo, CABA: foto 1 de 3' },
        { src: 'fotos/coronel-diaz-02.jpg', pos: '60%', alt: 'Coronel Díaz 2142, Palermo, CABA: foto 2 de 3' },
        { src: 'fotos/coronel-diaz-03.jpg', pos: '32%', alt: 'Coronel Díaz 2142, Palermo, CABA: foto 3 de 3' }
      ]
    },
    {
      slug: 'monroe-2145',
      nombre: 'Monroe 2145',
      barrio: 'Núñez, CABA',
      zona: 'CABA',
      estado: 'En obra',
      tipo: 'Reforma / Ampliación',
      etapa: 'Terminaciones',
      entrega: 'Enero 2027',
      descripcion: 'Reforma integral de cocina y baños en Núñez, actualmente en etapa de terminaciones. Abrimos un paso más amplio para integrar la cocina con el comedor y reemplazamos todas las aberturas antiguas de hierro por carpinterías de aluminio con DVH. Además renovamos instalaciones, pisos de porcelanato y revestimientos cerámicos verticales en tonos neutros y celestes, preparando los ambientes para la colocación de mobiliario, artefactos y griferías.',
      fotos: [
        { src: 'fotos/monroe-01.jpg', pos: '50%', alt: 'Monroe 2145, baño principal en terminaciones en Núñez, CABA' },
        { src: 'fotos/monroe-02.jpg', pos: '55%', alt: 'Monroe 2145, cocina y pisos en terminaciones en Núñez, CABA' },
        { src: 'fotos/monroe-03.jpg', pos: '50%', alt: 'Monroe 2145, colocación de revestimiento en baño en Núñez, CABA' }
      ]
    },
    {
      slug: 'larrea-1263',
      nombre: 'Larrea 1263',
      barrio: 'Recoleta, CABA',
      zona: 'CABA',
      estado: 'Entregada',
      tipo: 'Reforma / Ampliación',
      descripcion: 'Reforma integral de cocina, lavadero y baños en Recoleta. Proyectamos amoblamientos blancos de líneas limpias con detalles en madera, mesadas claras e iluminación LED bajo alacena, y renovamos los baños con porcelanato en tonos arena, mampara de vidrio, nichos iluminados y bachas a medida.',
      // 1° la cocina (larrea-03.jpg), encuadres 78%, 72%, 60%, 50%, 55%
      fotos: [
        { src: 'fotos/larrea-03.jpg', pos: '78%', alt: 'Larrea 1263, cocina reformada en Recoleta, CABA' },
        { src: 'fotos/larrea-04.jpg', pos: '72%', alt: 'Larrea 1263, lavadero reformado en Recoleta, CABA' },
        { src: 'fotos/larrea-01.jpg', pos: '60%', alt: 'Larrea 1263, baño principal en Recoleta, CABA' },
        { src: 'fotos/larrea-02.jpg', pos: '50%', alt: 'Larrea 1263, ducha con mampara en Recoleta, CABA' },
        { src: 'fotos/larrea-05.jpg', pos: '55%', alt: 'Larrea 1263, detalle de bacha en Recoleta, CABA' }
      ]
    },
    {
      slug: 'parana-2879',
      nombre: 'Paraná 2879',
      barrio: 'Olivos, GBA',
      zona: 'Zona Norte',
      estado: 'Entregada',
      tipo: 'Reforma / Ampliación',
      descripcion: 'Reforma completa de baño en Olivos. Combinamos porcelanato piedra en tonos claros con vanitory y mueble de guardado empotrado en madera, mesada blanca y mampara corrediza de vidrio esmerilado, resolviendo la ducha con desagüe lineal y nicho iluminado.',
      fotos: [
        { src: 'fotos/parana-01.jpg', pos: '60%', alt: 'Paraná 2879, vanitory de madera y mampara esmerilada en Olivos, GBA' },
        { src: 'fotos/parana-02.jpg', pos: '48%', alt: 'Paraná 2879, ducha con nicho iluminado y mueble de guardado en Olivos, GBA' },
        { src: 'fotos/parana-03.jpg', pos: '52%', alt: 'Paraná 2879, interior de ducha con desagüe lineal y nicho LED en Olivos, GBA' },
        { src: 'fotos/parana-04.jpg', pos: '55%', alt: 'Paraná 2879, vista general del baño reformado en Olivos, GBA' }
      ]
    },
    {
      slug: 'casa-lc-69',
      nombre: 'Casa LC-69',
      barrio: 'Pilar, GBA',
      zona: 'Zona Norte',
      estado: 'Entregada',
      tipo: 'Reforma / Ampliación',
      descripcion: 'Reforma de galería y baño en Pilar. En la galería exterior reemplazamos el piso cerámico existente por porcelanato y corregimos las pendientes originales. Además renovamos por completo el baño: ejecutamos a nuevo las instalaciones sanitarias, desagües y electricidad, retiramos la antigua bañera para construir un receptáculo de ducha con mampara de paño fijo transparente y equipamos el espacio con griferías FV Libby y sanitarios Ferrum.',
      fotos: [
        { src: 'fotos/casa-lc-69-01.jpg', pos: '45%', alt: 'Casa LC-69, galería cubierta con techo de madera oscura y vista al jardín en Pilar, GBA' },
        { src: 'fotos/casa-lc-69-02.jpg', pos: '52%', alt: 'Casa LC-69, comedor exterior en galería y jardín en Pilar, GBA' },
        { src: 'fotos/casa-lc-69-03.jpg', pos: '50%', alt: 'Casa LC-69, baño reformado con ducha y mampara en Pilar, GBA' },
        { src: 'fotos/casa-lc-69-04.jpg', pos: '58%', alt: 'Casa LC-69, vanitory suspendido y espejo amplio en Pilar, GBA' }
      ]
    },
    {
      slug: 'casa-lc-45',
      nombre: 'Casa LC-45',
      barrio: 'Pilar, GBA',
      zona: 'Zona Norte',
      estado: 'Entregada',
      tipo: 'Reforma / Ampliación',
      descripcion: 'Reforma y ampliación de vivienda en Pilar. Instalamos un sistema de calefacción por radiadores en todos los ambientes de la casa y ejecutamos cielorrasos de Durlock en el dormitorio principal y el baño en suite. Además ampliamos la superficie para incorporar una oficina con dos puestos de trabajo, un lavadero independiente y un baño de servicio.',
      fotos: [
        { src: 'fotos/casa-lc-45-01.jpg', pos: '65%', alt: 'Casa LC-45, dormitorio principal con vista al jardín en Pilar, GBA' },
        { src: 'fotos/casa-lc-45-02.jpg', pos: '68%', alt: 'Casa LC-45, vista interior del dormitorio y mobiliario en Pilar, GBA' },
        { src: 'fotos/casa-lc-45-03.jpg', pos: '60%', alt: 'Casa LC-45, escritorio con puerta de madera y salida al exterior en Pilar, GBA' },
        { src: 'fotos/casa-lc-45-04.jpg', pos: '62%', alt: 'Casa LC-45, estudio con puesto doble de trabajo en Pilar, GBA' },
        { src: 'fotos/casa-lc-45-05.jpg', pos: '55%', alt: 'Casa LC-45, baño con ducha y revestimiento porcelanato en Pilar, GBA' },
        { src: 'fotos/casa-lc-45-06.jpg', pos: '32%', alt: 'Casa LC-45, quincho cerrado con techo de madera, parrilla y vista al jardín en Pilar, GBA' }
      ]
    },
    {
      slug: 'casa-lc-162',
      nombre: 'Casa LC-162',
      barrio: 'Pilar, GBA',
      zona: 'Zona Norte',
      estado: 'Entregada',
      tipo: 'Interiorismo',
      descripcion: 'Proyecto de interiorismo para living y comedor en Pilar. Diseñamos el cielorraso suspendido con iluminación LED perimetral, el mueble divisor de TV a medida y la selección integral de mobiliario, cortinados, paleta de colores neutros y luminaria lineal sobre la mesa principal.',
      fotos: [
        { src: 'fotos/casa-lc-162-01.jpg', pos: '58%', alt: 'Casa LC-162, living comedor con cielorraso iluminado y mobiliario a medida en Pilar, GBA' },
        { src: 'fotos/casa-lc-162-02.jpg?v=2', pos: '55%', alt: 'Casa LC-162, comedor principal con luminaria lineal y vista a la galería en Pilar, GBA' }
      ]
    },
    {
      slug: 'departamento-sg-201',
      nombre: 'Departamento SG-201',
      barrio: 'Pilar, GBA',
      zona: 'Zona Norte',
      estado: 'Entregada',
      tipo: 'Interiorismo',
      descripcion: 'Interiorismo de estar en Pilar con una estética contemporánea en contraste con la losa de hormigón visto. Definimos la paleta en tonos grafito, gris y madera natural, diseñamos el rack de TV a medida y elegimos el mobiliario, los cortinados y la luminaria lineal colgante.',
      fotos: [
        { src: 'fotos/departamento-sg-201-01.jpg', pos: '55%', alt: 'Departamento SG-201, living con losa de hormigón visto, pared grafito y mueble de TV en Pilar, GBA' },
        { src: 'fotos/departamento-sg-201-02.jpg', pos: '52%', alt: 'Departamento SG-201, estar con luminaria lineal LED y salida al balcón en Pilar, GBA' },
        { src: 'fotos/departamento-sg-201-03.jpg?v=2', pos: '50%', alt: 'Departamento SG-201, pared grafito con mueble de TV y detalle en madera en Pilar, GBA' }
      ]
    },
    {
      slug: 'lafinur-y-segui',
      nombre: 'Lafinur y Seguí',
      barrio: 'Palermo, CABA',
      zona: 'CABA',
      estado: 'En obra',
      tipo: 'Reforma / Ampliación',
      etapa: 'Terminaciones',
      entrega: 'Enero 2027',
      descripcion: 'Reforma integral de un departamento de 140 m² en Palermo, CABA. Renovamos la totalidad de las instalaciones y reemplazamos la calefacción central por un sistema individual con radiadores. Sustituimos los pisos vinílicos existentes por madera multilaminada en roble natural y rehicimos cuatro baños completos: reemplazamos las antiguas bañeras por receptáculos de ducha, revestimos pisos y paredes con porcelanato 60×120 y equipamos cada espacio con sanitarios Ferrum, griferías FV, muebles en melamina blanca y mesadas Neotech.',
      fotos: [
        { src: 'fotos/lafinur-04.jpg?v=2', pos: '48%', alt: 'Lafinur y Seguí, baño principal con doble bacha, espejo retroiluminado y ducha con banco en Palermo, CABA' },
        { src: 'fotos/lafinur-05.jpg', pos: '55%', alt: 'Lafinur y Seguí, estar con piso de madera y salida al balcón en Palermo, CABA' },
        { src: 'fotos/lafinur-06.jpg', pos: '52%', alt: 'Lafinur y Seguí, living comedor integrado con piso de madera en Palermo, CABA' },
        { src: 'fotos/lafinur-01.jpg', pos: '45%', alt: 'Lafinur y Seguí, baño con ducha, mampara corrediza y revestimiento piedra en Palermo, CABA' },
        { src: 'fotos/lafinur-02.jpg', pos: '65%', alt: 'Lafinur y Seguí, vanitory con mesada vetada y bacha rectangular en Palermo, CABA' },
        { src: 'fotos/lafinur-03.jpg', pos: '48%', alt: 'Lafinur y Seguí, nicho doble iluminado con LED y grifería embutida en Palermo, CABA' }
      ]
    }
  ],

  // Orden exacto del carrusel "Ahora en obra" en la home
  ahoraEnObraSlugs: ['lafinur-y-segui', 'monroe-2145', 'casa-st-332'],

  // Orden exacto de "Obras entregadas" en la home
  entregadasHomeSlugs: ['sevilla-2954', 'malabia-2360', 'coronel-diaz-2142', 'larrea-1263'],

  servicios: [
    {
      slug: 'obra-nueva',
      nombre: 'Obra nueva',
      eyebrow: 'SERVICIOS · OBRA NUEVA',
      titulo: 'Tu casa nueva, del proyecto a las llaves.',
      intro: 'Si ya tenés terreno, o lo estás buscando, te acompañamos en todo el camino: diseñamos la casa con vos y la construimos con nuestro equipo, con un presupuesto claro y la obra siempre a la vista.',
      bajada: 'Diseñamos y construimos tu casa desde cero.',
      foto: 'fotos/bc-santo-tomas-02.jpg',
      fotoAlt: 'Casa ST-332 en construcción, Pilar',
      pos: '50%',
      incluyeIntro: 'Un solo equipo se ocupa del diseño y de la construcción, así lo que se dibuja es lo que se construye.',
      incluye: [
        { n: '01', t: 'Visita al terreno', d: 'Vemos el lote, la orientación y lo que se puede construir.' },
        { n: '02', t: 'Proyecto a medida', d: 'Diseñamos la casa con vos y la ves en 3D antes de empezar.' },
        { n: '03', t: 'Presupuesto por etapas', d: 'Sabés cuánto cuesta cada parte de la obra y cuándo se paga.' },
        { n: '04', t: 'Construcción', d: 'Construimos con nuestro equipo y te mandamos el avance de obra.' }
      ],
      trabajosLabel: 'Hacemos',
      trabajos: ['Casas de una planta', 'Casas de dos plantas', 'Casas en barrio cerrado', 'Casas en lote urbano'],
      obrasTitulo: 'Obras nuevas'
    },
    {
      slug: 'reforma-ampliacion',
      nombre: 'Reforma / Ampliación',
      eyebrow: 'SERVICIOS · REFORMA Y AMPLIACIÓN',
      titulo: 'Renová o agrandá la casa que ya tenés.',
      intro: 'Desde un baño o una cocina hasta sumar un dormitorio o una planta alta. Diseñamos y construimos con el mismo equipo, con un presupuesto claro y la obra siempre a la vista.',
      bajada: 'Baños, cocinas, ambientes nuevos o la casa completa.',
      foto: 'fotos/larrea-03.jpg',
      fotoAlt: 'Cocina reformada en Larrea 1263, Recoleta',
      pos: '78%',
      incluyeIntro: 'Antes de tocar nada, sabés qué se va a hacer, cómo va a quedar y cuánto cuesta.',
      incluye: [
        { n: '01', t: 'Visita y relevamiento', d: 'Vamos a la casa, medimos y vemos qué se puede hacer.' },
        { n: '02', t: 'Proyecto y 3D', d: 'Te mostramos cómo va a quedar antes de empezar la obra.' },
        { n: '03', t: 'Presupuesto por etapas', d: 'Sabés cuánto cuesta cada parte de la obra y cuándo se paga.' },
        { n: '04', t: 'Obra con nuestro equipo', d: 'Coordinamos todos los trabajos y te mandamos el avance.' }
      ],
      trabajosLabel: 'Hacemos',
      trabajos: ['Baños', 'Cocinas', 'Living y comedor', 'Dormitorios', 'Quinchos', 'Planta alta', 'Casa completa'],
      obrasTitulo: 'Reformas y ampliaciones'
    },
    {
      slug: 'interiorismo',
      nombre: 'Interiorismo',
      eyebrow: 'SERVICIOS · INTERIORISMO',
      titulo: 'Renovamos tus espacios por dentro.',
      intro: 'Living, cocina, dormitorios o un local: diseñamos el espacio con vos, elegimos materiales y terminaciones, y nos encargamos de que quede como lo pensamos.',
      bajada: 'Diseño de ambientes, materiales y terminaciones.',
      foto: 'fotos/departamento-sg-201-01.jpg',
      fotoAlt: 'Living en Departamento SG-201, Pilar',
      pos: '55%',
      incluyeIntro: 'Pensamos cómo usás cada espacio y lo diseñamos para que funcione mejor.',
      incluye: [
        { n: '01', t: 'Primera visita', d: 'Vemos el espacio y charlamos sobre cómo lo usás.' },
        { n: '02', t: 'Propuesta de diseño', d: 'Distribución, materiales y colores, para que lo veas en 3D.' },
        { n: '03', t: 'Presupuesto claro', d: 'Sabés qué incluye cada parte y cuánto cuesta.' },
        { n: '04', t: 'Ejecución', d: 'Hacemos los trabajos y coordinamos todo hasta la entrega.' }
      ],
      trabajosLabel: 'Hacemos',
      trabajos: ['Living y comedor', 'Cocinas', 'Dormitorios', 'Departamentos', 'Locales y oficinas'],
      obrasTitulo: 'Obras de interiorismo'
    }
  ],

  form: {
    serviciosOrden: ['Obra nueva', 'Reforma / Ampliación', 'Interiorismo'],
    pistas: {
      'Obra nueva': '¿Ya tenés terreno? ¿En qué zona? ¿Más o menos cuántos m²?',
      'Reforma / Ampliación': '¿Qué querés reformar o sumar? Si tenés fotos o medidas, mejor.',
      'Interiorismo': '¿Qué espacio querés renovar?'
    },
    detalles: {
      'Obra nueva': {
        pregunta: '¿Tenés terreno?',
        opciones: ['Sí, ya tengo', 'Lo estoy buscando', 'Todavía no']
      },
      'Reforma / Ampliación': {
        pregunta: '¿Qué querés reformar o sumar?',
        opciones: ['Baño', 'Cocina', 'Living o comedor', 'Dormitorio', 'Quincho', 'Planta alta', 'Casa completa', 'Otro']
      },
      'Interiorismo': {
        pregunta: '¿Qué espacio?',
        opciones: ['Living o comedor', 'Cocina', 'Dormitorio', 'Casa completa', 'Local u oficina']
      }
    },
    cuandoOpciones: [
      { value: 'Lo antes posible', label: 'Lo antes posible' },
      { value: 'En 1 a 3 meses', label: 'En 1 a 3 meses' },
      { value: 'En 3 a 6 meses', label: 'En 3 a 6 meses' },
      { value: 'Más adelante, estoy averiguando', label: 'Más adelante, estoy averiguando' }
    ]
  }
};
