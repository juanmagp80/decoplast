export type Locale = "es" | "en";

export interface Bi {
  es: string;
  en: string;
}

export const bi = (es: string, en: string): Bi => ({ es, en });

export type Material =
  | "paint"
  | "board"
  | "vapour"
  | "wool"
  | "steel"
  | "masonry"
  | "plaster"
  | "acoustic"
  | "air"
  | "grid";

export interface Layer {
  mm: number;
  material: Material;
  label: Bi;
}

export interface Service {
  id: string;
  no: string;
  title: Bi;
  lead: Bi;
  body: Bi;
  specs: { k: Bi; v: Bi }[];
  layers: Layer[];
  image: string;
  alt: Bi;
}

export const brand = {
  name: "Decoplast",
  phone: "+34 611 43 10 11",
  phoneRaw: "34611431011",
  email: "hola@decoplast.es",
  city: "Málaga",
  zone: bi("Málaga, Costa del Sol y provincia", "Málaga, Costa del Sol and province"),
  address: "Málaga, España",
  years: "15",
};

export const nav: { id: string; label: Bi }[] = [
  { id: "servicios", label: bi("Servicios", "Services") },
  { id: "configurador", label: bi("Configurador", "Configurator") },
  { id: "obras", label: bi("Obras", "Projects") },
  { id: "empresas", label: bi("Empresas", "Trade") },
  { id: "contacto", label: bi("Contacto", "Contact") },
];

export const ui = {
  es: {
    skip: "Saltar al contenido",
    menu: "Menú",
    close: "Cerrar",
    quote: "Pedir medición",
    whatsapp: "WhatsApp",
    whatsappCta: "Hablemos por WhatsApp",
    chat: "Chat",
    scroll: "Desliza para desmontar la obra",
    scrollShort: "Desliza",
    langLabel: "Versión en inglés",
    formName: "Nombre y apellidos",
    formPhone: "Teléfono",
    formEmail: "Email",
    formSpace: "Tipo de espacio",
    formNeed: "Qué necesitas",
    formM2: "Superficie aproximada",
    formMessage: "Cuéntanos algo más",
    formSend: "Enviar parte de obra",
    formNote:
      "Al enviar se abrirá WhatsApp con el resumen de tu obra. No guardamos tus datos.",
    formRequired: "Completa nombre y un teléfono o email.",
    resultTitle: "Solución propuesta",
    resultThickness: "Espesor total",
    resultLead: "Plazo orientativo",
    resultSystems: "Sistemas recomendados",
    resultNote:
      "Estimación orientativa. El espesor final depende del soporte y de la normativa aplicable.",
    restart: "Empezar de nuevo",
    back: "Atrás",
    next: "Continuar",
    step: "Paso",
    of: "de",
    play: "Escuchar",
    stop: "Parar",
    without: "Sin aislar",
    with: "Con aislamiento",
    demoNote:
      "Simulación ilustrativa generada en tu navegador. No sustituye un ensayo acústico.",
    galleryAll: "Todo",
    viewProject: "Ver obra",
    drag: "Arrastra para comparar",
    copy: "Decoplast · Pladur, techos y aislamiento en Málaga",
    rights: "Todos los derechos reservados.",
    legal: "Aviso legal y privacidad",
    built: "Web técnica. Sin relleno.",
  },
  en: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    quote: "Request a survey",
    whatsapp: "WhatsApp",
    whatsappCta: "Message us on WhatsApp",
    chat: "Chat",
    scroll: "Scroll to take the build apart",
    scrollShort: "Scroll",
    langLabel: "Versión en español",
    formName: "Name and surname",
    formPhone: "Phone",
    formEmail: "Email",
    formSpace: "Type of space",
    formNeed: "What you need",
    formM2: "Approximate area",
    formMessage: "Tell us a little more",
    formSend: "Send work order",
    formNote:
      "Sending opens WhatsApp with a summary of your project. We do not store your data.",
    formRequired: "Please add a name and a phone or email.",
    resultTitle: "Proposed solution",
    resultThickness: "Total thickness",
    resultLead: "Estimated lead time",
    resultSystems: "Recommended systems",
    resultNote:
      "Indicative estimate. Final thickness depends on the substrate and applicable regulations.",
    restart: "Start over",
    back: "Back",
    next: "Continue",
    step: "Step",
    of: "of",
    play: "Listen",
    stop: "Stop",
    without: "Uninsulated",
    with: "With insulation",
    demoNote:
      "Illustrative simulation generated in your browser. It does not replace an acoustic test.",
    galleryAll: "All",
    viewProject: "View project",
    drag: "Drag to compare",
    copy: "Decoplast · Drywall, ceilings and insulation in Málaga",
    rights: "All rights reserved.",
    legal: "Legal notice and privacy",
    built: "Technical site. No filler.",
  },
} as const;

