// Question catalogue. One question per line: question | correct answer | wrong | wrong | wrong
// Just add new questions as a line; the game shuffles the answers itself.
const CATEGORIES = [
{ id: "science", name: "Wissenschaft", color: "#7a3fd0", questions: `
Was legt fest, zu welchem Element ein Atom gehört?|Zahl der Protonen|Zahl der Neutronen|Zahl der Elektronenhüllen|Zahl der Quarks
Welches Edelgas ist in der Erdatmosphäre am häufigsten?|Argon|Helium|Neon|Krypton
Was besagt der zweite Hauptsatz der Thermodynamik über ein abgeschlossenes System?|Die Entropie nimmt nicht ab|Die Energie nimmt stetig zu|Die Temperatur bleibt immer gleich|Der Druck sinkt mit der Zeit
Wer stellte 1869 ein Periodensystem auf, das unbekannte Elemente vorhersagte?|Dmitri Mendelejew|Antoine Lavoisier|John Dalton|Ernest Rutherford
Welche Einheit hat die Kraft im SI-System?|Newton|Joule|Pascal|Watt
Was beschreibt die Halbwertszeit?|Die Zeit, bis die Hälfte der Kerne zerfallen ist|Die Hälfte der Lebensdauer eines Atoms|Die Zeit bis zum vollständigen Zerfall|Die Dauer einer Kernspaltung
Nach wem ist die Unschärferelation der Quantenphysik benannt?|Werner Heisenberg|Erwin Schrödinger|Niels Bohr|Max Planck
Welche Bindung entsteht, wenn sich zwei Atome Elektronenpaare teilen?|Kovalente Bindung|Ionenbindung|Metallische Bindung|Wasserstoffbrücke
Was ist ein Katalysator?|Ein Stoff, der die Aktivierungsenergie senkt|Ein Stoff, der bei der Reaktion verbraucht wird|Ein Stoff, der das Gleichgewicht verschiebt|Ein Stoff, der jede Reaktion bremst
Marie Curie erhielt Nobelpreise in welchen zwei Fächern?|Physik und Chemie|Chemie und Medizin|Physik und Medizin|Chemie und Frieden
Welche Zahl ist die kleinste Primzahl?|2|1|3|0
Um welchen Faktor ändert sich die Konzentration der H⁺-Ionen bei einem pH-Schritt von 1?|10|2|7|100
Was misst die Richterskala?|Die Magnitude eines Erdbebens|Die Zahl der Nachbeben|Die Tiefe des Erdbebenherds|Die Dauer eines Erdbebens
Welcher Effekt lässt eine vorbeifahrende Sirene erst höher, dann tiefer klingen?|Dopplereffekt|Coriolis-Effekt|Photoeffekt|Placeboeffekt
Wofür bekam Albert Einstein den Nobelpreis?|Erklärung des Photoeffekts|Spezielle Relativitätstheorie|Allgemeine Relativitätstheorie|Formel E = mc²
Was ist ein Isotop?|Gleiches Element, andere Neutronenzahl|Gleiches Element, andere Protonenzahl|Gleiche Masse, anderes Element|Ein Atom ohne Elektronen
Welches Studiendesign gilt beim Nachweis einer Medikamentenwirkung als Goldstandard?|Randomisierte kontrollierte Studie|Fallbericht|Querschnittsbefragung|Expertenmeinung
Was sagt eine Korrelation von 0,9 zwischen zwei Größen aus?|Sie hängen stark linear zusammen|Die eine verursacht die andere|Sie stimmen zu 90 % überein|Sie sind zu 90 % unabhängig
Bei welcher Temperatur liegt der absolute Nullpunkt?|−273,15 °C|−100,00 °C|−459,67 °C|−196,00 °C
Was macht einen Stoff zur Base nach Brønsted?|Er nimmt Protonen auf|Er gibt Protonen ab|Er gibt Neutronen ab|Er nimmt Neutronen auf
Welches chemische Element hat das Symbol Fe?|Eisen|Fluor|Francium|Fermium
Wie heißt der direkte Übergang vom festen in den gasförmigen Zustand?|Sublimation|Kondensation|Resublimation|Diffusion
Welche Größe misst man in Ampere?|Stromstärke|Spannung|Widerstand|Ladung
Welche Strahlung hält schon ein Blatt Papier auf?|Alphastrahlung|Betastrahlung|Gammastrahlung|Röntgenstrahlung
Wie lautet das zweite Newtonsche Gesetz?|F = m · a|E = m · c²|p = m · v|U = R · I
Welches Gas entsteht, wenn Salzsäure mit Zink reagiert?|Wasserstoff|Sauerstoff|Chlor|Kohlendioxid
Wie heißt der Wert, der eine geordnete Datenreihe in zwei gleich große Hälften teilt?|Median|Modus|Arithmetisches Mittel|Varianz
Wer entdeckte 1928 zufällig das Penicillin?|Alexander Fleming|Louis Pasteur|Robert Koch|Paul Ehrlich
Warum ist Diamant härter als Graphit?|Seine Atome sind anders angeordnet|Er enthält zusätzlich Silizium|Er hat schwerere Atome|Er enthält Metallionen
Welche Farbe des sichtbaren Lichts hat die kürzeste Wellenlänge?|Violett|Rot|Grün|Gelb` },
{ id: "technology", name: "Technik", color: "#c2410c", questions: `
Was besagt das Ohmsche Gesetz?|U = R · I|P = U · I|F = m · a|E = m · c²
Welcher Motor arbeitet mit Selbstzündung statt mit Zündkerzen?|Dieselmotor|Ottomotor|Wankelmotor|Elektromotor
Wofür steht die Abkürzung GPS?|Global Positioning System|General Positioning Satellite|Global Phone Service|Geographic Position Signal
Welches Halbleitermaterial steckt in den meisten Computerchips?|Silizium|Germanium|Galliumarsenid|Selen
Welche Netzfrequenz hat das europäische Stromnetz?|50 Hertz|60 Hertz|100 Hertz|230 Hertz
Wozu dient ein Transformator?|Er ändert die Höhe einer Wechselspannung|Er wandelt Wechselstrom in Gleichstrom|Er speichert elektrische Ladung|Er misst die Stromstärke
Was gewinnt ein Auto bei der Rekuperation zurück?|Bremsenergie|Abgaswärme|Kühlmittel|Kraftstoffdampf
Wer verbesserte im 18. Jahrhundert die Dampfmaschine entscheidend?|James Watt|George Stephenson|Nikola Tesla|Michael Faraday
Aus welchen Bestandteilen besteht Beton vor allem?|Zement, Gesteinskörnung und Wasser|Kalk, Ton und Stahl|Gips, Sand und Harz|Asche, Lehm und Wasser
Welche Legierung entsteht aus Kupfer und Zinn?|Bronze|Messing|Stahl|Amalgam
Was verhindert das ABS im Auto?|Das Blockieren der Räder beim Bremsen|Das Überhitzen des Motors|Das Durchdrehen beim Anfahren|Das Beschlagen der Scheiben
Welches Prinzip nutzt ein Glasfaserkabel?|Totalreflexion|Elektrische Leitung|Magnetische Induktion|Schallübertragung
Wie viel Watt sind ungefähr 1 PS?|735 Watt|100 Watt|1000 Watt|1500 Watt
Welches Element steckt in den Akkus der meisten Smartphones?|Lithium|Blei|Quecksilber|Zink
Was hält ein Flugzeug im Reiseflug in der Luft?|Der Auftrieb an den Flügeln|Der Schub der Triebwerke nach unten|Der Überdruck in der Kabine|Die warme Luft unter dem Rumpf
Was heißt CAD in der Konstruktion?|Computer-aided Design|Central Automatic Drive|Computer Analog Display|Controlled Assembly Device
Wie funktioniert ein Induktionsherd?|Ein Magnetfeld erhitzt den Topfboden|Heißes Gas strömt unter die Platte|Mikrowellen erhitzen das Essen|Ein Glühdraht erwärmt das Glas
Bei welcher Brücke führen schräge Seile von den Pylonen direkt zur Fahrbahn?|Schrägseilbrücke|Hängebrücke|Bogenbrücke|Fachwerkbrücke
Was bezeichnet der Wirkungsgrad?|Nutzenergie geteilt durch zugeführte Energie|Höchstleistung geteilt durch Gewicht|Drehzahl mal Drehmoment|Laufzeit bis zur vollen Leistung
Wer gilt als Erfinder des Wechselstrom-Induktionsmotors?|Nikola Tesla|Thomas Edison|Werner von Siemens|Alessandro Volta
Wie viele Takte hat der übliche Ottomotor im Auto?|Vier|Zwei|Drei|Sechs
Was wandelt eine Solarzelle in Strom um?|Licht|Wärme|Wind|Schall
Aus welchen Metallen besteht Messing?|Kupfer und Zink|Kupfer und Zinn|Eisen und Nickel|Aluminium und Kupfer
Was macht ein Gleichrichter?|Er wandelt Wechselstrom in Gleichstrom|Er wandelt Gleichstrom in Wechselstrom|Er erhöht die Netzfrequenz|Er teilt Strom auf mehrere Kabel auf
Wer baute 1886 den Motorwagen, der als erstes Auto gilt?|Carl Benz|Henry Ford|Rudolf Diesel|Ferdinand Porsche
Welches Bauteil lässt Strom nur in eine Richtung durch?|Diode|Widerstand|Kondensator|Spule
Wofür steht die Abkürzung LED?|Light Emitting Diode|Low Energy Display|Laser Electric Device|Light Energy Detector
Woher nimmt eine Wärmepumpe den größten Teil ihrer Heizenergie?|Aus der Umgebung|Aus Erdgas|Aus einer Batterie|Aus Abgasen
Wem gelang 1903 der erste gesteuerte Motorflug?|Den Brüdern Wright|Otto Lilienthal|Charles Lindbergh|Louis Blériot
Wovor schützt eine Verzinkung den Stahl?|Vor Rost|Vor Magnetismus|Vor Hitze|Vor Verformung` },
{ id: "computer", name: "Computer", color: "#0369a1", questions: `
Wofür steht die Abkürzung HTTP?|Hypertext Transfer Protocol|High Transfer Text Program|Home Tool Transfer Protocol|Hyperlink Text Test Page
Welche Dezimalzahl entspricht hexadezimal FF?|255|256|15|1515
Welche Suche halbiert in einer sortierten Liste bei jedem Schritt den Suchbereich?|Binäre Suche|Lineare Suche|Tiefensuche|Breitensuche
Was übersetzt das DNS?|Domainnamen in IP-Adressen|Passwörter in Hashwerte|Quellcode in Maschinencode|Bilder in Pixel
Nach welchem Prinzip arbeitet ein Stack?|Zuletzt hinein, zuerst heraus|Zuerst hinein, zuerst heraus|Das Größte zuerst heraus|In zufälliger Reihenfolge
Womit fragt man relationale Datenbanken ab?|SQL|HTML|CSS|XML
Welcher Informatikpionier half im Zweiten Weltkrieg, die Enigma zu knacken?|Alan Turing|Konrad Zuse|John von Neumann|Claude Shannon
Wer baute 1941 mit der Z3 einen der ersten programmgesteuerten Rechner?|Konrad Zuse|Heinz Nixdorf|Alan Turing|Charles Babbage
Wovor schützt eine Zwei-Faktor-Authentisierung vor allem?|Vor Zugriff mit gestohlenem Passwort|Vor Viren in E-Mail-Anhängen|Vor Datenverlust bei defekter Festplatte|Vor Überlastung des Servers
Was ist Git?|Eine Versionsverwaltung|Ein Betriebssystem|Eine Datenbank|Ein Webbrowser
Was unterscheidet einen Compiler von einem Interpreter?|Er übersetzt das Programm vor der Ausführung|Er führt den Code Zeile für Zeile aus|Er kommt ohne Quellcode aus|Er arbeitet nur mit Skriptsprachen
Welche Zahl folgt binär auf 111?|1000|112|1110|1001
Was macht asymmetrische Verschlüsselung aus?|Ein öffentlicher und ein privater Schlüssel|Ein gemeinsamer geheimer Schlüssel|Zwei gleiche geheime Schlüssel|Ein Schlüssel, der jede Minute wechselt
Wer gilt mit einem Programm für die Analytical Engine als erste Programmiererin?|Ada Lovelace|Grace Hopper|Margaret Hamilton|Hedy Lamarr
Welches Bildformat ist vektorbasiert?|SVG|JPEG|PNG|BMP
Wie heißt Schadsoftware, die Dateien verschlüsselt und Lösegeld fordert?|Ransomware|Spyware|Adware|Keylogger
Was beschreibt das Mooresche Gesetz?|Verdopplung der Transistoren etwa alle zwei Jahre|Verdopplung der Akkulaufzeit etwa alle zwei Jahre|Halbierung der Dateigrößen etwa alle zehn Jahre|Verdopplung der Internetnutzer in jedem Jahr
Wie lang ist eine IPv4-Adresse?|32 Bit|16 Bit|64 Bit|128 Bit
Welche Programmiersprache wurde nach einer britischen Komikertruppe benannt?|Python|Java|Ruby|Perl
Was zeichnet Open-Source-Software aus?|Ihr Quellcode ist frei einsehbar und nutzbar|Sie läuft nur mit Internetverbindung|Sie speichert keine Nutzerdaten|Sie wird von einer Behörde geprüft
Wie viele Bit hat ein Byte?|8|4|16|10
Wer entwickelte am CERN das World Wide Web?|Tim Berners-Lee|Bill Gates|Vint Cerf|Steve Jobs
Wofür steht die Abkürzung RAM?|Random Access Memory|Read And Modify|Rapid Action Module|Remote Access Machine
Welche logische Verknüpfung ist nur wahr, wenn beide Eingänge wahr sind?|AND|OR|XOR|NOR
Wie heißt der Erfinder des Linux-Kernels?|Linus Torvalds|Dennis Ritchie|Richard Stallman|Ken Thompson
Was ist Phishing?|Datenklau mit gefälschten Nachrichten|Ein Angriff durch Überlastung|Ein Verfahren zur Datenkompression|Das Raten von Passwörtern
Wie nennt man eine Funktion, die sich selbst aufruft?|Rekursiv|Iterativ|Statisch|Abstrakt
Welche Technik steckt hinter Bitcoin?|Blockchain|Cloud Gaming|Bluetooth|RAID
Welcher Port ist der Standard für HTTPS?|443|80|21|25
Was legt CSS auf einer Webseite fest?|Das Aussehen|Die Datenbank|Den Servernamen|Die Verschlüsselung` },
{ id: "art", name: "Kunst", color: "#be185d", questions: `
Welche Stilrichtung prägte Claude Monet?|Impressionismus|Expressionismus|Kubismus|Barock
Wer malte die Decke der Sixtinischen Kapelle?|Michelangelo|Raffael|Leonardo da Vinci|Sandro Botticelli
Welche Stilrichtung bereitete Picassos „Les Demoiselles d’Avignon“ vor?|Kubismus|Surrealismus|Romantik|Jugendstil
Wer malte den „Wanderer über dem Nebelmeer“?|Caspar David Friedrich|Carl Spitzweg|Max Liebermann|Adolph Menzel
Wo wurde das Bauhaus 1919 gegründet?|Weimar|Berlin|München|Köln
Welche Künstlerin ist für Selbstporträts und das „Blaue Haus“ in Mexiko bekannt?|Frida Kahlo|Georgia O’Keeffe|Tamara de Lempicka|Käthe Kollwitz
Wie heißt die Malerei auf feuchtem Putz?|Fresko|Gouache|Aquarell|Lithografie
Welcher Künstler stellte 1917 ein Urinal als Kunstwerk vor?|Marcel Duchamp|Man Ray|René Magritte|Joseph Beuys
Wer malte eine Pfeife mit dem Satz „Ceci n’est pas une pipe“?|René Magritte|Salvador Dalí|Max Ernst|Joan Miró
Wie heißt der starke Hell-Dunkel-Kontrast, für den Caravaggio bekannt ist?|Chiaroscuro|Sfumato|Impasto|Pointillismus
Welcher Architekt entwarf die Sagrada Família?|Antoni Gaudí|Le Corbusier|Walter Gropius|Oscar Niemeyer
Wer schuf den Farbholzschnitt „Die große Welle vor Kanagawa“?|Hokusai|Hiroshige|Utamaro|Yayoi Kusama
Wer schuf die Skulptur „Der Denker“?|Auguste Rodin|Donatello|Alberto Giacometti|Henry Moore
Welche Künstlergruppe gründeten Kandinsky und Marc in München?|Der Blaue Reiter|Die Brücke|De Stijl|Dada
Welcher Maler setzte seine Bilder aus lauter kleinen Farbpunkten zusammen?|Georges Seurat|Paul Gauguin|Henri Matisse|Édouard Manet
In welchem Museum hängt Rembrandts „Nachtwache“?|Rijksmuseum|Louvre|Eremitage|Prado
Wer malte „Die Geburt der Venus“?|Sandro Botticelli|Tizian|Giorgione|Raffael
Welche Säulenordnung erkennt man an den Blättern am Kapitell?|Korinthische|Dorische|Ionische|Toskanische
Welcher Künstler verhüllte 1995 mit Jeanne-Claude den Reichstag?|Christo|Joseph Beuys|Gerhard Richter|Anselm Kiefer
Welche Künstlerin zeigte 2010 im MoMA die Performance „The Artist Is Present“?|Marina Abramović|Yoko Ono|Cindy Sherman|Louise Bourgeois
In welcher Stadt ist Leonardos „Das Abendmahl“ zu sehen?|Mailand|Florenz|Rom|Venedig
Welcher Maler schnitt sich einen Teil des Ohrs ab?|Vincent van Gogh|Paul Cézanne|Edgar Degas|Egon Schiele
Wer malte „Der Kuss“ mit viel Blattgold?|Gustav Klimt|Egon Schiele|Oskar Kokoschka|Alfons Mucha
Welche Kunstrichtung vertrat Andy Warhol?|Pop Art|Kubismus|Minimalismus|Fauvismus
Welches Bild malte Picasso nach der Bombardierung einer spanischen Stadt?|Guernica|Der Schrei|Die Erschießung der Aufständischen|Das Floß der Medusa
Von wem stammt „Der Schrei“?|Edvard Munch|James Ensor|Ernst Ludwig Kirchner|Emil Nolde
Wer malte „Das Mädchen mit dem Perlenohrring“?|Jan Vermeer|Rembrandt|Frans Hals|Peter Paul Rubens
Welcher Surrealist malte die zerfließenden Uhren?|Salvador Dalí|René Magritte|Max Ernst|Joan Miró
Welcher Baustil ist an Spitzbögen und Strebewerk zu erkennen?|Gotik|Romanik|Barock|Klassizismus
Welcher Streetart-Künstler ließ 2018 sein Bild nach der Auktion schreddern?|Banksy|Shepard Fairey|Keith Haring|Jean-Michel Basquiat` },
{ id: "history", name: "Geschichte", color: "#92400e", questions: `
Welcher Vertrag beendete 1648 den Dreißigjährigen Krieg?|Westfälischer Frieden|Versailler Vertrag|Augsburger Frieden|Wiener Kongress
Wo wurde 1871 das Deutsche Kaiserreich ausgerufen?|Schloss Versailles|Berliner Schloss|Frankfurter Paulskirche|Schloss Sanssouci
Welches Ereignis löste 1914 die Julikrise aus?|Das Attentat von Sarajevo|Die Oktoberrevolution|Der Fenstersturz zu Prag|Der Untergang der Lusitania
Wie hieß der US-Plan zum Wiederaufbau Europas nach 1945?|Marshallplan|Morgenthau-Plan|Schuman-Plan|Truman-Doktrin
Wer veröffentlichte 1517 die 95 Thesen?|Martin Luther|Johannes Calvin|Thomas Müntzer|Philipp Melanchthon
Welche Krise brachte die Welt 1962 an den Rand eines Atomkriegs?|Kubakrise|Suezkrise|Berlin-Blockade|Ölkrise
In welchem Jahr wurde das Grundgesetz verkündet?|1949|1945|1955|1990
Wer führte Indiens gewaltlosen Widerstand gegen die britische Herrschaft an?|Mahatma Gandhi|Jawaharlal Nehru|Indira Gandhi|Subhas Chandra Bose
Welche Stadt hieß früher Konstantinopel?|Istanbul|Athen|Ankara|Alexandria
Wer wurde im Jahr 800 in Rom zum Kaiser gekrönt?|Karl der Große|Otto der Große|Friedrich Barbarossa|Heinrich IV.
Welche Seuche tötete ab 1347 einen großen Teil der Bevölkerung Europas?|Pest|Cholera|Pocken|Typhus
Wer ging 1077 als Büßer nach Canossa?|Heinrich IV.|Otto I.|Friedrich II.|Karl V.
Welche Kaufmannsvereinigung beherrschte im Mittelalter den Ostseehandel?|Die Hanse|Die Fugger|Die Medici|Die Templer
Womit begann 1933 formal die Ausschaltung des Reichstags als Gesetzgeber?|Ermächtigungsgesetz|Nürnberger Gesetze|Sozialistengesetz|Notstandsgesetze
Wer war der letzte Staatschef der Sowjetunion?|Michail Gorbatschow|Boris Jelzin|Leonid Breschnew|Nikita Chruschtschow
Welche Schrift wurde mit dem Stein von Rosette entziffert?|Hieroglyphen|Keilschrift|Runen|Linear A
Wer kniete 1970 vor dem Ehrenmal des Warschauer Ghettos?|Willy Brandt|Helmut Schmidt|Konrad Adenauer|Walter Scheel
Welches Reich gründete Dschingis Khan?|Das Mongolische Reich|Das Osmanische Reich|Das Persische Reich|Das Khmer-Reich
In welchem Jahr durften Frauen in Deutschland erstmals reichsweit wählen?|1919|1871|1933|1949
Welche Schlacht verlor Hannibals Karthago 202 v. Chr. gegen Rom?|Zama|Cannae|Marathon|Actium
In welchem Jahr begann die Französische Revolution?|1789|1776|1815|1848
In welchem Jahr wurde die Berliner Mauer gebaut?|1961|1949|1953|1968
Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer|Ludwig Erhard|Theodor Heuss|Kurt Schumacher
Welche Stadt traf 1945 die erste im Krieg eingesetzte Atombombe?|Hiroshima|Nagasaki|Tokio|Kyoto
Welcher Vulkan zerstörte im Jahr 79 Pompeji?|Vesuv|Ätna|Stromboli|Santorin
Wer erreichte 1492 im Auftrag Spaniens Amerika?|Christoph Kolumbus|Vasco da Gama|Ferdinand Magellan|James Cook
Welche Schlacht besiegelte 1815 Napoleons Ende?|Waterloo|Austerlitz|Leipzig|Borodino
Wer trieb als Reichskanzler die Sozialversicherung im Kaiserreich voran?|Otto von Bismarck|Gustav Stresemann|Philipp Scheidemann|Bernhard von Bülow
Was geschah am 17. Juni 1953 in der DDR?|Ein Volksaufstand|Der Bau der Mauer|Die Staatsgründung|Der Beitritt zur UNO
Welcher US-Präsident erklärte im Bürgerkrieg die Sklaven der Südstaaten für frei?|Abraham Lincoln|Andrew Jackson|Thomas Jefferson|Ulysses S. Grant` },
{ id: "biology", name: "Biologie", color: "#15803d", questions: `
Welche Organelle gilt als Kraftwerk der Zelle?|Mitochondrium|Ribosom|Golgi-Apparat|Lysosom
Welche Base paart sich in der DNA mit Adenin?|Thymin|Guanin|Cytosin|Uracil
Wie viele Chromosomen hat eine normale menschliche Körperzelle?|46|23|48|44
Wer beschrieb die Vererbungsregeln anhand von Erbsen?|Gregor Mendel|Charles Darwin|Carl von Linné|Ernst Haeckel
Welche Blutgruppe gilt bei roten Blutkörperchen als Universalspender?|0 negativ|AB positiv|A negativ|B positiv
Wo findet die Fotosynthese statt?|In den Chloroplasten|In den Mitochondrien|Im Zellkern|In der Vakuole
Welches Hormon senkt den Blutzuckerspiegel?|Insulin|Glukagon|Adrenalin|Cortisol
Wogegen wirken Antibiotika nicht?|Viren|Bakterien|Streptokokken|Salmonellen
Welcher Teil des Gehirns steuert vor allem Gleichgewicht und Bewegungskoordination?|Kleinhirn|Großhirnrinde|Hypothalamus|Hippocampus
Welches Vitamin bildet der Körper mithilfe von Sonnenlicht?|Vitamin D|Vitamin C|Vitamin B12|Vitamin K
Wie heißt die Teilung, bei der Ei- und Samenzellen entstehen?|Meiose|Mitose|Knospung|Zellfusion
Wie nennt man die Lebensgemeinschaft zum Nutzen beider Partner?|Mutualismus|Parasitismus|Prädation|Konkurrenz
Welche Inselgruppe inspirierte Darwin zu seiner Evolutionstheorie?|Galápagos|Hawaii|Seychellen|Kanaren
Welches Tier legt Eier und ist trotzdem ein Säugetier?|Schnabeltier|Känguru|Fledermaus|Faultier
Was transportieren rote Blutkörperchen vor allem?|Sauerstoff|Antikörper|Hormone|Fette
Was ist Osmose?|Wasser wandert durch eine halbdurchlässige Membran|Zellen verschmelzen miteinander|Zucker wird in Stärke umgewandelt|Pflanzen wachsen zum Licht
Welcher Nerv leitet Bildinformationen vom Auge zum Gehirn?|Sehnerv|Vagusnerv|Ischiasnerv|Trigeminus
Zu welchem Reich gehören Hefen?|Pilze|Pflanzen|Bakterien|Tiere
Welche Reihenfolge stimmt im Stammbaum der Lebewesen, von klein nach groß?|Gattung, Familie, Ordnung, Klasse|Familie, Gattung, Klasse, Ordnung|Klasse, Gattung, Ordnung, Familie|Ordnung, Gattung, Familie, Klasse
Welcher Knochen ist der längste im menschlichen Körper?|Oberschenkelknochen|Schienbein|Oberarmknochen|Wadenbein
Wie viele Innenräume (Kammern und Vorhöfe) hat das menschliche Herz?|Vier|Zwei|Drei|Sechs
Wo im Körper entsteht die Gallenflüssigkeit?|In der Leber|In der Gallenblase|In der Bauchspeicheldrüse|Im Magen
Welches Gas nehmen Pflanzen bei der Fotosynthese auf?|Kohlendioxid|Sauerstoff|Stickstoff|Methan
Wie heißt der grüne Blattfarbstoff?|Chlorophyll|Carotin|Hämoglobin|Melanin
Welches Organ filtert das Blut und bildet Urin?|Niere|Milz|Lunge|Leber
Woraus sind Proteine aufgebaut?|Aus Aminosäuren|Aus Fettsäuren|Aus Einfachzuckern|Aus Nukleotiden
Welche Tiergruppe hat acht Beine?|Spinnentiere|Insekten|Krebstiere|Tausendfüßer
Wie heißt die Verwandlung der Raupe zum Schmetterling?|Metamorphose|Mutation|Mimikry|Mauser
Welche Krankheit überträgt die Anophelesmücke?|Malaria|Tetanus|Borreliose|Tollwut
Welches Tier gilt als das schwerste, das je gelebt hat?|Blauwal|Argentinosaurus|Afrikanischer Elefant|Walhai` },
{ id: "geography", name: "Geografie", color: "#0f766e", questions: `
Was ist die Hauptstadt der Türkei?|Ankara|Istanbul|Izmir|Antalya
Welche Meerenge trennt Europa und Afrika?|Straße von Gibraltar|Bosporus|Ärmelkanal|Straße von Hormus
Durch welche Hauptstadt fließt die Donau nicht?|Prag|Wien|Budapest|Belgrad
Welches Land hat die meisten Zeitzonen, wenn man Überseegebiete mitzählt?|Frankreich|Russland|USA|China
Was ist die Hauptstadt von Brasilien?|Brasília|Rio de Janeiro|São Paulo|Salvador
Welcher See ist der tiefste der Erde?|Baikalsee|Tanganjikasee|Oberer See|Totes Meer
Welche zwei Länder umschließen Andorra?|Frankreich und Spanien|Italien und Frankreich|Spanien und Portugal|Schweiz und Österreich
In welchem Gebirge liegt der Aconcagua?|Anden|Rocky Mountains|Himalaya|Atlas
In welcher Stadt sitzt die Regierung der Schweiz?|Bern|Zürich|Genf|Basel
Welcher Staat liegt komplett innerhalb von Südafrika?|Lesotho|Botswana|Namibia|Simbabwe
Welche Linie teilt die Erde in Nord- und Südhalbkugel?|Äquator|Nullmeridian|Wendekreis des Krebses|Datumsgrenze
Welcher Kanal verbindet Mittelmeer und Rotes Meer?|Suezkanal|Panamakanal|Kanal von Korinth|Nord-Ostsee-Kanal
Welches Bundesland hat die meisten Einwohner?|Nordrhein-Westfalen|Bayern|Baden-Württemberg|Niedersachsen
Was ist die Hauptstadt von Neuseeland?|Wellington|Auckland|Christchurch|Queenstown
Welche Wüste gilt als trockenste der Erde außerhalb der Pole?|Atacama|Sahara|Gobi|Namib
Warum entstehen Jahreszeiten?|Die Erdachse ist geneigt|Der Abstand zur Sonne schwankt stark|Der Mond verdeckt Sonnenlicht|Die Erde dreht sich unterschiedlich schnell
Zu welchem Staat gehört Grönland?|Dänemark|Norwegen|Island|Kanada
Welches Bundesland hat die meisten Nachbarbundesländer?|Niedersachsen|Hessen|Bayern|Thüringen
Welche Stadt liegt auf zwei Kontinenten?|Istanbul|Kairo|Moskau|Athen
Um welchen Ozean zieht sich der sogenannte Feuerring aus Vulkanen und Erdbebengebieten?|Pazifik|Atlantik|Indischer Ozean|Arktischer Ozean
Was ist die Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Perth
Welche Stadt liegt am Tiber?|Rom|Mailand|Neapel|Turin
Welches Land ist nach Fläche das größte der Erde?|Russland|Kanada|China|USA
Wie viele Nachbarstaaten hat Deutschland?|9|7|8|10
Was ist die Hauptstadt von Kanada?|Ottawa|Toronto|Montreal|Vancouver
In welchem Land liegt Machu Picchu?|Peru|Bolivien|Ecuador|Chile
Welcher Berg ist der höchste Afrikas?|Kilimandscharo|Mount Kenya|Ras Daschän|Toubkal
Was ist die Hauptstadt von Marokko?|Rabat|Casablanca|Marrakesch|Fès
An welchem Fluss liegt Dresden?|Elbe|Oder|Saale|Spree
Welches Land hat die längste Küstenlinie der Erde?|Kanada|Australien|Indonesien|Russland` },
{ id: "music", name: "Musik", color: "#a21caf", questions: `
Wer komponierte die Oper „Carmen“?|Georges Bizet|Giuseppe Verdi|Giacomo Puccini|Jacques Offenbach
Aus welchem Werk stammt die „Ode an die Freude“?|Beethovens 9. Sinfonie|Mozarts Requiem|Haydns Schöpfung|Brahms’ 1. Sinfonie
Wie viele Halbtöne hat eine Oktave?|12|7|8|10
Welcher Komponist schrieb den „Ring des Nibelungen“?|Richard Wagner|Richard Strauss|Johannes Brahms|Franz Liszt
Welche Tonart hat keine Vorzeichen?|C-Dur|G-Dur|F-Dur|D-Dur
Welches Album der Beatles zeigt sie auf einem Zebrastreifen?|Abbey Road|Let It Be|Revolver|Help!
Welcher Musiker erhielt 2016 den Nobelpreis für Literatur?|Bob Dylan|Leonard Cohen|Bruce Springsteen|Paul McCartney
Welcher Stil entstand Anfang des 20. Jahrhunderts vor allem in New Orleans?|Jazz|Reggae|Techno|Punk
Welche Band brachte „The Dark Side of the Moon“ heraus?|Pink Floyd|Led Zeppelin|Genesis|Deep Purple
Aus welchem Land stammt der Reggae?|Jamaika|Kuba|Brasilien|Trinidad und Tobago
Zu welcher Gruppe gehört das Saxofon?|Holzblasinstrumente|Blechblasinstrumente|Streichinstrumente|Schlaginstrumente
Was bedeutet „allegro“?|Schnell und munter|Langsam und getragen|Sehr leise|Immer lauter werdend
Welche Elektropop-Band aus Düsseldorf veröffentlichte „Autobahn“?|Kraftwerk|Tangerine Dream|Rammstein|Die Toten Hosen
Von wem stammen die „Brandenburgischen Konzerte“?|Johann Sebastian Bach|Georg Friedrich Händel|Georg Philipp Telemann|Joseph Haydn
Wie hieß der Sänger von Nirvana?|Kurt Cobain|Chris Cornell|Eddie Vedder|Layne Staley
Welche Stadt gilt als Geburtsort des Techno?|Detroit|Berlin|Chicago|London
Wie heißt ein Musikstück für vier Instrumente?|Quartett|Quintett|Trio|Oktett
Welcher Komponist schrieb das Ballett „Schwanensee“?|Pjotr Tschaikowsky|Igor Strawinsky|Sergei Prokofjew|Modest Mussorgski
Welche Schlüssel nutzen Klaviernoten normalerweise?|Violin- und Bassschlüssel|Nur Violinschlüssel|Alt- und Tenorschlüssel|Nur Bassschlüssel
Welche Künstlerin nahm „Back to Black“ auf?|Amy Winehouse|Adele|Duffy|Lily Allen
Welcher Komponist schrieb „Die Zauberflöte“?|Wolfgang Amadeus Mozart|Joseph Haydn|Ludwig van Beethoven|Carl Maria von Weber
Wie viele Saiten hat eine Geige?|4|5|6|3
Welche Band sang „Bohemian Rhapsody“?|Queen|The Who|Genesis|The Rolling Stones
Wer komponierte „Die vier Jahreszeiten“?|Antonio Vivaldi|Arcangelo Corelli|Johann Sebastian Bach|Niccolò Paganini
Welches Album von Michael Jackson gilt als meistverkauftes der Welt?|Thriller|Bad|Dangerous|Off the Wall
Was bedeutet „piano“ in den Noten?|Leise|Laut|Langsam|Schnell
Welche Band gewann 1974 mit „Waterloo“ den Eurovision Song Contest?|ABBA|Bucks Fizz|Brotherhood of Man|Boney M.
Welche Stimmlage ist die tiefste?|Bass|Tenor|Alt|Bariton
Welcher Gitarrist spielte 1969 in Woodstock die US-Hymne verzerrt auf der E-Gitarre?|Jimi Hendrix|Eric Clapton|Carlos Santana|Jimmy Page
Welcher Komponist ertaubte und schrieb trotzdem weiter?|Ludwig van Beethoven|Franz Schubert|Frédéric Chopin|Johannes Brahms` },
{ id: "film", name: "Film & Serien", color: "#b91c1c", questions: `
Wer führte Regie bei „Pulp Fiction“?|Quentin Tarantino|Martin Scorsese|David Fincher|Guy Ritchie
Welcher deutsche Stummfilm von 1927 zeigt eine riesige Zukunftsstadt?|Metropolis|Nosferatu|Das Cabinet des Dr. Caligari|M
Wie heißt der Chemielehrer aus „Breaking Bad“?|Walter White|Saul Goodman|Jesse Pinkman|Hank Schrader
Wer drehte „Psycho“ und „Die Vögel“?|Alfred Hitchcock|Orson Welles|Billy Wilder|Stanley Kubrick
Welcher Film gewann 2020 als erster nicht englischsprachiger den Oscar als bester Film?|Parasite|Roma|Tiger and Dragon|Amour
Wie lautet die erste Regel des „Fight Club“?|Man spricht nicht darüber|Man trägt keine Schuhe|Man kämpft nur nachts|Man kämpft nie zweimal
Wer komponierte die Musik zu „Star Wars“ und „Der weiße Hai“?|John Williams|Hans Zimmer|Ennio Morricone|Danny Elfman
Welche Familie kämpft in „Game of Thrones“ unter dem Zeichen des Schattenwolfs?|Stark|Lennister|Baratheon|Targaryen
Woran erkennen die Figuren in „Inception“, ob sie träumen?|An einem Totem|An einem Tattoo|An einem Codewort|An einer Armbanduhr
Welcher Regisseur drehte „Shining“ und „2001: Odyssee im Weltraum“?|Stanley Kubrick|Ridley Scott|Francis Ford Coppola|Roman Polański
Welcher deutsche Film über die Stasi gewann 2007 den Oscar?|Das Leben der Anderen|Good Bye, Lenin!|Der Untergang|Das Boot
In welcher Stadt spielt „The Wire“?|Baltimore|Chicago|Detroit|Boston
Welche deutsche Netflix-Serie dreht sich um Zeitreisen in Winden?|Dark|Barbaren|How to Sell Drugs Online (Fast)|1899
Wie nennt man im Film das Ding, das die Handlung antreibt, aber kaum wichtig ist?|MacGuffin|Cliffhanger|Plot Hole|Cameo
Wer spielte den Joker in „The Dark Knight“?|Heath Ledger|Joaquin Phoenix|Jack Nicholson|Jared Leto
Welches Studio schuf „Chihiros Reise ins Zauberland“?|Studio Ghibli|Toei Animation|Pixar|Madhouse
Welcher Film von 1994 erzählt von Andy Dufresne im Gefängnis?|Die Verurteilten|The Green Mile|Flucht von Alcatraz|Papillon
Welche Schauspielerin gewann vier Oscars als beste Hauptdarstellerin?|Katharine Hepburn|Meryl Streep|Ingrid Bergman|Audrey Hepburn
In welchem Jahrzehnt kam mit „Der Jazzsänger“ der erste große Tonfilm ins Kino?|1920er|1900er|1930er|1940er
Wie heißt die Firma in „The Office“ (USA)?|Dunder Mifflin|Initech|Wernham Hogg|Sterling Cooper
Welcher Film von James Cameron spielt auf dem Mond Pandora?|Avatar|Aliens|The Abyss|Terminator
Wie heißt das Café in der Serie „Friends“?|Central Perk|MacLaren’s|Monk’s Café|Café Nervosa
Wer spielte Forrest Gump?|Tom Hanks|Kevin Costner|Robin Williams|Bill Murray
Welcher Schauspieler sagt in „Terminator“ den Satz „I’ll be back“?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Dolph Lundgren
In welchem Film sieht ein Junge tote Menschen?|The Sixth Sense|The Others|Das Omen|Poltergeist
Wer führte Regie bei der Filmtrilogie „Der Herr der Ringe“?|Peter Jackson|Guillermo del Toro|Ridley Scott|Sam Raimi
Wer steckt in „Star Wars“ unter der Maske von Darth Vader?|Anakin Skywalker|Obi-Wan Kenobi|Han Solo|Qui-Gon Jinn
Welche Pille nimmt Neo in „Matrix“?|Die rote|Die blaue|Die grüne|Die weiße
In welcher Stadt leben „Die Simpsons“?|Springfield|South Park|Quahog|Shelbyville
Wer führte Regie bei „Schindlers Liste“?|Steven Spielberg|Roman Polański|Clint Eastwood|Oliver Stone` },
{ id: "sport", name: "Sport", color: "#4d7c0f", questions: `
Wie viele Punkte bringt ein Touchdown ohne Zusatzversuch?|6|7|3|5
Welches Land gewann die erste Fußball-WM 1930?|Uruguay|Brasilien|Argentinien|Italien
Welche vier Turniere bilden den Grand Slam im Tennis?|Melbourne, Paris, Wimbledon, New York|Rom, Paris, London, Madrid|Miami, Monte Carlo, London, Tokio|Dubai, Paris, Wien, New York
Mit welcher Disziplin endet der Zehnkampf der Männer?|1500-Meter-Lauf|Speerwurf|Hochsprung|100-Meter-Lauf
Welche drei Disziplinen gehören zum klassischen Triathlon?|Schwimmen, Radfahren, Laufen|Laufen, Rudern, Radfahren|Schwimmen, Reiten, Laufen|Klettern, Radfahren, Laufen
Wie lang ist die Schwimmstrecke beim Ironman?|3,8 km|1,5 km|5,0 km|10,0 km
Wie viele Spieler einer Handballmannschaft stehen mit Torwart auf dem Feld?|7|6|8|9
Wer gewann als Boxer den „Rumble in the Jungle“ 1974?|Muhammad Ali|George Foreman|Joe Frazier|Ken Norton
Wo fanden 1896 die ersten Olympischen Spiele der Neuzeit statt?|Athen|Paris|London|Rom
Welche Sportart verbindet Skilanglauf und Schießen?|Biathlon|Nordische Kombination|Skeleton|Telemark
Wie viele Punkte schafft man beim Darts höchstens mit drei Pfeilen?|180|170|150|200
Was ist beim Golf ein „Birdie“?|Ein Schlag unter Par|Zwei Schläge unter Par|Ein Schlag über Par|Ein Loch mit einem Schlag
Welcher Fahrer gewann sieben Formel-1-Titel und fuhr lange für Ferrari?|Michael Schumacher|Sebastian Vettel|Niki Lauda|Ayrton Senna
Welche Schwimmart ist bei Wettkämpfen die langsamste?|Brust|Rücken|Schmetterling|Freistil
Wie hoch hängt der Basketballkorb?|3,05 m|2,75 m|3,25 m|2,90 m
Welche Farbe trägt der beste Bergfahrer der Tour de France?|Weiß mit roten Punkten|Grün|Gelb|Weiß
Welches Team gewann im WM-Halbfinale 2014 mit 7:1 gegen Brasilien?|Deutschland|Niederlande|Argentinien|Spanien
Wer hat die meisten olympischen Goldmedaillen gewonnen?|Michael Phelps|Usain Bolt|Mark Spitz|Carl Lewis
Welche Schachfigur kann als einzige andere Figuren überspringen?|Springer|Läufer|Turm|Dame
Wie viele Minuten dauert ein Drittel beim Eishockey?|20|15|25|30
Wie lang ist eine Runde auf der Innenbahn im Leichtathletikstadion?|400 m|300 m|500 m|800 m
Wie viele Kegel stehen beim Bowling am Anfang auf der Bahn?|10|9|12|8
Welches Land wurde 1954 in Bern Fußballweltmeister?|Deutschland|Ungarn|Schweiz|Uruguay
Aus wie vielen Spielern besteht eine Volleyballmannschaft auf dem Feld?|6|5|7|8
Wer lief 2009 die 100 Meter in 9,58 Sekunden?|Usain Bolt|Tyson Gay|Justin Gatlin|Asafa Powell
Welche Gürtelfarbe trägt ein Anfänger im Judo?|Weiß|Gelb|Schwarz|Blau
Welches Land richtete 2016 die Olympischen Sommerspiele aus?|Brasilien|China|Großbritannien|Griechenland
Wie sagt man im Tennis auf Englisch für null Punkte?|Love|Zero|Deuce|Blank
Wer gewann 1985 als 17-Jähriger Wimbledon?|Boris Becker|Michael Stich|Stefan Edberg|Ivan Lendl
Wie viele Felder hat ein Schachbrett?|64|81|100|49` },
{ id: "literature", name: "Literatur", color: "#57534e", questions: `
Wer schrieb „Die Blechtrommel“?|Günter Grass|Heinrich Böll|Martin Walser|Siegfried Lenz
Welcher Roman beginnt mit der Verhaftung von Josef K.?|Der Process|Das Schloss|Die Verwandlung|Amerika
Wer schrieb „Die Räuber“ und „Kabale und Liebe“?|Friedrich Schiller|Gotthold Ephraim Lessing|Johann Wolfgang von Goethe|Georg Büchner
Von wem stammt „Schöne neue Welt“?|Aldous Huxley|George Orwell|Ray Bradbury|Margaret Atwood
Welcher Roman von Thomas Mann erzählt vom Verfall einer Lübecker Kaufmannsfamilie?|Buddenbrooks|Der Zauberberg|Doktor Faustus|Felix Krull
Wer schrieb „Schuld und Sühne“?|Fjodor Dostojewski|Leo Tolstoi|Anton Tschechow|Nikolai Gogol
Welches Stück von Lessing enthält die Ringparabel?|Nathan der Weise|Emilia Galotti|Minna von Barnhelm|Miss Sara Sampson
Wer ist der Autor der „Göttlichen Komödie“?|Dante Alighieri|Giovanni Boccaccio|Francesco Petrarca|Niccolò Machiavelli
Welches Epos von Homer erzählt von der Heimreise nach dem Trojanischen Krieg?|Odyssee|Ilias|Aeneis|Argonautika
Wer schrieb „Stolz und Vorurteil“?|Jane Austen|Emily Brontë|Virginia Woolf|Mary Shelley
Wer schuf „Frankenstein“?|Mary Shelley|Bram Stoker|Edgar Allan Poe|Robert Louis Stevenson
Welche Form des Theaters prägte Bertolt Brecht?|Episches Theater|Absurdes Theater|Naturalistisches Theater|Commedia dell’arte
Was ist ein Sonett?|Ein Gedicht mit 14 Versen|Ein Gedicht mit 17 Silben|Ein Drama in fünf Akten|Ein Roman in Briefen
Wer schrieb „Der Fremde“?|Albert Camus|Jean-Paul Sartre|Marcel Proust|Samuel Beckett
Wer schrieb „Hundert Jahre Einsamkeit“?|Gabriel García Márquez|Isabel Allende|Mario Vargas Llosa|Jorge Luis Borges
Welche Figur kämpft bei Cervantes gegen Windmühlen?|Don Quijote|Sancho Panza|Don Juan|Gil Blas
Welche Form hat „Die Leiden des jungen Werthers“?|Briefroman|Versepos|Novelle|Tragödie
Welches Stilmittel steckt in „Der Himmel weint“?|Personifikation|Alliteration|Anapher|Ironie
Wer schrieb „Homo faber“?|Max Frisch|Friedrich Dürrenmatt|Peter Handke|Hermann Hesse
Welcher Dichter schrieb „Der Panther“?|Rainer Maria Rilke|Paul Celan|Gottfried Benn|Joseph von Eichendorff
Wer schrieb „Faust“?|Johann Wolfgang von Goethe|Friedrich Schiller|Heinrich Heine|Theodor Fontane
Wer schrieb „1984“?|George Orwell|Aldous Huxley|H. G. Wells|Anthony Burgess
Wie heißt Harry Potters Eule?|Hedwig|Errol|Pigwidgeon|Fawkes
Wer schrieb „Effi Briest“?|Theodor Fontane|Theodor Storm|Gottfried Keller|Thomas Mann
Was wird aus Gregor Samsa in Kafkas „Die Verwandlung“?|Ein Ungeziefer|Ein Affe|Ein Vogel|Ein Hund
Wer schrieb „Krieg und Frieden“?|Leo Tolstoi|Fjodor Dostojewski|Iwan Turgenjew|Alexander Puschkin
Aus welchem Stück stammt „Sein oder Nichtsein“?|Hamlet|Macbeth|König Lear|Othello
Wer schrieb „Der alte Mann und das Meer“?|Ernest Hemingway|John Steinbeck|William Faulkner|Herman Melville
Welches Kinderbuch von Michael Ende spielt im Reich Phantásien?|Die unendliche Geschichte|Momo|Jim Knopf|Der Wunschpunsch
Wer schrieb „Der Besuch der alten Dame“?|Friedrich Dürrenmatt|Max Frisch|Bertolt Brecht|Carl Zuckmayer` },
{ id: "food", name: "Essen & Trinken", color: "#b45309", questions: `
Welcher Geschmack gilt neben süß, sauer, salzig und bitter als fünfter?|Umami|Scharf|Metallisch|Herb
Welche Reaktion bräunt Steak und Brotkruste?|Maillard-Reaktion|Fermentation|Oxidation von Eisen|Gelierung
Woraus wird Whisky vor allem gebrannt?|Getreide|Trauben|Zuckerrohr|Agave
Welche Zutaten kommen in ein klassisches Pesto alla genovese?|Basilikum, Pinienkerne, Parmesan|Petersilie, Walnüsse, Feta|Rucola, Mandeln, Ricotta|Oregano, Cashews, Mozzarella
Was bedeutet „al dente“?|Bissfest|Sehr weich|Gut gewürzt|Lauwarm
Aus welcher Pflanze wird Tequila gewonnen?|Blaue Agave|Kaktusfeige|Mais|Zuckerrohr
Wie heißt das Protein, das Weizenteig elastisch macht?|Gluten|Kasein|Kollagen|Albumin
Welches Land produziert den meisten Kaffee?|Brasilien|Kolumbien|Äthiopien|Vietnam
Welche Zutaten nennt das deutsche Reinheitsgebot von 1516?|Wasser, Gerste, Hopfen|Wasser, Weizen, Hefe|Wasser, Malz, Zucker|Wasser, Roggen, Honig
Was ist Kimchi?|Fermentiertes Gemüse aus Korea|Gegrilltes Fleisch aus Japan|Reisnudeln aus Vietnam|Süße Suppe aus China
Welches Vitamin fehlte Seefahrern, die an Skorbut litten?|Vitamin C|Vitamin A|Vitamin D|Vitamin E
Woraus besteht eine klassische Béchamelsauce?|Butter, Mehl und Milch|Eigelb, Butter und Essig|Öl, Ei und Senf|Tomaten, Öl und Basilikum
Welcher Käse gehört traditionell in griechischen Salat?|Feta|Gouda|Gruyère|Brie
Welcher Tee wird nach der Ernte fast nicht oxidiert?|Grüner Tee|Schwarzer Tee|Oolong|Pu-Erh
Womit wird ein klassisches Risotto gemacht?|Arborio-Reis|Basmatireis|Jasminreis|Bulgur
Welcher Schaumwein darf nur aus einer bestimmten Region Frankreichs kommen?|Champagner|Prosecco|Cava|Sekt
Wie viele Kilokalorien hat ein Gramm Fett ungefähr?|9|4|7|2
Was ist Ceviche?|In Zitrussaft marinierter roher Fisch|Eintopf mit Bohnen|Gefüllte Maisfladen|Frittierte Kochbananen
Woraus wird Falafel hierzulande meistens gemacht?|Kichererbsen|Kidneybohnen|Erdnüsse|Mungbohnen
Was passiert beim Blanchieren?|Kurz in kochendes Wasser, dann kalt abschrecken|Lange bei niedriger Hitze garen|In viel Fett ausbacken|Über Rauch haltbar machen
Welche Hülsenfrucht ist die Basis von Tofu?|Sojabohne|Kichererbse|Linse|Erbse
Woraus wird Hummus gemacht?|Kichererbsen und Sesampaste|Linsen und Joghurt|Auberginen und Knoblauch|Bohnen und Mais
Welches Gewürz ist nach Gewicht das teuerste der Welt?|Safran|Vanille|Kardamom|Zimt
Welcher Zucker steckt von Natur aus in Milch?|Laktose|Fruktose|Maltose|Saccharose
Aus welchem Land stammt Paella?|Spanien|Italien|Portugal|Mexiko
Welche Zutat hält in klassischer Mayonnaise Öl und Säure zusammen?|Eigelb|Stärke|Gelatine|Mehl
Was entsteht bei der alkoholischen Gärung neben Alkohol?|Kohlendioxid|Sauerstoff|Milchsäure|Methan
Welcher Kaffee besteht aus Espresso und heißem Wasser?|Americano|Macchiato|Cortado|Ristretto
Wie heißt die japanische Paste aus fermentierten Sojabohnen?|Miso|Wasabi|Nori|Dashi
Welches Fleisch gehört ins originale Wiener Schnitzel?|Kalb|Schwein|Huhn|Pute` },
{ id: "space", name: "Weltraum", color: "#312e81", questions: `
Was ist ein Lichtjahr?|Eine Entfernung|Eine Zeitspanne|Eine Helligkeit|Eine Geschwindigkeit
Welcher Prozess lässt die Sonne leuchten?|Kernfusion|Kernspaltung|Chemische Verbrennung|Radioaktiver Zerfall
Zu welcher Gruppe gehört Pluto seit 2006?|Zwergplaneten|Gasriesen|Kometen|Monde
Welcher Stern ist der Sonne am nächsten?|Proxima Centauri|Sirius|Beteigeuze|Polarstern
Wie alt ist das Universum ungefähr?|13,8 Milliarden Jahre|4,6 Milliarden Jahre|6,5 Milliarden Jahre|65 Milliarden Jahre
Wie heißt die Grenze, hinter der dem Schwarzen Loch nichts entkommt?|Ereignishorizont|Heliopause|Roche-Grenze|Akkretionsscheibe
Welcher Mond hat eine dichte Atmosphäre und Seen aus Methan?|Titan|Europa|Io|Phobos
Wer stellte die Gesetze der Planetenbahnen als Ellipsen auf?|Johannes Kepler|Nikolaus Kopernikus|Tycho Brahe|Galileo Galilei
Wodurch entstehen Ebbe und Flut hauptsächlich?|Anziehungskraft des Mondes|Wind über dem Meer|Drehung des Erdkerns|Wärme der Sonne
Zwischen welchen Planeten liegt der Asteroidengürtel?|Mars und Jupiter|Erde und Mars|Jupiter und Saturn|Venus und Erde
Welche Raumsonde ist am weitesten von der Erde entfernt?|Voyager 1|Voyager 2|New Horizons|Pioneer 11
Was bleibt nach dem Ende eines sonnenähnlichen Sterns übrig?|Weißer Zwerg|Schwarzes Loch|Neutronenstern|Roter Riese
Wie heißt der größte Vulkan auf dem Mars?|Olympus Mons|Mauna Kea|Valles Marineris|Maxwell Montes
Wer war 1978 der erste Deutsche im All?|Sigmund Jähn|Ulf Merbold|Ulrich Walter|Thomas Reiter
Welches Weltraumteleskop startete Weihnachten 2021?|James Webb|Hubble|Kepler|Spitzer
Wann gibt es eine Sonnenfinsternis?|Bei Neumond|Bei Vollmond|Bei Halbmond|Unabhängig von der Mondphase
Bei welchem Planeten ist die Drehachse so stark gekippt, dass er fast auf der Seite liegt?|Uranus|Neptun|Saturn|Mars
Wer entdeckte 1610 die vier größten Jupitermonde?|Galileo Galilei|Isaac Newton|Christiaan Huygens|Edmond Halley
Was untersuchte die Mission Rosetta?|Einen Kometen|Den Merkur|Die Sonne|Einen Saturnmond
Wie lange dauert ein Umlauf der ISS um die Erde ungefähr?|90 Minuten|24 Stunden|12 Stunden|10 Minuten
Was ist der Große Rote Fleck auf dem Jupiter?|Ein riesiger Sturm|Ein Vulkan|Ein Krater|Ein Eisenmeer
Wie heißen die beiden Monde des Mars?|Phobos und Deimos|Titan und Rhea|Io und Europa|Triton und Nereid
Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde
Wie heißt unsere Galaxie?|Milchstraße|Andromeda|Sombrero|Große Magellansche Wolke
Wer war 1961 der erste Mensch im All?|Juri Gagarin|Alan Shepard|John Glenn|Alexei Leonow
Welcher Planet ist der heißeste im Sonnensystem?|Venus|Merkur|Mars|Jupiter
Woraus besteht die Sonne vor allem?|Wasserstoff und Helium|Sauerstoff und Eisen|Stickstoff und Kohlenstoff|Lava und Gestein
Wie lange braucht Sonnenlicht ungefähr bis zur Erde?|8 Minuten|8 Sekunden|80 Minuten|8 Stunden
Wie heißt der Satellit, der 1957 als erster die Erde umkreiste?|Sputnik 1|Explorer 1|Wostok 1|Luna 2
Warum erscheint der Mars rot?|Eisenoxid im Staub|Glühende Lava|Schwefel in der Luft|Kupfer im Gestein` },
{ id: "games", name: "Videospiele", color: "#6d28d9", questions: `
Wie heißt der Hexer aus „The Witcher“?|Geralt von Riva|Vesemir|Rittersporn|Letho
In welcher fiktiven Stadt spielt „GTA V“?|Los Santos|Liberty City|Vice City|San Fierro
Wer entwickelte Super Mario und Zelda?|Shigeru Miyamoto|Hideo Kojima|Satoru Iwata|Gunpei Yokoi
Welches Studio machte „Dark Souls“ und „Elden Ring“?|FromSoftware|Capcom|Square Enix|Bandai Namco
In welchem Jahr erschien der erste Game Boy in Japan?|1989|1983|1995|1998
Welcher Spieleklassiker von 1972 ahmt Tischtennis nach?|Pong|Space Invaders|Asteroids|Breakout
Wie heißt die Heldin von „Tomb Raider“?|Lara Croft|Jill Valentine|Samus Aran|Aloy
Welche Firma steht hinter „League of Legends“?|Riot Games|Blizzard|Valve|Epic Games
Welche Stadt taucht unter dem Meer in „BioShock“ auf?|Rapture|Columbia|Midgar|Arkham
Was bedeutet NPC?|Non-Player Character|New Player Center|Next Playable Chapter|Network Play Code
Welches Spiel begann als Mod für „Warcraft III“ und prägte das MOBA-Genre?|Defense of the Ancients|Counter-Strike|Smite|Heroes of Newerth
Wie heißt der Schauplatz von „The Elder Scrolls V“?|Himmelsrand|Morrowind|Cyrodiil|Hochfels
Welche drei Starter gab es in Pokémon Rot und Blau?|Bisasam, Glumanda, Schiggy|Endivie, Feurigel, Karnimani|Geckarbor, Flemmli, Hydropi|Pikachu, Evoli, Mauzi
In welcher Spielreihe sind Altaïr und Ezio Auditore die Helden?|Assassin’s Creed|Prince of Persia|Dishonored|Hitman
Welcher Held schleicht sich durch „Metal Gear Solid“?|Solid Snake|Sam Fisher|Agent 47|Leon Kennedy
Welche Firma betreibt die Spieleplattform Steam?|Valve|Epic Games|Ubisoft|Electronic Arts
Wie heißt der Bauernhof-Hit von Einzelentwickler ConcernedApe?|Stardew Valley|Harvest Moon|Animal Crossing|Farmville
Wer ist der männliche Held in „The Last of Us“?|Joel|Nathan Drake|Arthur Morgan|Kratos
In welcher Reihe führt man Zivilisationen rundenweise von der Steinzeit bis in die Zukunft?|Civilization|Age of Empires|Anno|StarCraft
Welche Genrebezeichnung steht für zufällige Level und dauerhaften Tod?|Roguelike|Metroidvania|Sandbox|Battle Royale
Welche Konsole mit Bewegungssteuerung brachte Nintendo 2006 heraus?|Wii|GameCube|Switch|Nintendo 64
Wie hieß Mario in seinem ersten Spiel „Donkey Kong“ anfangs?|Jumpman|Luigi|Bowser|Captain Toad
Wer entwickelte Tetris?|Alexei Paschitnow|Markus Persson|John Carmack|Sid Meier
Welches Monster in Minecraft explodiert neben dir?|Creeper|Enderman|Zombie|Skelett
Wie heißt der Held, den man in den meisten Zelda-Spielen steuert?|Link|Zelda|Ganon|Epona
Wie heißt der rote Geist in „Pac-Man“ im Original?|Blinky|Pinky|Inky|Clyde
Welche Firma baute die PlayStation?|Sony|Nintendo|Sega|Microsoft
Welcher wissenschaftliche Held kämpft in „Half-Life“ mit der Brechstange?|Gordon Freeman|Isaac Clarke|Duke Nukem|Adam Jensen
Welches Pokémon trägt die Nummer 25?|Pikachu|Raichu|Mauzi|Glurak
In welchem Spiel entlarvt man an Bord eines Raumschiffs die Verräter?|Among Us|Fall Guys|Dead Space|Astroneer` },
{ id: "erotica", name: "Erotik", color: "#9f1239", questions: `
Wie heißt der griechische Liebesgott, den die Römer Amor nannten?|Eros|Dionysos|Hermes|Apollon
Aus welchem Land stammt das „Kamasutra“?|Indien|Japan|Persien|China
Wer veröffentlichte 1948 und 1953 berühmte Reports über das Sexualverhalten?|Alfred Kinsey|Sigmund Freud|Oswalt Kolle|Wilhelm Reich
Welches Werk stammt vom Marquis de Sade?|Die 120 Tage von Sodom|Gefährliche Liebschaften|Venus im Pelz|Fanny Hill
Welcher Venezianer wurde durch die Memoiren seiner Liebschaften berühmt?|Giacomo Casanova|Marco Polo|Antonio Vivaldi|Tizian
Wer schrieb „Lady Chatterleys Liebhaber“?|D. H. Lawrence|Henry Miller|James Joyce|Oscar Wilde
Welches Hormon heißt umgangssprachlich Kuschelhormon?|Oxytocin|Adrenalin|Melatonin|Insulin
Wann kam die Antibabypille in der Bundesrepublik auf den Markt?|1961|1949|1975|1983
Welche Verhütungsmethode schützt auch vor vielen sexuell übertragbaren Infektionen?|Kondom|Pille|Hormonspirale|Verhütungsring
Wer gründete 1953 den „Playboy“?|Hugh Hefner|Larry Flynt|Bob Guccione|Helmut Newton
Welche Unternehmerin eröffnete 1962 in Flensburg den Laden, der als erster Sexshop der Welt gilt?|Beate Uhse|Alice Schwarzer|Dolly Buster|Jil Sander
Welches Hormon steuert bei allen Geschlechtern die Libido maßgeblich mit?|Testosteron|Thyroxin|Insulin|Melatonin
Wer schrieb „Fifty Shades of Grey“?|E. L. James|Stephenie Meyer|Anaïs Nin|Charlotte Roche
Wer gründete 1919 in Berlin das Institut für Sexualwissenschaft?|Magnus Hirschfeld|Sigmund Freud|Alfred Kinsey|Wilhelm Reich
Was wurde in Deutschland 1994 endgültig aus dem Strafgesetzbuch gestrichen?|Paragraf 175 gegen Homosexualität|Paragraf 218 zur Abtreibung|Das Verbot der Pille|Das Verbot von Sexshops
Wie heißen japanische Holzschnitte mit erotischen Motiven?|Shunga|Haiku|Origami|Kabuki
Welcher Tanz aus Buenos Aires galt anfangs als anrüchig?|Tango|Walzer|Flamenco|Foxtrott
Welcher Wirkstoff steckt in Viagra?|Sildenafil|Ibuprofen|Metformin|Loratadin
Welcher Film von 1992 machte Sharon Stone durch eine Verhörszene berühmt?|Basic Instinct|Eyes Wide Shut|9½ Wochen|Eine verhängnisvolle Affäre
Wofür steht das „S“ in der Abkürzung STI?|Sexuell|Selten|Spontan|Systemisch
Welche römische Göttin steht für Liebe und Schönheit?|Venus|Juno|Minerva|Diana
Was bezeichnet der Begriff Libido?|Das sexuelle Verlangen|Die Fruchtbarkeit|Die Treue|Die Eifersucht
Wofür steht das „B“ in LGBTQ?|Bisexuell|Binär|Beziehungsoffen|Biologisch
Wie nennt man eine Beziehung mit mehreren Liebespartnern und Wissen aller?|Polyamorie|Monogamie|Platonische Liebe|Fernbeziehung
Wer schrieb die Novelle „Venus im Pelz“?|Leopold von Sacher-Masoch|Marquis de Sade|Frank Wedekind|Arthur Schnitzler
Welche Körperstelle gilt als Zentrum der weiblichen Lust und besitzt Tausende Nervenenden?|Klitoris|Eierstock|Gebärmutter|Eileiter
Wer führte Regie bei „Eyes Wide Shut“?|Stanley Kubrick|David Lynch|Lars von Trier|Adrian Lyne
Welches Lebensmittel aus dem Meer gilt als klassisches Aphrodisiakum?|Austern|Seetang|Thunfisch|Garnelen
Welcher Pariser Club mit roter Windmühle wurde durch den Cancan berühmt?|Moulin Rouge|Le Chat Noir|Folies Bergère|Crazy Horse
Was bedeutet das Kürzel „FSK 18“ auf einem Film?|Keine Jugendfreigabe|Ab 18 Uhr zu sehen|18 Szenen gekürzt|Freigabe nur im Kino` },
{ id: "economy", name: "Wirtschaft", color: "#1d5c4f", questions: `
Was misst das Bruttoinlandsprodukt?|Wert der im Land erzeugten Güter und Dienste|Summe der Steuereinnahmen eines Landes|Wert aller Exporte eines Landes|Summe aller Ersparnisse im Land
Was bedeutet Inflation?|Das Preisniveau steigt|Die Löhne sinken|Die Börse schließt|Die Exporte steigen
Wie heißt der wichtigste deutsche Aktienindex?|DAX|Dow Jones|Nikkei|FTSE
Welche Institution legt die Leitzinsen im Euroraum fest?|Europäische Zentralbank|Europäische Kommission|Deutsche Bundesbank|Internationaler Währungsfonds
Was passiert meist, wenn bei gleicher Nachfrage das Angebot sinkt?|Der Preis steigt|Der Preis sinkt|Die Nachfrage verschwindet|Die Steuern steigen
Wie heißt ein Markt mit nur einem Anbieter?|Monopol|Oligopol|Polypol|Kartell
Welcher Ökonom prägte das Bild der „unsichtbaren Hand“?|Adam Smith|Karl Marx|John Maynard Keynes|Milton Friedman
Was bekommt man als Aktionär?|Einen Anteil am Unternehmen|Einen festen Zins|Einen Arbeitsvertrag|Eine Rückzahlungsgarantie
Wie nennt man den Teil des Gewinns, den eine AG an Aktionäre auszahlt?|Dividende|Provision|Subvention|Tantieme
Was ist eine Anleihe?|Ein Kredit an Staat oder Firma|Ein Anteil an einer Firma|Eine Versicherung|Eine Steuerart
Was unterscheidet Umsatz und Gewinn?|Beim Gewinn sind die Kosten abgezogen|Beim Umsatz sind die Kosten abgezogen|Umsatz gibt es nur bei Banken|Gewinn wird vor dem Verkauf gemessen
Wie viel Stammkapital braucht eine GmbH mindestens?|25.000 Euro|1.000 Euro|50.000 Euro|100.000 Euro
In welchem Jahr kam der Euro als Bargeld?|2002|1999|1995|2005
Wie hoch ist der reguläre Mehrwertsteuersatz in Deutschland?|19 %|7 %|16 %|21 %
Welcher Politiker gilt als Vater des deutschen Wirtschaftswunders?|Ludwig Erhard|Willy Brandt|Walter Scheel|Kurt Georg Kiesinger
Wie heißt das Wirtschaftssystem der Bundesrepublik?|Soziale Marktwirtschaft|Zentralverwaltungswirtschaft|Freie Tauschwirtschaft|Staatskapitalismus
An welcher Straße begann 1929 der Börsencrash vor der Weltwirtschaftskrise?|Wall Street|Fleet Street|Lombard Street|Bond Street
Welche US-Bank ging im September 2008 pleite und verschärfte die Finanzkrise?|Lehman Brothers|Goldman Sachs|JPMorgan Chase|Morgan Stanley
Was ist an der Börse ein Bullenmarkt?|Eine Phase steigender Kurse|Eine Phase fallender Kurse|Ein Markt für Rohstoffe|Eine Phase ohne Handel
Was sind Opportunitätskosten?|Entgangener Nutzen der besten Alternative|Kosten für verspätete Zahlung|Gebühren beim Aktienkauf|Kosten für Werbung
Was ist ein ETF?|Ein börsengehandelter Fonds|Eine europäische Steuer|Ein staatlicher Kredit|Eine Kryptowährung
Was bedeutet Insolvenz?|Zahlungsunfähigkeit|Übernahme durch den Staat|Verkauf an der Börse|Streik der Belegschaft
Wer vertritt die Beschäftigten innerhalb eines Betriebs?|Betriebsrat|Vorstand|Handelskammer|Gewerbeaufsicht
Was zeigt die Bilanz eines Unternehmens?|Vermögen und Kapital an einem Stichtag|Ein- und Auszahlungen eines Monats|Umsatz pro Kunde und Jahr|Geplante Ausgaben des nächsten Jahres
Welche Organisation mit Sitz in Genf regelt den Welthandel?|WTO|Weltbank|IWF|OECD
Bei welchem Rohstoff stimmen sich die Länder der OPEC ab?|Erdöl|Kohle|Gold|Kaffee
Wie heißt ein Steuersystem, bei dem der Satz mit dem Einkommen steigt?|Progressiv|Regressiv|Proportional|Pauschal
Nach wie vielen Jahren hat sich Geld bei 7 % Zinseszins ungefähr verdoppelt?|Nach 10|Nach 5|Nach 15|Nach 20
Was beschreibt der Break-even-Point?|Erlöse decken genau die Kosten|Der Kurs erreicht sein Jahrestief|Die Firma geht an die Börse|Der Kredit ist doppelt verzinst
Welche Analyse stellt Stärken, Schwächen, Chancen und Risiken gegenüber?|SWOT-Analyse|ABC-Analyse|Bilanzanalyse|Break-even-Analyse` },
].map(k => ({ ...k, questions: k.questions.trim().split("\n").map(z => { const [f, ...a] = z.split("|"); return { f, a }; }) }));

