# HTTP Redirect Demo: 302 vs 307

[🇬🇧](/README.md)

Questo progetto è una semplice dimostrazione pratica della differenza fondamentale tra i codici di stato HTTP **302 (Found)** e **307 (Temporary Redirect)**, in particolare nel modo in cui i browser gestiscono le richieste `POST` durante il reindirizzamento.

## 🎯 Obiettivo della Demo

Molti sviluppatori assumono che un redirect preservi il metodo della richiesta originale. Questa demo dimostra che:

  * **302 (Found)**: Storicamente, i browser cambiano il metodo da `POST` a `GET` quando seguono questo redirect, scartando il corpo della richiesta (body).
  * **307 (Temporary Redirect)**: Introdotto per risolvere l'ambiguità del 302. Garantisce che il metodo (`POST`) e il corpo della richiesta vengano preservati quando si segue il redirect.

## 🛠️ Tecnologie Utilizzate

  * Node.js
  * Express.js
  * HTML5 nativo (per i form di test)

## 🚀 Per Iniziare

### Prerequisiti

  * Node.js installato sul tuo sistema.
  * [pnpm](https://pnpm.io/) come package manager (il progetto usa `pnpm@10.18.0` specificato nel `package.json`).

### Installazione

1.  Installa le dipendenze:
    ```bash
    pnpm install
    ```

### Esecuzione

Avvia il server di sviluppo:

```bash
pnpm run dev
```

Il server si avvierà all'indirizzo `http://localhost:3000`.

## 🧪 Come Testare

1.  Apri il tuo browser e vai su `http://localhost:3000`.

2.  Vedrai due form:

    ### Test 1: 302 (Found)

      * Clicca su **"Send POST (302)"**.
      * Il form invia una `POST` a `/redirect-302`.
      * Il server risponde con un redirect `302` verso `/target`.
      * **Risultato atteso**: Arriverai alla pagina di destinazione con il metodo **GET** e senza i dati originali.

    ### Test 2: 307 (Temporary Redirect)

      * Torna alla home e clicca su **"Send POST (307)"**.
      * Il form invia una `POST` a `/redirect-307`.
      * Il server risponde con un redirect `307` verso `/target`.
      * **Risultato atteso**: Arriverai alla pagina di destinazione mantenendo il metodo **POST** e i dati originali (`Test-307-Data`) saranno visibili.

## 📂 Struttura del Progetto

  * `server.js`: Il server Express che gestisce le rotte, i redirect e la pagina di destinazione.
  * `index.html`: L'interfaccia utente con i due form HTML per scatenare le richieste POST.
  * `package.json`: Definizione del progetto e delle dipendenze.