export const hero = {
  eyebrow: bi(
    "Instalaciones de pladur en Málaga · Pisos, naves, locales y obra grande",
    "Plasterboard installations in Málaga · Apartments, warehouses, retail and large works",
  ),
  title1: bi("Pladur ejecutado al milímetro.", "Plasterboard built to the millimetre."),
  title2: bi("Obra limpia, plazo cerrado.", "Clean site, fixed deadline."),
  sub: bi(
    "Instalamos techos, tabiques, trasdosados y aislamiento acústico en Málaga y provincia. Medimos, presupuestamos cerrado y entregamos la obra limpia y a tiempo. Sin intermediarios, sin sorpresas.",
    "We install ceilings, partitions, wall linings and acoustic insulation in Málaga and province. We survey, quote a fixed price and hand over a clean site on schedule. No middlemen, no surprises.",
  ),
  primary: bi("Pedir medición gratuita", "Request a free survey"),
  secondary: bi("Ver obras realizadas", "See completed works"),
  badge: bi("Respuesta en 24 h", "Reply within 24 h"),
  stats: [
    { v: bi("15+", "15+"), k: bi("años en obra", "years on site") },
    { v: bi("24 h", "24 h"), k: bi("respuesta garantizada", "guaranteed response") },
    { v: bi("01", "01"), k: bi("interlocutor único", "single point of contact") },
    { v: bi("100%", "100%"), k: bi("obras limpias", "clean handover") },
  ],
  layerLabels: [
    bi("Acabado", "Finish"),
    bi("Placa 12,5", "Board 12.5"),
    bi("Barrera de vapor", "Vapour barrier"),
    bi("Lana mineral 70", "Mineral wool 70"),
    bi("Montante 48", "Stud 48"),
    bi("Muro base", "Substrate"),
  ],
  hint: bi(
    "Seis capas. Una decide el silencio.",
    "Six layers. One decides the silence.",
  ),
};

export const manifesto = {
  kicker: bi("Nuestro compromiso", "Our commitment"),
  title: bi(
    "No vendemos pladur. Resolvemos tu obra.",
    "We don't sell plasterboard. We get the job done.",
  ),
  body: bi(
    "Nos llaman para medir lo que no se ve, cerrar un precio y dejar la obra lista. Hablas siempre con la misma persona, de la primera visita a la entrega, y sabes en qué estado queda tu casa cada día.",
    "They call us to survey what cannot be seen, fix a price and hand over a finished job. You talk to the same person from the first visit to handover, and you always know the state of your home.",
  ),
  points: [
    bi("Medición real antes de presupuestar", "Real survey before quoting"),
    bi("Presupuesto cerrado, sin sorpresas", "Fixed price, no surprises"),
    bi("Obra limpia y plazos cumplidos", "Clean site, deadlines met"),
    bi("Un solo interlocutor de principio a fin", "One contact from start to finish"),
  ],
};

