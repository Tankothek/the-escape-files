const termExampleTranslations = {
  en: {
    fee: ['Trade amount', 'Share for the creator'],
    '002': [
      ['Manual order', 'Automated order'],
      ['Trading opens', '0 s', '0 s'],
      ['Buy order sent', 'After 6 s', 'After 1 s']
    ],
    '003': [
      ['Preview', 'Confirmed'],
      ['In the app', 'Transfer draft', 'Transfer confirmed'],
      ['On the blockchain', 'Record pending', 'Transfer recorded']
    ],
    '027': [
      ['Receive 2 tokens', 'Send 2 tokens'],
      ['Your wallet', '10 → 12', '10 → 8'],
      ['Other wallet', '10 → 8', '10 → 12']
    ],
    '028': [
      ['€25', '€50'],
      ['Example rate', '€1 = 2 units', '€1 = 2 units'],
      ['Crypto credited', '50 units', '100 units']
    ],
    '029': [
      ['Empty list', 'Token added'],
      ['Watchlist', 'No entries yet', 'Example token']
    ],
    '018': [
      ['Condition pending', 'Condition met'],
      ['Trading stage', 'Trading on the bonding curve', 'Trading on a decentralized exchange']
    ],
    '019': [
      ['Swap A for B', 'Swap B for A'],
      ['You give', '5 Token A', '10 Token B'],
      ['You receive', '10 Token B', '5 Token A']
    ],
    '022': [
      ['Presale', 'Public trading'],
      ['When', 'Before public trading opens', 'After public trading opens'],
      ['Where to buy', 'Project’s presale', 'Open market']
    ],
    '023': [
      ['Before buyback', 'After buyback'],
      ['Tokens on the market', '100', '95'],
      ['Tokens bought back by the project', '0', '5']
    ],
    'token': [
      ["Before sending", "Send 2 tokens to Sam"],
      ["Alex", "5 tokens", "3 tokens"],
      ["Sam", "0 tokens", "2 tokens"]
    ],
    'blockchain': [
      ["Transfer pending", "Transfer confirmed"],
      ["Shared ledger", "Transfer not yet recorded", "Alex → Sam: 2 tokens recorded"]
    ],
    'smart-contract': [
      ["Address on the list", "Address missing"],
      ["Purchase rule", "Program allows the purchase", "Program rejects the purchase"]
    ],
    'wallet-address': [
      ["Address was shared", "Key was shared"],
      ["What does this allow?", "Others can send you tokens.", "Others could spend your tokens."]
    ],
    'multichain': [
      ["Choose Solana", "Choose Base"],
      ["Balance on selected network", "3 SOL", "0 ETH"],
      ["Your 3 SOL", "Available on Solana", "Stay on Solana"]
    ],
    'evm': [
      ["Ethereum", "EVM-compatible network"],
      ["Deploy the same program", "Runs on Ethereum", "Can run there separately"],
      ["Stored data", "Belongs to Ethereum", "The second network keeps its own data."]
    ],
    'launchpad': [
      ["Set up a token", "Open trading"],
      ["Project page", "Set the name and symbol.", "People can buy or sell."]
    ],
    'migration': [
      ["On the curve", "After migration"],
      ["Trading", "Price follows the starting formula.", "Trading moves to the DEX."],
      ["Network", "Solana", "Still Solana"]
    ],
    'tge': [
      ["Before issuance", "Tokens issued", "Public trading opens"],
      ["Example project", "No tokens issued yet.", "Tokens exist. Trading has yet to open.", "Tokens can be traded publicly."]
    ],
    'utility': [
      ["Order a logo", "Only hold"],
      ["What can you do with it?", "Pay the provider with the token if they accept it.", "The tokens stay in your wallet."]
    ],
    'burn': [
      ["Buy back 5 of 100 tokens", "Burn the 5 repurchased tokens"],
      ["Those 5 tokens", "The project holds them and can still use them.", "They are permanently unusable."],
      ["Total usable tokens", "100", "95"]
    ],
    'token-lock': [
      ["Before deposit", "Locked for 30 days", "Date reached"],
      ["The 100 example tokens", "Available in the wallet", "Held in the program", "Available again under the rules"]
    ],
    'vesting': [
      ["Start", "After one month", "After three months"],
      ["Claimable if none claimed yet", "0 of 300 tokens", "100 of 300 tokens", "300 of 300 tokens"],
      ["Still locked", "300 tokens", "200 tokens", "0 tokens"]
    ],
    'unlock': [
      ["Before the date", "Date reached"],
      ["20 tokens", "Still locked", "Available. You can keep holding them."]
    ],
    'staking': [
      ["Before depositing", "Deposit 100 tokens"],
      ["Freely usable in wallet", "100 tokens", "0 tokens"],
      ["In the example program", "0 tokens", "100 tokens. Withdrawal follows the program rules."]
    ],
    'apy': [
      ["Start", "After one year", "After two years"],
      ["Example: 10% APY at a fixed rate", "100 tokens", "110 tokens", "121 tokens"]
    ],
    'sol': [
      ["SOL on Solana", "Project tokens on Solana"],
      ["What does this balance cover?", "Can pay network fees.", "You still need SOL for a typical transaction fee."]
    ],
    'usdc': [
      ["US$1 = €0.95", "US$1 = €0.85"],
      ["1 USDC in this example", "About €0.95", "About €0.85"]
    ],
    'private-key': [
      ["Key kept private", "Key shared"],
      ["Who can authorize transactions?", "Whoever has the key. In this example, only you.", "The other person could transfer your tokens too."]
    ],
    'recovery-phrase': [
      ["Phone lost", "Wallet restored from backup"],
      ["Access", "The wallet app on the phone is gone.", "A compatible wallet uses the secret words to restore access."],
      ["Tokens", "Stay on the blockchain.", "Accessible through the wallet again."]
    ],
    'signless-trading': [
      ["Review purchase", "Submit purchase"],
      ["In the app", "Check the token, amount and fees.", "The purchase is sent to the network. No extra wallet window opens."]
    ],
    'cashback': [
      ["Creator keeps the share", "Share goes to the trader"],
      ["Example fee share", "The creator receives €0.50.", "The trader receives €0.50 back."]
    ],
    'market-cap': [
      ["€1 per token", "€2 per token"],
      ["With 1,000 tokens circulating", "€1,000 market cap", "€2,000 market cap"]
    ],
    'mainnet': [
      ["Try it on testnet", "Send on mainnet"],
      ["What is transferred?", "Test tokens without monetary value in this example", "Real tokens"]
    ],
    'telegram-bot': [
      ["New member joins", "Member types /help"],
      ["Example group bot", "Welcomes the new member.", "Shows the saved help link."]
    ],
    'ticker': [
      ["Search for ZDX only", "Check network and token address"],
      ["Example", "Two results with the same symbol", "The address on the correct network identifies the token."]
    ],
    'liquidity': [
      ["Choose smaller pool", "Choose larger pool"],
      ["Same swap and starting price", "Price moves more.", "Price moves less."]
    ],
    'trading-volume': [
      ["One €100 trade", "Another €50 trade"],
      ["Volume so far", "€100", "€150"],
      ["Total fees at an example rate of 1%", "€1", "€1.50"]
    ],
    'crypto-bridge': [
      ["Keep funds on A","Bridge funds to B"],
      ["Example: app on network B","The app cannot use funds on network A.","After confirmation, the funds are available to the app on B."]
    ],
    'eth': [
      ["View Base balance","View Ethereum balance"],
      ["Fictional ETH balances","0.02 ETH on Base","0.01 ETH on Ethereum"]
    ],
    'base-network': [
      ["Send from Base","Send from Ethereum"],
      ["Example: bridge between Base and Ethereum","The starting funds need to be on Base. Ethereum receives them.","The starting funds need to be on Ethereum. Base receives them."]
    ],
    'receive-estimate': [
      ["First preview","Updated preview"],
      ["Fictional receive estimate","Expect 0.0098 ETH.","Expect 0.0097 ETH."]
    ],
    'minimum-received': [
      ["Receive 0.0097 ETH","Receive 0.0095 ETH"],
      ["Example with a 0.0096 ETH minimum","Above the displayed minimum.","Below the displayed minimum."]
    ],
    'estimated-fees': [
      ["Bridge route A","Bridge route B"],
      ["Fictional fee estimate","Expected cost: €0.05.","Expected cost: €0.12."]
    ],
    'bridge-history': [
      ["Open the earlier transfer","Open the later transfer"],
      ["Fictional history entries","17:00 · Base → Ethereum","17:05 · Ethereum → Base"]
    ],
    'bridge-delivered': [
      ["Still in progress","Marked as delivered"],
      ["Example: transfer to Ethereum","The history has not confirmed arrival yet.","The bridge reports arrival. Check your balance on Ethereum."]
    ],
    'token-trade': [
      ["Keep asset A","Trade A for B"],
      ["Fictional example after bridging","Your wallet still holds asset A on the receiving network.","After the trade, your wallet holds the purchased asset B on that network."]
    ],
    'bridge-networks': [
      ["Base → Ethereum","Ethereum → Base"],
      ["Which network receives the funds?","Ethereum receives them.","Base receives them."]
    ],
    'bridge-quote': [
      ["Preview for 0.01 ETH","Preview for 0.02 ETH"],
      ["Fictional quote on the same route","Estimated receipt: 0.0098 ETH.","Estimated receipt: 0.0197 ETH."]
    ],
    'beta-version': [
      ["Try the beta","Open the public release"],
      ["Fictional app test","You can test the new screen and report bugs.","You see the version currently released to everyone."]
    ],
    'software-audit': [
      ["Review payment code","Review sign-in code"],
      ["Fictional review","The team checks the payment code for problems.","The team checks the sign-in code for problems."]
    ],
    'audit-report': [
      ["Read the findings","Read the follow-up"],
      ["Fictional audit report","The reviewers recorded an issue with how the app checks permissions.","The reviewers retested the fix and marked this issue resolved."]
    ],
    'audit-scope': [
      ["Open the token code","Open the bridge"],
      ["Scope in the File 047 report","Hacken reviewed the token code.","The bridge is outside this report’s scope."]
    ],
    'escape-token': [
      ["Find $ESC","Find ETH"],
      ["Compare the two symbols","$ESC identifies the ESCAPE token.","ETH identifies Ether, Ethereum’s native currency."]
    ]
  },
  de: {
    fee: ['Handelsbetrag', 'Anteil für Ersteller'],
    '002': [
      ['Manuelle Anfrage', 'Automatisierte Anfrage'],
      ['Handel öffnet', '0 s', '0 s'],
      ['Kaufanfrage gesendet', 'Nach 6 s', 'Nach 1 s']
    ],
    '003': [
      ['Vorschau', 'Bestätigt'],
      ['In der App', 'Entwurf der Übertragung', 'Übertragung bestätigt'],
      ['Auf der Blockchain', 'Eintrag ausstehend', 'Übertragung eingetragen']
    ],
    '027': [
      ['2 Token empfangen', '2 Token senden'],
      ['Deine Wallet', '10 → 12', '10 → 8'],
      ['Andere Wallet', '10 → 8', '10 → 12']
    ],
    '028': [
      ['25 €', '50 €'],
      ['Beispielkurs', '1 € = 2 Einheiten', '1 € = 2 Einheiten'],
      ['Krypto-Gutschrift', '50 Einheiten', '100 Einheiten']
    ],
    '029': [
      ['Leere Liste', 'Token gemerkt'],
      ['Beobachtungsliste', 'Noch keine Einträge', 'Beispiel-Token']
    ],
    '018': [
      ['Startbedingung offen', 'Startbedingung erfüllt'],
      ['Handelsphase', 'Handel entlang der Preiskurve', 'Handel auf einer dezentralen Börse']
    ],
    '019': [
      ['A gegen B tauschen', 'B gegen A tauschen'],
      ['Du gibst ab', '5 Token A', '10 Token B'],
      ['Du erhältst', '10 Token B', '5 Token A']
    ],
    '022': [
      ['Vorverkauf', 'Öffentlicher Handel'],
      ['Zeitpunkt', 'Vor dem Handelsstart', 'Nach dem Handelsstart'],
      ['Kaufweg', 'Vorverkauf des Projekts', 'Offener Markt']
    ],
    '023': [
      ['Vor dem Rückkauf', 'Nach dem Rückkauf'],
      ['Token am Markt', '100', '95'],
      ['Vom Projekt zurückgekaufte Token', '0', '5']
    ],
    'token': [
      ["Vor dem Senden", "2 Token an Sam senden"],
      ["Alex", "5 Token", "3 Token"],
      ["Sam", "0 Token", "2 Token"]
    ],
    'blockchain': [
      ["Übertragung ausstehend", "Übertragung bestätigt"],
      ["Gemeinsames Register", "Übertragung noch nicht eingetragen", "Alex → Sam: 2 Token eingetragen"]
    ],
    'smart-contract': [
      ["Adresse auf der Liste", "Adresse fehlt"],
      ["Regel für den Kauf", "Wenn die übrigen Bedingungen erfüllt sind, erlaubt das Programm den Kauf.", "Programm lehnt den Kauf ab"]
    ],
    'wallet-address': [
      ["Adresse wurde geteilt", "Schlüssel wurde weitergegeben"],
      ["Was ermöglicht das?", "Andere können dir Token senden.", "Andere könnten deine Token ausgeben."]
    ],
    'multichain': [
      ["Solana wählen", "Base wählen"],
      ["Guthaben im gewählten Netzwerk", "3 SOL", "0 ETH"],
      ["Deine 3 SOL", "Auf Solana verfügbar", "Bleiben auf Solana"]
    ],
    'evm': [
      ["Ethereum", "EVM-kompatibles Netzwerk"],
      ["Dasselbe Programm bereitstellen", "Läuft auf Ethereum", "Kann dort separat laufen"],
      ["Gespeicherte Daten", "Gehören zu Ethereum", "Das zweite Netzwerk führt eigene Daten."]
    ],
    'launchpad': [
      ["Token einrichten", "Handel öffnen"],
      ["Projektseite", "Name und Symbol festlegen", "Interessierte können kaufen oder verkaufen."]
    ],
    'migration': [
      ["Auf der Kurve", "Nach der Migration"],
      ["Handel", "Preis folgt der Startformel.", "Handel läuft auf der DEX."],
      ["Netzwerk", "Solana", "Weiterhin Solana"]
    ],
    'tge': [
      ["Vor der Ausgabe", "Token ausgegeben", "Öffentlicher Handel startet"],
      ["Beispielprojekt", "Noch keine Token ausgegeben.", "Token existieren. Handel steht noch aus.", "Token können öffentlich gehandelt werden."]
    ],
    'utility': [
      ["Logo bestellen", "Nur halten"],
      ["Was kannst du damit tun?", "Beim Anbieter mit dem Token bezahlen, wenn er ihn akzeptiert.", "Die Token bleiben in deiner Wallet."]
    ],
    'burn': [
      ["5 von 100 Token zurückkaufen", "5 zurückgekaufte Token verbrennen"],
      ["Diese 5 Token", "Das Projekt hält sie und kann sie noch verwenden.", "Sie sind dauerhaft unbrauchbar."],
      ["Nutzbare Token insgesamt", "100", "95"]
    ],
    'token-lock': [
      ["Vor der Einzahlung", "30 Tage gesperrt", "Termin erreicht"],
      ["Die 100 Token im Beispiel", "Verfügbar in der Wallet", "Im Programm gebunden", "Nach den Regeln wieder verfügbar"]
    ],
    'vesting': [
      ["Start", "Nach einem Monat", "Nach drei Monaten"],
      ["Abholbar, wenn noch nichts abgeholt wurde", "0 von 300 Token", "100 von 300 Token", "300 von 300 Token"],
      ["Noch gesperrt", "300 Token", "200 Token", "0 Token"]
    ],
    'unlock': [
      ["Vor dem Termin", "Termin erreicht"],
      ["20 Token", "Noch gesperrt", "Verfügbar. Du kannst sie weiterhin halten."]
    ],
    'staking': [
      ["Vor dem Hinterlegen", "100 Token hinterlegt"],
      ["In der Wallet frei nutzbar", "100 Token", "0 Token"],
      ["Im Beispielprogramm", "0 Token", "100 Token. Die Auszahlung richtet sich nach den Programmregeln."]
    ],
    'apy': [
      ["Start", "Nach einem Jahr", "Nach zwei Jahren"],
      ["Beispiel: 10 % APY, Rate bleibt gleich", "100 Token", "110 Token", "121 Token"]
    ],
    'sol': [
      ["SOL auf Solana", "Projekt-Token auf Solana"],
      ["Wofür reicht dieses Guthaben?", "Kann Netzwerkgebühren bezahlen.", "Für eine normale Transaktion brauchst du zusätzlich SOL für die Gebühr."]
    ],
    'usdc': [
      ["1 US-Dollar = 0,95 €", "1 US-Dollar = 0,85 €"],
      ["1 USDC in diesem Beispiel", "Ca. 0,95 €", "Ca. 0,85 €"]
    ],
    'private-key': [
      ["Schlüssel bleibt privat", "Schlüssel weitergegeben"],
      ["Wer kann Transaktionen freigeben?", "Wer den privaten Schlüssel hat, in diesem Beispiel nur du.", "Auch die andere Person könnte deine Token übertragen."]
    ],
    'recovery-phrase': [
      ["Handy verloren", "Wallet aus Sicherung wiederhergestellt"],
      ["Zugang", "Die Wallet-App auf dem Handy ist weg.", "Mit den geheimen Wörtern stellt eine kompatible Wallet den Zugang wieder her."],
      ["Token", "Bleiben auf der Blockchain.", "Sind wieder über die Wallet erreichbar."]
    ],
    'signless-trading': [
      ["Kauf prüfen", "Kauf absenden"],
      ["In der App", "Token, Menge und Gebühren ansehen.", "Der Kauf wird ans Netzwerk gesendet. Es öffnet sich kein weiteres Wallet-Fenster."]
    ],
    'cashback': [
      ["Ersteller behält Anteil", "Anteil geht an Händler"],
      ["Beispiel: zugeteilter Gebührenanteil", "Der Ersteller erhält 0,50 €.", "Der Händler erhält 0,50 € zurück."]
    ],
    'market-cap': [
      ["1 € pro Token", "2 € pro Token"],
      ["Bei 1.000 Token im Umlauf", "1.000 € Marktkapitalisierung", "2.000 € Marktkapitalisierung"]
    ],
    'mainnet': [
      ["Im Testnetz ausprobieren", "Im Mainnet senden"],
      ["Was wird übertragen?", "Test-Token ohne Gegenwert im Beispiel", "Echte Token"]
    ],
    'telegram-bot': [
      ["Neues Mitglied tritt bei", "Mitglied tippt /hilfe"],
      ["Beispiel-Bot im Gruppenchat", "Begrüßt das neue Mitglied.", "Zeigt den hinterlegten Hilfe-Link."]
    ],
    'ticker': [
      ["Nur nach ZDX suchen", "Netzwerk und Token-Adresse prüfen"],
      ["Zum Beispiel", "Zwei Treffer mit gleichem Kürzel", "Die Adresse im passenden Netzwerk zeigt, welcher Token gemeint ist."]
    ],
    'liquidity': [
      ["Kleinen Pool wählen", "Größeren Pool wählen"],
      ["Gleicher Tausch bei gleichem Startpreis", "Der Preis bewegt sich stärker.", "Der Preis bewegt sich weniger."]
    ],
    'trading-volume': [
      ["Ein Handel über 100 €", "Weiterer Handel über 50 €"],
      ["Volumen bisher", "100 €", "150 €"],
      ["Beispielgebühr von 1 % insgesamt", "1 €", "1,50 €"]
    ],
    'crypto-bridge': [
      ["Guthaben auf A lassen","Guthaben per Bridge nach B übertragen"],
      ["Beispiel: App auf Netzwerk B","Die App kann das Guthaben auf Netzwerk A nicht nutzen.","Nach der Bestätigung kann die App auf B das Guthaben nutzen."]
    ],
    'eth': [
      ["Base-Kontostand anzeigen","Ethereum-Kontostand anzeigen"],
      ["Fiktive ETH-Kontostände","0,02 ETH auf Base","0,01 ETH auf Ethereum"]
    ],
    'base-network': [
      ["Von Base senden","Von Ethereum senden"],
      ["Beispiel: Bridge zwischen Base und Ethereum","Das Guthaben muss zu Beginn auf Base liegen. Es kommt auf Ethereum an.","Das Guthaben muss zu Beginn auf Ethereum liegen. Es kommt auf Base an."]
    ],
    'receive-estimate': [
      ["Erste Vorschau","Aktualisierte Vorschau"],
      ["Fiktiver geschätzter Empfangsbetrag","Voraussichtlich 0,0098 ETH.","Voraussichtlich 0,0097 ETH."]
    ],
    'minimum-received': [
      ["0,0097 ETH erhalten","0,0095 ETH erhalten"],
      ["Beispiel mit einem Mindestbetrag von 0,0096 ETH","Über dem angezeigten Mindestbetrag.","Unter dem angezeigten Mindestbetrag."]
    ],
    'estimated-fees': [
      ["Bridge-Route A","Bridge-Route B"],
      ["Fiktive Gebührenschätzung","Voraussichtliche Kosten: 0,05 €.","Voraussichtliche Kosten: 0,12 €."]
    ],
    'bridge-history': [
      ["Frühere Übertragung öffnen","Spätere Übertragung öffnen"],
      ["Fiktive Einträge im Verlauf","17:00 Uhr · Base → Ethereum","17:05 Uhr · Ethereum → Base"]
    ],
    'bridge-delivered': [
      ["Noch in Bearbeitung","Als zugestellt markiert"],
      ["Beispiel: Übertragung nach Ethereum","Der Verlauf zeigt noch keine bestätigte Ankunft.","Die Bridge meldet die Ankunft. Prüfe dein Guthaben auf Ethereum."]
    ],
    'token-trade': [
      ["Guthaben A behalten","A gegen B tauschen"],
      ["Fiktives Beispiel nach der Übertragung","In deiner Wallet liegt weiterhin Guthaben A im Zielnetzwerk.","Nach dem Tausch liegt der gekaufte Vermögenswert B in deiner Wallet im Zielnetzwerk."]
    ],
    'bridge-networks': [
      ["Base → Ethereum","Ethereum → Base"],
      ["Welches Netzwerk empfängt das Guthaben?","Es kommt auf Ethereum an.","Es kommt auf Base an."]
    ],
    'bridge-quote': [
      ["Vorschau für 0,01 ETH","Vorschau für 0,02 ETH"],
      ["Fiktives Angebot für dieselbe Route","Voraussichtlicher Empfang: 0,0098 ETH.","Voraussichtlicher Empfang: 0,0197 ETH."]
    ],
    'beta-version': [
      ["Beta ausprobieren","Öffentliche Version öffnen"],
      ["Fiktiver App-Test","Du kannst die neue Ansicht ausprobieren und Fehler melden.","Du siehst die Version, die derzeit für alle veröffentlicht ist."]
    ],
    'software-audit': [
      ["Zahlungscode prüfen","Anmeldecode prüfen"],
      ["Fiktive Prüfung","Das Team sucht nach Problemen im Code für Zahlungen.","Das Team sucht nach Problemen im Code für die Anmeldung."]
    ],
    'audit-report': [
      ["Feststellungen lesen","Nachprüfung lesen"],
      ["Fiktiver Auditbericht","Die Prüfer haben ein Problem bei der Kontrolle von Berechtigungen festgehalten.","Die Prüfer haben die Korrektur getestet und das Problem als behoben markiert."]
    ],
    'audit-scope': [
      ["Token-Code auswählen","Bridge auswählen"],
      ["Prüfumfang des Berichts in File 047","Hacken hat den Token-Code geprüft.","Die Bridge liegt außerhalb dieses Prüfumfangs."]
    ],
    'escape-token': [
      ["$ESC nachschlagen","ETH nachschlagen"],
      ["Zwei Kürzel im Vergleich","$ESC steht für den ESCAPE-Token.","ETH steht für Ether, die eigene Währung von Ethereum."]
    ]
  },
  es: {
    fee: ['Importe de la operación', 'Parte para el creador'],
    '002': [
      ['Orden manual', 'Orden automatizada'],
      ['Se abre la negociación', '0 s', '0 s'],
      ['Orden de compra enviada', 'A los 6 s', 'Al cabo de 1 s']
    ],
    '003': [
      ['Vista previa', 'Confirmada'],
      ['En la aplicación', 'Borrador de la transferencia', 'Transferencia confirmada'],
      ['En la cadena de bloques', 'Registro pendiente', 'Transferencia registrada']
    ],
    '027': [
      ['Recibir 2 tokens', 'Enviar 2 tokens'],
      ['Tu billetera', '10 → 12', '10 → 8'],
      ['Otra billetera', '10 → 8', '10 → 12']
    ],
    '028': [
      ['25 €', '50 €'],
      ['Tipo de cambio de ejemplo', '1 € = 2 unidades', '1 € = 2 unidades'],
      ['Cripto acreditada', '50 unidades', '100 unidades']
    ],
    '029': [
      ['Lista vacía', 'Token añadido'],
      ['Lista de seguimiento', 'Sin entradas por ahora', 'Token de ejemplo']
    ],
    '018': [
      ['Condición pendiente', 'Condición cumplida'],
      ['Fase de negociación', 'Negociación en la curva de vinculación', 'Negociación en una plataforma descentralizada']
    ],
    '019': [
      ['Cambiar A por B', 'Cambiar B por A'],
      ['Entregas', '5 tokens A', '10 tokens B'],
      ['Recibes', '10 tokens B', '5 tokens A']
    ],
    '022': [
      ['Preventa', 'Negociación pública'],
      ['Momento', 'Antes de que empiece la negociación pública', 'Tras el inicio de la negociación pública'],
      ['Dónde comprar', 'Preventa del proyecto', 'Mercado abierto']
    ],
    '023': [
      ['Antes de la recompra', 'Después de la recompra'],
      ['Tokens en el mercado', '100', '95'],
      ['Tokens recomprados por el proyecto', '0', '5']
    ],
    'token': [
      ["Antes del envío", "Enviar 2 tokens a Sam"],
      ["Alex", "5 tokens", "3 tokens"],
      ["Sam", "0 tokens", "2 tokens"]
    ],
    'blockchain': [
      ["Transferencia pendiente", "Transferencia confirmada"],
      ["Registro compartido", "La transferencia aún no figura.", "Alex → Sam: 2 tokens registrados"]
    ],
    'smart-contract': [
      ["Dirección en la lista", "Dirección fuera de la lista"],
      ["Regla de compra", "El programa permite la compra.", "El programa rechaza la compra."]
    ],
    'wallet-address': [
      ["Se compartió la dirección", "Se compartió la clave"],
      ["¿Qué permite eso?", "Otros pueden enviarte tokens.", "Otros podrían gastar tus tokens."]
    ],
    'multichain': [
      ["Elegir Solana", "Elegir Base"],
      ["Saldo en la red seleccionada", "3 SOL", "0 ETH"],
      ["Tus 3 SOL", "Disponibles en Solana", "Siguen en Solana"]
    ],
    'evm': [
      ["Ethereum", "Red compatible con EVM"],
      ["Desplegar el mismo programa", "Funciona en Ethereum.", "Puede funcionar allí por separado."],
      ["Datos guardados", "Pertenecen a Ethereum.", "La segunda red guarda sus propios datos."]
    ],
    'launchpad': [
      ["Configurar un token", "Abrir la negociación"],
      ["Página del proyecto", "Define el nombre y el símbolo.", "La gente puede comprar o vender."]
    ],
    'migration': [
      ["En la curva", "Después de la migración"],
      ["Negociación", "El precio sigue la fórmula inicial.", "La negociación pasa a la DEX."],
      ["Red", "Solana", "Sigue siendo Solana"]
    ],
    'tge': [
      ["Antes de la emisión", "Tokens emitidos", "Se abre la negociación pública"],
      ["Proyecto de ejemplo", "Todavía no hay tokens emitidos.", "Los tokens existen. Aún no se negocian.", "Ya se pueden negociar públicamente."]
    ],
    'utility': [
      ["Pedir un logotipo", "Solo guardar los tokens"],
      ["¿Qué puedes hacer?", "Pagar al proveedor si acepta el token.", "Los tokens se quedan en tu billetera."]
    ],
    'burn': [
      ["Recomprar 5 de 100 tokens", "Quemar los 5 tokens recomprados"],
      ["Esos 5 tokens", "El proyecto los conserva y puede usarlos.", "Quedan inutilizables para siempre."],
      ["Tokens utilizables en total", "100", "95"]
    ],
    'token-lock': [
      ["Antes del depósito", "Bloqueados durante 30 días", "Llegó la fecha"],
      ["Los 100 tokens del ejemplo", "Disponibles en la billetera", "Retenidos en el programa", "Disponibles según las reglas"]
    ],
    'vesting': [
      ["Inicio", "Al cabo de un mes", "Al cabo de tres meses"],
      ["Reclamables si aún no retiraste ninguno", "0 de 300 tokens", "100 de 300 tokens", "300 de 300 tokens"],
      ["Aún bloqueados", "300 tokens", "200 tokens", "0 tokens"]
    ],
    'unlock': [
      ["Antes de la fecha", "Llegó la fecha"],
      ["20 tokens", "Siguen bloqueados", "Disponibles. Puedes conservarlos."]
    ],
    'staking': [
      ["Antes de depositar", "Depositar 100 tokens"],
      ["Disponibles en tu billetera", "100 tokens", "0 tokens"],
      ["En el programa de ejemplo", "0 tokens", "100 tokens. El retiro depende de las reglas."]
    ],
    'apy': [
      ["Inicio", "Al cabo de un año", "Al cabo de dos años"],
      ["Ejemplo: APY fijo del 10 %", "100 tokens", "110 tokens", "121 tokens"]
    ],
    'sol': [
      ["SOL en Solana", "Tokens de un proyecto en Solana"],
      ["¿Qué cubre este saldo?", "Puede pagar comisiones de red.", "Necesitas SOL adicional para una comisión de red habitual."]
    ],
    'usdc': [
      ["1 USD = 0,95 €", "1 USD = 0,85 €"],
      ["1 USDC en este ejemplo", "Aprox. 0,95 €", "Aprox. 0,85 €"]
    ],
    'private-key': [
      ["Clave guardada en privado", "Clave compartida"],
      ["¿Quién puede autorizar transacciones?", "Quien tenga la clave. Aquí, solo tú.", "La otra persona también podría transferir tus tokens."]
    ],
    'recovery-phrase': [
      ["Teléfono perdido", "Billetera restaurada"],
      ["Acceso", "Ya no tienes la app del teléfono.", "Una billetera compatible restaura el acceso con las palabras secretas."],
      ["Tokens", "Siguen en la cadena de bloques.", "Vuelves a tener acceso desde la billetera."]
    ],
    'signless-trading': [
      ["Revisar la compra", "Enviar la compra"],
      ["En la app", "Comprueba el token, el importe y las comisiones.", "La compra se envía a la red. No se abre otra ventana."]
    ],
    'cashback': [
      ["El creador se queda con su parte", "La parte se devuelve al operador"],
      ["Comisión asignada en el ejemplo", "El creador recibe 0,50 €.", "El operador recibe 0,50 € de vuelta."]
    ],
    'market-cap': [
      ["1 € por token", "2 € por token"],
      ["Con 1000 tokens en circulación", "1000 € de capitalización", "2000 € de capitalización"]
    ],
    'mainnet': [
      ["Probar en la red de pruebas", "Enviar en la red principal"],
      ["¿Qué se transfiere?", "Tokens de prueba sin valor monetario en este ejemplo", "Tokens reales"]
    ],
    'telegram-bot': [
      ["Entra un miembro nuevo", "Un miembro escribe /ayuda"],
      ["Bot de ejemplo en el grupo", "Da la bienvenida al nuevo miembro.", "Muestra el enlace de ayuda guardado."]
    ],
    'ticker': [
      ["Buscar solo ZDX", "Comprobar la red y la dirección del token"],
      ["Ejemplo", "Dos resultados con el mismo símbolo", "La dirección en la red correcta identifica el token."]
    ],
    'liquidity': [
      ["Elegir un fondo menor", "Elegir un fondo mayor"],
      ["Mismo intercambio y precio inicial", "El precio cambia más.", "El precio cambia menos."]
    ],
    'trading-volume': [
      ["Una operación de 100 €", "Otra operación de 50 €"],
      ["Volumen hasta ahora", "100 €", "150 €"],
      ["Comisión total de ejemplo del 1 %", "1 €", "1,50 €"]
    ],
    'crypto-bridge': [
      ["Dejar los fondos en A","Transferir los fondos a B"],
      ["Ejemplo: aplicación en la red B","La aplicación no puede utilizar los fondos de A.","Tras la confirmación, la aplicación puede utilizar los fondos en B."]
    ],
    'eth': [
      ["Ver saldo de Base","Ver saldo de Ethereum"],
      ["Saldos ficticios de ETH","0,02 ETH en Base","0,01 ETH en Ethereum"]
    ],
    'base-network': [
      ["Enviar desde Base","Enviar desde Ethereum"],
      ["Ejemplo: puente entre Base y Ethereum","Los fondos deben estar en Base al inicio. Llegan a Ethereum.","Los fondos deben estar en Ethereum al inicio. Llegan a Base."]
    ],
    'receive-estimate': [
      ["Vista previa inicial","Vista previa actualizada"],
      ["Estimación ficticia del importe a recibir","Se esperan 0,0098 ETH.","Se esperan 0,0097 ETH."]
    ],
    'minimum-received': [
      ["Recibir 0,0097 ETH","Recibir 0,0095 ETH"],
      ["Ejemplo con un mínimo de 0,0096 ETH","Por encima del mínimo indicado.","Por debajo del mínimo indicado."]
    ],
    'estimated-fees': [
      ["Ruta A del puente","Ruta B del puente"],
      ["Estimación ficticia de comisiones","Coste esperado: 0,05 €.","Coste esperado: 0,12 €."]
    ],
    'bridge-history': [
      ["Abrir la transferencia anterior","Abrir la transferencia posterior"],
      ["Registros ficticios del historial","17:00 · Base → Ethereum","17:05 · Ethereum → Base"]
    ],
    'bridge-delivered': [
      ["Aún en curso","Marcada como entregada"],
      ["Ejemplo: transferencia a Ethereum","El historial aún no confirma la llegada.","El puente informa de la llegada. Consulta tu saldo en Ethereum."]
    ],
    'token-trade': [
      ["Conservar el activo A","Cambiar A por B"],
      ["Ejemplo ficticio tras usar el puente","Tu cartera sigue teniendo el activo A en la red de destino.","Tras el intercambio, tu cartera tiene el activo B comprado en esa red."]
    ],
    'bridge-networks': [
      ["Base → Ethereum","Ethereum → Base"],
      ["¿Qué red recibe los fondos?","Los recibe Ethereum.","Los recibe Base."]
    ],
    'bridge-quote': [
      ["Vista previa para 0,01 ETH","Vista previa para 0,02 ETH"],
      ["Cotización ficticia para la misma ruta","Importe esperado: 0,0098 ETH.","Importe esperado: 0,0197 ETH."]
    ],
    'beta-version': [
      ["Probar la beta","Abrir la versión pública"],
      ["Prueba ficticia de una aplicación","Puedes probar la nueva pantalla e informar de fallos.","Ves la versión publicada para todo el mundo."]
    ],
    'software-audit': [
      ["Revisar el código de pagos","Revisar el código de inicio de sesión"],
      ["Revisión ficticia","El equipo busca problemas en el código de pagos.","El equipo busca problemas en el código de inicio de sesión."]
    ],
    'audit-report': [
      ["Leer los hallazgos","Leer la revisión posterior"],
      ["Informe de auditoría ficticio","Los revisores detectaron un problema al comprobar los permisos.","Los revisores probaron la corrección y marcaron el problema como resuelto."]
    ],
    'audit-scope': [
      ["Elegir el código del token","Elegir el puente"],
      ["Alcance del informe en el File 047","Hacken revisó el código del token.","El puente queda fuera del alcance del informe."]
    ],
    'escape-token': [
      ["Consultar $ESC","Consultar ETH"],
      ["Comparación de dos símbolos","$ESC identifica el token ESCAPE.","ETH identifica el éter, la moneda nativa de Ethereum."]
    ]
  },
  fr: {
    fee: ['Montant de la transaction', 'Part du créateur'],
    '002': [
      ['Ordre manuel', 'Ordre automatisé'],
      ['Ouverture des échanges', '0 s', '0 s'],
      ['Ordre d’achat envoyé', 'Au bout de 6 s', 'Au bout de 1 s']
    ],
    '003': [
      ['Aperçu', 'Confirmé'],
      ['Dans l’application', 'Brouillon du transfert', 'Transfert confirmé'],
      ['Sur la blockchain', 'Enregistrement en attente', 'Transfert enregistré']
    ],
    '027': [
      ['Recevoir 2 jetons', 'Envoyer 2 jetons'],
      ['Votre portefeuille', '10 → 12', '10 → 8'],
      ['Autre portefeuille', '10 → 8', '10 → 12']
    ],
    '028': [
      ['25 €', '50 €'],
      ['Taux indicatif', '1 € = 2 unités', '1 € = 2 unités'],
      ['Crypto créditée', '50 unités', '100 unités']
    ],
    '029': [
      ['Liste vide', 'Jeton ajouté'],
      ['Liste de suivi', 'Aucune entrée pour le moment', 'Jeton d’exemple']
    ],
    '018': [
      ['Condition en attente', 'Condition remplie'],
      ['Phase d’échange', 'Échanges sur la courbe de prix', 'Échanges sur une plateforme décentralisée']
    ],
    '019': [
      ['Échanger A contre B', 'Échanger B contre A'],
      ['Vous donnez', '5 jetons A', '10 jetons B'],
      ['Vous recevez', '10 jetons B', '5 jetons A']
    ],
    '022': [
      ['Prévente', 'Échanges publics'],
      ['Quand', 'Avant l’ouverture des échanges publics', 'Après l’ouverture des échanges publics'],
      ['Où acheter', 'Prévente du projet', 'Marché ouvert']
    ],
    '023': [
      ['Avant le rachat', 'Après le rachat'],
      ['Jetons sur le marché', '100', '95'],
      ['Jetons rachetés par le projet', '0', '5']
    ],
    'token': [
      ["Avant l’envoi", "Envoyer 2 jetons à Sam"],
      ["Alex", "5 jetons", "3 jetons"],
      ["Sam", "0 jeton", "2 jetons"]
    ],
    'blockchain': [
      ["Transfert en attente", "Transfert confirmé"],
      ["Registre partagé", "Le transfert n’y figure pas encore.", "Alex → Sam : 2 jetons enregistrés"]
    ],
    'smart-contract': [
      ["Adresse sur la liste", "Adresse absente"],
      ["Règle d’achat", "Le programme autorise l’achat.", "Le programme refuse l’achat."]
    ],
    'wallet-address': [
      ["Adresse communiquée", "Clé communiquée"],
      ["Qu’est-ce que cela permet ?", "On peut vous envoyer des jetons.", "On pourrait dépenser vos jetons."]
    ],
    'multichain': [
      ["Choisir Solana", "Choisir Base"],
      ["Solde sur le réseau choisi", "3 SOL", "0 ETH"],
      ["Vos 3 SOL", "Disponibles sur Solana", "Restent sur Solana"]
    ],
    'evm': [
      ["Ethereum", "Réseau compatible EVM"],
      ["Déployer le même programme", "Fonctionne sur Ethereum.", "Peut y fonctionner séparément."],
      ["Données enregistrées", "Appartiennent à Ethereum.", "Le second réseau conserve ses propres données."]
    ],
    'launchpad': [
      ["Configurer un jeton", "Ouvrir les échanges"],
      ["Page du projet", "Choisissez le nom et le symbole.", "Les utilisateurs peuvent acheter ou vendre."]
    ],
    'migration': [
      ["Sur la courbe", "Après la migration"],
      ["Échanges", "Le prix suit la formule de départ.", "Les échanges passent sur la DEX."],
      ["Réseau", "Solana", "Toujours Solana"]
    ],
    'tge': [
      ["Avant l’émission", "Jetons émis", "Ouverture des échanges publics"],
      ["Projet fictif", "Aucun jeton émis.", "Les jetons existent. Les échanges ne sont pas ouverts.", "Les jetons peuvent être échangés publiquement."]
    ],
    'utility': [
      ["Commander un logo", "Conserver les jetons"],
      ["À quoi servent-ils ?", "Payez le prestataire avec les jetons s’il les accepte.", "Les jetons restent dans votre portefeuille."]
    ],
    'burn': [
      ["Racheter 5 jetons sur 100", "Détruire les 5 jetons rachetés"],
      ["Ces 5 jetons", "Le projet les détient et peut les utiliser.", "Ils sont définitivement inutilisables."],
      ["Total de jetons utilisables", "100", "95"]
    ],
    'token-lock': [
      ["Avant le dépôt", "Verrouillés 30 jours", "Date atteinte"],
      ["Les 100 jetons de l’exemple", "Disponibles dans le portefeuille", "Retenus par le programme", "De nouveau disponibles selon les règles"]
    ],
    'vesting': [
      ["Début", "Après un mois", "Après trois mois"],
      ["Disponibles si aucun n’a encore été retiré", "0 jeton sur 300", "100 jetons sur 300", "300 jetons sur 300"],
      ["Toujours bloqués", "300 jetons", "200 jetons", "0 jeton"]
    ],
    'unlock': [
      ["Avant la date", "Date atteinte"],
      ["20 jetons", "Toujours bloqués", "Disponibles. Vous pouvez les garder."]
    ],
    'staking': [
      ["Avant le dépôt", "Déposer 100 jetons"],
      ["Disponibles dans le portefeuille", "100 jetons", "0 jeton"],
      ["Dans le programme fictif", "0 jeton", "100 jetons. Le retrait suit les règles du programme."]
    ],
    'apy': [
      ["Début", "Après un an", "Après deux ans"],
      ["Exemple : APY fixe de 10 %", "100 jetons", "110 jetons", "121 jetons"]
    ],
    'sol': [
      ["SOL sur Solana", "Jetons d’un projet sur Solana"],
      ["Que permet ce solde ?", "Il peut couvrir les frais de réseau.", "Des SOL restent nécessaires pour régler les frais d’une transaction classique."]
    ],
    'usdc': [
      ["1 dollar US = 0,95 €", "1 dollar US = 0,85 €"],
      ["1 USDC dans cet exemple", "Environ 0,95 €", "Environ 0,85 €"]
    ],
    'private-key': [
      ["Clé gardée secrète", "Clé communiquée"],
      ["Qui peut autoriser des transactions ?", "La personne qui détient la clé. Ici, vous seul.", "L’autre personne pourrait aussi transférer vos jetons."]
    ],
    'recovery-phrase': [
      ["Téléphone perdu", "Portefeuille restauré"],
      ["Accès", "Vous n’avez plus l’application du téléphone.", "Un portefeuille compatible restaure l’accès avec les mots secrets."],
      ["Jetons", "Restent sur la blockchain.", "À nouveau accessibles depuis le portefeuille."]
    ],
    'signless-trading': [
      ["Vérifier l’achat", "Envoyer l’achat"],
      ["Dans l’application", "Vérifiez le jeton, le montant et les frais.", "L’achat est envoyé au réseau. Aucune fenêtre supplémentaire ne s’ouvre."]
    ],
    'cashback': [
      ["Le créateur garde sa part", "La part revient au trader"],
      ["Part des frais dans cet exemple", "Le créateur reçoit 0,50 €.", "Le trader récupère 0,50 €."]
    ],
    'market-cap': [
      ["1 € par jeton", "2 € par jeton"],
      ["Avec 1 000 jetons en circulation", "1 000 € de capitalisation", "2 000 € de capitalisation"]
    ],
    'mainnet': [
      ["Essayer sur le réseau de test", "Envoyer sur le réseau principal"],
      ["Qu’est-ce qui est transféré ?", "Des jetons de test sans valeur monétaire dans cet exemple", "Des jetons réels"]
    ],
    'telegram-bot': [
      ["Un membre arrive", "Un membre saisit /aide"],
      ["Bot fictif du groupe", "Accueille le nouveau membre.", "Affiche le lien d’aide enregistré."]
    ],
    'ticker': [
      ["Chercher seulement ZDX", "Vérifier le réseau et l’adresse du jeton"],
      ["Exemple", "Deux résultats avec le même symbole", "L’adresse sur le bon réseau identifie le jeton."]
    ],
    'liquidity': [
      ["Choisir un petit pool", "Choisir un pool plus grand"],
      ["Même échange et même prix de départ", "Le prix bouge davantage.", "Le prix bouge moins."]
    ],
    'trading-volume': [
      ["Un échange de 100 €", "Un autre échange de 50 €"],
      ["Volume cumulé", "100 €", "150 €"],
      ["Frais totaux à un taux fictif de 1 %", "1 €", "1,50 €"]
    ],
    'crypto-bridge': [
      ["Laisser les fonds sur A","Transférer les fonds vers B"],
      ["Exemple : application sur le réseau B","L’application ne peut pas utiliser les fonds sur A.","Après confirmation, l’application peut utiliser les fonds sur B."]
    ],
    'eth': [
      ["Voir le solde sur Base","Voir le solde sur Ethereum"],
      ["Soldes fictifs en ETH","0,02 ETH sur Base","0,01 ETH sur Ethereum"]
    ],
    'base-network': [
      ["Envoyer depuis Base","Envoyer depuis Ethereum"],
      ["Exemple : pont entre Base et Ethereum","Les fonds doivent être sur Base au départ. Ils arrivent sur Ethereum.","Les fonds doivent être sur Ethereum au départ. Ils arrivent sur Base."]
    ],
    'receive-estimate': [
      ["Premier aperçu","Aperçu actualisé"],
      ["Estimation fictive du montant à recevoir","Montant attendu : 0,0098 ETH.","Montant attendu : 0,0097 ETH."]
    ],
    'minimum-received': [
      ["Recevoir 0,0097 ETH","Recevoir 0,0095 ETH"],
      ["Exemple avec un minimum de 0,0096 ETH","Au-dessus du minimum affiché.","En dessous du minimum affiché."]
    ],
    'estimated-fees': [
      ["Itinéraire A du pont","Itinéraire B du pont"],
      ["Estimation fictive des frais","Coût prévu : 0,05 €.","Coût prévu : 0,12 €."]
    ],
    'bridge-history': [
      ["Ouvrir le transfert le plus ancien","Ouvrir le transfert le plus récent"],
      ["Entrées fictives de l’historique","17 h 00 · Base → Ethereum","17 h 05 · Ethereum → Base"]
    ],
    'bridge-delivered': [
      ["Toujours en cours","Indiqué comme livré"],
      ["Exemple : transfert vers Ethereum","L’historique ne confirme pas encore l’arrivée.","Le pont signale l’arrivée. Consultez votre solde sur Ethereum."]
    ],
    'token-trade': [
      ["Garder l’actif A","Échanger A contre B"],
      ["Exemple fictif après le transfert","Votre portefeuille détient toujours l’actif A sur le réseau de destination.","Après l’échange, votre portefeuille détient l’actif B acheté sur ce réseau."]
    ],
    'bridge-networks': [
      ["Base → Ethereum","Ethereum → Base"],
      ["Quel réseau reçoit les fonds ?","Ethereum les reçoit.","Base les reçoit."]
    ],
    'bridge-quote': [
      ["Aperçu pour 0,01 ETH","Aperçu pour 0,02 ETH"],
      ["Offre fictive pour le même itinéraire","Montant attendu : 0,0098 ETH.","Montant attendu : 0,0197 ETH."]
    ],
    'beta-version': [
      ["Essayer la bêta","Ouvrir la version publique"],
      ["Test fictif d’une application","Vous pouvez essayer le nouvel écran et signaler des bugs.","Vous voyez la version actuellement disponible pour tout le monde."]
    ],
    'software-audit': [
      ["Examiner le code de paiement","Examiner le code de connexion"],
      ["Examen fictif","L’équipe cherche des problèmes dans le code de paiement.","L’équipe cherche des problèmes dans le code de connexion."]
    ],
    'audit-report': [
      ["Lire les constats","Lire la vérification suivante"],
      ["Rapport d’audit fictif","Les spécialistes ont relevé un problème dans la vérification des autorisations.","Ils ont testé la correction et indiqué que le problème était résolu."]
    ],
    'audit-scope': [
      ["Choisir le code du token","Choisir le pont"],
      ["Périmètre du rapport du File 047","Hacken a examiné le code du token.","Le pont est hors du périmètre du rapport."]
    ],
    'escape-token': [
      ["Consulter $ESC","Consulter ETH"],
      ["Comparaison de deux symboles","$ESC désigne le token ESCAPE.","ETH désigne l’ether, la monnaie native d’Ethereum."]
    ]
  },
  pt: {
    fee: ['Valor da operação', 'Parcela do criador'],
    '002': [
      ['Ordem manual', 'Ordem automatizada'],
      ['Abertura da negociação', '0 s', '0 s'],
      ['Ordem de compra enviada', 'Após 6 s', 'Após 1 s']
    ],
    '003': [
      ['Prévia', 'Confirmada'],
      ['No aplicativo', 'Rascunho da transferência', 'Transferência confirmada'],
      ['Na blockchain', 'Registro pendente', 'Transferência registrada']
    ],
    '027': [
      ['Receber 2 tokens', 'Enviar 2 tokens'],
      ['Sua carteira', '10 → 12', '10 → 8'],
      ['Outra carteira', '10 → 8', '10 → 12']
    ],
    '028': [
      ['€ 25', '€ 50'],
      ['Taxa de exemplo', '€ 1 = 2 unidades', '€ 1 = 2 unidades'],
      ['Cripto creditada', '50 unidades', '100 unidades']
    ],
    '029': [
      ['Lista vazia', 'Token adicionado'],
      ['Lista de acompanhamento', 'Sem itens por enquanto', 'Token de exemplo']
    ],
    '018': [
      ['Condição pendente', 'Condição cumprida'],
      ['Fase de negociação', 'Negociação na curva de preços', 'Negociação em uma corretora descentralizada']
    ],
    '019': [
      ['Trocar A por B', 'Trocar B por A'],
      ['Você entrega', '5 tokens A', '10 tokens B'],
      ['Você recebe', '10 tokens B', '5 tokens A']
    ],
    '022': [
      ['Pré-venda', 'Negociação pública'],
      ['Quando', 'Antes da abertura da negociação pública', 'Depois da abertura da negociação pública'],
      ['Onde comprar', 'Pré-venda do projeto', 'Mercado aberto']
    ],
    '023': [
      ['Antes da recompra', 'Depois da recompra'],
      ['Tokens no mercado', '100', '95'],
      ['Tokens recomprados pelo projeto', '0', '5']
    ],
    'token': [
      ["Antes do envio", "Enviar 2 tokens para Sam"],
      ["Alex", "5 tokens", "3 tokens"],
      ["Sam", "0 tokens", "2 tokens"]
    ],
    'blockchain': [
      ["Transferência pendente", "Transferência confirmada"],
      ["Registro compartilhado", "A transferência ainda não consta no registro.", "Alex → Sam: 2 tokens registrados"]
    ],
    'smart-contract': [
      ["Endereço na lista", "Endereço fora da lista"],
      ["Regra da compra", "O programa permite a compra.", "O programa recusa a compra."]
    ],
    'wallet-address': [
      ["Endereço compartilhado", "Chave compartilhada"],
      ["O que isso permite?", "Outros podem enviar tokens para você.", "Outros poderiam gastar seus tokens."]
    ],
    'multichain': [
      ["Escolher Solana", "Escolher Base"],
      ["Saldo na rede selecionada", "3 SOL", "0 ETH"],
      ["Seus 3 SOL", "Disponíveis na Solana", "Continuam na Solana"]
    ],
    'evm': [
      ["Ethereum", "Rede compatível com EVM"],
      ["Publicar o mesmo programa", "Roda na Ethereum.", "Pode rodar na outra rede por conta própria."],
      ["Dados gravados", "Pertencem à Ethereum.", "A segunda rede mantém dados próprios."]
    ],
    'launchpad': [
      ["Configurar um token", "Abrir a negociação"],
      ["Página do projeto", "Defina o nome e o símbolo.", "As pessoas podem comprar ou vender."]
    ],
    'migration': [
      ["Na curva de preço", "Depois da migração"],
      ["Negociação", "O preço segue a fórmula inicial.", "A negociação passa para a DEX."],
      ["Rede", "Solana", "Continua na Solana"]
    ],
    'tge': [
      ["Antes da emissão", "Tokens emitidos", "Negociação pública aberta"],
      ["Projeto de exemplo", "Ainda não há tokens emitidos.", "Os tokens existem. A negociação ainda não começou.", "Os tokens podem ser negociados publicamente."]
    ],
    'utility': [
      ["Pedir um logotipo", "Só guardar os tokens"],
      ["O que você pode fazer?", "Pagar com o token se o prestador o aceitar.", "Os tokens ficam na sua carteira."]
    ],
    'burn': [
      ["Recomprar 5 de 100 tokens", "Queimar os 5 tokens recomprados"],
      ["Esses 5 tokens", "O projeto os guarda e ainda pode usá-los.", "Ficam inutilizáveis para sempre."],
      ["Total de tokens utilizáveis", "100", "95"]
    ],
    'token-lock': [
      ["Antes do depósito", "Bloqueados por 30 dias", "Data atingida"],
      ["Os 100 tokens do exemplo", "Disponíveis na carteira", "Retidos no programa", "Disponíveis de novo conforme as regras"]
    ],
    'vesting': [
      ["Início", "Após um mês", "Após três meses"],
      ["Disponíveis se nada foi resgatado", "0 de 300 tokens", "100 de 300 tokens", "300 de 300 tokens"],
      ["Ainda bloqueados", "300 tokens", "200 tokens", "0 tokens"]
    ],
    'unlock': [
      ["Antes da data", "Data atingida"],
      ["20 tokens", "Ainda bloqueados", "Disponíveis. Você pode continuar com eles."]
    ],
    'staking': [
      ["Antes do depósito", "Depositar 100 tokens"],
      ["Livres na carteira", "100 tokens", "0 tokens"],
      ["No programa de exemplo", "0 tokens", "100 tokens. O saque segue as regras do programa."]
    ],
    'apy': [
      ["Início", "Após um ano", "Após dois anos"],
      ["Exemplo: APY fixo de 10%", "100 tokens", "110 tokens", "121 tokens"]
    ],
    'sol': [
      ["SOL na Solana", "Tokens de projeto na Solana"],
      ["O que esse saldo cobre?", "Pode pagar taxas da rede.", "Você ainda precisa de SOL para a taxa de uma transação comum."]
    ],
    'usdc': [
      ["US$ 1 = € 0,95", "US$ 1 = € 0,85"],
      ["1 USDC neste exemplo", "Cerca de € 0,95", "Cerca de € 0,85"]
    ],
    'private-key': [
      ["Chave mantida em segredo", "Chave compartilhada"],
      ["Quem pode autorizar transações?", "Quem tem a chave. Neste exemplo, só você.", "A outra pessoa também poderia transferir seus tokens."]
    ],
    'recovery-phrase': [
      ["Celular perdido", "Carteira restaurada"],
      ["Acesso", "Você perdeu o aplicativo do celular.", "Uma carteira compatível recupera o acesso com as palavras secretas."],
      ["Tokens", "Continuam na blockchain.", "Voltam a ficar acessíveis pela carteira."]
    ],
    'signless-trading': [
      ["Revisar a compra", "Enviar a compra"],
      ["No aplicativo", "Confira token, valor e taxas.", "A compra é enviada à rede sem abrir outra janela da carteira."]
    ],
    'cashback': [
      ["Criador fica com a parte", "A parte volta ao trader"],
      ["Parcela das taxas no exemplo", "O criador recebe € 0,50.", "O trader recebe € 0,50 de volta."]
    ],
    'market-cap': [
      ["€ 1 por token", "€ 2 por token"],
      ["Com 1.000 tokens em circulação", "€ 1.000 de capitalização", "€ 2.000 de capitalização"]
    ],
    'mainnet': [
      ["Experimentar na rede de testes", "Enviar na rede principal"],
      ["O que é transferido?", "Tokens de teste sem valor monetário neste exemplo", "Tokens reais"]
    ],
    'telegram-bot': [
      ["Entra um novo membro", "Membro digita /ajuda"],
      ["Bot de exemplo no grupo", "Dá boas-vindas ao novo membro.", "Mostra o link de ajuda salvo."]
    ],
    'ticker': [
      ["Pesquisar apenas ZDX", "Conferir a rede e o endereço do token"],
      ["Exemplo", "Dois resultados com o mesmo símbolo", "O endereço na rede correta identifica o token."]
    ],
    'liquidity': [
      ["Escolher um pool menor", "Escolher um pool maior"],
      ["Mesma troca e mesmo preço inicial", "O preço muda mais.", "O preço muda menos."]
    ],
    'trading-volume': [
      ["Uma operação de € 100", "Mais uma operação de € 50"],
      ["Volume até agora", "€ 100", "€ 150"],
      ["Taxas totais a uma taxa de exemplo de 1%", "€ 1", "€ 1,50"]
    ],
    'crypto-bridge': [
      ["Deixar os fundos em A","Transferir os fundos para B"],
      ["Exemplo: aplicação na rede B","A aplicação não pode usar os fundos em A.","Após a confirmação, a aplicação pode usar os fundos em B."]
    ],
    'eth': [
      ["Ver saldo na Base","Ver saldo no Ethereum"],
      ["Saldos fictícios de ETH","0,02 ETH na Base","0,01 ETH no Ethereum"]
    ],
    'base-network': [
      ["Enviar da Base","Enviar do Ethereum"],
      ["Exemplo: ponte entre Base e Ethereum","Os fundos precisam estar na Base no início. Eles chegam ao Ethereum.","Os fundos precisam estar no Ethereum no início. Eles chegam à Base."]
    ],
    'receive-estimate': [
      ["Prévia inicial","Prévia atualizada"],
      ["Estimativa fictícia do valor a receber","Valor esperado: 0,0098 ETH.","Valor esperado: 0,0097 ETH."]
    ],
    'minimum-received': [
      ["Receber 0,0097 ETH","Receber 0,0095 ETH"],
      ["Exemplo com mínimo de 0,0096 ETH","Acima do mínimo indicado.","Abaixo do mínimo indicado."]
    ],
    'estimated-fees': [
      ["Rota A da ponte","Rota B da ponte"],
      ["Estimativa fictícia de taxas","Custo esperado: € 0,05.","Custo esperado: € 0,12."]
    ],
    'bridge-history': [
      ["Abrir a transferência anterior","Abrir a transferência posterior"],
      ["Registros fictícios do histórico","17h00 · Base → Ethereum","17h05 · Ethereum → Base"]
    ],
    'bridge-delivered': [
      ["Ainda em andamento","Marcada como entregue"],
      ["Exemplo: transferência para o Ethereum","O histórico ainda não confirma a chegada.","A ponte informa a chegada. Confira seu saldo no Ethereum."]
    ],
    'token-trade': [
      ["Manter o ativo A","Trocar A por B"],
      ["Exemplo fictício após a transferência","Sua carteira ainda tem o ativo A na rede de destino.","Após a troca, sua carteira tem o ativo B comprado nessa rede."]
    ],
    'bridge-networks': [
      ["Base → Ethereum","Ethereum → Base"],
      ["Qual rede recebe os fundos?","O Ethereum recebe os fundos.","A Base recebe os fundos."]
    ],
    'bridge-quote': [
      ["Prévia para 0,01 ETH","Prévia para 0,02 ETH"],
      ["Cotação fictícia para a mesma rota","Valor esperado: 0,0098 ETH.","Valor esperado: 0,0197 ETH."]
    ],
    'beta-version': [
      ["Experimentar a beta","Abrir a versão pública"],
      ["Teste fictício de aplicativo","Você pode testar a nova tela e relatar falhas.","Você vê a versão atual disponível para todos."]
    ],
    'software-audit': [
      ["Analisar o código de pagamentos","Analisar o código de login"],
      ["Revisão fictícia","A equipe procura problemas no código de pagamentos.","A equipe procura problemas no código de login."]
    ],
    'audit-report': [
      ["Ler as constatações","Ler a nova verificação"],
      ["Relatório de auditoria fictício","A equipe registrou um problema na verificação de permissões.","A equipe testou a correção e marcou o problema como resolvido."]
    ],
    'audit-scope': [
      ["Escolher o código do token","Escolher a ponte"],
      ["Escopo do relatório do File 047","A Hacken analisou o código do token.","A ponte está fora do escopo desse relatório."]
    ],
    'escape-token': [
      ["Consultar $ESC","Consultar ETH"],
      ["Comparação entre dois símbolos","$ESC identifica o token ESCAPE.","ETH identifica o ether, a moeda nativa da Ethereum."]
    ]
  },
  tr: {
    fee: ['İşlem tutarı', 'Oluşturucunun payı'],
    '002': [
      ['Manuel emir', 'Otomatik emir'],
      ['İşlemler başlar', '0 sn', '0 sn'],
      ['Alım emri gönderilir', '6 sn sonra', '1 sn sonra']
    ],
    '003': [
      ['Önizleme', 'Onaylandı'],
      ['Uygulamada', 'Transfer taslağı', 'Transfer onaylandı'],
      ['Blok zincirinde', 'Kayıt bekleniyor', 'Transfer kaydedildi']
    ],
    '027': [
      ['2 token al', '2 token gönder'],
      ['Cüzdanın', '10 → 12', '10 → 8'],
      ['Diğer cüzdan', '10 → 8', '10 → 12']
    ],
    '028': [
      ['25 €', '50 €'],
      ['Örnek kur', '1 € = 2 birim', '1 € = 2 birim'],
      ['Hesaba geçen kripto', '50 birim', '100 birim']
    ],
    '029': [
      ['Boş liste', 'Token eklendi'],
      ['Takip listesi', 'Henüz kayıt yok', 'Örnek token']
    ],
    '018': [
      ['Koşul bekleniyor', 'Koşul karşılandı'],
      ['İşlem aşaması', 'Fiyat eğrisi üzerinde işlem', 'Merkeziyetsiz borsada işlem']
    ],
    '019': [
      ['A ile B takas et', 'B ile A takas et'],
      ['Verilen', '5 A tokenı', '10 B tokenı'],
      ['Alınan', '10 B tokenı', '5 A tokenı']
    ],
    '022': [
      ['Ön satış', 'Herkese açık işlemler'],
      ['Ne zaman', 'Herkese açık işlemler başlamadan önce', 'Herkese açık işlemler başladıktan sonra'],
      ['Nereden alınır', 'Projenin ön satışı', 'Açık piyasa']
    ],
    '023': [
      ['Geri alımdan önce', 'Geri alımdan sonra'],
      ['Piyasadaki tokenlar', '100', '95'],
      ['Projenin geri aldığı tokenlar', '0', '5']
    ],
    'token': [
      ["Göndermeden önce", "Sam’e 2 token gönder"],
      ["Alex", "5 token", "3 token"],
      ["Sam", "0 token", "2 token"]
    ],
    'blockchain': [
      ["Aktarım bekliyor", "Aktarım onaylandı"],
      ["Ortak kayıt", "Aktarım henüz kayıtta yok.", "Alex → Sam: 2 token kaydedildi"]
    ],
    'smart-contract': [
      ["Adres listede", "Adres listede yok"],
      ["Satın alma kuralı", "Program alıma izin verir.", "Program alımı reddeder."]
    ],
    'wallet-address': [
      ["Adres paylaşıldı", "Anahtar paylaşıldı"],
      ["Bu neye izin verir?", "Başkaları size token gönderebilir.", "Başkaları tokenlarınızı harcayabilir."]
    ],
    'multichain': [
      ["Solana’yı seç", "Base’i seç"],
      ["Seçilen ağdaki bakiye", "3 SOL", "0 ETH"],
      ["3 SOL’unuz", "Solana’da kullanılabilir.", "Solana’da kalır."]
    ],
    'evm': [
      ["Ethereum", "EVM uyumlu ağ"],
      ["Aynı programı yayımla", "Ethereum’da çalışır.", "Diğer ağda ayrı olarak çalışabilir."],
      ["Kayıtlı veriler", "Ethereum’a aittir.", "İkinci ağ kendi verilerini tutar."]
    ],
    'launchpad': [
      ["Tokenı hazırla", "İşlemleri aç"],
      ["Proje sayfası", "Adı ve simgeyi belirleyin.", "İnsanlar alıp satabilir."]
    ],
    'migration': [
      ["Fiyat eğrisi aşaması", "Geçişten sonra"],
      ["Alım satım", "Fiyat başlangıç formülünü izler.", "İşlemler DEX’e geçer."],
      ["Ağ", "Solana", "Yine Solana"]
    ],
    'tge': [
      ["İhraçtan önce", "Tokenlar çıkarıldı", "Halka açık işlemler başladı"],
      ["Örnek proje", "Henüz token çıkmadı.", "Tokenlar var. İşlemler henüz açılmadı.", "Tokenlar halka açık olarak alınıp satılabilir."]
    ],
    'utility': [
      ["Logo sipariş et", "Yalnızca elde tut"],
      ["Ne yapabilirsiniz?", "Hizmet sağlayıcı kabul ederse tokenla ödeme yapabilirsiniz.", "Tokenlar cüzdanınızda kalır."]
    ],
    'burn': [
      ["100 tokenın 5’ini geri al", "Alınan 5 tokenı yak"],
      ["Bu 5 token", "Proje tutar ve kullanabilir.", "Kalıcı olarak kullanılamaz."],
      ["Toplam kullanılabilir token", "100", "95"]
    ],
    'token-lock': [
      ["Yatırmadan önce", "30 gün kilitli", "Tarih geldi"],
      ["Örnekteki 100 token", "Cüzdanda kullanılabilir.", "Programda kilitli.", "Kurallara göre yeniden kullanılabilir."]
    ],
    'vesting': [
      ["Başlangıç", "Bir ay sonra", "Üç ay sonra"],
      ["Hiç alınmadıysa alınabilir miktar", "300 tokenın 0’ı", "300 tokenın 100’ü", "300 tokenın 300’ü"],
      ["Hâlâ kilitli", "300 token", "200 token", "0 token"]
    ],
    'unlock': [
      ["Tarihten önce", "Tarih geldi"],
      ["20 token", "Hâlâ kilitli", "Kullanılabilir. Elinizde tutmaya devam edebilirsiniz."]
    ],
    'staking': [
      ["Yatırmadan önce", "100 token yatır"],
      ["Cüzdanda serbestçe kullanılabilir", "100 token", "0 token"],
      ["Örnek programda", "0 token", "100 token. Çekim program kurallarına bağlı."]
    ],
    'apy': [
      ["Başlangıç", "Bir yıl sonra", "İki yıl sonra"],
      ["Örnek: sabit %10 APY", "100 token", "110 token", "121 token"]
    ],
    'sol': [
      ["Solana’da SOL", "Solana’da proje tokenı"],
      ["Bu bakiye neyi karşılar?", "Ağ ücretini ödeyebilir.", "Normal bir işlem ücreti için ayrıca SOL gerekir."]
    ],
    'usdc': [
      ["1 ABD doları = 0,95 €", "1 ABD doları = 0,85 €"],
      ["Bu örnekte 1 USDC", "Yaklaşık 0,95 €", "Yaklaşık 0,85 €"]
    ],
    'private-key': [
      ["Anahtar gizli tutuldu", "Anahtar paylaşıldı"],
      ["Kim işlemleri onaylayabilir?", "Anahtarı elinde tutan. Bu örnekte yalnızca siz.", "Diğer kişi de tokenlarınızı aktarabilir."]
    ],
    'recovery-phrase': [
      ["Telefon kayboldu", "Cüzdan geri yüklendi"],
      ["Erişim", "Telefondaki cüzdan uygulaması artık yok.", "Uyumlu cüzdan gizli kelimelerle erişimi geri getirir."],
      ["Tokenlar", "Blokzincirde kalır.", "Cüzdan üzerinden yeniden erişilebilir."]
    ],
    'signless-trading': [
      ["Alımı kontrol et", "Alımı gönder"],
      ["Uygulamada", "Tokenı, miktarı ve ücretleri kontrol edin.", "Alım ağa gönderilir. Ek bir cüzdan penceresi açılmaz."]
    ],
    'cashback': [
      ["Üretici payı alır", "Pay kullanıcıya döner"],
      ["Örnek ücret payı", "Üretici 0,50 € alır.", "İşlemi yapan 0,50 € geri alır."]
    ],
    'market-cap': [
      ["Token başına 1 €", "Token başına 2 €"],
      ["Dolaşımda 1.000 token varken", "1.000 € piyasa değeri", "2.000 € piyasa değeri"]
    ],
    'mainnet': [
      ["Test ağında dene", "Ana ağda gönder"],
      ["Ne aktarılır?", "Bu örnekte parasal değeri olmayan test tokenları", "Gerçek tokenlar"]
    ],
    'telegram-bot': [
      ["Yeni üye katılır", "Üye /yardim yazar"],
      ["Grup botu örneği", "Yeni üyeyi karşılar.", "Kayıtlı yardım bağlantısını gösterir."]
    ],
    'ticker': [
      ["Yalnız ZDX’i ara", "Ağı ve token adresini kontrol et"],
      ["Örnek", "Aynı simgeyle iki sonuç", "Doğru ağdaki adres tokenı tanımlar."]
    ],
    'liquidity': [
      ["Küçük havuzu seç", "Daha büyük havuzu seç"],
      ["Aynı takas ve başlangıç fiyatı", "Fiyat daha çok değişir.", "Fiyat daha az değişir."]
    ],
    'trading-volume': [
      ["100 € tutarında işlem", "Bir 50 € işlemi daha"],
      ["Şimdiye kadarki hacim", "100 €", "150 €"],
      ["Örnek %1 oranında toplam ücret", "1 €", "1,50 €"]
    ],
    'crypto-bridge': [
      ["Fonları A ağında bırak","Köprüyle B ağına aktar"],
      ["Örnek: B ağındaki uygulama","Uygulama A ağındaki fonları kullanamaz.","Onaydan sonra uygulama B ağındaki fonları kullanabilir."]
    ],
    'eth': [
      ["Base bakiyesini göster","Ethereum bakiyesini göster"],
      ["Hayalî ETH bakiyeleri","Base ağında 0,02 ETH","Ethereum ağında 0,01 ETH"]
    ],
    'base-network': [
      ["Base ağından gönder","Ethereum ağından gönder"],
      ["Örnek: Base ile Ethereum arasında köprü","Para başlangıçta Base ağında olmalı. Ethereum ağına ulaşır.","Para başlangıçta Ethereum ağında olmalı. Base ağına ulaşır."]
    ],
    'receive-estimate': [
      ["İlk önizleme","Güncel önizleme"],
      ["Hayalî alım tahmini","Beklenen tutar: 0,0098 ETH.","Beklenen tutar: 0,0097 ETH."]
    ],
    'minimum-received': [
      ["0,0097 ETH al","0,0095 ETH al"],
      ["Asgari tutarı 0,0096 ETH olan örnek","Gösterilen asgari tutarın üzerinde.","Gösterilen asgari tutarın altında."]
    ],
    'estimated-fees': [
      ["Köprü rotası A","Köprü rotası B"],
      ["Hayalî ücret tahmini","Beklenen maliyet: 0,05 €.","Beklenen maliyet: 0,12 €."]
    ],
    'bridge-history': [
      ["Önceki aktarımı aç","Sonraki aktarımı aç"],
      ["Kurgusal geçmiş kayıtları","17.00 · Base → Ethereum","17.05 · Ethereum → Base"]
    ],
    'bridge-delivered': [
      ["Hâlâ sürüyor","Teslim edildi olarak işaretlendi"],
      ["Örnek: Ethereum ağına aktarım","Geçmişte henüz varış onayı görünmüyor.","Köprü varışı bildiriyor. Ethereum ağındaki bakiyenizi kontrol edin."]
    ],
    'token-trade': [
      ["A varlığını tut","A’yı B ile takas et"],
      ["Aktarımdan sonra kurgusal örnek","Cüzdanınız A varlığını hedef ağda tutmaya devam eder.","Takastan sonra satın aldığınız B varlığı o ağdaki cüzdanınızda görünür."]
    ],
    'bridge-networks': [
      ["Base → Ethereum","Ethereum → Base"],
      ["Para hangi ağa ulaşır?","Ethereum ağına ulaşır.","Base ağına ulaşır."]
    ],
    'bridge-quote': [
      ["0,01 ETH için önizleme","0,02 ETH için önizleme"],
      ["Aynı rota için kurgusal teklif","Beklenen alım: 0,0098 ETH.","Beklenen alım: 0,0197 ETH."]
    ],
    'beta-version': [
      ["Beta sürümünü dene","Herkese açık sürümü aç"],
      ["Kurgusal uygulama testi","Yeni ekranı deneyebilir ve sorun bildirebilirsiniz.","Şu anda herkese sunulan sürümü görürsünüz."]
    ],
    'software-audit': [
      ["Ödeme kodunu incele","Oturum açma kodunu incele"],
      ["Kurgusal inceleme","Ekip ödeme kodunda sorun arar.","Ekip oturum açma kodunda sorun arar."]
    ],
    'audit-report': [
      ["Bulguları oku","Sonraki kontrolü oku"],
      ["Kurgusal denetim raporu","Uzmanlar izin denetiminde bir sorun kaydetti.","Uzmanlar düzeltmeyi test etti ve sorunu çözüldü olarak işaretledi."]
    ],
    'audit-scope': [
      ["Token kodunu seç","Köprüyü seç"],
      ["File 047’deki raporun kapsamı","Hacken token kodunu inceledi.","Köprü bu raporun kapsamı dışında."]
    ],
    'escape-token': [
      ["$ESC simgesini incele","ETH simgesini incele"],
      ["İki simgeyi karşılaştır","$ESC, ESCAPE tokenini gösterir.","ETH, Ethereum’un yerel para birimi Ether’i gösterir."]
    ]
  },
  ru: {
    fee: ['Сумма сделки', 'Доля создателя'],
    '002': [
      ['Заявка вручную', 'Автоматическая заявка'],
      ['Открытие торгов', '0 с', '0 с'],
      ['Отправка заявки на покупку', 'Через 6 с', 'Через 1 с']
    ],
    '003': [
      ['Предпросмотр', 'Подтверждено'],
      ['В приложении', 'Черновик перевода', 'Перевод подтверждён'],
      ['В блокчейне', 'Ожидает записи', 'Перевод записан']
    ],
    '027': [
      ['Получить 2 токена', 'Отправить 2 токена'],
      ['Ваш кошелёк', '10 → 12', '10 → 8'],
      ['Другой кошелёк', '10 → 8', '10 → 12']
    ],
    '028': [
      ['25 €', '50 €'],
      ['Условный курс', '1 € = 2 единицы', '1 € = 2 единицы'],
      ['Зачислено криптовалюты', '50 единиц', '100 единиц']
    ],
    '029': [
      ['Пустой список', 'Токен добавлен'],
      ['Список наблюдения', 'Пока пусто', 'Токен из примера']
    ],
    '018': [
      ['Условие ещё не выполнено', 'Условие выполнено'],
      ['Этап торгов', 'Торги по ценовой кривой', 'Торги на децентрализованной бирже']
    ],
    '019': [
      ['Обменять A на B', 'Обменять B на A'],
      ['Отдаёте', '5 токенов A', '10 токенов B'],
      ['Получаете', '10 токенов B', '5 токенов A']
    ],
    '022': [
      ['Предпродажа', 'Открытые торги'],
      ['Когда', 'До открытия торгов', 'После открытия торгов'],
      ['Где купить', 'На предпродаже проекта', 'На открытом рынке']
    ],
    '023': [
      ['До выкупа', 'После выкупа'],
      ['Токены на рынке', '100', '95'],
      ['Токены, выкупленные проектом', '0', '5']
    ],
    'token': [
      ["До отправки", "Отправить Сэму 2 токена"],
      ["Алекс", "5 токенов", "3 токена"],
      ["Сэм", "0 токенов", "2 токена"]
    ],
    'blockchain': [
      ["Перевод ожидает подтверждения", "Перевод подтверждён"],
      ["Общий реестр", "Перевода ещё нет в реестре.", "Алекс → Сэм: записан перевод 2 токенов"]
    ],
    'smart-contract': [
      ["Адрес в списке", "Адреса нет в списке"],
      ["Правило покупки", "Программа разрешает покупку.", "Программа отклоняет покупку."]
    ],
    'wallet-address': [
      ["Адрес передан", "Ключ передан"],
      ["Что это позволяет?", "Вам могут отправлять токены.", "Другие могут потратить ваши токены."]
    ],
    'multichain': [
      ["Выбрать Solana", "Выбрать Base"],
      ["Баланс в выбранной сети", "3 SOL", "0 ETH"],
      ["Ваши 3 SOL", "Доступны в Solana", "Остаются в Solana"]
    ],
    'evm': [
      ["Ethereum", "Сеть с поддержкой EVM"],
      ["Разместить ту же программу", "Работает в Ethereum.", "Может работать там отдельно."],
      ["Сохранённые данные", "Относятся к Ethereum.", "Во второй сети свои данные."]
    ],
    'launchpad': [
      ["Настроить токен", "Открыть торги"],
      ["Страница проекта", "Задайте название и символ.", "Люди могут покупать и продавать."]
    ],
    'migration': [
      ["На ценовой кривой", "После миграции"],
      ["Торги", "Цена следует начальной формуле.", "Торги переходят на DEX."],
      ["Сеть", "Solana", "Всё ещё Solana"]
    ],
    'tge': [
      ["До выпуска", "Токены выпущены", "Открытые торги начались"],
      ["Пример проекта", "Токены ещё не выпущены.", "Токены существуют. Торги ещё не открыты.", "Токены можно свободно покупать и продавать."]
    ],
    'utility': [
      ["Заказать логотип", "Просто хранить"],
      ["Что можно сделать?", "Оплатить работу токеном, если исполнитель его принимает.", "Токены остаются в кошельке."]
    ],
    'burn': [
      ["Выкупить 5 токенов из 100", "Сжечь 5 выкупленных токенов"],
      ["Эти 5 токенов", "Проект хранит их и может использовать.", "Их больше нельзя использовать."],
      ["Всего пригодных токенов", "100", "95"]
    ],
    'token-lock': [
      ["До внесения", "Заблокированы на 30 дней", "Дата наступила"],
      ["100 токенов из примера", "Доступны в кошельке", "Удерживаются программой", "Снова доступны по правилам"]
    ],
    'vesting': [
      ["Начало", "Через месяц", "Через три месяца"],
      ["Можно получить, если ещё ничего не получено", "0 из 300 токенов", "100 из 300 токенов", "300 из 300 токенов"],
      ["Заблокировано", "300 токенов", "200 токенов", "0 токенов"]
    ],
    'unlock': [
      ["До даты", "Дата наступила"],
      ["20 токенов", "Пока заблокированы", "Доступны. Их можно продолжать хранить."]
    ],
    'staking': [
      ["До внесения", "Внести 100 токенов"],
      ["Свободно доступны в кошельке", "100 токенов", "0 токенов"],
      ["В программе из примера", "0 токенов", "100 токенов. Вывод зависит от правил программы."]
    ],
    'apy': [
      ["Начало", "Через год", "Через два года"],
      ["Пример: постоянная ставка APY 10 %", "100 токенов", "110 токенов", "121 токен"]
    ],
    'sol': [
      ["SOL в Solana", "Токены проекта в Solana"],
      ["Для чего хватит баланса?", "Можно оплатить сетевые комиссии.", "Для обычной комиссии за транзакцию нужен ещё и SOL."]
    ],
    'usdc': [
      ["1 доллар США = 0,95 €", "1 доллар США = 0,85 €"],
      ["1 USDC в этом примере", "Около 0,95 €", "Около 0,85 €"]
    ],
    'private-key': [
      ["Ключ хранится в тайне", "Ключ передан"],
      ["Кто может подтверждать транзакции?", "Тот, у кого есть ключ. В примере только вы.", "Другой человек тоже может перевести ваши токены."]
    ],
    'recovery-phrase': [
      ["Телефон потерян", "Кошелёк восстановлен"],
      ["Доступ", "Приложение на телефоне потеряно.", "Совместимый кошелёк восстанавливает доступ по секретным словам."],
      ["Токены", "Остаются в блокчейне.", "Снова доступны из кошелька."]
    ],
    'signless-trading': [
      ["Проверить покупку", "Отправить покупку"],
      ["В приложении", "Проверьте токен, сумму и комиссии.", "Покупка отправляется в сеть без нового окна подтверждения кошелька."]
    ],
    'cashback': [
      ["Создатель сохраняет долю", "Доля возвращается трейдеру"],
      ["Пример распределения комиссии", "Создатель получает 0,50 €.", "Трейдер получает обратно 0,50 €."]
    ],
    'market-cap': [
      ["1 € за токен", "2 € за токен"],
      ["При 1000 токенов в обращении", "Капитализация 1000 €", "Капитализация 2000 €"]
    ],
    'mainnet': [
      ["Попробовать в тестовой сети", "Отправить в основной сети"],
      ["Что переводится?", "Тестовые токены без денежной стоимости в этом примере", "Настоящие токены"]
    ],
    'telegram-bot': [
      ["Новый участник вошёл", "Участник вводит /help"],
      ["Пример бота в группе", "Приветствует нового участника.", "Показывает сохранённую ссылку на помощь."]
    ],
    'ticker': [
      ["Искать только ZDX", "Проверить сеть и адрес токена"],
      ["Пример", "Два результата с одним символом", "Адрес в нужной сети определяет конкретный токен."]
    ],
    'liquidity': [
      ["Выбрать меньший пул", "Выбрать больший пул"],
      ["Один и тот же обмен и начальная цена", "Цена меняется сильнее.", "Цена меняется меньше."]
    ],
    'trading-volume': [
      ["Сделка на 100 €", "Ещё одна сделка на 50 €"],
      ["Объём к этому моменту", "100 €", "150 €"],
      ["Общая комиссия при условной ставке 1 %", "1 €", "1,50 €"]
    ],
    'crypto-bridge': [
      ["Оставить средства в сети A","Перевести средства в сеть B"],
      ["Пример: приложение в сети B","Приложение не может использовать средства в сети A.","После подтверждения приложение может использовать средства в сети B."]
    ],
    'eth': [
      ["Показать баланс в Base","Показать баланс в Ethereum"],
      ["Условные балансы в ETH","0,02 ETH в Base","0,01 ETH в Ethereum"]
    ],
    'base-network': [
      ["Отправить из Base","Отправить из Ethereum"],
      ["Пример: мост между Base и Ethereum","В начале средства должны быть в Base. Они поступят в Ethereum.","В начале средства должны быть в Ethereum. Они поступят в Base."]
    ],
    'receive-estimate': [
      ["Первый расчёт","Обновлённый расчёт"],
      ["Условная оценка суммы к получению","Ожидается 0,0098 ETH.","Ожидается 0,0097 ETH."]
    ],
    'minimum-received': [
      ["Получить 0,0097 ETH","Получить 0,0095 ETH"],
      ["Пример с минимумом 0,0096 ETH","Выше указанного минимума.","Ниже указанного минимума."]
    ],
    'estimated-fees': [
      ["Маршрут моста A","Маршрут моста B"],
      ["Условная оценка комиссий","Ожидаемые расходы: 0,05 €.","Ожидаемые расходы: 0,12 €."]
    ],
    'bridge-history': [
      ["Открыть более ранний перевод","Открыть более поздний перевод"],
      ["Условные записи в истории","17:00 · Base → Ethereum","17:05 · Ethereum → Base"]
    ],
    'bridge-delivered': [
      ["Ещё выполняется","Отмечен как доставленный"],
      ["Пример: перевод в Ethereum","История пока не подтверждает поступление.","Мост сообщает о поступлении. Проверьте баланс в сети Ethereum."]
    ],
    'token-trade': [
      ["Оставить актив A","Обменять A на B"],
      ["Условный пример после перевода","В кошельке по-прежнему находится актив A в сети назначения.","После обмена в кошельке появляется купленный актив B в этой сети."]
    ],
    'bridge-networks': [
      ["Base → Ethereum","Ethereum → Base"],
      ["Какая сеть получит средства?","Средства поступят в Ethereum.","Средства поступят в Base."]
    ],
    'bridge-quote': [
      ["Расчёт для 0,01 ETH","Расчёт для 0,02 ETH"],
      ["Условный расчёт по одному маршруту","Ожидается 0,0098 ETH.","Ожидается 0,0197 ETH."]
    ],
    'beta-version': [
      ["Попробовать бета-версию","Открыть общедоступную версию"],
      ["Условный тест приложения","Можно проверить новый экран и сообщить об ошибках.","Показана версия, выпущенная для всех пользователей."]
    ],
    'software-audit': [
      ["Проверить код платежей","Проверить код входа"],
      ["Условная проверка","Команда ищет проблемы в коде платежей.","Команда ищет проблемы в коде входа."]
    ],
    'audit-report': [
      ["Прочитать результаты","Прочитать итоги повторной проверки"],
      ["Условный отчёт об аудите","Специалисты зафиксировали проблему при проверке разрешений.","Специалисты проверили исправление и отметили проблему как устранённую."]
    ],
    'audit-scope': [
      ["Выбрать код токена","Выбрать мост"],
      ["Объём отчёта из File 047","Hacken проверила код токена.","Мост не входит в объём этого отчёта."]
    ],
    'escape-token': [
      ["Посмотреть $ESC","Посмотреть ETH"],
      ["Сравнение двух обозначений","$ESC обозначает токен ESCAPE.","ETH обозначает эфир, основную валюту Ethereum."]
    ]
  },
  'zh-CN': {
    fee: ['交易金额', '创作者获得的分成'],
    '002': [
      ['手动下单', '自动下单'],
      ['开放交易', '0 秒', '0 秒'],
      ['发出买单', '6 秒后', '1 秒后']
    ],
    '003': [
      ['预览', '已确认'],
      ['应用内', '转账草稿', '转账已确认'],
      ['区块链上', '等待记录', '转账已上链']
    ],
    '027': [
      ['接收 2 枚代币', '发送 2 枚代币'],
      ['你的钱包', '10 → 12', '10 → 8'],
      ['另一个钱包', '10 → 8', '10 → 12']
    ],
    '028': [
      ['25 欧元', '50 欧元'],
      ['示例汇率', '1 欧元 = 2 单位', '1 欧元 = 2 单位'],
      ['到账的加密资产', '50 单位', '100 单位']
    ],
    '029': [
      ['空列表', '已添加代币'],
      ['关注列表', '暂时为空', '示例代币']
    ],
    '018': [
      ['条件待满足', '条件已满足'],
      ['交易阶段', '按价格曲线交易', '在去中心化交易所交易']
    ],
    '019': [
      ['用 A 换 B', '用 B 换 A'],
      ['你交付', '5 枚代币 A', '10 枚代币 B'],
      ['你收到', '10 枚代币 B', '5 枚代币 A']
    ],
    '022': [
      ['预售', '公开交易'],
      ['时间', '公开交易开始前', '公开交易开始后'],
      ['购买渠道', '项目预售', '公开市场']
    ],
    '023': [
      ['回购前', '回购后'],
      ['市场上的代币', '100', '95'],
      ['项目回购的代币', '0', '5']
    ],
    'token': [
      ["转账前", "向 Sam 发送 2 枚代币"],
      ["Alex", "5 枚代币", "3 枚代币"],
      ["Sam", "0 枚代币", "2 枚代币"]
    ],
    'blockchain': [
      ["转账待确认", "转账已确认"],
      ["共享账本", "转账尚未记入账本。", "Alex → Sam：已记录 2 枚代币的转账"]
    ],
    'smart-contract': [
      ["地址在名单上", "地址不在名单上"],
      ["购买规则", "程序允许购买。", "程序拒绝购买。"]
    ],
    'wallet-address': [
      ["公开了地址", "公开了私钥"],
      ["会发生什么？", "别人可以向你发送代币。", "别人可能动用你的代币。"]
    ],
    'multichain': [
      ["选择 Solana", "选择 Base"],
      ["所选网络上的余额", "3 SOL", "0 ETH"],
      ["你的 3 SOL", "可在 Solana 上使用", "仍在 Solana 上"]
    ],
    'evm': [
      ["以太坊", "兼容 EVM 的网络"],
      ["部署同一程序", "在以太坊上运行。", "可在另一网络独立运行。"],
      ["已保存的数据", "属于以太坊。", "另一网络保存自己的数据。"]
    ],
    'launchpad': [
      ["设置代币", "开放交易"],
      ["项目页面", "设置名称和符号。", "用户可以买卖代币。"]
    ],
    'migration': [
      ["曲线阶段", "迁移后"],
      ["交易", "价格按初始公式计算。", "交易转到 DEX。"],
      ["网络", "Solana", "仍然是 Solana"]
    ],
    'tge': [
      ["发行前", "代币已发行", "公开交易开始"],
      ["示例项目", "尚未发行代币。", "代币已存在，交易尚未开放。", "代币可以公开交易。"]
    ],
    'utility': [
      ["订制标志", "只持有代币"],
      ["代币有什么用？", "如果服务商接受，可以用代币付款。", "代币留在你的钱包中。"]
    ],
    'burn': [
      ["从 100 枚中回购 5 枚", "销毁回购的 5 枚代币"],
      ["这 5 枚代币", "项目持有它们，仍可使用。", "永久无法使用。"],
      ["仍可使用的代币总数", "100 枚", "95 枚"]
    ],
    'token-lock': [
      ["存入前", "锁定 30 天", "已到期"],
      ["示例中的 100 枚代币", "可在钱包中使用", "由程序锁定", "按规则重新可用"]
    ],
    'vesting': [
      ["起点", "一个月后", "三个月后"],
      ["尚未领取时可领取", "300 枚中可领 0 枚", "300 枚中可领 100 枚", "300 枚全部可领"],
      ["仍锁定", "300 枚", "200 枚", "0 枚"]
    ],
    'unlock': [
      ["到期前", "已到期"],
      ["20 枚代币", "仍锁定", "已可使用，也可以继续持有。"]
    ],
    'staking': [
      ["存入前", "存入 100 枚代币"],
      ["钱包中可自由使用", "100 枚", "0 枚"],
      ["在示例程序中", "0 枚", "100 枚，提取需遵守程序规则。"]
    ],
    'apy': [
      ["起点", "一年后", "两年后"],
      ["示例：固定 APY 为 10%", "100 枚代币", "110 枚代币", "121 枚代币"]
    ],
    'sol': [
      ["Solana 上的 SOL", "Solana 上的项目代币"],
      ["这个余额能支付什么？", "可以支付网络费用。", "普通交易的网络费仍需要 SOL。"]
    ],
    'usdc': [
      ["1 美元 = 0.95 欧元", "1 美元 = 0.85 欧元"],
      ["本例中的 1 USDC", "约 0.95 欧元", "约 0.85 欧元"]
    ],
    'private-key': [
      ["私钥保密", "私钥已泄露"],
      ["谁能授权交易？", "持有私钥的人，本例中只有你。", "对方也可能转移你的代币。"]
    ],
    'recovery-phrase': [
      ["手机丢失", "钱包已恢复"],
      ["访问权限", "手机上的钱包应用无法再用。", "兼容的钱包使用助记词恢复访问。"],
      ["代币", "仍在区块链上。", "可再次通过钱包访问。"]
    ],
    'signless-trading': [
      ["检查购买信息", "提交购买"],
      ["应用中", "核对代币、金额和费用。", "购买请求发往网络，不再弹出钱包确认窗口。"]
    ],
    'cashback': [
      ["创建者保留分成", "分成返给交易者"],
      ["示例中的费用分成", "创建者收到 0.50 欧元。", "交易者收到 0.50 欧元返现。"]
    ],
    'market-cap': [
      ["每枚 1 欧元", "每枚 2 欧元"],
      ["有 1,000 枚代币流通时", "市值 1,000 欧元", "市值 2,000 欧元"]
    ],
    'mainnet': [
      ["在测试网尝试", "在主网发送"],
      ["转移的是什么？", "本例中无货币价值的测试代币", "真实代币"]
    ],
    'telegram-bot': [
      ["有新成员加入", "成员输入 /help"],
      ["群组机器人示例", "欢迎新成员。", "显示已保存的帮助链接。"]
    ],
    'ticker': [
      ["只搜索 ZDX", "核对网络和代币地址"],
      ["示例", "两个结果使用相同符号。", "正确网络上的地址可识别该代币。"]
    ],
    'liquidity': [
      ["选择较小的池", "选择较大的池"],
      ["相同的兑换金额和起始价格", "价格变化更大。", "价格变化更小。"]
    ],
    'trading-volume': [
      ["一笔 100 欧元交易", "再交易 50 欧元"],
      ["目前交易额", "100 欧元", "150 欧元"],
      ["按示例费率 1% 计算的总费用", "1 欧元", "1.50 欧元"]
    ],
    'crypto-bridge': [
      ["将资金留在网络 A","跨链转到网络 B"],
      ["示例：网络 B 上的应用","应用无法使用网络 A 上的资金。","确认后，应用可以使用网络 B 上的资金。"]
    ],
    'eth': [
      ["查看 Base 余额","查看 Ethereum 余额"],
      ["虚构的 ETH 余额","Base 上有 0.02 ETH","Ethereum 上有 0.01 ETH"]
    ],
    'base-network': [
      ["从 Base 发送","从 Ethereum 发送"],
      ["示例：在 Base 和 Ethereum 之间跨链","资金起初需要在 Base 上，接收网络是 Ethereum。","资金起初需要在 Ethereum 上，接收网络是 Base。"]
    ],
    'receive-estimate': [
      ["查看首次预览","查看更新后的预览"],
      ["虚构的到账预估","预计到账 0.0098 ETH。","预计到账 0.0097 ETH。"]
    ],
    'minimum-received': [
      ["收到 0.0097 ETH","收到 0.0095 ETH"],
      ["示例：最低到账金额为 0.0096 ETH","高于显示的最低金额。","低于显示的最低金额。"]
    ],
    'estimated-fees': [
      ["跨链路线 A","跨链路线 B"],
      ["虚构的费用预估","预计费用：0.05 欧元。","预计费用：0.12 欧元。"]
    ],
    'bridge-history': [
      ["打开较早的转账","打开较晚的转账"],
      ["虚构的历史记录","17:00 · Base → Ethereum","17:05 · Ethereum → Base"]
    ],
    'bridge-delivered': [
      ["仍在处理中","标记为已送达"],
      ["示例：转账到 Ethereum","历史记录尚未确认到账。","跨链桥报告已送达。请查看 Ethereum 上的余额。"]
    ],
    'token-trade': [
      ["保留资产 A","用 A 换取 B"],
      ["跨链后的虚构示例","钱包在目标网络上仍持有资产 A。","交易后，钱包在该网络上持有购得的资产 B。"]
    ],
    'bridge-networks': [
      ["Base → Ethereum","Ethereum → Base"],
      ["哪个网络接收资金？","Ethereum 接收资金。","Base 接收资金。"]
    ],
    'bridge-quote': [
      ["预览 0.01 ETH","预览 0.02 ETH"],
      ["同一路线的虚构报价","预计到账 0.0098 ETH。","预计到账 0.0197 ETH。"]
    ],
    'beta-version': [
      ["试用测试版","打开公开版"],
      ["虚构的应用测试","可以试用新界面并报告问题。","你看到的是当前向所有用户发布的版本。"]
    ],
    'software-audit': [
      ["检查支付代码","检查登录代码"],
      ["虚构的审计示例","团队检查支付代码有没有问题。","团队检查登录代码有没有问题。"]
    ],
    'audit-report': [
      ["阅读审计发现","阅读复查结果"],
      ["虚构的审计报告","审计人员记录了权限检查中的一个问题。","审计人员测试了修复，并将该问题标记为已解决。"]
    ],
    'audit-scope': [
      ["查看代币代码","查看跨链桥"],
      ["File 047 中报告的审计范围","Hacken 审查了代币代码。","跨链桥不在该报告的范围内。"]
    ],
    'escape-token': [
      ["查看 $ESC","查看 ETH"],
      ["比较这两个符号","$ESC 代表 ESCAPE 代币。","ETH 代表以太币，即 Ethereum 的原生货币。"]
    ]
  },
  ja: {
    fee: ['取引額', '作成者の取り分'],
    '002': [
      ['手動注文', '自動注文'],
      ['取引開始', '0 秒', '0 秒'],
      ['買い注文を送信', '6 秒後', '1 秒後']
    ],
    '003': [
      ['プレビュー', '確認済み'],
      ['アプリ内', '送金の下書き', '送金を確認'],
      ['ブロックチェーン上', '記録待ち', '送金を記録済み']
    ],
    '027': [
      ['2 トークンを受け取る', '2 トークンを送る'],
      ['自分のウォレット', '10 → 12', '10 → 8'],
      ['相手のウォレット', '10 → 8', '10 → 12']
    ],
    '028': [
      ['25 ユーロ', '50 ユーロ'],
      ['例としての交換レート', '1 ユーロ = 2 単位', '1 ユーロ = 2 単位'],
      ['受け取る暗号資産', '50 単位', '100 単位']
    ],
    '029': [
      ['空のリスト', 'トークンを追加済み'],
      ['ウォッチリスト', 'まだ登録なし', 'サンプルトークン']
    ],
    '018': [
      ['条件未達成', '条件達成'],
      ['取引段階', '価格曲線に沿った取引', '分散型取引所での取引']
    ],
    '019': [
      ['A を B に交換', 'B を A に交換'],
      ['支払う', '5 トークン A', '10 トークン B'],
      ['受け取る', '10 トークン B', '5 トークン A']
    ],
    '022': [
      ['先行販売', '一般公開取引'],
      ['時期', '一般公開取引の開始前', '一般公開取引の開始後'],
      ['購入先', 'プロジェクトの先行販売', '公開市場']
    ],
    '023': [
      ['買い戻し前', '買い戻し後'],
      ['市場のトークン', '100', '95'],
      ['プロジェクトが買い戻したトークン', '0', '5']
    ],
    'token': [
      ["送る前", "サムに2トークン送る"],
      ["アレックス", "5トークン", "3トークン"],
      ["サム", "0トークン", "2トークン"]
    ],
    'blockchain': [
      ["送付の確認待ち", "送付が確定"],
      ["共有台帳", "送付はまだ記録されていません。", "アレックス → サム：2トークンの送付が記録されました。"]
    ],
    'smart-contract': [
      ["アドレスがリストにある", "アドレスがリストにない"],
      ["購入ルール", "プログラムが購入を許可します。", "プログラムが購入を拒否します。"]
    ],
    'wallet-address': [
      ["アドレスを共有した", "秘密鍵を共有した"],
      ["何ができるようになる？", "他の人があなたにトークンを送れます。", "他の人があなたのトークンを使える可能性があります。"]
    ],
    'multichain': [
      ["Solanaを選ぶ", "Baseを選ぶ"],
      ["選んだネットワークの残高", "3 SOL", "0 ETH"],
      ["あなたの3 SOL", "Solanaで利用できます。", "Solanaに残ります。"]
    ],
    'evm': [
      ["Ethereum", "EVM互換ネットワーク"],
      ["同じプログラムを配置する", "Ethereumで動きます。", "別のネットワークでも独立して動かせます。"],
      ["保存されたデータ", "Ethereum上にあります。", "別のネットワークには独自のデータがあります。"]
    ],
    'launchpad': [
      ["トークンを設定する", "取引を開始する"],
      ["プロジェクトのページ", "名前とシンボルを設定します。", "利用者が売買できるようになります。"]
    ],
    'migration': [
      ["価格曲線の段階", "移行後"],
      ["取引", "価格は最初の計算式に従います。", "取引はDEXに移ります。"],
      ["ネットワーク", "Solana", "引き続きSolana"]
    ],
    'tge': [
      ["発行前", "トークン発行済み", "公開取引開始"],
      ["架空のプロジェクト", "まだ発行されていません。", "トークンは存在しますが、取引は始まっていません。", "公開市場で取引できます。"]
    ],
    'utility': [
      ["ロゴを依頼する", "保有するだけ"],
      ["何に使える？", "相手が受け付けるなら、トークンで支払えます。", "トークンはウォレットに残ります。"]
    ],
    'burn': [
      ["100枚中5枚を買い戻す", "買い戻した5枚をバーンする"],
      ["対象の5枚", "プロジェクトが保有し、まだ使えます。", "永久に使えなくなります。"],
      ["利用可能な総数", "100枚", "95枚"]
    ],
    'token-lock': [
      ["預ける前", "30日間ロック中", "期限に到達"],
      ["例の100トークン", "ウォレットで利用できます。", "プログラムに預けられています。", "ルールに従って再び利用できます。"]
    ],
    'vesting': [
      ["開始時", "1か月後", "3か月後"],
      ["まだ受け取っていない場合の受取可能数", "300枚中0枚", "300枚中100枚", "300枚中300枚"],
      ["ロック中の残り", "300枚", "200枚", "0枚"]
    ],
    'unlock': [
      ["期限前", "期限に到達"],
      ["20トークン", "まだロックされています。", "使える状態です。そのまま保有もできます。"]
    ],
    'staking': [
      ["預ける前", "100トークンを預ける"],
      ["ウォレットで自由に使える数", "100枚", "0枚"],
      ["架空のプログラム内", "0枚", "100枚。引き出しにはプログラムの条件があります。"]
    ],
    'apy': [
      ["開始時", "1年後", "2年後"],
      ["例：APYが10%で一定", "100トークン", "110トークン", "121トークン"]
    ],
    'sol': [
      ["Solana上のSOL", "Solana上のプロジェクトトークン"],
      ["この残高で何を払える？", "ネットワーク手数料を払えます。", "通常の取引手数料には別途SOLが必要です。"]
    ],
    'usdc': [
      ["1米ドル = 0.95ユーロ", "1米ドル = 0.85ユーロ"],
      ["この例の1 USDC", "約0.95ユーロ", "約0.85ユーロ"]
    ],
    'private-key': [
      ["秘密鍵を非公開にした", "秘密鍵を共有した"],
      ["誰が取引を承認できる？", "鍵を持つ人です。この例では自分だけです。", "相手もあなたのトークンを送れる可能性があります。"]
    ],
    'recovery-phrase': [
      ["スマホを紛失", "ウォレットを復元"],
      ["アクセス", "スマホのアプリが使えなくなりました。", "対応ウォレットで秘密の単語からアクセスを復元できます。"],
      ["トークン", "ブロックチェーンに残ります。", "再びウォレットから利用できます。"]
    ],
    'signless-trading': [
      ["購入内容を確認", "購入を送信"],
      ["アプリ内", "トークン、金額、手数料を確認します。", "購入がネットワークに送られます。追加の確認画面は開きません。"]
    ],
    'cashback': [
      ["作成者が取り分を受け取る", "取引した人に取り分を返す"],
      ["手数料の分配例", "作成者が0.50ユーロを受け取ります。", "取引した人に0.50ユーロが戻ります。"]
    ],
    'market-cap': [
      ["1枚1ユーロ", "1枚2ユーロ"],
      ["流通量が1,000枚の場合", "時価総額1,000ユーロ", "時価総額2,000ユーロ"]
    ],
    'mainnet': [
      ["テストネットで試す", "メインネットで送る"],
      ["何が移動する？", "この例では金銭的価値のないテスト用トークン", "実際のトークン"]
    ],
    'telegram-bot': [
      ["新メンバーが参加", "メンバーが /help を入力"],
      ["グループボットの例", "新メンバーを歓迎します。", "設定済みのヘルプリンクを表示します。"]
    ],
    'ticker': [
      ["ZDXだけを検索", "ネットワークとトークンアドレスを確認"],
      ["例", "同じシンボルの結果が2つあります。", "正しいネットワーク上のアドレスで特定できます。"]
    ],
    'liquidity': [
      ["小さいプールを選ぶ", "大きいプールを選ぶ"],
      ["同じ交換額と開始価格", "価格がより大きく動きます。", "価格の動きが小さくなります。"]
    ],
    'trading-volume': [
      ["100ユーロの取引", "さらに50ユーロの取引"],
      ["ここまでの取引高", "100ユーロ", "150ユーロ"],
      ["手数料が1%と仮定した場合の合計", "1ユーロ", "1.50ユーロ"]
    ],
    'crypto-bridge': [
      ["資金をネットワークAに残す","ネットワークBへ移す"],
      ["例：ネットワークBのアプリ","アプリはAの資金を使えません。","確認後、アプリはBの資金を使えます。"]
    ],
    'eth': [
      ["Base の残高を見る","Ethereum の残高を見る"],
      ["架空の ETH 残高","Base に 0.02 ETH","Ethereum に 0.01 ETH"]
    ],
    'base-network': [
      ["Base から送る","Ethereum から送る"],
      ["例：Base と Ethereum の間をつなぐブリッジ","元の資金は Base に必要です。Ethereum で受け取ります。","元の資金は Ethereum に必要です。Base で受け取ります。"]
    ],
    'receive-estimate': [
      ["最初のプレビュー","更新後のプレビュー"],
      ["架空の見積受取額","受取見込みは 0.0098 ETH。","受取見込みは 0.0097 ETH。"]
    ],
    'minimum-received': [
      ["0.0097 ETH を受け取る","0.0095 ETH を受け取る"],
      ["最低受取額が 0.0096 ETH の例","表示された最低額を上回ります。","表示された最低額を下回ります。"]
    ],
    'estimated-fees': [
      ["ブリッジ経路 A","ブリッジ経路 B"],
      ["架空の見積手数料","見積費用は 0.05 ユーロ。","見積費用は 0.12 ユーロ。"]
    ],
    'bridge-history': [
      ["先に行った送金を開く","後に行った送金を開く"],
      ["架空の履歴","17:00 · Base → Ethereum","17:05 · Ethereum → Base"]
    ],
    'bridge-delivered': [
      ["まだ処理中","到着済みと表示"],
      ["例：Ethereum への送金","履歴ではまだ到着が確認されていません。","ブリッジが到着を報告しています。Ethereum の残高を確認してください。"]
    ],
    'token-trade': [
      ["資産 A をそのまま持つ","A を B に交換する"],
      ["ブリッジ後の架空の例","受取先のネットワークで、ウォレットに資産 A が残ります。","交換後、そのネットワークのウォレットに購入した資産 B が入ります。"]
    ],
    'bridge-networks': [
      ["Base → Ethereum","Ethereum → Base"],
      ["どのネットワークで受け取る？","Ethereum で受け取ります。","Base で受け取ります。"]
    ],
    'bridge-quote': [
      ["0.01 ETH のプレビュー","0.02 ETH のプレビュー"],
      ["同じ経路での架空の見積もり","受取見込みは 0.0098 ETH。","受取見込みは 0.0197 ETH。"]
    ],
    'beta-version': [
      ["ベータ版を試す","一般公開版を開く"],
      ["架空のアプリテスト","新しい画面を試して不具合を報告できます。","現在すべての利用者に公開されている版が表示されます。"]
    ],
    'software-audit': [
      ["決済コードを確認","ログインコードを確認"],
      ["架空の監査","チームが決済コードの問題を探します。","チームがログインコードの問題を探します。"]
    ],
    'audit-report': [
      ["指摘事項を読む","再確認の結果を読む"],
      ["架空の監査報告書","権限の確認方法に問題があると記録されました。","修正を試し、その問題は解決済みと記録されました。"]
    ],
    'audit-scope': [
      ["トークンのコードを選ぶ","ブリッジを選ぶ"],
      ["File 047 の報告書の監査範囲","Hacken はトークンのコードを調べました。","ブリッジはこの報告書の対象外です。"]
    ],
    'escape-token': [
      ["$ESC を調べる","ETH を調べる"],
      ["2 つの記号を比較する","$ESC は ESCAPE トークンを示します。","ETH は Ethereum のネイティブ通貨であるイーサを示します。"]
    ]
  },
  ko: {
    fee: ['거래 금액', '생성자 몫'],
    '002': [
      ['수동 주문', '자동 주문'],
      ['거래 시작', '0초', '0초'],
      ['매수 주문 전송', '6초 후', '1초 후']
    ],
    '003': [
      ['미리 보기', '확정됨'],
      ['앱에서', '전송 초안', '전송 확정'],
      ['블록체인에서', '기록 대기 중', '전송 기록 완료']
    ],
    '027': [
      ['토큰 2개 받기', '토큰 2개 보내기'],
      ['내 지갑', '10 → 12', '10 → 8'],
      ['상대방 지갑', '10 → 8', '10 → 12']
    ],
    '028': [
      ['25유로', '50유로'],
      ['예시 환율', '1유로 = 2단위', '1유로 = 2단위'],
      ['받는 암호자산', '50단위', '100단위']
    ],
    '029': [
      ['빈 목록', '토큰 추가 완료'],
      ['관심 목록', '아직 항목 없음', '예시 토큰']
    ],
    '018': [
      ['조건 충족 전', '조건 충족'],
      ['거래 단계', '가격 곡선에 따른 거래', '탈중앙화 거래소에서의 거래']
    ],
    '019': [
      ['A를 B로 교환', 'B를 A로 교환'],
      ['내는 토큰', '토큰 A 5개', '토큰 B 10개'],
      ['받는 토큰', '토큰 B 10개', '토큰 A 5개']
    ],
    '022': [
      ['사전 판매', '공개 거래'],
      ['시점', '공개 거래 시작 전', '공개 거래 시작 후'],
      ['구매처', '프로젝트 사전 판매', '공개 시장']
    ],
    '023': [
      ['재매입 전', '재매입 후'],
      ['시장에 있는 토큰', '100', '95'],
      ['프로젝트가 재매입한 토큰', '0', '5']
    ],
    'token': [
      ["보내기 전", "샘에게 토큰 2개 보내기"],
      ["알렉스", "토큰 5개", "토큰 3개"],
      ["샘", "토큰 0개", "토큰 2개"]
    ],
    'blockchain': [
      ["전송 확인 대기 중", "전송 확인 완료"],
      ["공유 장부", "전송이 아직 기록되지 않았습니다.", "알렉스 → 샘: 토큰 2개 전송이 기록되었습니다."]
    ],
    'smart-contract': [
      ["주소가 목록에 있음", "주소가 목록에 없음"],
      ["구매 규칙", "프로그램이 구매를 허용합니다.", "프로그램이 구매를 거절합니다."]
    ],
    'wallet-address': [
      ["주소 공유됨", "개인 키 공유됨"],
      ["무엇이 가능해지나요?", "다른 사람이 내게 토큰을 보낼 수 있습니다.", "다른 사람이 내 토큰을 쓸 수도 있습니다."]
    ],
    'multichain': [
      ["솔라나 선택", "Base 선택"],
      ["선택한 네트워크의 잔액", "3 SOL", "0 ETH"],
      ["내 3 SOL", "솔라나에서 사용 가능합니다.", "솔라나에 남아 있습니다."]
    ],
    'evm': [
      ["이더리움", "EVM 호환 네트워크"],
      ["같은 프로그램 배포", "이더리움에서 실행됩니다.", "다른 네트워크에서 별도로 실행할 수 있습니다."],
      ["저장된 데이터", "이더리움에 있습니다.", "두 번째 네트워크에는 자체 데이터가 있습니다."]
    ],
    'launchpad': [
      ["토큰 설정", "거래 시작"],
      ["프로젝트 페이지", "이름과 기호를 설정합니다.", "사용자가 사고팔 수 있습니다."]
    ],
    'migration': [
      ["가격 곡선 단계", "전환 후"],
      ["거래", "가격은 초기 공식을 따릅니다.", "거래가 DEX로 이동합니다."],
      ["네트워크", "솔라나", "계속 솔라나"]
    ],
    'tge': [
      ["발행 전", "토큰 발행됨", "공개 거래 시작"],
      ["예시 프로젝트", "아직 발행된 토큰이 없습니다.", "토큰은 존재하지만 거래는 시작되지 않았습니다.", "공개 거래가 가능합니다."]
    ],
    'utility': [
      ["로고 의뢰", "보유만 하기"],
      ["무엇을 할 수 있나요?", "제공자가 받는다면 토큰으로 결제할 수 있습니다.", "토큰은 지갑에 남습니다."]
    ],
    'burn': [
      ["100개 중 5개 바이백", "되산 5개 소각"],
      ["해당 토큰 5개", "프로젝트가 보유하며 계속 쓸 수 있습니다.", "영구적으로 사용할 수 없습니다."],
      ["사용 가능한 총량", "100개", "95개"]
    ],
    'token-lock': [
      ["입금 전", "30일간 잠김", "지정일 도래"],
      ["예시의 토큰 100개", "지갑에서 사용 가능", "프로그램에 잠김", "규칙에 따라 다시 사용 가능"]
    ],
    'vesting': [
      ["시작", "한 달 후", "세 달 후"],
      ["아직 수령하지 않았다면 받을 수 있는 수량", "300개 중 0개", "300개 중 100개", "300개 중 300개"],
      ["잠겨 있는 토큰", "300개", "200개", "0개"]
    ],
    'unlock': [
      ["지정일 전", "지정일 도래"],
      ["토큰 20개", "아직 잠겨 있습니다.", "사용할 수 있습니다. 계속 보유할 수도 있습니다."]
    ],
    'staking': [
      ["예치 전", "토큰 100개 예치"],
      ["지갑에서 자유롭게 사용 가능", "100개", "0개"],
      ["예시 프로그램에 예치", "0개", "100개. 출금에는 프로그램 규칙이 적용됩니다."]
    ],
    'apy': [
      ["시작", "1년 후", "2년 후"],
      ["예시: APY 10% 고정", "토큰 100개", "토큰 110개", "토큰 121개"]
    ],
    'sol': [
      ["솔라나의 SOL", "솔라나의 프로젝트 토큰"],
      ["이 잔액으로 무엇을 내나요?", "네트워크 수수료를 낼 수 있습니다.", "일반 거래의 수수료에는 SOL이 추가로 필요합니다."]
    ],
    'usdc': [
      ["1달러 = 0.95유로", "1달러 = 0.85유로"],
      ["예시의 1 USDC", "약 0.95유로", "약 0.85유로"]
    ],
    'private-key': [
      ["키를 비밀로 보관", "키가 공유됨"],
      ["누가 거래를 승인할 수 있나요?", "키를 가진 사람입니다. 이 예에서는 나뿐입니다.", "상대방도 내 토큰을 보낼 수 있습니다."]
    ],
    'recovery-phrase': [
      ["휴대폰 분실", "지갑 복구 완료"],
      ["접근", "휴대폰에 있던 앱을 사용할 수 없습니다.", "호환 지갑에서 비밀 단어로 접근을 복구합니다."],
      ["토큰", "블록체인에 그대로 있습니다.", "지갑에서 다시 접근할 수 있습니다."]
    ],
    'signless-trading': [
      ["구매 내용 확인", "구매 전송"],
      ["앱에서", "토큰, 금액, 수수료를 확인합니다.", "구매가 네트워크로 전송됩니다. 추가 지갑 창은 열리지 않습니다."]
    ],
    'cashback': [
      ["생성자가 몫을 받음", "거래자에게 몫을 돌려줌"],
      ["수수료 분배 예시", "생성자가 0.50유로를 받습니다.", "거래자가 0.50유로를 돌려받습니다."]
    ],
    'market-cap': [
      ["토큰당 1유로", "토큰당 2유로"],
      ["토큰 1,000개가 유통될 때", "시가총액 1,000유로", "시가총액 2,000유로"]
    ],
    'mainnet': [
      ["테스트넷에서 연습", "메인넷에서 전송"],
      ["무엇이 전송되나요?", "이 예에서 금전 가치가 없는 테스트 토큰", "실제 토큰"]
    ],
    'telegram-bot': [
      ["새 회원 입장", "회원이 /help 입력"],
      ["그룹 봇 예시", "새 회원을 환영합니다.", "저장된 도움말 링크를 보여줍니다."]
    ],
    'ticker': [
      ["ZDX만 검색", "네트워크와 토큰 주소 확인"],
      ["예시", "기호가 같은 결과 2개", "맞는 네트워크의 주소로 토큰을 식별할 수 있습니다."]
    ],
    'liquidity': [
      ["작은 풀 선택", "더 큰 풀 선택"],
      ["같은 교환 규모와 시작 가격", "가격 변동이 더 큽니다.", "가격 변동이 더 작습니다."]
    ],
    'trading-volume': [
      ["100유로 거래 한 건", "50유로 거래 추가"],
      ["현재까지 거래액", "100유로", "150유로"],
      ["예시 수수료율 1%의 총 수수료", "1유로", "1.50유로"]
    ],
    'crypto-bridge': [
      ["자금을 A에 두기","브리지로 B에 옮기기"],
      ["예시: 네트워크 B의 앱","앱은 A에 있는 자금을 사용할 수 없습니다.","확인 후 앱은 B에서 자금을 사용할 수 있습니다."]
    ],
    'eth': [
      ["Base 잔액 보기","Ethereum 잔액 보기"],
      ["가상의 ETH 잔액","Base에 0.02 ETH","Ethereum에 0.01 ETH"]
    ],
    'base-network': [
      ["Base에서 보내기","Ethereum에서 보내기"],
      ["예시: Base와 Ethereum 사이의 브리지","보낼 자금이 처음에 Base에 있어야 합니다. Ethereum에서 받습니다.","보낼 자금이 처음에 Ethereum에 있어야 합니다. Base에서 받습니다."]
    ],
    'receive-estimate': [
      ["첫 미리보기","새로 고친 미리보기"],
      ["가상의 예상 수령액","0.0098 ETH를 받을 것으로 예상됩니다.","0.0097 ETH를 받을 것으로 예상됩니다."]
    ],
    'minimum-received': [
      ["0.0097 ETH 받기","0.0095 ETH 받기"],
      ["최소 수령액이 0.0096 ETH인 예시","표시된 최소 금액보다 높습니다.","표시된 최소 금액보다 낮습니다."]
    ],
    'estimated-fees': [
      ["브리지 경로 A","브리지 경로 B"],
      ["가상의 예상 수수료","예상 비용은 0.05유로입니다.","예상 비용은 0.12유로입니다."]
    ],
    'bridge-history': [
      ["먼저 보낸 전송 열기","나중에 보낸 전송 열기"],
      ["가상의 기록 항목","17:00 · Base → Ethereum","17:05 · Ethereum → Base"]
    ],
    'bridge-delivered': [
      ["아직 진행 중","도착 완료로 표시"],
      ["예시: Ethereum으로 전송","기록에서 아직 도착이 확인되지 않았습니다.","브리지가 도착을 보고했습니다. Ethereum 잔액을 확인하세요."]
    ],
    'token-trade': [
      ["자산 A 보유하기","A를 B로 교환하기"],
      ["브리지 전송 후 가상 예시","지갑에는 받는 네트워크의 자산 A가 그대로 남습니다.","거래 후에는 해당 네트워크의 지갑에 구매한 자산 B가 들어옵니다."]
    ],
    'bridge-networks': [
      ["Base → Ethereum","Ethereum → Base"],
      ["어느 네트워크가 자금을 받나요?","Ethereum에서 받습니다.","Base에서 받습니다."]
    ],
    'bridge-quote': [
      ["0.01 ETH 미리보기","0.02 ETH 미리보기"],
      ["같은 경로의 가상 견적","예상 수령액은 0.0098 ETH입니다.","예상 수령액은 0.0197 ETH입니다."]
    ],
    'beta-version': [
      ["베타 버전 사용해 보기","공개 버전 열기"],
      ["가상의 앱 테스트","새 화면을 시험하고 오류를 알릴 수 있습니다.","현재 모두에게 공개된 버전이 표시됩니다."]
    ],
    'software-audit': [
      ["결제 코드 점검","로그인 코드 점검"],
      ["가상의 감사","팀이 결제 코드에서 문제를 찾습니다.","팀이 로그인 코드에서 문제를 찾습니다."]
    ],
    'audit-report': [
      ["발견 사항 읽기","재점검 결과 읽기"],
      ["가상의 감사 보고서","점검자가 권한 확인 과정에서 문제를 기록했습니다.","점검자가 수정 사항을 시험하고 문제를 해결됨으로 표시했습니다."]
    ],
    'audit-scope': [
      ["토큰 코드 선택","브리지 선택"],
      ["File 047 보고서의 감사 범위","Hacken은 토큰 코드를 검사했습니다.","브리지는 이 보고서의 범위에 들어가지 않습니다."]
    ],
    'escape-token': [
      ["$ESC 찾아보기","ETH 찾아보기"],
      ["두 기호 비교","$ESC는 ESCAPE 토큰을 뜻합니다.","ETH는 Ethereum의 기본 통화인 이더를 뜻합니다."]
    ]
  }
};