// Estimates. One per line: question | number | unit. With the unit Jahr the number is written without a dot.
const ESTIMATES = `
Wie hoch ist der Eiffelturm mit Antenne?|330|Meter
Wie viele Knochen hat ein erwachsener Mensch?|206|Knochen
In welchem Jahr wurde die Universität Heidelberg gegründet?|1386|Jahr
Wie lang ist der Rhein?|1233|Kilometer
Wie hoch ist die Zugspitze?|2962|Meter
Wie hoch ist der Mount Everest?|8849|Meter
Wie weit ist der Mond im Mittel von der Erde entfernt?|384400|Kilometer
Wie viele Meter legt Schall in Luft bei 20 °C pro Sekunde zurück?|343|Meter
Welchen Durchmesser hat die Erde am Äquator?|12756|Kilometer
Wie viele Mitgliedstaaten haben die Vereinten Nationen?|193|Staaten
Wie viele Stufen führen auf den Südturm des Kölner Doms?|533|Stufen
Wie hoch ist der Kölner Dom?|157|Meter
Wie hoch ist der Berliner Fernsehturm?|368|Meter
Wie lang war die Berliner Mauer rund um West-Berlin ungefähr?|155|Kilometer
In welchem Jahr wurde der Suezkanal eröffnet?|1869|Jahr
In welchem Jahr entdeckte Wilhelm Conrad Röntgen die nach ihm benannten Strahlen?|1895|Jahr
Wie viele Minuten hat eine Woche?|10080|Minuten
Wie viele Sekunden hat ein Tag?|86400|Sekunden
Wie lang ist der Nil ungefähr?|6650|Kilometer
Wie tief ist der Marianengraben an seiner tiefsten Stelle ungefähr?|10935|Meter
Wie schwer ist das Gehirn eines Erwachsenen im Schnitt ungefähr?|1400|Gramm
Wie viele Tasten hat ein normales Klavier?|88|Tasten
Wie viele Spielsteine hat das deutsche Scrabble?|102|Steine
Wie viele Meter hat ein Marathon genau?|42195|Meter
Wie lang war die Titanic?|269|Meter
Wie viele Jahre vor Christus wurde Rom der Sage nach gegründet?|753|Jahre
In welchem Jahr wurde Wolfgang Amadeus Mozart geboren?|1756|Jahr
In welchem Jahr wurde Johann Wolfgang von Goethe geboren?|1749|Jahr
In welchem Jahr kam das erste iPhone auf den Markt?|2007|Jahr
In welchem Jahr wurde das erste Video auf YouTube hochgeladen?|2005|Jahr
In welchem Jahr brach der Vulkan Krakatau verheerend aus?|1883|Jahr
In welchem Jahr wurde die Freiheitsstatue in New York eingeweiht?|1886|Jahr
In welchem Jahr wurde die Magna Carta besiegelt?|1215|Jahr
Wie hoch ist die Freiheitsstatue mit Sockel?|93|Meter
Wie hoch ist der Burj Khalifa?|828|Meter
Wie hoch war die Cheops-Pyramide ursprünglich ungefähr?|147|Meter
Wie hoch ist der Schiefe Turm von Pisa ungefähr?|56|Meter
Wie lang ist die Golden Gate Bridge insgesamt?|2737|Meter
Bei wie viel Grad Celsius schmilzt Eisen?|1538|Grad
Bei wie viel Grad Celsius schmilzt Gold?|1064|Grad
Wie heiß ist die Oberfläche der Sonne ungefähr?|5500|Grad Celsius
Wie viele Erdentage braucht der Mars für eine Runde um die Sonne?|687|Tage
Wie viele Jahre braucht der Saturn für eine Runde um die Sonne ungefähr?|29|Jahre
Wie breit ist ein Fußballtor?|732|Zentimeter
Wie viele Monate ist eine Elefantenkuh ungefähr trächtig?|22|Monate
Wie viele Zähne hat ein ausgewachsener Hund normalerweise?|42|Zähne
Welche Nummer trägt der letzte Artikel des Grundgesetzes?|146|Artikel
Wie viele Jahre dauerte der Hundertjährige Krieg?|116|Jahre
Wie viele Kinder hatte Johann Sebastian Bach?|20|Kinder
Wie viele nummerierte Sinfonien schrieb Joseph Haydn?|104|Sinfonien
Wie viele Oscars gewann „Titanic“?|11|Oscars
In welchem Jahr startete die Serie „Die Simpsons“ in den USA?|1989|Jahr
Wie viele Elemente umfasst das Periodensystem?|118|Elemente
Wie viele Buchstaben hat das griechische Alphabet?|24|Buchstaben
Wie viele Haare hat ein Mensch im Schnitt ungefähr auf dem Kopf?|100000|Haare
Wie viele Kilometer legt Licht im Vakuum pro Sekunde zurück?|299792|Kilometer
Wie lang ist der Äquator?|40075|Kilometer
Wie groß ist die Fläche Deutschlands ungefähr?|357600|Quadratkilometer
Wie groß ist die Fläche Berlins?|891|Quadratkilometer
Wie hoch ist der Brocken?|1141|Meter
Wie tief ist der Bodensee an seiner tiefsten Stelle?|251|Meter
Wie weit ist es per Luftlinie von Berlin nach Paris ungefähr?|878|Kilometer
In wie viele Kapitel ist das „Kamasutra“ eingeteilt?|36|Kapitel
In welchem Jahr erschien die erste Ausgabe des „Playboy“?|1953|Jahr
`.trim().split("\n").map(z => { const [f, number, unit] = z.split("|"); return { f, number: +number, unit }; });

