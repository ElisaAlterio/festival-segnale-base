# Scheda dati del sito Segnale

## Entità

### Sede

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | numero intero | `1` |
| `nome` | stringa | `Officina Nord` |
| `indirizzo` | stringa | `Corso Duca degli Abruzzi 24, Torino` |

### Evento

| Campo | Tipo | Esempio |
|---|---|---|
| `id` | numero intero | `1` |
| `nome` | stringa | `Lettere in movimento` |
| `descrizione` | stringa | `Un incontro su tipografia, ritmo e comunicazione visiva.` |
| `immagine` | stringa | `assets/lettere-in-movimento.svg` |
| `immagine_alt` | stringa | `Lettere geometriche disposte su una griglia` |
| `data` | stringa | `Venerdì 12 giugno` |
| `orario` | stringa | `10:00` |
| `tipologia` | stringa | `Incontro` |
| `sede_id` | numero intero | `1` |

## Chiavi e relazione

- `Sede.id` è la chiave primaria di `Sede`.
- `Evento.id` è la chiave primaria di `Evento`.
- Gli ID sono numerici, univoci e stabili all’interno della rispettiva entità.
- Una sede può ospitare più eventi; ogni evento si svolge in una sede.
- `Evento.sede_id` fa riferimento a `Sede.id`.

## Quantità

- **Sedi:** 3
- **Eventi:** 6

## Aggiornamento dei dati

Chi cura il sito modifica i file dei dati nella repository e pubblica le modifiche.

## Contenuto della pagina

La pagina mostra gli eventi con nome, descrizione, immagine e testo alternativo, data, orario, tipologia e sede. Può mostrare anche i nomi e gli indirizzi delle sedi.

## Schema ER

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita

    SEDE {
        int id PK
        string nome
        string indirizzo
    }

    EVENTO {
        int id PK
        string nome
        string descrizione
        string immagine
        string immagine\_alt
        string data
        string orario
        string tipologia
        int sede\_id FK
    }
