import { p } from "../pair.ts";

/**
 * Testi della pagina Hotel. Gli hotel (nomi, descrizioni, prezzi) sono
 * in `data/hotels.ts`; qui c'è tutto il resto.
 */
export const hotelMessages = {
  metadata: {
    title: p("Viaggio & Hotel", "Viaje & Hotel"),
    description: p(
      "Come arrivare in Sardegna (nave o aereo), perché serve l'auto, gli alberghi consigliati a Cannigione e i prezzi indicativi per il 12 giugno 2027.",
      "Cómo llegar a Cerdeña (barco o avión), por qué se necesita auto, los hoteles recomendados en Cannigione y los precios orientativos para el 12 de junio de 2027.",
    ),
  },

  hero: {
    eyebrow: p("COME ARRIVARE E DOVE DORMIRE", "CÓMO LLEGAR Y DÓNDE ALOJARSE"),
    title: p("Viaggio & Hotel", "Viaje & Hotel"),
    alt: p("Hotel in Sardegna", "Hotel en Cerdeña"),
    text: p(
      "Come arrivare in Sardegna, come muoversi una volta qui e dove dormire vicino alla location: tutto quello che serve per organizzare il viaggio.",
      "Cómo llegar a Cerdeña, cómo moverse una vez aquí y dónde alojarse cerca del lugar: todo lo que necesitan para organizar el viaje.",
    ),
  },

  intro: {
    title: p("Per un soggiorno\nindimenticabile", "Para una estadía\ninolvidable"),
    /** Testo dell'agenzia (Bespoke Team), nella lingua del sito. */
    planner: p(
      "Per rendere ancora più piacevole il vostro soggiorno in Sardegna, abbiamo selezionato alcuni hotel a Cannigione e nei suoi splendidi dintorni. Vi suggeriamo di prenotare con anticipo, poiché giugno è uno dei periodi più richiesti per visitare l'isola. Che desideriate concedervi il comfort di un resort, l'atmosfera intima di un boutique hotel o la comodità di un residence, ci auguriamo che queste proposte possano aiutarvi a scegliere il luogo ideale in cui soggiornare e godervi questi giorni speciali insieme a noi.",
      "Para que su estadía en Cerdeña sea aún más agradable, hemos seleccionado algunos hoteles en Cannigione y sus hermosos alrededores. Les sugerimos reservar con anticipación, ya que junio es una de las épocas más solicitadas para visitar la isla. Ya sea que prefieran la comodidad de un resort, el ambiente íntimo de un hotel boutique o la practicidad de un residence, esperamos que estas propuestas les ayuden a elegir el lugar ideal para alojarse y disfrutar estos días especiales junto a nosotros.",
    ),
    group: p(
      "Potete prenotare direttamente sul sito dell'hotel che preferite: prima lo fate, meno spendete. Il giorno del matrimonio ci sarà una navetta da e per la location, con partenza da un punto di ritrovo comodo per gli hotel.",
      "Pueden reservar directamente en el sitio del hotel que prefieran: cuanto antes lo hagan, menos gastan. El día de la boda habrá un transporte de ida y vuelta al lugar, con salida desde un punto de encuentro cómodo para los hoteles.",
    ),
  },

  groups: {
    five: p("Hotel 5 stelle", "Hoteles de 5 estrellas"),
    four: p("Hotel 4 stelle", "Hoteles de 4 estrellas"),
    three: p("Hotel 3 stelle", "Hoteles de 3 estrellas"),
    residence: p("Residence", "Residence"),
  },

  card: {
    shuttle: p("Navetta disponibile", "Transporte disponible"),
    stars: p("{n} stelle", "{n} estrellas"),
    superior: p("3 stelle superior", "3 estrellas superior"),
    residence: p("Residence · suite e appartamenti", "Residence · suites y apartamentos"),
    discover: p("Scopri l'hotel", "Conoce el hotel"),
    maps: p("Google Maps", "Google Maps"),
    priceLabel: p("Prezzo indicativo", "Precio orientativo"),
    price: p("da circa {price} € a notte", "desde unos {price} € por noche"),
    priceNone: p(
      "Tariffe 2027 non ancora disponibili: controlla sul sito dell'hotel",
      "Tarifas 2027 aún no disponibles: consulta el sitio del hotel",
    ),
    photoAlt: p("{name}, Cannigione", "{name}, Cannigione"),
  },

  priceNote: {
    text: p(
      "Prezzi indicativi per 2 persone e 2 notti (11–13 giugno 2027), nella camera doppia più economica trovata su Booking.com ed Expedia il 1° novembre 2026, tasse incluse. Sono stime: le tariffe cambiano con la disponibilità.",
      "Precios orientativos para 2 personas y 2 noches (11–13 de junio de 2027), en la habitación doble más económica encontrada en Booking.com y Expedia el 1 de noviembre de 2026, impuestos incluidos. Son estimaciones: las tarifas cambian según la disponibilidad.",
    ),
    photos: p(
      "Fotografie dai siti ufficiali degli hotel.",
      "Fotografías de los sitios oficiales de los hoteles.",
    ),
  },

  navetta: {
    title: p("Servizio navetta", "Servicio de transporte"),
    text: p(
      "La navetta partirà da un parcheggio in una posizione comoda per gli hotel: ci si ritrova tutti lì e vi portiamo alla location, andata e ritorno.\nVe la consigliamo: vi godete la serata senza pensare a guidare e non rischiate di restare senza posto auto, perché alla location i parcheggi sono pochi.",
      "El transporte saldrá de un estacionamiento en una ubicación cómoda para los hoteles: nos encontramos todos ahí y los llevamos al lugar, ida y vuelta.\nSe lo recomendamos: disfrutan la noche sin pensar en manejar y no corren el riesgo de quedarse sin estacionamiento, porque en el lugar hay pocos.",
    ),
    note: p(
      "Il punto di ritrovo e gli orari saranno comunicati prima dell'evento.",
      "El punto de encuentro y los horarios se comunicarán antes del evento.",
    ),
  },

  how: {
    eyebrow: p("Come funziona", "Cómo funciona"),
    title: p("Dormire a Cannigione, in tre passi", "Alojarse en Cannigione, en tres pasos"),
    steps: [
      {
        title: p("Scegli dove dormire", "Eliges dónde alojarte"),
        text: p(
          "Guarda gli hotel qui sotto, oppure cerca una casa su Airbnb o Booking nelle zone vicine.",
          "Mira los hoteles aquí abajo, o busca una casa en Airbnb o Booking en las zonas cercanas.",
        ),
      },
      {
        title: p("Prenoti il prima possibile", "Reservas lo antes posible"),
        text: p(
          "Prenoti direttamente sul sito dell'hotel. Prima lo fai, più scelta hai e meno spendi: avvicinandosi a giugno i prezzi salgono e le camere finiscono.",
          "Reservas directamente en el sitio del hotel. Cuanto antes lo hagas, más opciones tienes y menos gastas: al acercarse junio los precios suben y las habitaciones se agotan.",
        ),
      },
      {
        title: p("Confermi entro il {date}", "Confirmas antes del {date}"),
        text: p(
          "Nel modulo RSVP ci indichi dove dormirai: ci serve per organizzare la navetta.",
          "En el formulario RSVP nos indicas dónde te alojarás: nos sirve para organizar el transporte.",
        ),
      },
    ],
  },

  faq: {
    title: p("Domande frequenti", "Preguntas frecuentes"),
    items: [
      {
        question: p("C'è una convenzione con gli hotel?", "¿Hay un convenio con los hoteles?"),
        answer: p(
          "No. Ognuno prenota direttamente con l'hotel: vi consigliamo di farlo il prima possibile, perché avvicinandosi a giugno i prezzi salgono.",
          "No. Cada uno reserva directamente con el hotel: les recomendamos hacerlo lo antes posible, porque al acercarse junio los precios suben.",
        ),
      },
      {
        question: p("Posso dormire altrove?", "¿Puedo alojarme en otro lugar?"),
        answer: p(
          "Certo. Nel modulo RSVP puoi scegliere \"Mi organizzo autonomamente\" e prenotare dove preferisci, per esempio su Airbnb o Booking.",
          "Por supuesto. En el formulario RSVP puedes elegir \"Me organizo por mi cuenta\" y reservar donde prefieras, por ejemplo en Airbnb o Booking.",
        ),
      },
      {
        question: p("Quanto costano gli hotel?", "¿Cuánto cuestan los hoteles?"),
        answer: p(
          "Sotto ogni struttura trovi un prezzo indicativo a notte, ricavato dalle tariffe pubbliche per il 12 giugno 2027. Dove non c'è ancora, le tariffe 2027 non sono state pubblicate. Il prezzo definitivo è quello che trovi al momento della prenotazione.",
          "Debajo de cada alojamiento encuentras un precio orientativo por noche, obtenido de las tarifas públicas para el 12 de junio de 2027. Donde no aparece, las tarifas 2027 aún no se han publicado. El precio definitivo es el que encuentras al momento de reservar.",
        ),
      },
      {
        question: p("C'è la navetta?", "¿Hay transporte?"),
        answer: p(
          "Sì, da e per la location. Non parte dai singoli hotel, ma da un parcheggio in una posizione comoda per raggiungerlo. Vi comunicheremo il punto di ritrovo e gli orari prima del matrimonio.",
          "Sí, de ida y vuelta al lugar. No sale de cada hotel, sino de un estacionamiento en una ubicación cómoda para llegar. Les comunicaremos el punto de encuentro y los horarios antes de la boda.",
        ),
      },
      {
        question: p("Dove sono rispetto alla location?", "¿Dónde están respecto al lugar?"),
        answer: p(
          "Tutte le strutture sono a Cannigione, la stessa località di Li Capanni. Nella mappa qui accanto vedi la zona.",
          "Todos los alojamientos están en Cannigione, la misma localidad que Li Capanni. En el mapa de al lado ves la zona.",
        ),
      },
      {
        question: p(
          "Posso cancellare o modificare la prenotazione?",
          "¿Puedo cancelar o modificar la reserva?",
        ),
        answer: p(
          "Le condizioni di modifica e cancellazione dipendono dalla struttura scelta. Vi consigliamo di verificarle al momento della prenotazione.",
          "Las condiciones de modificación y cancelación dependen del alojamiento elegido. Les recomendamos verificarlas al momento de reservar.",
        ),
      },
    ],
  },

  map: {
    title: p("Dove siamo", "Dónde estamos"),
    mapTitle: p("Mappa di Cannigione", "Mapa de Cannigione"),
    open: p("Apri Cannigione su Google Maps →", "Abre Cannigione en Google Maps →"),
  },

  contact: {
    eyebrow: p("Hai bisogno di aiuto?", "¿Necesitas ayuda?"),
    title: p("Siamo felici di aiutarti.", "Con gusto te ayudamos."),
    text: p(
      "Se avete dubbi riguardo agli hotel o al vostro soggiorno, non esitate a contattarci. Saremo felici di darvi tutte le informazioni necessarie.",
      "Si tienen dudas sobre los hoteles o su estadía, no duden en contactarnos. Con gusto les daremos toda la información necesaria.",
    ),
  },

  nextStep: {
    title: p("Se vi fermate qualche giorno in più", "Si se quedan unos días más"),
    description: p(
      "I posti del cuore di Silvia e Manuel in Gallura: dove mangiare, spiagge e paesini.",
      "Los lugares favoritos de Silvia y Manuel en la Gallura: dónde comer, playas y pueblitos.",
    ),
    cta: p("La nostra Sardegna", "Nuestra Cerdeña"),
  },
};
