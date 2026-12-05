    const SUPABASE_URL = "https://hegheospvjstqbrsbxum.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_uFxoZQYhdmRLENstZqvvjg_agkVPnwS";

const griglia = document.getElementById("event-grid");
const messaggio = document.getElementById("eventi-messaggio");

function creaElemento(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo !== undefined) elemento.textContent = testo;
  return elemento;
}

function creaScheda(evento, nomeSede) {
  const articolo = creaElemento("article", "event-card");

  const immagine = document.createElement("img");
  immagine.src = evento.immagine;
  immagine.alt = evento.immagine_alt || "";
  immagine.width = 900;
  immagine.height = 600;
  articolo.appendChild(immagine);

  const corpo = creaElemento("div", "event-body");
  const data = new Date(`${evento.data}T00:00:00`);
  const dataFormattata = Number.isNaN(data.getTime())
    ? evento.data
    : new Intl.DateTimeFormat("it-IT", {
        weekday: "long",
        day: "numeric",
        month: "long"
      }).format(data);

  corpo.appendChild(creaElemento(
    "p",
    "event-meta",
    `${dataFormattata} · ${evento.orario} · ${evento.categoria}`
  ));
  corpo.appendChild(creaElemento("h3", "", evento.titolo));
  corpo.appendChild(creaElemento("p", "", evento.descrizione));

  const sede = creaElemento("p", "event-place");
  const etichetta = document.createElement("strong");
  etichetta.textContent = "Sede: ";
  sede.append(etichetta, document.createTextNode(nomeSede));
  corpo.appendChild(sede);

  articolo.appendChild(corpo);
  return articolo;
}

async function caricaTabellaSupabase(nomeTabella, ordine = "") {
  const query = ordine ? `?select=*&order=${ordine}` : "?select=*";
  const risposta = await fetch(`${SUPABASE_URL}/rest/v1/${nomeTabella}${query}`, {
    headers: {
      apikey: SUPABASE_ANON_KEY
    }
  });

  if (!risposta.ok) {
    throw new Error(`Errore Supabase sulla tabella ${nomeTabella}: ${risposta.status}`);
  }

  return risposta.json();
}

async function caricaEventi() {
  try {
    const [eventi, sedi] = await Promise.all([
      caricaTabellaSupabase("eventi", "id.asc"),
      caricaTabellaSupabase("sedi", "id.asc")
    ]);

    if (!Array.isArray(eventi) || !Array.isArray(sedi)) {
      throw new Error("Formato dati non valido.");
    }

    if (eventi.length === 0) {
      messaggio.textContent = "Al momento non ci sono eventi in programma.";
      return;
    }

    const sediPerId = new Map(
      sedi.map(sede => [String(sede.id).trim(), sede.nome])
    );

    for (const evento of eventi) {
      const idSede = String(evento.sede_id ?? "").trim();
      const nomeSede = sediPerId.get(idSede) || "Sede da definire";
      griglia.appendChild(creaScheda(evento, nomeSede));
    }

    messaggio.remove();
  } catch (errore) {
    console.error("Errore nel caricamento del programma:", errore);
    messaggio.textContent =
      "Non è stato possibile caricare il programma. Riprova più tardi.";
  }
}

caricaEventi();