termExampleTranslations["en"]["code-version"] = [["Same version", "Different version"], ["Code version", "Version 2 in use and reviewed", "Version 3 in use, version 2 reviewed"]];
termExampleTranslations["en"]["audit-finding"] = [["Open", "Fixed"], ["Audit finding", "The report still lists the issue as open.", "The report records a fix for this issue."]];
termExampleTranslations["de"]["code-version"] = [["Gleiche Version", "Andere Version"], ["Codeversion", "Version 2 läuft und wurde geprüft.", "Version 3 läuft, geprüft wurde Version 2."]];
termExampleTranslations["de"]["audit-finding"] = [["Offen", "Behoben"], ["Audit-Feststellung", "Im Bericht ist der Punkt weiterhin offen.", "Der Bericht hält eine Korrektur für diesen Punkt fest."]];
termExampleTranslations["es"]["code-version"] = [["Misma versión", "Otra versión"], ["Versión del código", "Se usa y se revisó la versión 2.", "Se usa la versión 3 y se revisó la 2."]];
termExampleTranslations["es"]["audit-finding"] = [["Abierto", "Corregido"], ["Hallazgo de auditoría", "El punto sigue abierto en el informe.", "El informe registra una corrección."]];
termExampleTranslations["fr"]["code-version"] = [["Même version", "Version différente"], ["Version du code", "La version 2 est utilisée et a été examinée.", "La version 3 est utilisée, mais la 2 a été examinée."]];
termExampleTranslations["fr"]["audit-finding"] = [["Ouvert", "Corrigé"], ["Constat d’audit", "Le point reste ouvert dans le rapport.", "Le rapport consigne une correction."]];
termExampleTranslations["pt"]["code-version"] = [["Mesma versão", "Versão diferente"], ["Versão do código", "A versão 2 está em uso e foi analisada.", "A versão 3 está em uso, mas a 2 foi analisada."]];
termExampleTranslations["pt"]["audit-finding"] = [["Em aberto", "Corrigido"], ["Achado de auditoria", "O item ainda está em aberto no relatório.", "O relatório registra uma correção."]];
termExampleTranslations["tr"]["code-version"] = [["Aynı sürüm", "Farklı sürüm"], ["Kod sürümü", "Sürüm 2 kullanılıyor ve incelendi.", "Sürüm 3 kullanılıyor, sürüm 2 incelendi."]];
termExampleTranslations["tr"]["audit-finding"] = [["Açık", "Düzeltildi"], ["Denetim bulgusu", "Raporda sorun hâlâ açık.", "Raporda bir düzeltme kaydedildi."]];
termExampleTranslations["ru"]["code-version"] = [["Та же версия", "Другая версия"], ["Версия кода", "Версия 2 используется и проверена.", "Используется версия 3, а проверена версия 2."]];
termExampleTranslations["ru"]["audit-finding"] = [["Открыто", "Исправлено"], ["Замечание аудита", "В отчёте замечание остаётся открытым.", "В отчёте указано исправление."]];
termExampleTranslations["zh-CN"]["code-version"] = [["同一版本", "不同版本"], ["代码版本", "使用并审查了版本 2。", "正在使用版本 3，审查的是版本 2。"]];
termExampleTranslations["zh-CN"]["audit-finding"] = [["待处理", "已修复"], ["审计发现", "报告中该问题仍待处理。", "报告记录了该问题的修复。"]];
termExampleTranslations["ja"]["code-version"] = [["同じ版", "異なる版"], ["コードのバージョン", "使用中で監査済みなのはバージョン2です。", "使用中はバージョン3で、監査対象はバージョン2です。"]];
termExampleTranslations["ja"]["audit-finding"] = [["未解決", "修正済み"], ["監査の指摘事項", "報告書では未解決です。", "報告書に修正が記録されています。"]];
termExampleTranslations["ko"]["code-version"] = [["같은 버전", "다른 버전"], ["코드 버전", "버전 2를 사용하고 검토했습니다.", "사용 중인 것은 버전 3이고 검토한 것은 버전 2입니다."]];
termExampleTranslations["ko"]["audit-finding"] = [["미해결", "수정 완료"], ["감사 지적 사항", "보고서에 아직 미해결로 표시됩니다.", "보고서에 수정이 기록되어 있습니다."]];

