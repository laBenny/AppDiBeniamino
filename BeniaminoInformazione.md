# 🇮🇹 Guida per Beniamino — Come Avviare l'App

Ciao Beniamino! Questa guida ti spiega passo dopo passo come far funzionare l'applicazione sul tuo computer, sul telefono Android e su iPhone/iPad. Non serve esperienza tecnica — basta seguire le istruzioni con calma.

---

## 📋 Cosa Ti Serve

Prima di iniziare, assicurati di avere:

- **Un computer** (Windows, Mac o Linux)
- **Una connessione a internet**
- Circa **30 minuti** di tempo

---

## 🔧 Parte 1 — Preparare il Computer

### 1.1 Installare Node.js

Node.js è il programma che fa funzionare il server dell'app.

1. Vai su **https://nodejs.org/it**
2. Scarica la versione **LTS** (quella consigliata, il bottone verde grande)
3. Apri il file scaricato e segui l'installazione cliccando sempre **"Avanti"**
4. Al termine, riavvia il computer

**Come verificare che funziona:**
- Su **Windows**: apri il menu Start, cerca **"Prompt dei comandi"** e aprilo
- Su **Mac**: apri **Terminale** (lo trovi in Applicazioni → Utility)
- Scrivi questo comando e premi Invio:
  ```
  node --version
  ```
- Se vedi un numero tipo `v18.17.0` o simile, funziona!

### 1.2 Creare il Database (MongoDB Atlas — GRATUITO)

Il database è dove l'app salva tutti i dati (locali, prezzi, utenti). Useremo MongoDB Atlas, che è gratuito.