export const services: Service[] = [
  {
    id: "techos",
    no: "01",
    title: bi("Techos continuos", "Continuous ceilings"),
    lead: bi(
      "Techos de pladur sin juntas visibles.",
      "Seamless plasterboard ceilings.",
    ),
    body: bi(
      "Techos registrables solo donde hace falta, continuos en todo lo demás. Integramos iluminación, ventilación y registro sin romper la línea del techo. Ideal para viviendas, oficinas y locales comerciales en Málaga.",
      "Access panels only where they are needed, seamless everywhere else. Lighting, ventilation and service access integrated without breaking the ceiling line. Ideal for homes, offices and retail units in Málaga.",
    ),
    specs: [
      { k: bi("Placa", "Board"), v: bi("12,5 mm", "12.5 mm") },
      { k: bi("Estructura", "Frame"), v: bi("Maestra 60", "Main runner 60") },
      { k: bi("Aislamiento", "Insulation"), v: bi("Lana 40 mm", "Wool 40 mm") },
      { k: bi("Cámara mínima", "Min. void"), v: bi("60 mm", "60 mm") },
    ],
    layers: [
      { mm: 3, material: "paint", label: bi("Pintura", "Paint") },
      { mm: 12.5, material: "board", label: bi("Placa", "Board") },
      { mm: 40, material: "wool", label: bi("Lana mineral", "Mineral wool") },
      { mm: 60, material: "steel", label: bi("Maestra + cuelgue", "Runner + hanger") },
      { mm: 200, material: "air", label: bi("Cámara técnica", "Service void") },
    ],
    image: "/images/ceiling-boards.webp",
    alt: bi("Techo de pladur en ejecución", "Drywall ceiling under construction"),
  },
  {
    id: "registrables",
    no: "02",
    title: bi("Techos desmontables", "Suspended access ceilings"),
    lead: bi(
      "Registro total sin picar nada.",
      "Full access without breaking anything.",
    ),
    body: bi(
      "Placa registrable 600×600 sobre perfilería vista u oculta. La solución para oficinas, locales y zonas técnicas donde las instalaciones tienen que seguir siendo accesibles.",
      "600×600 access tiles on exposed or concealed grid. The answer for offices, retail and technical areas where services must stay reachable.",
    ),
    specs: [
      { k: bi("Módulo", "Module"), v: bi("600 × 600", "600 × 600") },
      { k: bi("Perfilería", "Grid"), v: bi("T24 vista", "Exposed T24") },
      { k: bi("Cámara", "Void"), v: bi("≥ 200 mm", "≥ 200 mm") },
      { k: bi("Registro", "Access"), v: bi("Total", "Full") },
    ],
    layers: [
      { mm: 15, material: "board", label: bi("Placa registrable", "Access tile") },
      { mm: 24, material: "grid", label: bi("Perfil T24", "T24 grid") },
      { mm: 80, material: "air", label: bi("Cámara", "Void") },
      { mm: 40, material: "wool", label: bi("Lana acústica", "Acoustic wool") },
      { mm: 200, material: "air", label: bi("Instalaciones", "Services") },
    ],
    image: "/images/ceiling-hangers.webp",
    alt: bi("Techo registrable con instalaciones vistas", "Access ceiling with exposed services"),
  },
  {
    id: "tabiqueria",
    no: "03",
    title: bi("Tabiquería", "Partitions"),
    lead: bi(
      "Dividir espacios sin obra sucia.",
      "Divide spaces without the mess.",
    ),
    body: bi(
      "Tabiques de estructura metálica y placa de yeso. Rápidos, ligeros y con el aislamiento que pidas dentro. Cambiamos la distribución de una vivienda o local en días, no en semanas.",
      "Metal-stud plasterboard partitions. Fast, light and insulated to your spec. We can reshape a home or retail unit in days, not weeks.",
    ),
    specs: [
      { k: bi("Montante", "Stud"), v: bi("48 / 70 mm", "48 / 70 mm") },
      { k: bi("Placa", "Board"), v: bi("Doble 12,5", "Double 12.5") },
      { k: bi("Aislamiento", "Insulation"), v: bi("Lana 40–70", "Wool 40–70") },
      { k: bi("Altura", "Height"), v: bi("Hasta 4 m", "Up to 4 m") },
    ],
    layers: [
      { mm: 3, material: "paint", label: bi("Pintura", "Paint") },
      { mm: 25, material: "board", label: bi("Doble placa", "Double board") },
      { mm: 48, material: "steel", label: bi("Montante 48", "Stud 48") },
      { mm: 40, material: "wool", label: bi("Lana mineral", "Mineral wool") },
      { mm: 25, material: "board", label: bi("Doble placa", "Double board") },
      { mm: 3, material: "paint", label: bi("Pintura", "Paint") },
    ],
    image: "/images/stud-install.webp",
    alt: bi("Montantes metálicos instalados", "Metal studs installed"),
  },
  {
    id: "trasdosados",
    no: "04",
    title: bi("Trasdosados", "Wall linings"),
    lead: bi(
      "Más confort sin perder metros útiles.",
      "More comfort without losing usable space.",
    ),
    body: bi(
      "Forramos el muro existente con estructura y aislamiento. Corregimos humedades, mejoramos el comportamiento térmico y dejamos una pared perfectamente plana.",
      "We line the existing wall with framing and insulation. We correct damp, improve thermal performance and leave a perfectly flat wall.",
    ),
    specs: [
      { k: bi("Montante", "Stud"), v: bi("27 mm", "27 mm") },
      { k: bi("Aislamiento", "Insulation"), v: bi("Lana 30–40", "Wool 30–40") },
      { k: bi("Placa", "Board"), v: bi("12,5 mm", "12.5 mm") },
      { k: bi("Pérdida", "Loss"), v: bi("≈ 35 mm", "≈ 35 mm") },
    ],
    layers: [
      { mm: 3, material: "paint", label: bi("Pintura", "Paint") },
      { mm: 12.5, material: "board", label: bi("Placa", "Board") },
      { mm: 27, material: "steel", label: bi("Montante 27", "Stud 27") },
      { mm: 30, material: "wool", label: bi("Lana mineral", "Mineral wool") },
      { mm: 6, material: "vapour", label: bi("Barrera de vapor", "Vapour barrier") },
      { mm: 140, material: "masonry", label: bi("Muro existente", "Existing wall") },
    ],
    image: "/images/wall-insulation.webp",
    alt: bi("Trasdosado con lana mineral", "Wall lining with mineral wool"),
  },
  {
    id: "autoportante",
    no: "05",
    title: bi("Autoportante", "Self-supporting walls"),
    lead: bi(
      "Grandes alturas, sin apoyos intermedios.",
      "Tall walls, no intermediate supports.",
    ),
    body: bi(
      "Estructura autoportante de montante reforzado para naves, locales y obra nueva. Salva alturas que un tabique convencional no aguanta, con la misma planitud. Especialistas en nave industrial y local comercial en Málaga.",
      "Reinforced self-supporting framing for warehouses, retail and new build. It clears heights a conventional partition cannot, with the same flat finish. Specialists in industrial warehouses and commercial units in Málaga.",
    ),
    specs: [
      { k: bi("Montante", "Stud"), v: bi("70 / 90 / 146", "70 / 90 / 146") },
      { k: bi("Altura", "Height"), v: bi("Hasta 6 m", "Up to 6 m") },
      { k: bi("Placa", "Board"), v: bi("Doble", "Double") },
      { k: bi("Aislamiento", "Insulation"), v: bi("Lana 70", "Wool 70") },
    ],
    layers: [
      { mm: 3, material: "paint", label: bi("Pintura", "Paint") },
      { mm: 25, material: "board", label: bi("Doble placa", "Double board") },
      { mm: 90, material: "steel", label: bi("Montante 90", "Stud 90") },
      { mm: 70, material: "wool", label: bi("Lana mineral", "Mineral wool") },
      { mm: 25, material: "board", label: bi("Doble placa", "Double board") },
      { mm: 3, material: "paint", label: bi("Pintura", "Paint") },
    ],
    image: "/images/gym-frame.webp",
    alt: bi("Estructura autoportante en local", "Self-supporting framing in a commercial unit"),
  },
  {
    id: "enlucido",
    no: "06",
    title: bi("Enlucido de paredes", "Plastering"),
    lead: bi(
      "Superficie continua, sin sombras.",
      "Continuous surface, no shadows.",
    ),
    body: bi(
      "Yeso, estuco o pintura aplicados a mano y revisados a luz rasante. El acabado es lo único que el cliente toca todos los días: no lo dejamos a medias.",
      "Plaster, stucco or paint applied by hand and checked under raking light. The finish is the only thing the client touches every day: we don't leave it half done.",
    ),
    specs: [
      { k: bi("Yeso", "Plaster"), v: bi("2–3 mm", "2–3 mm") },
      { k: bi("Soporte", "Substrate"), v: bi("Placa / fábrica", "Board / masonry") },
      { k: bi("Acabado", "Finish"), v: bi("Liso o textura", "Smooth or textured") },
      { k: bi("Control", "Check"), v: bi("Luz rasante", "Raking light") },
    ],
    layers: [
      { mm: 1, material: "paint", label: bi("Pintura", "Paint") },
      { mm: 2, material: "plaster", label: bi("Yeso fino", "Fine plaster") },
      { mm: 4, material: "plaster", label: bi("Mortero base", "Base coat") },
      { mm: 12.5, material: "board", label: bi("Soporte", "Substrate") },
    ],
    image: "/images/room-finished-1.webp",
    alt: bi("Estancia con paredes enlucidas", "Room with plastered walls"),
  },
  {
    id: "insonorizacion",
    no: "07",
    title: bi("Insonorización y aislamientos", "Acoustic & thermal insulation"),
    lead: bi(
      "Menos ruido, menos factura.",
      "Less noise, lower bills.",
    ),
    body: bi(
      "Tratamos el ruido aéreo y de impacto con doble placa, lana de alta densidad y bandas desolidarizantes. También aislamiento térmico en fachada, cubierta y medianeras. Especialistas en insonorización en Málaga.",
      "We treat airborne and impact noise with double board, high-density wool and resilient strips. Thermal insulation for façades, roofs and party walls too. Acoustic insulation specialists in Málaga.",
    ),
    specs: [
      { k: bi("Lana", "Wool"), v: bi("70–140 mm", "70–140 mm") },
      { k: bi("Placa", "Board"), v: bi("Doble + banda", "Double + strip") },
      { k: bi("Ruido aéreo", "Airborne"), v: bi("Mejora según ensayo", "Per test report") },
      { k: bi("Térmico", "Thermal"), v: bi("Fachada / cubierta", "Façade / roof") },
    ],
    layers: [
      { mm: 3, material: "paint", label: bi("Pintura", "Paint") },
      { mm: 25, material: "board", label: bi("Doble placa", "Double board") },
      { mm: 4, material: "acoustic", label: bi("Banda acústica", "Resilient strip") },
      { mm: 70, material: "wool", label: bi("Lana alta densidad", "High-density wool") },
      { mm: 48, material: "steel", label: bi("Montante", "Stud") },
      { mm: 140, material: "masonry", label: bi("Muro", "Wall") },
    ],
    image: "/images/wool-install.webp",
    alt: bi("Instalación de lana mineral", "Mineral wool installation"),
  },
];