// Hard questions at the gate before the goal, same format as above
const BARRIER = { id: "barrier", name: "Barriere", color: "#8c1a24", questions: `
Welcher Satz zeigt, dass starke formale Systeme nie alle wahren Aussagen beweisen können?|Gödelscher Unvollständigkeitssatz|Hauptsatz der Analysis|Fermats letzter Satz|Satz von Bayes
Welches Ereignis beendete 1453 das Byzantinische Reich?|Fall von Konstantinopel|Schlacht bei Manzikert|Schlacht bei Lepanto|Schlacht auf dem Amselfeld
Welcher Philosoph schrieb die „Kritik der reinen Vernunft“?|Immanuel Kant|Georg W. F. Hegel|Arthur Schopenhauer|Gottfried W. Leibniz
Welches Enzym schreibt in Retroviren RNA in DNA um?|Reverse Transkriptase|RNA-Polymerase|Ligase|Helikase
Wie heißt die Hauptstadt von Kasachstan heute?|Astana|Almaty|Taschkent|Bischkek
Welches Teilchen wurde 2012 am CERN nachgewiesen?|Higgs-Boson|Neutrino|Positron|Top-Quark
Wer schrieb „Ulysses“?|James Joyce|Marcel Proust|T. S. Eliot|Ezra Pound
Welche Laufzeit hat Mergesort im schlechtesten Fall?|O(n log n)|O(n²)|O(n)|O(log n)
Welches Vertragswerk gründete 1957 die Europäische Wirtschaftsgemeinschaft?|Römische Verträge|Vertrag von Maastricht|Vertrag von Lissabon|Schengener Abkommen
Welcher Maler schuf „Der Garten der Lüste“?|Hieronymus Bosch|Pieter Bruegel der Ältere|Jan van Eyck|Matthias Grünewald
Welches Element hat das Symbol W?|Wolfram|Wismut|Vanadium|Wasserstoff
Welcher Hirnnerv ist der zehnte?|Nervus vagus|Nervus opticus|Nervus facialis|Nervus trigeminus
Wer war 1969 bis 1974 Präsident der USA?|Richard Nixon|Lyndon B. Johnson|Gerald Ford|Jimmy Carter
Welche Stadt war von 1949 bis 1990 Hauptstadt der Bundesrepublik?|Bonn|Frankfurt am Main|Berlin|Köln
Wie heißt der Grenzwert von (1 + 1/n)ⁿ für n gegen unendlich?|Eulersche Zahl e|Kreiszahl π|Goldener Schnitt|Unendlich
Welcher Komponist schrieb „Le sacre du printemps“?|Igor Strawinsky|Claude Debussy|Maurice Ravel|Erik Satie
Welcher Fluss mündet in das Kaspische Meer?|Wolga|Don|Dnepr|Donau
Welcher Ökonom schrieb „Der Wohlstand der Nationen“?|Adam Smith|John Maynard Keynes|David Ricardo|Karl Marx
Welche Theorie beschreibt die Bewegung der Erdkruste in Platten?|Plattentektonik|Neptunismus|Isostasie|Aktualismus
Wer führte Regie bei „Citizen Kane“?|Orson Welles|John Ford|Howard Hawks|Billy Wilder
Welches Land gehörte nie zum Warschauer Pakt?|Jugoslawien|Ungarn|Bulgarien|Albanien
Welche Zuckerart steckt neben Phosphat im Rückgrat der DNA?|Desoxyribose|Glukose|Fruktose|Laktose
Welcher Dichter schrieb „Todesfuge“?|Paul Celan|Nelly Sachs|Gottfried Benn|Georg Trakl
Welche Einheit hat die magnetische Flussdichte?|Tesla|Henry|Weber|Farad
Welcher römische Kaiser ließ den Wall in Nordengland bauen?|Hadrian|Trajan|Augustus|Mark Aurel
Wer gilt als Begründer der Psychoanalyse?|Sigmund Freud|Carl Gustav Jung|Alfred Adler|Wilhelm Wundt
Welches Volk baute Angkor Wat?|Khmer|Cham|Thai|Birmanen
Wie heißt die Oberfläche mit nur einer Seite?|Möbiusband|Torus|Hyperboloid|Tetraeder
In welchem Staat stehen die meisten antiken Pyramiden?|Sudan|Ägypten|Mexiko|Peru
Welches Schiff brachte Charles Darwin um die Welt?|HMS Beagle|HMS Endeavour|HMS Victory|HMS Bounty
Welcher Architekt entwarf das Guggenheim-Museum in Bilbao?|Frank Gehry|Norman Foster|Zaha Hadid|Renzo Piano
Welche Schicht der Atmosphäre enthält den Großteil des Ozons?|Stratosphäre|Troposphäre|Mesosphäre|Thermosphäre
Welcher Friede beendete 1918 den Krieg zwischen Russland und den Mittelmächten?|Brest-Litowsk|Versailles|Trianon|Sèvres
Welche Oper von Verdi spielt im alten Ägypten?|Aida|Nabucco|Otello|Rigoletto
Welches Element hat die Ordnungszahl 79?|Gold|Silber|Platin|Blei
Von welchem Philosophen stammt „Ich denke, also bin ich“?|René Descartes|Baruch de Spinoza|John Locke|Blaise Pascal
Welche Zellen des Immunsystems bilden Antikörper?|Plasmazellen|T-Killerzellen|Makrophagen|Thrombozyten
In welcher Stadt tagte 1814 und 1815 der Kongress zur Neuordnung Europas?|Wien|Paris|Berlin|London
Welcher Mathematiker bewies 1994 Fermats letzten Satz?|Andrew Wiles|Grigori Perelman|Terence Tao|John Nash
Welche Insel ist die größte im Mittelmeer?|Sizilien|Sardinien|Zypern|Kreta
`.trim().split("\n").map(z => { const [f, ...a] = z.split("|"); return { f, a }; }) };