1. Vai su **https://www.mongodb.com/cloud/atlas/register**
2. Registrati con la tua email o con Google — **non serve carta di credito**
3. Dopo la registrazione:
   - Clicca **"Build a Database"**
   - Scegli **M0 FREE** (quello gratuito, 512MB — più che sufficiente)
   - Scegli il provider (va bene **AWS** o **Google Cloud**)
   - Scegli la regione più vicina a te (es. **eu-west-1** per l'Europa)
   - Nome del cluster: scrivi `PriceFinderCluster`
   - Clicca **"Create"** e aspetta 1-2 minuti

4. **Crea un utente per il database:**
   - Vai su **"Database Access"** nel menu a sinistra
   - Clicca **"Add New Database User"**
   - Scegli un nome utente (es. `beniamino`)
   - Clicca **"Autogenerate Secure Password"** — **COPIA E SALVA QUESTA PASSWORD!**
   - Permessi: scegli **"Read and write to any database"**
   - Clicca **"Add User"**

5. **Permetti l'accesso dalla rete:**
   - Vai su **"Network Access"** nel menu a sinistra
   - Clicca **"Add IP Address"**
   - Clicca **"Allow Access from Anywhere"** (0.0.0.0/0)
   - Clicca **"Confirm"**

6. **Ottieni la stringa di connessione:**
   - Vai su **"Database"** nel menu a sinistra
   - Clicca **"Connect"** sul tuo cluster
   - Scegli **"Connect your application"**
   - Driver: **Node.js**
   - Copia la stringa che appare, sarà tipo:
     ```
     mongodb+srv://beniamino:<password>@cluster0.xxxxx.mongodb.net/
     ```
   - Sostituisci `<password>` con la password che hai salvato prima

### 1.3 Scaricare il Codice dell'App

1. Vai su **https://github.com/laBenny/AppDiBeniamino**
2. Clicca il bottone verde **"Code"**
3. Clicca **"Download ZIP"**
4. Estrai lo ZIP in una cartella a tua scelta (es. sul Desktop)

Oppure, se hai **Git** installato (opzionale):
```
git clone https://github.com/laBenny/AppDiBeniamino.git
```

### 1.4 Configurare l'App

1. Apri la cartella dell'app
2. Entra nella cartella **`server`**
3. Trova il file chiamato **`.env.example`**
4. **Copia questo file** e rinominalo in **`.env`** (senza "example")
5. Apri il file **`.env`** con un editor di testo (Blocco Note su Windows, TextEdit su Mac)
6. Modifica queste righe:

```
MONGODB_URI=mongodb+srv://beniamino:LA_TUA_PASSWORD@cluster0.xxxxx.mongodb.net/pricefinder?retryWrites=true&w=majority
JWT_SECRET=una_parola_segreta_lunga_a_caso_tipo_questa_1234567890
```

- **MONGODB_URI**: incolla la stringa di connessione che hai copiato da MongoDB Atlas
- **JWT_SECRET**: scrivi una frase lunga qualsiasi (serve per la sicurezza)

7. Salva il file

### 1.5 Installare le Dipendenze

1. Apri il **Prompt dei comandi** (Windows) o il **Terminale** (Mac)
2. Vai nella cartella dell'app. Ad esempio, se è sul Desktop:

   **Windows:**
   ```
   cd Desktop\AppDiBeniamino
   ```
   **Mac:**
   ```
   cd ~/Desktop/AppDiBeniamino
   ```

3. Scrivi questo comando e premi Invio:
   ```
   npm run install-deps
   ```
4. Aspetta che finisca (può richiedere qualche minuto, scarica i pacchetti necessari)

### 1.6 Avviare l'App

Sempre nella stessa finestra del terminale, scrivi:

```
npm run dev
```

Questo avvia sia il server (backend) sia il sito web (frontend). Vedrai dei messaggi scorrere sullo schermo — è normale!

**Per usare l'app:**

- Apri il browser (Chrome, Firefox, Edge...)
- Vai su: **http://localhost:3000**
- L'app è pronta! 🎉

**Per fermare l'app:** premi `Ctrl + C` nel terminale.

---

## 📱 Parte 2 — App su Android

### Cosa Ti Serve in Più

- **Android Studio** — l'ambiente di sviluppo per Android
- **Java JDK 11** — il linguaggio che serve per compilare l'app Android

### 2.1 Installare Java JDK

1. Vai su **https://adoptium.net/** (versione gratuita di Java)
2. Scarica **JDK 11** per il tuo sistema operativo
3. Installalo seguendo le istruzioni

### 2.2 Installare Android Studio

1. Vai su **https://developer.android.com/studio**
2. Scarica e installa Android Studio
3. Durante l'installazione, assicurati di installare anche:
   - **Android SDK**
   - **Android SDK Platform**
   - **Android Virtual Device** (l'emulatore — un telefono virtuale sul computer)

4. **Solo per Windows** — Imposta le variabili d'ambiente:
   - Apri il menu Start, cerca **"Variabili d'ambiente"**
   - Clicca **"Modifica le variabili d'ambiente di sistema"**
   - Clicca **"Variabili d'ambiente..."**
   - Aggiungi queste nuove variabili di sistema:
     ```
     ANDROID_HOME = C:\Users\IL_TUO_NOME\AppData\Local\Android\Sdk
     JAVA_HOME = C:\Program Files\Eclipse Adoptium\jdk-11
     ```
   - Nella variabile **PATH**, aggiungi:
     ```
     %ANDROID_HOME%\platform-tools
     %ANDROID_HOME%\emulator
     ```

### 2.3 Avviare l'App Mobile

1. Apri il terminale e vai nella cartella dell'app:
   ```
   cd AppDiBeniamino/mobile
   ```

2. Installa le dipendenze:
   ```
   npm install
   ```

3. Avvia l'app sull'emulatore Android:
   ```
   npx react-native run-android
   ```

   Oppure, se hai un **telefono Android** collegato via USB:
   - Vai in **Impostazioni → Info telefono** e tocca 7 volte **"Numero build"** per attivare le opzioni sviluppatore
   - Vai in **Impostazioni → Opzioni sviluppatore** e attiva **"Debug USB"**
   - Collega il telefono al computer con il cavo USB
   - Esegui lo stesso comando: `npx react-native run-android`

**Importante:** Il server backend (Parte 1.6) deve essere in esecuzione contemporaneamente!

---

## 🍎 Parte 3 — App su iPhone/iPad (iOS)

> ⚠️ **Nota importante:** Per sviluppare app iOS serve un **Mac con macOS**. Non è possibile farlo su Windows o Linux.

### Cosa Ti Serve

- Un **Mac** (MacBook, iMac, Mac Mini...)
- **Xcode** — l'ambiente di sviluppo Apple (gratuito)
- **CocoaPods** — un gestore di pacchetti per iOS

### 3.1 Installare Xcode

1. Apri l'**App Store** sul Mac
2. Cerca **"Xcode"**
3. Scaricalo e installalo (è grande, circa 12 GB — ci vuole un po' di tempo)
4. Dopo l'installazione, apri Xcode una volta per accettare la licenza

### 3.2 Installare CocoaPods

Apri il **Terminale** e scrivi:

```
sudo gem install cocoapods
```

Ti chiederà la password del Mac — scrivila (non vedrai i caratteri, è normale) e premi Invio.

### 3.3 Preparare il Progetto iOS

1. Vai nella cartella mobile dell'app:
   ```
   cd AppDiBeniamino/mobile
   ```

2. Installa le dipendenze:
   ```
   npm install
   ```

3. Installa i pod iOS:
   ```
   cd ios
   pod install
   cd ..
   ```

### 3.4 Avviare l'App su iOS

**Sul simulatore iPhone (sul Mac):**
```
npx react-native run-ios
```

**Su un iPhone/iPad reale:**
1. Collega il dispositivo al Mac con il cavo
2. Apri il file `mobile/ios/*.xcworkspace` con Xcode
3. Seleziona il tuo dispositivo in alto a sinistra
4. Clicca il bottone ▶️ "Play"

> Nota: per installare su un dispositivo reale potrebbe servire un **account Apple Developer** (gratuito per test su proprio dispositivo).

**Importante:** Anche qui, il server backend (Parte 1.6) deve essere in esecuzione!

---

## ❓ Problemi Comuni e Soluzioni

### "npm non è riconosciuto come comando"
→ Node.js non è installato correttamente. Riavvia il computer e riprova. Se non funziona, reinstalla Node.js.

### "Errore di connessione al database"
→ Controlla che:
- La stringa di connessione nel file `.env` sia corretta
- Hai sostituito `<password>` con la password vera
- Hai aggiunto il tuo IP in Network Access su MongoDB Atlas

### "La porta 3000 è già in uso"
→ Chiudi altre applicazioni che usano quella porta, oppure riavvia il computer.

### "L'app mobile non si connette al server"
→ Assicurati che il server backend sia in esecuzione (`npm run dev` nella cartella principale). Il telefono/emulatore deve essere sulla stessa rete Wi-Fi del computer.

### "Android Studio non trova l'SDK"
→ Controlla che le variabili d'ambiente `ANDROID_HOME` e `JAVA_HOME` siano impostate correttamente (vedi Parte 2.2).

---

## 💡 Consigli Utili

- **Salva sempre la password del database** in un posto sicuro
- **Non condividere** il file `.env` con nessuno — contiene le tue credenziali
- Se qualcosa non funziona, prova a **chiudere tutto e ricominciare** dal punto 1.5
- Per **aggiornare l'app** in futuro, scarica di nuovo il codice e ripeti dal punto 1.5

---

Buona fortuna, Beniamino! 🚀