export interface Work {
  id: string;
  title: Bi;
  place: Bi;
  tag: Bi;
  image?: string;
  before?: string;
  after?: string;
  span?: string;
}

export const works: Work[] = [
  {
    id: "gimnasio",
    title: bi("Sala de entrenamiento", "Training room"),
    place: bi("Málaga capital", "Málaga city"),
    tag: bi("Autoportante + trasdosado", "Self-supporting + lining"),
    before: "/images/gym-frame.webp",
    after: "/images/gym-finished.webp",
    span: "wide",
  },
  {
    id: "vivienda-teatinos",
    title: bi("Reforma integral · Teatinos", "Full refurbishment · Teatinos"),
    place: bi("Málaga", "Málaga"),
    tag: bi("Tabiquería + enlucido", "Partitions + plastering"),
    image: "/images/room-finished-2.webp",
  },
  {
    id: "atico",
    title: bi("Ático con techo registrable", "Penthouse with access ceiling"),
    place: bi("Málaga", "Málaga"),
    tag: bi("Techo desmontable", "Access ceiling"),
    image: "/images/living-ceiling.webp",
  },
  {
    id: "local",
    title: bi("Local comercial centro", "Retail unit · city centre"),
    place: bi("Málaga", "Málaga"),
    tag: bi("Techo técnico + instalaciones", "Technical ceiling + services"),
    image: "/images/ceiling-hangers.webp",
  },
  {
    id: "unifamiliar",
    title: bi("Vivienda unifamiliar", "Detached house"),
    place: bi("Provincia de Málaga", "Málaga province"),
    tag: bi("Trasdosado + aislamiento", "Lining + insulation"),
    image: "/images/wall-install.webp",
  },
  {
    id: "oficina",
    title: bi("Oficina · pladur y registro", "Office · drywall and access"),
    place: bi("Málaga", "Málaga"),
    tag: bi("Tabiquería + techo", "Partitions + ceiling"),
    image: "/images/ceiling-taping.webp",
  },
  {
    id: "nave-industrial",
    title: bi("Nave industrial polígono", "Industrial warehouse · estate"),
    place: bi("Polígono industrial Málaga", "Málaga industrial estate"),
    tag: bi("Autoportante + aislamiento", "Self-supporting + insulation"),
    image: "/images/gym-frame.webp",
  },
  {
    id: "local-hosteleria",
    title: bi("Local de hostelería", "Hospitality venue"),
    place: bi("Costa del Sol", "Costa del Sol"),
    tag: bi("Trasdosado + insonorización", "Lining + acoustic insulation"),
    image: "/images/wall-insulation.webp",
  },
];