termExampleTranslations["en"]["token-total-supply"] = [["Create 20 units", "Send 20 existing units"], ["Fictional example", "The total rises from 100 to 120 units.", "The total stays at 100 units."]];
termExampleTranslations["de"]["token-total-supply"] = [["20 Einheiten erzeugen", "20 vorhandene Einheiten senden"], ["Fiktives Beispiel", "Die Gesamtmenge steigt von 100 auf 120 Einheiten.", "Die Gesamtmenge bleibt bei 100 Einheiten."]];
termExampleTranslations["es"]["token-total-supply"] = [["Crear 20 unidades", "Enviar 20 unidades existentes"], ["Ejemplo ficticio", "El total aumenta de 100 a 120 unidades.", "El total sigue siendo de 100 unidades."]];
termExampleTranslations["fr"]["token-total-supply"] = [["Créer 20 unités", "Envoyer 20 unités existantes"], ["Exemple fictif", "Le total passe de 100 à 120 unités.", "Le total reste de 100 unités."]];
termExampleTranslations["pt"]["token-total-supply"] = [["Criar 20 unidades", "Enviar 20 unidades existentes"], ["Exemplo fictício", "O total sobe de 100 para 120 unidades.", "O total continua em 100 unidades."]];
termExampleTranslations["tr"]["token-total-supply"] = [["20 birim üret", "Mevcut 20 birimi gönder"], ["Kurgusal örnek", "Toplam 100 birimden 120 birime çıkar.", "Toplam 100 birim olarak kalır."]];
termExampleTranslations["ru"]["token-total-supply"] = [["Выпустить 20 единиц", "Отправить 20 существующих единиц"], ["Вымышленный пример", "Общее количество растёт со 100 до 120 единиц.", "Общее количество остаётся равным 100 единицам."]];
termExampleTranslations["zh-CN"]["token-total-supply"] = [["创建 20 个单位", "发送已有的 20 个单位"], ["虚构示例", "总量从 100 个单位增加到 120 个单位。", "总量仍为 100 个单位。"]];
termExampleTranslations["ja"]["token-total-supply"] = [["20単位を新たに発行", "既存の20単位を送る"], ["架空の例", "総供給量は100単位から120単位に増えます。", "総供給量は100単位のままです。"]];
termExampleTranslations["ko"]["token-total-supply"] = [["20개 새로 발행", "기존 토큰 20개 보내기"], ["가상의 예시", "총공급량이 100개에서 120개로 늘어납니다.", "총공급량이 100개로 유지됩니다."]];
termExampleTranslations["en"]["admin-permissions"] = [["Use the admin account", "Use a regular account"], ["Fictional example", "The program accepts the change to its setting.", "The program rejects the change. The setting stays as it was."]];
termExampleTranslations["de"]["admin-permissions"] = [["Verwaltungskonto verwenden", "Normales Konto verwenden"], ["Fiktives Beispiel", "Das Programm übernimmt die geänderte Einstellung.", "Das Programm lehnt die Änderung ab. Die Einstellung bleibt gleich."]];
termExampleTranslations["es"]["admin-permissions"] = [["Usar la cuenta administradora", "Usar una cuenta normal"], ["Ejemplo ficticio", "El programa acepta el cambio de ajuste.", "El programa rechaza el cambio. El ajuste queda igual."]];
termExampleTranslations["fr"]["admin-permissions"] = [["Utiliser le compte administrateur", "Utiliser un compte ordinaire"], ["Exemple fictif", "Le programme accepte le nouveau réglage.", "Le programme refuse la modification. Le réglage reste le même."]];
termExampleTranslations["pt"]["admin-permissions"] = [["Usar a conta administradora", "Usar uma conta comum"], ["Exemplo fictício", "O programa aceita a nova configuração.", "O programa recusa a mudança. A configuração continua igual."]];
termExampleTranslations["tr"]["admin-permissions"] = [["Yönetici hesabını kullan", "Normal hesabı kullan"], ["Kurgusal örnek", "Program ayar değişikliğini kabul eder.", "Program değişikliği reddeder. Ayar aynı kalır."]];
termExampleTranslations["ru"]["admin-permissions"] = [["Выбрать аккаунт администратора", "Выбрать обычный аккаунт"], ["Вымышленный пример", "Программа принимает новую настройку.", "Программа отклоняет изменение. Настройка остаётся прежней."]];
termExampleTranslations["zh-CN"]["admin-permissions"] = [["使用管理员账户", "使用普通账户"], ["虚构示例", "程序接受设置更改。", "程序拒绝更改，设置保持原样。"]];
termExampleTranslations["ja"]["admin-permissions"] = [["管理者アカウントを使う", "一般アカウントを使う"], ["架空の例", "プログラムは設定変更を受け付けます。", "プログラムは変更を拒否し、設定はそのままです。"]];
termExampleTranslations["ko"]["admin-permissions"] = [["관리자 계정 사용", "일반 계정 사용"], ["가상의 예시", "프로그램이 설정 변경을 적용합니다.", "프로그램이 변경을 거부합니다. 설정은 그대로입니다."]];
termExampleTranslations["en"]["token-transfer-pause"] = [["Send while paused", "Send after resuming"], ["Fictional example", "The program rejects the transfer. The balance stays the same.", "The transfer goes through and the recipient gets the tokens."]];
termExampleTranslations["de"]["token-transfer-pause"] = [["Während der Pause senden", "Nach der Freigabe senden"], ["Fiktives Beispiel", "Das Programm lehnt die Übertragung ab. Das Guthaben bleibt gleich.", "Die Übertragung klappt. Die empfangende Person erhält die Token."]];
termExampleTranslations["es"]["token-transfer-pause"] = [["Enviar durante la pausa", "Enviar tras la reanudación"], ["Ejemplo ficticio", "El programa rechaza la transferencia. El saldo no cambia.", "La transferencia se realiza y el destinatario recibe los tokens."]];
termExampleTranslations["fr"]["token-transfer-pause"] = [["Envoyer pendant la pause", "Envoyer après la reprise"], ["Exemple fictif", "Le programme refuse le transfert. Le solde reste inchangé.", "Le transfert aboutit et la personne destinataire reçoit les jetons."]];
termExampleTranslations["pt"]["token-transfer-pause"] = [["Enviar durante a pausa", "Enviar após a retomada"], ["Exemplo fictício", "O programa recusa a transferência. O saldo continua igual.", "A transferência é concluída e o destinatário recebe os tokens."]];
termExampleTranslations["tr"]["token-transfer-pause"] = [["Duraklatma sırasında gönder", "Yeniden açıldıktan sonra gönder"], ["Kurgusal örnek", "Program transferi reddeder. Bakiye değişmez.", "Transfer gerçekleşir ve alıcı tokenleri alır."]];
termExampleTranslations["ru"]["token-transfer-pause"] = [["Отправить во время паузы", "Отправить после возобновления"], ["Вымышленный пример", "Программа отклоняет перевод. Баланс не меняется.", "Перевод проходит, и получатель получает токены."]];
termExampleTranslations["zh-CN"]["token-transfer-pause"] = [["在暂停期间发送", "恢复后发送"], ["虚构示例", "程序拒绝转账，余额保持不变。", "转账成功，收款方收到代币。"]];
termExampleTranslations["ja"]["token-transfer-pause"] = [["停止中に送る", "再開後に送る"], ["架空の例", "プログラムは送金を拒否します。残高は変わりません。", "送金が成立し、受取人にトークンが届きます。"]];
termExampleTranslations["ko"]["token-transfer-pause"] = [["중지 중에 보내기", "재개 후에 보내기"], ["가상의 예시", "프로그램이 전송을 거부합니다. 잔액은 그대로입니다.", "전송이 완료되고 받는 사람이 토큰을 받습니다."]];

