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

  async function caricaEventi() {
    try {
      const [rispostaEventi, rispostaSedi] = await Promise.all([
        fetch("dati/eventi.json"),
        fetch("dati/sedi.json")
      ]);

      if (!rispostaEventi.ok || !rispostaSedi.ok) {
        throw new Error("Errore nella lettura dei file JSON.");
      }

      const [eventi, sedi] = await Promise.all([
        rispostaEventi.json(),
        rispostaSedi.json()
      ]);

      if (!Array.isArray(eventi) || !Array.isArray(sedi)) {
        throw new Error("Formato JSON non valido.");
      }

      if (eventi.length === 0) {
        messaggio.textContent = "Al momento non ci sono eventi in programma.";
        return;
      }

      const sediPerId = new Map(sedi.map(sede => [sede.id, sede.nome]));

      for (const evento of eventi) {
        const nomeSede = sediPerId.get(evento.sede_id) || "Sede da definire";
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