export const process = {
  kicker: bi("Cómo trabajamos", "How we work"),
  title: bi("Un planning, no una promesa.", "A plan, not a promise."),
  steps: [
    {
      no: "01",
      title: bi("Visita y medición", "Survey and measure"),
      body: bi("Vamos a la obra, medimos y detectamos lo que no se ve. Sin compromiso.", "We visit, measure and find what is hidden. No obligation."),
      time: bi("1–2 días", "1–2 days"),
      start: 0,
      end: 16,
    },
    {
      no: "02",
      title: bi("Presupuesto cerrado", "Fixed quote"),
      body: bi("Partida por partida, con espesores, materiales y plazos definidos por escrito.", "Line by line, with thicknesses, materials and deadlines defined in writing."),
      time: bi("24–48 h", "24–48 h"),
      start: 12,
      end: 32,
    },
    {
      no: "03",
      title: bi("Acopio y replanteo", "Delivery and setting out"),
      body: bi("Material en obra y trazado de niveles antes de cerrar. Nada se improvisa.", "Materials on site and levels marked before closing up. Nothing is improvised."),
      time: bi("1 día", "1 day"),
      start: 28,
      end: 44,
    },
    {
      no: "04",
      title: bi("Ejecución", "Build"),
      body: bi("Estructura, placas, aislamiento y acabado por fases. Obra limpia cada día.", "Framing, boards, insulation and finish in phases. Clean site every day."),
      time: bi("Según m²", "By m²"),
      start: 40,
      end: 82,
    },
    {
      no: "05",
      title: bi("Control y entrega", "Check and handover"),
      body: bi("Luz rasante, limpieza final y revisión contigo. Obra entregada lista para usar.", "Raking light, final cleaning and a walkthrough with you. Job handed over ready to use."),
      time: bi("1 día", "1 day"),
      start: 78,
      end: 100,
    },
  ],
};