termExampleTranslations["en"]["usd-equivalent"] = [["1 SOL is worth US$40", "1 SOL is worth US$55"], ["Fictional example with 2 SOL", "2 SOL are worth US$80.", "2 SOL are worth US$110."]];
termExampleTranslations["de"]["usd-equivalent"] = [["1 SOL ist 40 US-Dollar wert", "1 SOL ist 55 US-Dollar wert"], ["Fiktives Beispiel mit 2 SOL", "2 SOL sind 80 US-Dollar wert.", "2 SOL sind 110 US-Dollar wert."]];
termExampleTranslations["es"]["usd-equivalent"] = [["1 SOL vale 40 USD", "1 SOL vale 55 USD"], ["Ejemplo ficticio con 2 SOL", "2 SOL valen 80 USD.", "2 SOL valen 110 USD."]];
termExampleTranslations["fr"]["usd-equivalent"] = [["1 SOL vaut 40 USD", "1 SOL vaut 55 USD"], ["Exemple fictif avec 2 SOL", "2 SOL valent 80 USD.", "2 SOL valent 110 USD."]];
termExampleTranslations["pt"]["usd-equivalent"] = [["1 SOL vale 40 USD", "1 SOL vale 55 USD"], ["Exemplo fictício com 2 SOL", "2 SOL valem 80 USD.", "2 SOL valem 110 USD."]];
termExampleTranslations["tr"]["usd-equivalent"] = [["1 SOL 40 ABD doları", "1 SOL 55 ABD doları"], ["2 SOL ile kurgusal örnek", "2 SOL, 80 ABD doları eder.", "2 SOL, 110 ABD doları eder."]];
termExampleTranslations["ru"]["usd-equivalent"] = [["1 SOL стоит 40 долларов США", "1 SOL стоит 55 долларов США"], ["Вымышленный пример с 2 SOL", "2 SOL стоят 80 долларов США.", "2 SOL стоят 110 долларов США."]];
termExampleTranslations["zh-CN"]["usd-equivalent"] = [["1 SOL 值 40 美元", "1 SOL 值 55 美元"], ["以 2 SOL 为例（虚构）", "2 SOL 值 80 美元。", "2 SOL 值 110 美元。"]];
termExampleTranslations["ja"]["usd-equivalent"] = [["1 SOL が40米ドル", "1 SOL が55米ドル"], ["2 SOL を使った架空の例", "2 SOL は80米ドルです。", "2 SOL は110米ドルです。"]];
termExampleTranslations["ko"]["usd-equivalent"] = [["1 SOL은 40달러", "1 SOL은 55달러"], ["2 SOL을 사용한 가상의 예", "2 SOL은 80달러입니다.", "2 SOL은 110달러입니다."]];

