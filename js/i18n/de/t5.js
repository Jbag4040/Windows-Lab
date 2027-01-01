/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Chapter t5, de. The fields are explained at fill() in js/i18n.js.
export default {
 "r-packets": {
  "title": "Wie ein Brief seinen Weg findet",
  "body": "Jedes Gespräch zwischen zwei Computern wird in kleine Stücke zerschnitten, die **Pakete**. Jedes Paket trägt die Adresse des Absenders und die des Empfängers, und das ist fast alles, was es weiß. Es hat keine Karte. Dein Computer schickt es los, und an jeder Kreuzung schaut jemand auf das Ziel und zeigt: da lang.\n\nDamit das klappt, braucht ein Computer genau vier Angaben, und du kannst sie in einem Atemzug sagen: **Wer bin ich, wer ist in der Nähe, wo ist der Ausgang, wen frage ich nach Namen.** Technisch gesprochen:\n\n- die **IP-Adresse**, zum Beispiel `10.20.10.14`: wer ich bin\n- die **Subnetzmaske**, zum Beispiel `255.255.255.0`: welche Adressen meine Nachbarn sind\n- das **Standardgateway**, zum Beispiel `10.20.10.1`: der Router, dem ich alles gebe, was nicht für einen Nachbarn ist\n- die **DNS-Server**, zum Beispiel `10.20.0.10`: wen ich frage, wenn ich einen Namen kenne und eine Nummer brauche\n\nFast jedes Netzwerkproblem eines einzelnen Computers ist eine dieser vier Angaben, die fehlt oder falsch ist. Das ist eine wunderbare Nachricht, denn vier ist eine kleine Zahl. Bevor du den Switch, den Anbieter, den Mond oder den neuen Kollegen verdächtigst, sieh dir diese vier Werte an. Es kostet einen Befehl.\n\nHarborpine hilft dir, das Muster zu behalten. Die zweite Zahl ist der Ort: 20 ist die Zentrale, 22 das Lager. Die dritte ist der Zweck: 0 für Server, 10 für Menschen. Die `.1` am Ende ist immer der Router. Nimm dir einen Moment und sag es laut: `10.22.10.1` ist die Ausgangstür des Lagers. Du hast gerade eine Adresse so gelesen, wie es Netzwerktechniker tun."
 },
 "t5-address": {
  "title": "Vier Werte",
  "body": "`ipconfig` zeigt Adresse, Maske und Gateway jedes Netzwerkadapters. `ipconfig /all` fügt die DNS-Server hinzu, die MAC-Adresse (die Seriennummer der Netzwerkkarte) und ob die Werte von DHCP kamen. Das ist der erste Befehl fast jeder Netzwerkdiagnose, in jeder Windows-Version seit dem letzten Jahrhundert.\n\nPowerShell hat `Get-NetIPConfiguration`, kurz `gip`, das dieselben vier Werte ohne den Lärm zeigt, und `Get-NetIPAddress` für Skripte. Zwei Warnzeichen solltest du auf einen Blick erkennen. Eine Adresse, die mit `169.254` beginnt, bedeutet „Ich habe um eine Adresse gebeten, und niemand hat geantwortet“. Und ein leeres Gateway bedeutet, dass dieser Computer mit seinen Nachbarn sprechen kann und mit sonst niemandem.",
  "task": "Zeige die vollständige Konfiguration mit `ipconfig /all` und die kurze Fassung mit `Get-NetIPConfiguration`. Schreibe dann dein Standardgateway in `C:\\Logs\\gateway.txt`.",
  "key": "Wer bin ich, wer ist in der Nähe, wo ist der Ausgang, wen frage ich.",
  "linux": "`ip a`, `ip route` und `cat /etc/resolv.conf` in einem Befehl.",
  "anatomy": [
   "zeige die Netzwerkkonfiguration",
   "mit DNS, MAC-Adresse und DHCP"
  ]
 },
 "t5-near": {
  "title": "Nachbarn und Fremde",
  "body": "Bevor dein Computer ein Paket verschickt, stellt er eine Frage: Ist das Ziel ein Nachbar oder ein Fremder? Die Subnetzmaske beantwortet sie. Mit `255.255.255.0`, auch `/24` geschrieben, müssen die ersten drei Zahlen gleich sein. `10.20.10.33` ist ein Nachbar von `10.20.10.14`. `10.20.0.30` ist keiner, also geht das Paket an das Gateway.\n\nFür Nachbarn braucht der Computer die MAC-Adresse der anderen Netzwerkkarte. Er ruft eine Frage ins lokale Netz („Wer hat 10.20.10.33?“) und merkt sich die Antwort in der **ARP-Tabelle**, die du mit `arp -a` oder `Get-NetNeighbor` siehst. Die Entscheidungen über Fremde stehen in der **Routingtabelle**: `route print` oder `Get-NetRoute`. Die Zeile `0.0.0.0/0` bedeutet „alles andere“, und ihr nächster Hop ist dein Gateway.",
  "task": "Zeige die ARP-Tabelle und finde die MAC-Adresse deines Gateways. Zeige dann die Route für `0.0.0.0/0` mit `Get-NetRoute`.",
  "key": "Bei /24 die ersten drei Zahlen gleich: Nachbar. Sonst: Gateway.",
  "linux": "`arp -a` ist `ip neigh`, und `route print` ist `ip route`."
 },
 "t5-ping": {
  "title": "Ping von innen nach außen",
  "body": "`ping` schickt eine kleine Frage und wartet auf das Echo. Es ist ein schlechter Test, wenn du ihn einmal machst, und ein ausgezeichneter, wenn du ihn **der Reihe nach** machst. Fang in der Nähe an und geh nach außen: zuerst das Gateway (`10.20.10.1`), dann ein Server im nächsten Netz (`10.20.0.10`), dann eine Adresse im Internet (`8.8.8.8`) und zuletzt ein **Name** (`example.com`). Der erste Test, der scheitert, zeigt dir, wo das Problem wohnt.\n\nLies die Fehlermeldungen, denn sie unterscheiden sich. „Request timed out“ bedeutet, dass keine Antwort zurückkam. „Destination host unreachable“ mit deiner eigenen Adresse bedeutet, dass niemand in deinem Netz diese Adresse hat. „Could not find host“ ist gar kein Ping-Problem: Der Name wurde nicht übersetzt, also sieh dir DNS an. Und Schweigen ist kein Beweis für den Tod, denn viele Firewalls verwerfen Ping mit Absicht.",
  "task": "Pinge diese vier in dieser Reihenfolge an: `10.20.10.1`, `10.20.0.10`, `8.8.8.8`, `example.com`.",
  "key": "Gateway, Server, Internet, Name. Das erste Schweigen ist die Adresse des Problems.",
  "linux": "Unter Linux läuft `ping`, bis du es anhältst, und `-c 2` setzt die Anzahl. Unter Windows hört es nach vier auf, die Anzahl ist `-n`, und `-t` läuft ewig.",
  "anatomy": [
   "bitte um ein Echo",
   "zweimal (4 ist die Vorgabe)",
   "vom Gateway"
  ]
 },
 "r-dns": {
  "title": "Das Telefonbuch, das niemand sieht",
  "body": "Niemand tippt `10.20.0.30`, um das Intranet zu öffnen. Man tippt einen Namen, und einen Moment später erscheint eine Seite, und in diesem Moment ist ein kleines Wunder der Organisation geschehen. Paul Mockapetris hat es 1983 entworfen, denn bis dahin standen die Namen aller Computer des Netzes in einer einzigen Textdatei, die in Kalifornien von Hand gepflegt und von allen anderen kopiert wurde.\n\nSeine Antwort war das **Domain Name System**. Keine einzelne Stelle weiß alles. Jede Organisation antwortet für ihre eigenen Namen, und alle anderen wissen, wen sie fragen müssen. Wenn du nach `portal.harborpine.example` fragst, fragt dein Computer unsere Domänencontroller, denn das ist unser Name. Wenn du nach `example.com` fragst, geben unsere Server die Frage weiter.\n\nBevor Windows irgendjemanden fragt, schaut es an zwei Stellen auf deinem eigenen Computer nach, und genau dort verstecken sich die interessanten Fehler:\n\n- Zuerst die **hosts-Datei**, eine kleine Textdatei, die jeden Server schlägt. Sie ist die letzte Nachfahrin jener Liste aus Kalifornien. Ein vergessener Eintrag darin sorgt dafür, dass sich genau ein Computer in der Firma seltsam benimmt.\n- Dann der **DNS-Cache**, in dem Windows frische Antworten so lange aufbewahrt, wie der Eintrag es erlaubt (time to live). Wenn ein Server eine neue Adresse bekommt, wissen es manche Computer sofort, und andere glauben noch eine Stunde an die alte.\n- Erst dann die **DNS-Server** aus der Netzwerkkonfiguration, der Reihe nach.\n\nNun eine Einzelheit, die Anfänger von Profis trennt: `ping` benutzt alle drei Stellen. **`nslookup` überspringt die ersten beiden** und fragt den Server direkt. Wenn `nslookup` die richtige Antwort gibt und `ping` an die falsche Adresse geht, ist der Server unschuldig. Die Lüge sitzt auf deinem eigenen Computer.\n\nUnter Administratoren gibt es ein altes Haiku darüber, dass es nicht DNS ist, dass es unmöglich DNS sein kann, und dann war es DNS. Wir geben es hier nicht ganz wieder. Du wirst es eines Tages selbst schreiben, nachts."
 },
 "t5-dns": {
  "title": "Frag nach einem Namen",
  "body": "`nslookup portal.harborpine.example` fragt deinen DNS-Server und gibt zweierlei aus: welcher Server geantwortet hat und die Antwort. Mit einem zweiten Argument fragst du einen anderen Server: `nslookup WEB01 10.20.0.11`. Wenn zwei Server verschiedene Antworten geben, hast du dein Problem gefunden, ohne etwas anzufassen.\n\n`Resolve-DnsName` ist die Fassung für PowerShell, und sie zeigt den Typ jedes Eintrags. Ein **A**-Eintrag übersetzt einen Namen in eine IPv4-Adresse. Ein **CNAME** sagt, dass dieser Name ein anderer Name für etwas ist: Unser Portal ist in Wirklichkeit `WEB01`. **MX** nennt den Mailserver. Den Typ wählst du mit `-Type`, den Server mit `-Server`.",
  "task": "Schlage `portal.harborpine.example` mit `nslookup` nach. Schlage es noch einmal mit `Resolve-DnsName` nach, aber frage den zweiten Server, `10.20.0.11`. Finde dann den Mailserver von `harborpine.example` (Typ `MX`).",
  "key": "Schau immer, wer geantwortet hat, nicht nur, was die Antwort war.",
  "linux": "`nslookup` ist dasselbe Werkzeug. `Resolve-DnsName` ist `dig` mit Objekten.",
  "anatomy": [
   "übersetze",
   "diesen Namen",
   "und frage diesen Server, nicht den üblichen"
  ]
 },
 "t5-cache": {
  "title": "Wenn sich dein Computer an früher erinnert",
  "body": "Letzte Nacht hat der Dateiserver eine neue Adresse bekommen. DNS wurde geändert, und alle arbeiten wieder, nur du nicht. Das ist der DNS-Cache: Dein Computer hat gestern gefragt, die Antwort aufgeschrieben und glaubt sie immer noch.\n\n`ipconfig /displaydns` oder `Get-DnsClientCache` zeigt, woran er sich erinnert, und `ipconfig /flushdns` oder `Clear-DnsClientCache` lässt ihn vergessen. Vergleiche die beiden Weltsichten: `ping files` benutzt das Gedächtnis, `nslookup files` fragt den Server. Wenn sie sich widersprechen, leere den Cache. Wenn sie sich danach **immer noch** widersprechen, öffne die hosts-Datei, `C:\\Windows\\System32\\drivers\\etc\\hosts`, denn sie gewinnt gegen alles.",
  "task": "Pinge `files` an und sieh dir die Adresse an. Vergleiche sie mit `nslookup files`. Zeige den Cache, leere ihn, und pinge noch einmal, bis der richtige Server antwortet.",
  "key": "ping fragt dein Gedächtnis, nslookup fragt den Server. Wenn sie sich widersprechen, leere den Cache.",
  "linux": "Mit systemd `resolvectl flush-caches`. Die hosts-Datei ist `/etc/hosts`, mit derselben Macht und denselben vergessenen Einträgen."
 },
 "t5-trace": {
  "title": "Folge dem Weg",
  "body": "`tracert` zeigt jeden Router zwischen dir und dem Ziel, eine Zeile pro Hop, mit drei gemessenen Zeiten. Mit `-d` überspringst du die Namensabfragen, und es geht viel schneller. Der Trick dahinter ist reizend: Es schickt Pakete, die nur einen Hop lang leben dürfen, dann zwei, dann drei, und jeder Router, der eines wegwirft, stellt sich vor.\n\nZwei Dinge solltest du beim Lesen wissen. Sterne in der Mitte sind harmlos, solange spätere Zeilen antworten, denn manche Router antworten einfach nicht. Sterne **von einer Zeile bis zum Ende** bedeuten, dass der Weg dort aufhört. Und ein plötzlicher Sprung in den Zeiten, der bis zum Ende hoch bleibt, zeigt dir, wo die weite Strecke liegt. `pathping` braucht ein paar Minuten und misst den Verlust an jedem Hop. Aus PowerShell gibt dir `Test-NetConnection NAME -TraceRoute` die Liste der Hops.",
  "task": "Verfolge den Weg zum Lagercomputer `BR2-WS07` ohne Namensabfragen, und zähle die Hops. Verfolge dann den Weg zu `8.8.8.8`.",
  "key": "Sterne in der Mitte sind schüchterne Router. Sterne bis zum Ende sind dein Problem.",
  "linux": "`tracert` ist `traceroute`, und `pathping` ist nah an `mtr`."
 },
 "t5-port": {
  "title": "Der Server antwortet, aber die Tür ist zu",
  "body": "`ping` sagt dir, dass ein Rechner lebt. Es sagt dir nicht, ob der Webserver darauf funktioniert. Dienste warten hinter nummerierten Türen, den **Ports**: 443 für sichere Webseiten, 445 für Dateifreigaben, 3389 für Remote Desktop, 53 für DNS, 5985 für PowerShell-Remoting. `Test-NetConnection WEB01 -Port 443` klopft an eine Tür und meldet `TcpTestSucceeded`.\n\nDieser eine Befehl ist mehr wert als jeder andere in diesem Kapitel, denn er teilt jedes Problem in zwei Hälften. Antwortet der Port, ist das Netzwerk in Ordnung, und das Problem liegt in der Anwendung oder bei den Berechtigungen. Antwortet er nicht, liegt das Problem auf dem Weg, in der Firewall, oder der Dienst läuft nicht. Dann könnt ihr aufhören zu streiten, wessen Schuld es ist, und in die richtige Hälfte gehen.",
  "task": "Teste Port 443 auf `WEB01` und Port 445 auf `FS01`. Teste dann Port 3389 (Remote Desktop) auf `WEB01`, was scheitern sollte.",
  "key": "Port offen: Sieh dir die Anwendung an. Port zu: Sieh dir den Weg an.",
  "linux": "Das ist `nc -zv web01 443`.",
  "anatomy": [
   "versuche zu erreichen",
   "diesen Rechner",
   "an der Tür für sichere Webseiten"
  ]
 },
 "t5-listen": {
  "title": "Wer lauscht auf diesem Rechner?",
  "body": "Nun der umgekehrte Blick: Welche Türen hat **dieser** Computer geöffnet, und wer steht dahinter? `netstat -ano` listet alle Verbindungen auf, mit Adressen als Zahlen und der Prozess-ID in der letzten Spalte. Die Zeilen mit `LISTENING` sind offene Türen. `Get-NetTCPConnection -State Listen` gibt dir dasselbe als Objekte.\n\nDie Zahl am Ende ist die Brücke zum vorigen Kapitel. Nimm die Prozess-ID und frage `Get-Process -Id 6888 | Select-Object Name, Path`. Der **Pfad** ist das Interessante. Programme aus `C:\\Windows\\System32` und `C:\\Program Files` sind normal. Ein Programm, das aus einem Temp-Ordner heraus auf Verbindungen lauscht, ist nicht normal, und es verdient eine Kollegin aus der Sicherheit, bevor du etwas löschst.",
  "task": "Liste die lauschenden Ports auf. Einer davon, 4444, gehört nicht zu Windows. Finde seinen Prozess, und speichere den **Pfad** des Programms in `C:\\Logs\\listener.txt`. Halte es noch nicht an, denn es ist ein Beweisstück.",
  "key": "ano: alle, Nummern, Eigentümer (all, numbers, owner). Dann frag den Eigentümer, wo er wohnt.",
  "linux": "`ss -tulpn`, und die Buchstaben sind fast so leicht zu merken wie a, n, o.",
  "anatomy": [
   "Netzwerkverbindungen",
   "alle, auch offene Türen",
   "Nummern statt Namen",
   "mit dem Eigentümer, der Prozess-ID"
  ]
 },
 "t5-dhcp": {
  "title": "Niemand hat geantwortet: 169.254",
  "body": "Die meisten Computer besitzen ihre Adresse nicht, sie mieten sie. Beim Hochfahren rufen sie ins Netz, und ein **DHCP**-Server bietet eine Adresse an, eine Maske, ein Gateway und die DNS-Server, für eine begrenzte Zeit, die **Lease**. Wenn niemand antwortet, erfindet Windows eine Adresse, die mit `169.254` beginnt, und hofft. Das bedeutet: Das Kabel funktioniert, aber der DHCP-Server hat nicht geantwortet.\n\n`ipconfig /release` gibt die Adresse zurück, und `ipconfig /renew` bittet um eine neue. Gelingt das, war es ein vorübergehendes Problem, zum Beispiel ein Server, der gerade neu startete. Scheitert es wieder, such weiter: Ist dieser Port des Switches im richtigen VLAN, läuft der DHCP-Dienst, sind überhaupt noch Adressen frei? Alle drei Fälle löst du in Teil 2.",
  "task": "Sieh dir deine Adresse an. Bitte mit `ipconfig /renew` um eine neue, und bestätige mit einem Ping, dass das Gateway `10.20.10.1` antwortet.",
  "key": "169.254 ist keine Adresse. Es ist ein Hilferuf.",
  "linux": "`dhclient -r` und `dhclient`, oder `networkctl renew eth0`."
 },
 "t5-static": {
  "title": "Eine feste Adresse",
  "body": "Server, Drucker und Switches behalten jahrelang dieselbe Adresse, also trägst du sie von Hand ein. In PowerShell sind das zwei Befehle: `New-NetIPAddress` für Adresse, Maske und Gateway, und `Set-DnsClientServerAddress` für DNS. Die Maske schreibst du als Präfixlänge: `24` ist `255.255.255.0`.\n\nPrüfe zuerst, ob die Adresse frei ist. Ein Ping ohne Antwort ist ein Hinweis und kein Beweis, also frag auch den DHCP-Plan. Und denk daran, dass du an dem Ast sägst, auf dem du sitzt: Wenn du das über eine Fernverbindung machst und dich vertust, ist die Verbindung weg. Um zu DHCP zurückzukehren, führe `Set-NetIPInterface -InterfaceAlias Ethernet -Dhcp Enabled` aus und setze die DNS-Server mit `-ResetServerAddresses` zurück.",
  "task": "Dieser Computer wird eine Etikettenstation mit der festen Adresse `10.20.10.240`, Präfix 24, Gateway `10.20.10.1` und den DNS-Servern `10.20.0.10` und `10.20.0.11`. Prüfe zuerst, dass die Adresse nicht antwortet. Beweise danach, dass Namen funktionieren.",
  "key": "Adresse, Präfix, Gateway, DNS. Wieder vier Werte, diesmal von Hand.",
  "linux": "Unter Linux hält `ip addr add` nur bis zum nächsten Neustart. Die Cmdlets von Windows wirken sofort dauerhaft.",
  "anatomy": [
   "auf diesem Adapter",
   "diese Adresse",
   "mit dieser Maske",
   "und diesem Ausgang"
  ]
 },
 "t5-firewall": {
  "title": "Der Türsteher",
  "body": "Die Windows-Firewall blockiert alles, was hereinkommt, es sei denn, eine Regel erlaubt es. Es gibt drei **Profile** für drei Arten von Orten: `Domain` (das Firmennetz), `Private` (zu Hause) und `Public` (der Flughafen). `Get-NetFirewallProfile` zeigt, ob sie eingeschaltet sind. `Get-NetFirewallRule` listet die Regeln auf, und weil es Hunderte sind, solltest du filtern: `-DisplayGroup 'Remote Desktop'`.\n\n`New-NetFirewallRule` öffnet eine Tür. Sei genau: ein Name, den ein Fremder versteht, ein Protokoll, ein Port, und mit `-RemoteAddress` nur das Netz, das sie braucht. Die Firewall auszuschalten, „um etwas zu testen“, ist das falsche Werkzeug, denn der Test gelingt und sagt dir nichts, und irgendwie denkt nie jemand daran, sie wieder einzuschalten.",
  "task": "Prüfe, ob die Firewall in allen Profilen eingeschaltet ist. Erlaube dann eingehend den TCP-Port `9100`, nur von `10.20.10.0/24`, mit dem Anzeigenamen `Label service`.",
  "key": "Öffne eine Tür aus einem Grund. Reiß nie die Mauer ein.",
  "linux": "`ufw allow from 10.20.10.0/24 to any port 9100 proto tcp`.",
  "anatomy": [
   "eine Regel mit einem klaren Namen",
   "lass herein",
   "Verbindungen zu diesem Port",
   "aber nur aus dem Netz der Mitarbeiter"
  ]
 },
 "t5-subnet": {
  "title": "Wo die Nachbarschaft endet",
  "body": "Das `/24` hinter einer Adresse ist keine Verzierung. Es sagt, wie viele der 32 Bits die Straße benennen, der Rest sind die Hausnummern. Bei `/24` bleiben 8 Bits übrig: 256 Nummern. Zwei davon sind reserviert, die erste für das Netz selbst und die letzte für „alle hier“ (die **Broadcast**-Adresse). Für Geräte bleiben 254.\n\nJeder Schritt mehr halbiert die Straße. `/25` hat 128 Nummern, `/26` hat 64, `/27` hat 32, `/28` hat 16. `10.20.10.0/26` geht also von `.0` bis `.63`, die nächste beginnt bei `.64`, und ein Computer mit `10.20.10.70/26` ist für einen mit `10.20.10.14/26` ein Fremder, obwohl die Adressen nach Nachbarn aussehen. Wenn sich zwei Geräte im selben Raum nicht sehen, vergleiche zuerst diese kleine Zahl.\n\nHier ist die Rechnung für jede Größe: **2 hoch (32 minus Präfix), minus 2**. PowerShell rechnet es für dich aus: `[math]::Pow(2, 32 - 26) - 2`.",
  "task": "Harborpine will `10.20.10.0/24` in Straßen mit dem Präfix `/26` aufteilen. Erstelle `C:\\Logs\\subnet.txt` mit vier Zeilen: `Usable:` (wie viele Geräte in ein `/26` passen), `First:` und `Last:` (die erste und die letzte nutzbare Adresse der **zweiten** Straße, die bei `10.20.10.64` beginnt) und `Broadcast:` (ihre Broadcast-Adresse).",
  "key": "Ein Schritt mehr halbiert die Straße. Nutzbar: 2^(32 - Präfix) - 2.",
  "linux": "Die Mathematik ist überall dieselbe. `ipcalc 10.20.10.0/26` gibt sie aus.",
  "anatomy": [
   "alle Nummern in einem /26",
   "ohne die Netz- und die Broadcast-Adresse"
  ]
 },
 "t5-http": {
  "title": "Sprich mit einem Webserver, ohne Browser",
  "body": "Ein Browser ist höflich. Wenn etwas nicht stimmt, malt er eine freundliche Seite und versteckt das Interessante. Die Befehlszeile tut das nicht. Jede Antwort eines Webservers beginnt mit einer Zahl, und schon die erste Ziffer sagt dir, wer schuld ist.\n\n`2xx` ist Erfolg. `3xx` heißt, geh woandershin. `4xx` heißt, dass **du** einen Fehler gemacht hast: `404` die Seite gibt es nicht, `401` und `403` du darfst sie nicht sehen. `5xx` heißt, dass **der Server** ein Problem hat: `500` das Programm ist abgestürzt, `503` das Programm läuft gar nicht.\n\n`curl.exe -I URL` fragt nur nach dem Kopf der Antwort und ist auf jedem aktuellen Windows. In PowerShell gibt `Invoke-WebRequest` ein Objekt mit `StatusCode` zurück. Ein 404 behandelt es als Fehler, was ehrlich ist, und mit `-SkipHttpErrorCheck` bleibt es ruhig und gibt dir die Zahl.",
  "task": "Frage nach dem Kopf von `https://portal.harborpine.example` und von `https://portal.harborpine.example/orders`. Schreibe die beiden Statuszahlen, zuerst die gute, in `C:\\Logs\\http.txt`, eine pro Zeile.",
  "key": "4xx ist die Frage. 5xx ist der Server.",
  "linux": "Dasselbe `curl`, mit denselben Optionen. Schreibe in PowerShell `curl.exe`, damit dir kein alter Alias in die Quere kommt.",
  "anatomy": [
   "nur den Kopf der Antwort",
   "dieser Seite"
  ]
 },
 "t5-domain": {
  "title": "Wie ein Computer seine Domäne findet",
  "body": "Wenn du dich anmeldest, muss dein Computer einen Domänencontroller finden. Niemand hat ihm die Adresse gesagt. Er stellt DNS eine besondere Frage: Wer bietet hier diesen **Dienst** an? Die Antwort ist ein Eintrag vom Typ `SRV`, und er enthält die Namen aller Controller. Deshalb kann sich ein Computer mit dem falschen DNS-Server nicht anmelden, obwohl das Kabel in Ordnung ist und das Internet funktioniert.\n\n`nltest /dsgetdc:DOMAIN` zeigt, welchen Controller dein Computer gerade benutzt, und `$env:LOGONSERVER`, wer heute Morgen dein Kennwort geprüft hat. Wenn eines der beiden einen Fehler meldet, weißt du, dass das Problem irgendwo zwischen dir und der Domäne liegt und nicht im Kennwort.",
  "task": "Frage DNS nach den Domänencontrollern (dem SRV-Eintrag im Beispiel). Finde dann mit `nltest` heraus, welchen dein Computer benutzt, und schreibe seinen Namen in `C:\\Logs\\dc.txt`.",
  "key": "Kein DNS, keine Domäne. SRV-Einträge sind der Wegweiser zu den Controllern.",
  "linux": "`dig SRV _ldap._tcp...` ist dieselbe Frage, und `realm discover` stellt sie für dich.",
  "anatomy": [
   "frage DNS",
   "wer ist ein Controller für diese Domäne?",
   "eine Frage nach einem Dienst, nicht nach einer Adresse"
  ]
 },
 "r-ipv6": {
  "title": "Die Adresse mit den Doppelpunkten",
  "body": "`fe80::1c4d:8a2f:77e0:1b3c%12`. Solche Zeilen hast du in `ipconfig` schon gesehen und wahrscheinlich weggeschaut. Das ist eine IPv6-Adresse, und sie ist weniger seltsam, als sie aussieht.\n\nDie alten Adressen, IPv4, haben 32 Bits. Das ergibt etwa vier Milliarden, und 1981 klang das nach reichlich. Die letzten freien Blöcke wurden vor Jahren vergeben. Seitdem lebt das Internet von Tricks. Dein Router zu Hause hat eine Adresse und versteckt alles dahinter. Ganze Mobilfunknetze machen dasselbe mit Tausenden Kunden.\n\nIPv6 hat 128 Bits. Die Zahl der Adressen hat 39 Stellen, und einen guten Vergleich gibt es dafür nicht. Man schreibt sie als acht Gruppen aus vier hexadezimalen Ziffern, mit Doppelpunkten. Nullen am Anfang einer Gruppe darf man weglassen, und **eine** lange Reihe von Nullen darf durch `::` ersetzt werden. So wird aus `2001:0db8:0000:0000:0000:0000:0000:0010` kurz `2001:db8::10`.\n\nDrei Arten solltest du erkennen. Eine Adresse, die mit `fe80` beginnt, ist **link-local**. Jede Karte gibt sie sich selbst, und sie gilt nur am eigenen Kabel. Sie ist die wohlerzogene Verwandte von `169.254`, und hier ist das normal und kein Zeichen für ein Problem. Eine, die mit `2` oder `3` beginnt, ist öffentlich und gilt auf der ganzen Welt. Und `::1` bist du selbst, das neue `127.0.0.1`.\n\nNun das Praktische. Windows **bevorzugt** IPv6, wenn beides möglich ist. Ein Ping an den Server nebenan antwortet also vielleicht von einer Adresse mit Doppelpunkten, und das ist in Ordnung. Wenn du die alte willst, sag es: `ping -4 FS01`. Und bitte schalte IPv6 nicht ab, obwohl viele Anleitungen im Internet es als Heilmittel für alles empfehlen. Microsoft testet Windows nicht ohne, und Teile von Windows brauchen es. Wenn es Ärger macht, hat der Ärger eine Ursache, und du hast gelernt, wie man eine sucht."
 },
 "t5-sc-meeting": {
  "title": "Szenario: Kein Netz im Besprechungsraum",
  "body": "Priya kommt nach einer Woche Arbeit von zu Hause zurück. Ihr Laptop ist angeschlossen, das Lämpchen am Anschluss ist grün, und nichts geht: kein Intranet, keine E-Mail, keine Dateien. Alle anderen Laptops im Raum funktionieren.\n\n„Zu Hause hat mein Bruder etwas repariert“, sagt sie. Das ist dein erster echter Hinweis.",
  "key": "Das Netz ist in Ordnung, und ein Laptop ist es nicht? Dann hat er sein Problem von zu Hause mitgebracht.",
  "hint": "Eine Adresse, die mit 192.168.1 beginnt, gehört in eine Wohnung und nicht zu Harborpine. Jemand hat sie von Hand eingetippt.",
  "goals": [
   "Finde mit `ipconfig /all` oder `Get-NetIPConfiguration` heraus, welche der vier Werte falsch sind.",
   "Gib den Adapter an DHCP zurück, damit er eine Adresse dieses Netzes bekommt.",
   "Sorge dafür, dass er die DNS-Server der Firma benutzt.",
   "Beweise es: Erreiche `WEB01` über den Namen."
  ]
 },
 "t5-sc-hosts": {
  "title": "Szenario: Nur dieser Computer",
  "body": "Das Kundenportal funktioniert in der ganzen Firma, nur auf diesem Computer nicht. Der Browser sagt, dass die Seite nicht erreichbar ist. Ein Kollege hat ihn schon neu gestartet, den Browser neu installiert und einen neuen Computer vorgeschlagen.\n\nEin Computer, ein Name. Denk darüber nach, wer auf diesem Rechner Antworten gibt, bevor irgendein Server gefragt wird.",
  "key": "Ein Computer, ein falscher Name: Öffne die hosts-Datei.",
  "hint": "nslookup überspringt die hosts-Datei. Wenn es recht hat und ping nicht, weißt du, wo du suchen musst. Der Operator -notmatch behält die Zeilen, die nicht passen.",
  "goals": [
   "Vergleiche die Antwort des DNS-Servers mit der Adresse, die `ping` benutzt.",
   "Entferne den falschen Eintrag, und lass den Rest der Datei, wie er ist.",
   "Zeige, dass das Portal auf Port 443 antwortet."
  ]
 },
 "t5-sc-port": {
  "title": "Szenario: Bei mir geht es",
  "body": "Ein Kollege hat auf diesem Computer einen kleinen Lagerdienst gestartet. Er lauscht auf Port 8080. Wenn er hier `http://localhost:8080` öffnet, geht es. Von jedem anderen Computer im Büro aus geht es nicht.\n\n„Bei mir geht es“, sagt er, und in diesem Fall hat er ganz genau recht. Bring es für das Netz der Mitarbeiter, `10.20.10.0/24`, zum Laufen, und für niemanden sonst.",
  "key": "Lokal geht es, von außen nicht: Es ist die Firewall, bis das Gegenteil bewiesen ist.",
  "hint": "Er lauscht, und zu Hause antwortet er. Was steht zwischen diesem Rechner und den anderen?",
  "goals": [
   "Zeige, dass der Dienst lauscht und welcher Prozess es ist.",
   "Zeige, dass er lokal auf Port 8080 antwortet.",
   "Erlaube den TCP-Port 8080 eingehend nur für `10.20.10.0/24`.",
   "Lass die Firewall eingeschaltet."
  ]
 },
 "t5-sc-slow": {
  "title": "Szenario: Alles dauert vier Sekunden",
  "body": "„Es geht, aber alles ist so langsam.“ Jede neue Seite, jedes Laufwerk, jedes Programm braucht etwa vier Sekunden, und dann ist es schnell. Beim zweiten Mal ist es sofort schnell. Der Prozessor langweilt sich, die Festplatte ist leer, und eine Kopie vom Dateiserver läuft mit voller Geschwindigkeit.\n\nVier Sekunden und dann Erfolg ist ein sehr typisches Muster. Jemand wird gefragt, antwortet nicht, und dann wird jemand anderes gefragt.",
  "key": "Ein paar Sekunden, dann Erfolg: Der erste Server einer Liste antwortet nicht.",
  "hint": "Was tut jede neue Verbindung zuerst, bevor irgendetwas übertragen wird?",
  "goals": [
   "Sieh dir die DNS-Server dieses Computers an, und teste, welcher davon antwortet.",
   "Der Computer benutzt `10.20.0.10` und `10.20.0.11`, in dieser Reihenfolge.",
   "Der tote Server steht nicht mehr in der Liste.",
   "Beweise es: Schlage `portal.harborpine.example` nach."
  ]
 },
 "t5-check": {
  "title": "Wissenstest: Netzwerk",
  "q": [
   [
    "Ein Computer hat die Adresse `169.254.31.7`. Was ist passiert?",
    [
     "Er hat um eine Adresse gebeten, und kein DHCP-Server hat geantwortet",
     "Er hat eine öffentliche Adresse des Anbieters",
     "Ein anderer Computer benutzt seine Adresse",
     "DNS funktioniert nicht"
    ],
    "Windows gibt sich selbst eine Adresse aus 169.254, wenn kein DHCP-Server antwortet."
   ],
   [
    "Ping an `8.8.8.8` funktioniert, Ping an `example.com` sagt, dass der Host nicht gefunden wurde. Wo liegt das Problem?",
    [
     "In der Namensauflösung (DNS)",
     "Im Kabel",
     "Im Standardgateway",
     "Beim Anbieter"
    ],
    "Pakete erreichen das Internet, also ist der Weg in Ordnung. Nur die Übersetzung des Namens scheitert."
   ],
   [
    "`nslookup files` gibt die richtige Adresse, aber `ping files` geht an eine alte. Was tust du?",
    [
     "Den DNS-Cache leeren, dann die hosts-Datei prüfen",
     "Den DNS-Server neu starten",
     "Die Netzwerkkarte austauschen",
     "Den DNS-Eintrag ändern"
    ],
    "nslookup fragt den Server direkt. Die alte Antwort kommt von deinem eigenen Computer."
   ],
   [
    "`Test-NetConnection WEB01 -Port 443` gelingt, aber die Seite zeigt einen Fehler. Wo suchst du?",
    [
     "In der Anwendung auf dem Server",
     "In der Firewall",
     "In der Routingtabelle",
     "Im DHCP-Server"
    ],
    "Die Verbindung funktioniert, also hat das Netzwerk seine Arbeit getan. Das Problem liegt hinter der Tür."
   ],
   [
    "Dein Computer hat `10.20.10.14/24`. Welche Adresse erreicht er ohne das Gateway?",
    [
     "`10.20.10.200`",
     "`10.20.0.14`",
     "`10.22.10.14`",
     "`8.8.8.8`"
    ],
    "Bei /24 müssen die ersten drei Zahlen gleich sein."
   ],
   [
    "Was zeigt die letzte Spalte von `netstat -ano`?",
    [
     "Die ID des Prozesses, dem die Verbindung gehört",
     "Die Zahl der Pakete",
     "Die Zeit in Millisekunden",
     "Den Benutzernamen"
    ],
    "Mit dieser Zahl sagt dir `Get-Process -Id`, welches Programm es ist."
   ],
   [
    "In einem `tracert` zeigt Hop 3 drei Sterne, aber die Hops 4 bis 7 antworten. Was bedeutet das?",
    [
     "Nichts Schlimmes: Dieser Router antwortet auf solche Proben nicht",
     "Der Weg ist bei Hop 3 unterbrochen",
     "Hop 3 ist überlastet",
     "Das Ziel ist aus"
    ],
    "Wenn spätere Hops antworten, kommen die Pakete durch. Nur Sterne bis zum Ende sind ein Problem."
   ],
   [
    "Wie viele Geräte passen in ein Netz mit dem Präfix `/27`?",
    [
     "30",
     "27",
     "32",
     "254"
    ],
    "2 hoch 5 ist 32, minus die Netz- und die Broadcast-Adresse."
   ],
   [
    "Das Portal antwortet mit `503`. Wo suchst du?",
    [
     "Beim Server: Sein Programm läuft nicht",
     "Bei deiner eigenen Adresse",
     "Beim Namen im DNS",
     "Bei der Schreibweise der Seite"
    ],
    "5xx ist der Server. 503 bedeutet, dass niemand da ist, der die Arbeit macht."
   ],
   [
    "Das Internet funktioniert, aber der Computer findet keinen Domänencontroller. Was prüfst du zuerst?",
    [
     "Ob er die DNS-Server der Domäne benutzt",
     "Ob der Bildschirm angeschlossen ist",
     "Ob das Kennwort lang genug ist",
     "Ob Port 80 offen ist"
    ],
    "Die Controller werden über SRV-Einträge gefunden, und nur die internen Server haben sie."
   ],
   [
    "`ipconfig` zeigt eine IPv6-Adresse, die mit `fe80` beginnt. Was bedeutet das?",
    [
     "Es ist normal: Jede Karte gibt sich selbst eine solche Adresse",
     "Der DHCP-Server ist tot",
     "Der Computer ist mit einem fremden Netz verbunden",
     "IPv4 ist abgeschaltet"
    ],
    "Link-lokale Adressen gehören zu jeder Karte. Das ist nicht wie bei 169.254."
   ]
  ]
 }
};