export const b2b = {
  kicker: bi("Para profesionales de la construcción", "For construction professionals"),
  title: bi("El gremio que no frena tu obra.", "The trade that won't hold up your site."),
  body: bi(
    "Trabajamos con constructoras, estudios de arquitectura y administradores de fincas en Málaga y provincia. Nos integramos en tu planning, documentamos lo que ejecutamos y avisamos antes de que un problema llegue al cliente final.",
    "We work with contractors, architecture studios and property managers in Málaga and province. We plug into your programme, document what we build and flag issues before they reach the end client.",
  ),
  items: [
    {
      title: bi("Constructoras", "Contractors"),
      body: bi("Equipos estables, capacidad para varias fases a la vez y cumplimiento de hitos.", "Stable crews, capacity for several phases at once and milestone compliance."),
    },
    {
      title: bi("Arquitectos y estudios", "Architects and studios"),
      body: bi("Replanteo fiel al detalle, muestras de acabado y ensayos acústicos.", "Faithful setting out, finish samples and acoustic testing."),
    },
    {
      title: bi("Administradores de fincas", "Property managers"),
      body: bi("Intervenciones en comunidades con coordinación, horarios y limpieza.", "Works in communities with coordination, hours and cleaning."),
    },
  ],
  cta: bi("Solicitar dossier técnico", "Request technical dossier"),
  stats: [
    { v: bi("07", "07"), k: bi("sistemas constructivos", "building systems") },
    { v: bi("24 h", "24 h"), k: bi("respuesta", "response") },
    { v: bi("01", "01"), k: bi("interlocutor", "point of contact") },
  ],
};

export const sound = {
  kicker: bi("Prueba acústica", "Acoustic test"),
  title: bi("¿Cuánto ruido te quita una buena insonorización?", "How much noise does good insulation remove?"),
  body: bi(
    "Escucha la misma estancia con y sin tratamiento acústico. Es una simulación, pero se parece bastante a la diferencia que notas al cerrar la puerta de casa.",
    "Listen to the same room with and without acoustic treatment. It is a simulation, but it is close to the difference you feel when you close your front door.",
  ),
  modeWithout: bi("Ventana abierta al ruido", "Window open to noise"),
  modeWith: bi("Con aislamiento acústico", "With acoustic insulation"),
  hint: bi("Pulsa y compara. Sube el volumen con cuidado.", "Press and compare. Mind the volume."),
};