termExampleTranslations["en"]["presale-goal"] = [["Add a payment of 50", "Add a payment of 100"], ["Fictional goal: 500 units of currency", "50 of 500 raised. 450 still to go.", "100 of 500 raised. 400 still to go."]];
termExampleTranslations["de"]["presale-goal"] = [["Zahlung über 50 hinzufügen", "Zahlung über 100 hinzufügen"], ["Fiktives Ziel: 500 Geldeinheiten", "50 von 500 erreicht. Es fehlen 450.", "100 von 500 erreicht. Es fehlen 400."]];
termExampleTranslations["es"]["presale-goal"] = [["Añadir un pago de 50", "Añadir un pago de 100"], ["Objetivo ficticio: 500 unidades monetarias", "Se han reunido 50 de 500. Faltan 450.", "Se han reunido 100 de 500. Faltan 400."]];
termExampleTranslations["fr"]["presale-goal"] = [["Ajouter un paiement de 50", "Ajouter un paiement de 100"], ["Objectif fictif : 500 unités monétaires", "50 sur 500 collectées. Il en reste 450.", "100 sur 500 collectées. Il en reste 400."]];
termExampleTranslations["pt"]["presale-goal"] = [["Adicionar um pagamento de 50", "Adicionar um pagamento de 100"], ["Meta fictícia: 500 unidades monetárias", "50 de 500 arrecadados. Faltam 450.", "100 de 500 arrecadados. Faltam 400."]];
termExampleTranslations["tr"]["presale-goal"] = [["50 tutarında ödeme ekle", "100 tutarında ödeme ekle"], ["Kurgusal hedef: 500 para birimi", "500 hedefinin 50’si toplandı. 450 kaldı.", "500 hedefinin 100’ü toplandı. 400 kaldı."]];
termExampleTranslations["ru"]["presale-goal"] = [["Добавить платёж на 50", "Добавить платёж на 100"], ["Вымышленная цель: 500 денежных единиц", "Собрано 50 из 500. Осталось 450.", "Собрано 100 из 500. Осталось 400."]];
termExampleTranslations["zh-CN"]["presale-goal"] = [["计入一笔 50 的付款", "计入一笔 100 的付款"], ["虚构目标：500 个货币单位", "已筹 50，目标是 500，还差 450。", "已筹 100，目标是 500，还差 400。"]];
termExampleTranslations["ja"]["presale-goal"] = [["50の支払いを加える", "100の支払いを加える"], ["架空の目標：500通貨単位", "目標500のうち50を調達しました。残りは450です。", "目標500のうち100を調達しました。残りは400です。"]];
termExampleTranslations["ko"]["presale-goal"] = [["50 결제 추가", "100 결제 추가"], ["가상의 목표: 500화폐 단위", "500 중 50을 모았습니다. 450이 남았습니다.", "500 중 100을 모았습니다. 400이 남았습니다."]];
