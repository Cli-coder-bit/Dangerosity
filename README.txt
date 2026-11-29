DANGEROSITY 0.8 — REGISTRO AUTOMATICO DELLE MODIFICHE

Questa versione deriva dalla Dangerosity 0.7 cache-fix e conserva le funzioni già presenti: pannello amministratore, PIN, membri, tester, profilo, Chatty demo, chat locali, rubrica, schermate chiamate e schermate informative per accesso ChatGPT/verifica SMS.

NUOVO — REGISTRO MODIFICHE:
- Registra le modifiche ai dati Dangerosity salvati nel browser: membri, tester, profilo, descrizione, foto, numero, impostazioni, chat e chiamate.
- Mostra data e ora nel registro.
- Permette di esportare un rapporto TXT o copiarlo per condividerlo in una conversazione ChatGPT.
- Limita il registro alle ultime 500 voci.
- Nasconde nel rapporto il PIN, il numero telefonico e i dati binari della foto.

LIMITI IMPORTANTI:
- Il registro è locale a questo dispositivo/browser. ChatGPT NON riceve automaticamente notifiche e non può osservare il sito in background. Per invio automatico servono backend, autenticazione, consenso e un'integrazione esterna autorizzata.
- Le modifiche sono registrate quando l'app aggiorna i dati nel proprio archivio locale; non è un sistema di sorveglianza del dispositivo o di altri siti.
- Il login ChatGPT, la verifica SMS/OTP, le chiamate reali e la messaggistica multi-dispositivo non sono attivi in questa build dimostrativa.
- GitHub Pages ospita file statici e non esegue backend. Non inserire chiavi API o segreti nel codice pubblico.

PUBBLICAZIONE:
Sostituisci i file nella stessa repository GitHub Pages. Il service worker usa una nuova cache dangerosity-v08-audit-1 e rimuove le cache precedenti durante l'attivazione.