export const configurator = {
  kicker: bi("Configurador de obra", "Project configurator"),
  title: bi("Cuéntanos tu obra en 30 segundos.", "Tell us about your project in 30 seconds."),
  body: bi(
    "Sin formularios eternos. Elige el espacio, el problema y la superficie: te devolvemos un sistema constructivo con espesores y plazo orientativo.",
    "No endless forms. Pick the space, the problem and the area: we return a building system with thicknesses and indicative lead time.",
  ),
  spaces: [
    { id: "vivienda", label: bi("Vivienda / piso", "Home / apartment") },
    { id: "oficina", label: bi("Oficina o local", "Office or retail") },
    { id: "nave", label: bi("Nave o industrial", "Warehouse or industrial") },
    { id: "obra", label: bi("Obra nueva", "New build") },
  ],
  needs: [
    { id: "ruido", label: bi("Ruido / vecinos", "Noise / neighbours") },
    { id: "termico", label: bi("Frío o calor", "Cold or heat") },
    { id: "humedad", label: bi("Humedad", "Damp") },
    { id: "distribucion", label: bi("Distribución / tabiques", "Layout / partitions") },
    { id: "techo", label: bi("Techo técnico", "Technical ceiling") },
    { id: "acabado", label: bi("Enlucido / acabado", "Plastering / finish") },
  ],
  m2Label: bi("Superficie aproximada", "Approximate area"),
  priceLabel: bi("Coste orientativo", "Estimated cost"),
  priceM2: bi("Referencia de mercado", "Market reference"),
  priceM2Short: bi("Mercado", "Market"),
  priceNote: bi(
    "Orientativo, sin IVA y antes de medir. El presupuesto final se cierra después de la visita.",
    "Indicative, excluding VAT and before measuring. The final quote is fixed after the visit.",
  ),
  pricesTitle: bi("Precios orientativos por m²", "Indicative prices per m²"),
  pricesNote: bi(
    "Material y mano de obra, sin IVA. Varía según altura, accesos y estado del soporte.",
    "Materials and labour, excluding VAT. Varies with height, access and substrate condition.",
  ),
  prices: [
    { label: bi("Techo continuo", "Continuous ceiling"), value: "22–30 €/m²" },
    { label: bi("Techo registrable", "Access ceiling"), value: "28–38 €/m²" },
    { label: bi("Tabique", "Partition"), value: "25–35 €/m²" },
    { label: bi("Trasdosado", "Wall lining"), value: "28–42 €/m²" },
    { label: bi("Insonorización", "Acoustic insulation"), value: "45–85 €/m²" },
    { label: bi("Enlucido", "Plastering"), value: "12–22 €/m²" },
  ],
  leadByNeed: {
    ruido: bi("3–5 días", "3–5 days"),
    termico: bi("2–4 días", "2–4 days"),
    humedad: bi("3–6 días", "3–6 days"),
    distribucion: bi("2–4 días", "2–4 days"),
    techo: bi("2–3 días", "2–3 days"),
    acabado: bi("1–3 días", "1–3 days"),
  },
};

export const contact = {
  kicker: bi("Contacto", "Contact"),
  title: bi("Pide tu medición sin compromiso.", "Request your survey with no obligation."),
  body: bi(
    "Cuéntanos lo mínimo y te llamamos para cerrar la visita. Si prefieres, escríbenos directamente por WhatsApp.",
    "Tell us the basics and we'll call to book the visit. If you prefer, message us directly on WhatsApp.",
  ),
  direct: bi("Llamada directa", "Direct call"),
  zoneLabel: bi("Zona de trabajo", "Service area"),
  hoursLabel: bi("Horario", "Hours"),
  hours: bi("Lun–Vie · 08:00–18:00", "Mon–Fri · 08:00–18:00"),
  photoCta: bi("¿Tienes fotos? Envíalas por WhatsApp", "Got photos? Send them on WhatsApp"),
  photoMsg: bi(
    "Hola, quiero enviaros fotos de la estancia para que me orientéis sobre la obra.",
    "Hi, I would like to send you photos of the space so you can advise me on the work.",
  ),
  callCta: bi("Llamar ahora", "Call now"),
  callNote: bi("De 8:00 a 18:00, de lunes a viernes.", "8am to 6pm, Monday to Friday."),
};

export const zone = {
  kicker: bi("Comprobador de zona", "Coverage checker"),
  title: bi("¿Trabajamos en tu código postal?", "Do we cover your postcode?"),
  body: bi(
    "Somos de Málaga. Escribe tu código postal y te lo decimos al momento.",
    "We are based in Málaga. Enter your postcode and we will tell you right away.",
  ),
  label: bi("Código postal", "Postcode"),
  placeholder: bi("29001", "29001"),
  check: bi("Comprobar", "Check"),
  yes: bi(
    "Sí. Trabajamos en Málaga capital, Costa del Sol y provincia.",
    "Yes. We work in Málaga city, Costa del Sol and province.",
  ),
  far: bi(
    "Estamos en Málaga. Escríbenos con tu código postal y valoramos el desplazamiento.",
    "We are based in Málaga. Send us your postcode and we will assess the trip.",
  ),
  invalid: bi("Escribe un código postal de 5 dígitos.", "Enter a 5-digit postcode."),
  note: bi(
    "Para obras fuera de la provincia, lo valoramos caso por caso.",
    "For projects outside the province, we assess them case by case.",
  ),
};

export const faq = {
  kicker: bi("Preguntas frecuentes", "Frequently asked questions"),
  title: bi("Lo que nos preguntan antes de empezar.", "What clients ask before we start."),
  body: bi(
    "Plazos, polvo, permisos y precio. Respuestas claras, sin letra pequeña.",
    "Lead times, dust, permits and price. Straight answers, no small print.",
  ),
  items: [
    {
      q: bi("¿Cuánto tarda una obra de pladur?", "How long does a plasterboard job take?"),
      a: bi(
        "Un techo o tabique de vivienda suele resolverse en 2–4 días de trabajo. Una reforma completa depende de metros, accesos y acabados. En la visita te damos un plazo por fases.",
        "A ceiling or partition in a home is usually done in 2–4 working days. A full refurbishment depends on the area, access and finishes. At the survey we give you a schedule by phases.",
      ),
    },
    {
      q: bi("¿Puedo seguir viviendo en casa durante la obra?", "Can I stay living at home?"),
      a: bi(
        "En la mayoría de trabajos, sí. Sectorizamos, protegemos y limpiamos a diario. Si hay que dejar una zona libre, te lo decimos antes de empezar.",
        "For most jobs, yes. We section off the area, protect surfaces and clean daily. If a zone must be kept clear, we tell you before we start.",
      ),
    },
    {
      q: bi("¿Se genera mucho polvo?", "Does it create a lot of dust?"),
      a: bi(
        "El pladur genera menos escombro que la obra húmeda, pero hay corte y lijado. Usamos aspiración, plásticos y corte controlado, y dejamos la zona limpia al terminar.",
        "Drywall creates less rubble than wet trades, but there is cutting and sanding. We use extraction, sheeting and controlled cutting, and leave the area clean when we finish.",
      ),
    },
    {
      q: bi("¿Necesito licencia o permiso del ayuntamiento?", "Do I need a permit?"),
      a: bi(
        "Para tabiques y techos interiores normalmente no. Si la obra afecta a fachada, estructura o uso del edificio, te indicamos qué trámite corresponde antes de empezar.",
        "Usually not for interior partitions and ceilings. If the work affects the façade, structure or use of the building, we tell you which procedure applies before starting.",
      ),
    },
    {
      q: bi("¿El presupuesto es cerrado?", "Is the quote fixed?"),
      a: bi(
        "Sí: partidas, materiales y espesores definidos. Si aparece un imprevisto o quieres un cambio, se presupuesta aparte y por escrito antes de ejecutarlo.",
        "Yes: itemised work, materials and thicknesses. If something unexpected comes up or you want a change, it is quoted separately and in writing before we carry it out.",
      ),
    },
    {
      q: bi("¿Qué garantía tenéis?", "What warranty do you offer?"),
      a: bi(
        "La de los materiales y la de nuestra ejecución. Te entregamos las condiciones y respondemos ante cualquier defecto de montaje.",
        "The manufacturer's and our own workmanship warranty. We give you the terms and respond to any installation defect.",
      ),
    },
    {
      q: bi("¿Hacéis también el acabado y pintura?", "Do you also do the finish and painting?"),
      a: bi(
        "Sí. Podemos entregar la estancia enlucida y lista para usar, o dejar el soporte preparado para tu pintor. Tú eliges hasta dónde llegamos.",
        "Yes. We can hand over the room plastered and ready to use, or leave the substrate prepared for your painter. You choose how far we go.",
      ),
    },
    {
      q: bi("¿Trabajáis fuera de Málaga?", "Do you work outside Málaga?"),
      a: bi(
        "Trabajamos en Málaga capital, Costa del Sol y provincia. Para desplazamientos largos lo valoramos en el presupuesto, sin sorpresas después.",
        "We work in Málaga city, Costa del Sol and province. For longer trips we include it in the quote, with no surprises later.",
      ),
    },
  ],
};

export const footer = {
  tagline: bi(
    "Instalaciones de pladur, techos, tabiquería, trasdosados y aislamiento acústico en Málaga y provincia.",
    "Plasterboard installations, ceilings, partitions, wall linings and acoustic insulation in Málaga and province.",
  ),
  navTitle: bi("Navegación", "Navigate"),
  servicesTitle: bi("Servicios", "Services"),
  faqLink: bi("Preguntas frecuentes", "FAQ"),
  contactTitle: bi("Contacto", "Contact"),
};

export const seo = {
  siteName: "Decoplast",
  domain: "https://decoplast.es",
  defaultTitle: "Decoplast · Pladur, techos y aislamiento en Málaga",
  defaultDescription:
    "Instalaciones de pladur en Málaga: techos continuos, tabiquería, trasdosados, autoportante, enlucido e insonorización. Presupuesto cerrado y medición previa. Pisos, naves, locales y obra grande.",
  keywords: [
    "pladur Málaga",
    "instalación pladur Málaga",
    "techos pladur Málaga",
    "techos desmontables Málaga",
    "tabiquería pladur Málaga",
    "trasdosado Málaga",
    "autoportante pladur Málaga",
    "enlucido paredes Málaga",
    "insonorización Málaga",
    "aislamiento acústico Málaga",
    "yeso proyectado Málaga",
    "obra pladur naves Málaga",
    "pladur locales comerciales Málaga",
    "Decoplast",
  ],
};