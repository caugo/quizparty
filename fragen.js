// Fragenkatalog. Pro Zeile: Frage | richtige Antwort | falsch | falsch | falsch
// Neue Fragen einfach als Zeile ergänzen; das Spiel mischt die Antworten selbst.
const KATEGORIEN = [
{ id: "wissenschaft", name: "Wissenschaft", farbe: "#7a3fd0", fragen: `
Welches chemische Symbol hat Gold?|Au|Go|Ag|Gd
Bei wie viel Grad Celsius siedet Wasser auf Meereshöhe?|100|90|110|120
Welches Gas macht den größten Teil der Luft aus?|Stickstoff|Sauerstoff|Kohlendioxid|Argon
In welcher Einheit misst man elektrische Spannung?|Volt|Ampere|Watt|Ohm
Welcher pH-Wert gilt als neutral?|7|0|5|14
Wer entwickelte die allgemeine Relativitätstheorie?|Albert Einstein|Isaac Newton|Niels Bohr|Max Planck
Welches Element hat die Ordnungszahl 1?|Wasserstoff|Helium|Sauerstoff|Kohlenstoff
Welches Teilchen im Atom ist negativ geladen?|Elektron|Proton|Neutron|Atomkern
Wie heißt der direkte Übergang von fest zu gasförmig?|Sublimation|Kondensation|Schmelzen|Destillation
Aus welchem Element besteht ein Diamant?|Kohlenstoff|Silizium|Quarz|Calcium
Wie lautet die chemische Formel von Wasser?|H₂O|CO₂|O₂|NaCl
Welches Metall ist bei Raumtemperatur flüssig?|Quecksilber|Blei|Zinn|Silber
Wie nennt man die Kraft, die uns auf dem Boden hält?|Schwerkraft|Fliehkraft|Reibung|Auftrieb
Wer entdeckte 1928 das Penicillin?|Alexander Fleming|Robert Koch|Louis Pasteur|Marie Curie
Was ist chemisch gesehen Kochsalz?|Natriumchlorid|Kaliumnitrat|Kalziumkarbonat|Natriumhydroxid` },
{ id: "technik", name: "Technik", farbe: "#c2410c", fragen: `
Was wandelt eine Solarzelle in Strom um?|Licht|Wind|Schall|Druck
Wie viele Takte hat der klassische Ottomotor im Auto?|4|2|3|6
Was misst ein Barometer?|Luftdruck|Temperatur|Windstärke|Luftfeuchtigkeit
Wer baute 1885 den Motorwagen, der als erstes Auto gilt?|Carl Benz|Henry Ford|Rudolf Diesel|Ferdinand Porsche
Welches Bauteil speichert elektrische Ladung?|Kondensator|Widerstand|Schalter|Sicherung
Was ist der Hauptbestandteil von Stahl?|Eisen|Kupfer|Aluminium|Zink
Wofür steht die Abkürzung LED?|Leuchtdiode|Laserdruck|Langzeitbatterie|Lichtsensor
Was erzeugt ein Dynamo?|Strom|Druckluft|Kälte|Schall
Womit bestimmt ein Radar die Entfernung?|Funkwellen|Schallwellen|Röntgenstrahlen|Infrarotlicht
Woraus holt eine Wärmepumpe den Großteil ihrer Heizenergie?|Umgebungswärme|Erdöl|Holzpellets|Kernenergie
Womit fährt ein Elektroauto?|Strom aus einem Akku|Diesel|Erdgas|Heizöl
Was misst ein Tachometer?|Geschwindigkeit|Drehmoment|Reifendruck|Tankinhalt
Welche Brüder flogen 1903 das erste gesteuerte Motorflugzeug?|Wright|Montgolfier|Grimm|Lumière
Was unterbricht bei Überlastung den Stromkreis?|Sicherung|Trafo|Batterie|Lampe
Welcher Drucker baut Gegenstände Schicht für Schicht auf?|3D-Drucker|Laserdrucker|Nadeldrucker|Tintenstrahldrucker` },
{ id: "computer", name: "Computer", farbe: "#0369a1", fragen: `
Wie viele Bit hat ein Byte?|8|4|10|16
Wofür steht CPU auf Deutsch?|Hauptprozessor|Grafikkarte|Arbeitsspeicher|Netzteil
Welche Zahl ist binär 101?|5|3|6|101
Wer startete 1991 das Betriebssystem Linux?|Linus Torvalds|Bill Gates|Steve Jobs|Tim Berners-Lee
Womit wird das Aussehen einer Webseite beschrieben?|CSS|SQL|USB|PDF
Welche Tasten kopieren unter Windows?|Strg + C|Strg + V|Strg + X|Strg + Z
Welcher Speicher verliert seine Daten beim Ausschalten?|RAM|SSD|DVD|Festplatte
Welches Tier ist das Maskottchen von Linux?|Pinguin|Fuchs|Elefant|Kamel
Was macht eine Firewall?|Netzwerkverkehr filtern|Den PC kühlen|Dateien packen|Bilder schärfen
Welche Firma entwickelte ursprünglich Java?|Sun Microsystems|Apple|Adobe|Nokia
Wofür steht „WWW“?|World Wide Web|World Web Windows|Wide Web Work|Web World Wireless
Wer erfand das World Wide Web?|Tim Berners-Lee|Mark Zuckerberg|Steve Wozniak|Alan Turing
Welche Tasten machen unter Windows den letzten Schritt rückgängig?|Strg + Z|Strg + S|Strg + P|Strg + A
Welche Dateiendung gehört zu einem Bild?|.png|.mp3|.exe|.txt
Wie nennt man betrügerische E-Mails, die Passwörter stehlen sollen?|Phishing|Streaming|Caching|Hosting` },
{ id: "kunst", name: "Kunst", farbe: "#be185d", fragen: `
Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffael|Rembrandt
In welchem Museum hängt die Mona Lisa?|Louvre|Prado|Uffizien|Tate Modern
Wer malte die „Sternennacht“?|Vincent van Gogh|Claude Monet|Paul Klee|Edvard Munch
Welche Farbe entsteht aus Blau und Gelb?|Grün|Orange|Violett|Braun
Wer schuf das Bild „Der Schrei“?|Edvard Munch|Gustav Klimt|Salvador Dalí|Franz Marc
Welcher Künstler malte zerfließende Uhren?|Salvador Dalí|Pablo Picasso|Andy Warhol|Henri Matisse
Wer malte „Der Kuss“ mit viel Gold?|Gustav Klimt|Egon Schiele|Albrecht Dürer|Caspar David Friedrich
Wer machte Suppendosen zur Pop-Art?|Andy Warhol|Roy Lichtenstein|Keith Haring|Banksy
Welche Skulptur schuf Michelangelo?|David|Der Denker|Venus von Milo|Diskuswerfer
Wie heißt die japanische Kunst des Papierfaltens?|Origami|Ikebana|Bonsai|Manga
Welcher Maler schuf „Guernica“?|Pablo Picasso|Joan Miró|Salvador Dalí|Francisco de Goya
Wer malte die berühmten Seerosenbilder?|Claude Monet|Paul Cézanne|Paul Gauguin|Edgar Degas
Welche drei Farben sind im klassischen Malkasten die Grundfarben?|Rot, Gelb, Blau|Grün, Orange, Lila|Schwarz, Weiß, Grau|Rosa, Türkis, Braun
Wie heißt ein Bild, das ein Künstler von sich selbst malt?|Selbstporträt|Stillleben|Landschaft|Fresko
Wer malte „Das Mädchen mit dem Perlenohrgehänge“?|Jan Vermeer|Rembrandt|Peter Paul Rubens|Frans Hals` },
{ id: "geschichte", name: "Geschichte", farbe: "#92400e", fragen: `
In welchem Jahr fiel die Berliner Mauer?|1989|1987|1990|1991
Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer|Willy Brandt|Ludwig Erhard|Helmut Schmidt
In welchem Jahr begann die Französische Revolution?|1789|1689|1815|1848
In welchem Jahr endete der Zweite Weltkrieg?|1945|1939|1943|1949
Welches Volk baute Machu Picchu?|Inka|Maya|Azteken|Wikinger
Wer erreichte 1492 Amerika im Auftrag Spaniens?|Christoph Kolumbus|Vasco da Gama|Ferdinand Magellan|James Cook
Wer entwickelte in Mainz den Buchdruck mit beweglichen Lettern?|Johannes Gutenberg|Martin Luther|Adam Ries|Otto von Guericke
Welche Stadt wurde 79 n. Chr. vom Vesuv verschüttet?|Pompeji|Rom|Karthago|Troja
Wer war der erste römische Kaiser?|Augustus|Nero|Caesar|Trajan
In welchem Jahr sank die Titanic?|1912|1905|1918|1923
Wer war der erste Präsident der USA?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams
In welchem Jahr begann der Erste Weltkrieg?|1914|1912|1916|1918
In welchem Land stehen die Pyramiden von Gizeh?|Ägypten|Mexiko|Irak|Sudan
Welcher Kaiser verlor 1815 die Schlacht bei Waterloo?|Napoleon|Wilhelm II.|Karl V.|Franz Joseph I.
Wann war die deutsche Wiedervereinigung?|3. Oktober 1990|9. November 1989|23. Mai 1949|17. Juni 1953` },
{ id: "biologie", name: "Biologie", farbe: "#15803d", fragen: `
Wie viele Herzen hat ein Oktopus?|3|1|2|8
Welches ist das größte Organ des Menschen?|Haut|Leber|Lunge|Gehirn
Womit fangen Pflanzen das Sonnenlicht ein?|Chlorophyll|Hämoglobin|Melanin|Insulin
Wie viele Beine hat eine Spinne?|8|6|10|12
Welches ist das größte Tier der Welt?|Blauwal|Afrikanischer Elefant|Walhai|Pottwal
Welches Säugetier kann aktiv fliegen?|Fledermaus|Gleithörnchen|Spitzmaus|Koboldmaki
Was fressen Koalas fast nur?|Eukalyptus|Bambus|Gras|Insekten
Welcher Teil der Zelle enthält den Großteil der DNA?|Zellkern|Zellmembran|Ribosom|Zellwand
Welches Organ pumpt das Blut durch den Körper?|Herz|Niere|Milz|Lunge
Was wird aus einer Kaulquappe?|Frosch|Fisch|Eidechse|Libelle
Wie viele Zähne hat ein vollständiges Erwachsenengebiss?|32|28|30|36
Welches Gas nehmen Pflanzen für die Fotosynthese auf?|Kohlendioxid|Sauerstoff|Stickstoff|Helium
Welches Landtier ist das schnellste?|Gepard|Löwe|Antilope|Windhund
Welches Tier ist ein Säugetier?|Delfin|Hai|Pinguin|Krokodil
Wo produziert der Körper Insulin?|Bauchspeicheldrüse|Leber|Niere|Schilddrüse` },
{ id: "geografie", name: "Geografie", farbe: "#0f766e", fragen: `
Was ist die Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Perth
Welches ist das flächenmäßig größte Land der Erde?|Russland|Kanada|China|USA
Welcher Berg ist der höchste über dem Meeresspiegel?|Mount Everest|K2|Kilimandscharo|Mont Blanc
Wie viele Bundesländer hat Deutschland?|16|14|15|18
Was ist die Hauptstadt von Kanada?|Ottawa|Toronto|Vancouver|Montreal
Welches ist das kleinste Land der Welt?|Vatikanstadt|Monaco|San Marino|Liechtenstein
Welcher Fluss fließt durch Wien?|Donau|Rhein|Elbe|Moldau
Welcher Ozean ist der größte?|Pazifik|Atlantik|Indischer Ozean|Arktischer Ozean
Auf welchem Kontinent liegt Ägypten zum größten Teil?|Afrika|Asien|Europa|Südamerika
Welches Land hat die Form eines Stiefels?|Italien|Griechenland|Portugal|Kroatien
Was ist die Hauptstadt von Spanien?|Madrid|Barcelona|Sevilla|Valencia
In welchem Land steht die Freiheitsstatue?|USA|Frankreich|Kanada|Großbritannien
Welches ist die größte heiße Wüste der Erde?|Sahara|Gobi|Kalahari|Atacama
An welchem Fluss liegt Köln?|Rhein|Main|Elbe|Weser
Welcher ist der höchste Berg Deutschlands?|Zugspitze|Watzmann|Feldberg|Brocken` },
{ id: "musik", name: "Musik", farbe: "#a21caf", fragen: `
Wie viele Tasten hat ein normales Klavier?|88|76|80|92
Wie viele Saiten hat eine Geige?|4|5|6|3
Wer komponierte „Die Zauberflöte“?|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Richard Wagner|Franz Schubert
Welcher Komponist verlor sein Gehör?|Ludwig van Beethoven|Joseph Haydn|Frédéric Chopin|Antonio Vivaldi
Aus welcher Stadt kamen die Beatles?|Liverpool|London|Manchester|Dublin
Wer war der Sänger von Queen?|Freddie Mercury|David Bowie|Mick Jagger|Elton John
Zu welcher Instrumentengruppe gehört die Trompete?|Blechbläser|Holzbläser|Streicher|Schlagwerk
Was bedeutet „forte“ in den Noten?|Laut|Leise|Schnell|Langsam
Aus welchem Land kommt die Band ABBA?|Schweden|Norwegen|Dänemark|Finnland
Wer sang das Album „Thriller“?|Michael Jackson|Prince|Stevie Wonder|Lionel Richie
Wie viele Linien hat ein Notensystem?|5|4|6|7
Wie viele Saiten hat eine klassische Gitarre?|6|4|5|8
Wer komponierte „Die vier Jahreszeiten“?|Antonio Vivaldi|Georg Friedrich Händel|Giuseppe Verdi|Joseph Haydn
Welches Instrument schlägt man mit Stöcken?|Trommel|Harfe|Flöte|Orgel
Wie heißt die tiefste Männerstimme?|Bass|Tenor|Bariton|Sopran` },
{ id: "film", name: "Film & Serien", farbe: "#b91c1c", fragen: `
Wer führte Regie bei „Titanic“ von 1997?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson
Wie heißt der Löwenjunge in „Der König der Löwen“?|Simba|Mufasa|Scar|Balu
Was für ein Fisch ist Nemo?|Clownfisch|Goldfisch|Doktorfisch|Kugelfisch
Wie heißt die gelbe Familie aus Springfield?|Simpson|Griffin|Smith|Feuerstein
Welche Schule besucht Harry Potter?|Hogwarts|Durmstrang|Beauxbatons|Narnia
Wer ist der Vater von Luke Skywalker?|Darth Vader|Obi-Wan Kenobi|Han Solo|Yoda
Welches Tier ist in „Ratatouille“ der Koch?|Ratte|Maus|Hamster|Katze
Wie heißt der Schneemann aus „Die Eiskönigin“?|Olaf|Sven|Kristoff|Hans
Welche Farbe hat die Pille, mit der Neo in „Matrix“ aufwacht?|Rot|Blau|Grün|Weiß
Wie heißt der Cowboy in „Toy Story“?|Woody|Buzz|Andy|Rex
Welcher Superheld heißt eigentlich Bruce Wayne?|Batman|Superman|Spider-Man|Iron Man
Welche Farbe haben die Schlümpfe?|Blau|Grün|Gelb|Rot
Wie heißt der grüne Oger aus dem Sumpf?|Shrek|Hulk|Grinch|Yoda
Welches Schiff kommandiert Jack Sparrow?|Black Pearl|Titanic|Nautilus|Millennium Falke
Wer spielte den Terminator?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Vin Diesel` },
{ id: "sport", name: "Sport", farbe: "#4d7c0f", fragen: `
Wie viele Spieler einer Fußballmannschaft stehen auf dem Platz?|11|9|10|12
Wie lang ist ein Marathon ungefähr?|42,2 km|40,0 km|38,5 km|45,0 km
Wie viele Ringe hat das olympische Symbol?|5|4|6|7
In welcher Sportart gibt es einen „Slam Dunk“?|Basketball|Volleyball|Tennis|Handball
Wer gewann die Fußball-WM 2014?|Deutschland|Argentinien|Brasilien|Spanien
In welcher Stadt wird Wimbledon gespielt?|London|Paris|New York|Melbourne
Welche Farbe hat das Führungstrikot der Tour de France?|Gelb|Grün|Rosa|Weiß
Wie viele Löcher hat eine volle Golfrunde?|18|9|12|21
Wer hält den 100-Meter-Weltrekord von 9,58 Sekunden?|Usain Bolt|Carl Lewis|Tyson Gay|Yohan Blake
Wie viele Kegel stehen beim Bowling?|10|9|8|12
Wie lange dauert ein Fußballspiel ohne Verlängerung?|90 Minuten|80 Minuten|60 Minuten|100 Minuten
In welcher Sportart kämpft man auf einer Matte um einen „Ippon“?|Judo|Boxen|Fechten|Ringen
Alle wie viele Jahre finden Olympische Sommerspiele statt?|4|2|3|5
Womit schlägt man beim Badminton?|Schläger|Hand|Keule|Stock
Wie viele Sätze muss man im Volleyball normalerweise zum Sieg gewinnen?|3|2|4|5` },
{ id: "literatur", name: "Literatur", farbe: "#57534e", fragen: `
Wer schrieb „Faust“?|Johann Wolfgang von Goethe|Friedrich Schiller|Heinrich Heine|Thomas Mann
Wer schrieb „Romeo und Julia“?|William Shakespeare|Charles Dickens|Oscar Wilde|Jane Austen
Wer schrieb „Die unendliche Geschichte“?|Michael Ende|Erich Kästner|Otfried Preußler|Cornelia Funke
Von wem stammt „Die Verwandlung“?|Franz Kafka|Hermann Hesse|Bertolt Brecht|Max Frisch
Wer erfand Pippi Langstrumpf?|Astrid Lindgren|Enid Blyton|Selma Lagerlöf|Tove Jansson
Welcher Detektiv wohnt in der Baker Street 221B?|Sherlock Holmes|Hercule Poirot|Kommissar Maigret|Philip Marlowe
Wer schrieb „Der Herr der Ringe“?|J. R. R. Tolkien|C. S. Lewis|George R. R. Martin|Terry Pratchett
In welchem Buch jagt Kapitän Ahab einen Wal?|Moby-Dick|Die Schatzinsel|Robinson Crusoe|Der Seewolf
Von wem ist „Der kleine Prinz“?|Antoine de Saint-Exupéry|Jules Verne|Victor Hugo|Albert Camus
Was verliert Aschenputtel auf der Treppe?|Einen Schuh|Einen Ring|Ihre Krone|Einen Spiegel
Wer schrieb die „Harry Potter“-Bücher?|J. K. Rowling|Suzanne Collins|Stephenie Meyer|Cornelia Funke
Welche Brüder sammelten Märchen wie „Hänsel und Gretel“?|Grimm|Mann|Humboldt|Schlegel
Wer schrieb „Emil und die Detektive“?|Erich Kästner|Michael Ende|James Krüss|Wilhelm Busch
Wie heißen die zwei Lausbuben von Wilhelm Busch?|Max und Moritz|Hanni und Nanni|Tom und Huck|Ernie und Bert
Wer schrieb „1984“?|George Orwell|Aldous Huxley|Ray Bradbury|H. G. Wells` },
{ id: "essen", name: "Essen & Trinken", farbe: "#b45309", fragen: `
Woraus wird Tofu hergestellt?|Sojabohnen|Reis|Kichererbsen|Weizen
Aus welchem Land stammt die Paella?|Spanien|Italien|Portugal|Mexiko
Was ist die Hauptzutat von Guacamole?|Avocado|Gurke|Erbsen|Paprika
Welches Gewürz ist nach Gewicht meist am teuersten?|Safran|Vanille|Zimt|Kardamom
Aus welcher Frucht wird Wein gemacht?|Weintrauben|Äpfel|Kirschen|Pflaumen
Was ist Sushi vor allem?|Gesäuerter Reis mit Belag|Gebratene Nudeln|Klare Suppe|Gedämpftes Brot
Woraus besteht Hummus vor allem?|Kichererbsen|Linsen|Bohnen|Mais
Was macht Hefeteig locker?|Kohlendioxid|Sauerstoff|Wasserstoff|Helium
Aus welcher Stadt stammt die Pizza Margherita?|Neapel|Rom|Mailand|Venedig
Wozu zählt die Erdnuss botanisch?|Hülsenfrüchte|Nussfrüchte|Steinobst|Wurzelgemüse
Woraus wird Käse hauptsächlich gemacht?|Milch|Eier|Mehl|Butter
Aus welchem Land kommt das Gericht Fish and Chips?|Großbritannien|Frankreich|Schweden|Italien
Welche Bohne steckt in Schokolade?|Kakaobohne|Kaffeebohne|Sojabohne|Vanilleschote
Welche Zutat macht Chili scharf?|Capsaicin|Koffein|Glukose|Menthol
Was ist Mozzarella?|Käse|Wurst|Brot|Nudeln` },
{ id: "weltraum", name: "Weltraum", farbe: "#312e81", fragen: `
Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde
Welches ist der größte Planet im Sonnensystem?|Jupiter|Saturn|Neptun|Uranus
Wer betrat als erster Mensch den Mond?|Neil Armstrong|Buzz Aldrin|Juri Gagarin|Michael Collins
Wie heißt unsere Galaxie?|Milchstraße|Andromeda|Orionnebel|Magellansche Wolke
Welcher Planet heißt auch der Rote Planet?|Mars|Venus|Jupiter|Merkur
Wie lange braucht das Sonnenlicht ungefähr zur Erde?|8 Minuten|8 Sekunden|80 Minuten|8 Stunden
Wer war der erste Mensch im All?|Juri Gagarin|Alan Shepard|John Glenn|Neil Armstrong
Wie viele Planeten hat das Sonnensystem?|8|7|9|10
Was ist die Sonne?|Ein Stern|Ein Planet|Ein Komet|Ein Mond
Wie heißt der erste Satellit im All?|Sputnik 1|Explorer 1|Apollo 1|Wostok 1
Welcher Planet ist für seine auffälligen Ringe bekannt?|Saturn|Mars|Venus|Merkur
In welchem Jahr landeten erstmals Menschen auf dem Mond?|1969|1961|1972|1959
Wie heißt der Mond, der um die Erde kreist, auf Lateinisch?|Luna|Sol|Terra|Stella
Welcher Planet ist der heißeste im Sonnensystem?|Venus|Merkur|Mars|Jupiter
Wie lange braucht die Erde ungefähr für eine Runde um die Sonne?|365 Tage|30 Tage|24 Stunden|100 Tage` },
{ id: "spiele", name: "Videospiele", farbe: "#6d28d9", fragen: `
Welche Farbe hat die Mütze von Mario?|Rot|Grün|Blau|Gelb
In welchem Spiel baut man eine Welt aus Blöcken mit Creepern?|Minecraft|Terraria|Fortnite|Portal
Wie heißt der Held von „The Legend of Zelda“?|Link|Zelda|Ganon|Epona
Welches Pokémon ist gelb und macht Donnerblitz?|Pikachu|Glumanda|Schiggy|Evoli
Aus welchem Land stammt der Erfinder von Tetris?|Russland|Japan|USA|Polen
Welche Firma stellt die PlayStation her?|Sony|Nintendo|Microsoft|Sega
Was für ein Tier ist Sonic?|Igel|Fuchs|Maulwurf|Stachelschwein
Wie heißt der gelbe Punktefresser im Labyrinth?|Pac-Man|Q*bert|Kirby|Bomberman
Wie heißt der Rätselklassiker mit „GLaDOS“?|Portal|Half-Life|BioShock|Myst
Wie viele Steinteile hat jede Figur in Tetris?|4|3|5|6
Wie heißt Marios Bruder?|Luigi|Wario|Yoshi|Toad
Welche Firma entwickelte die Switch?|Nintendo|Sony|Sega|Atari
In welchem Spiel springen 100 Spieler aus einem fliegenden Bus?|Fortnite|Minecraft|Among Us|Rocket League
Womit spielt man in „Rocket League“ Fußball?|Mit Autos|Mit Panzern|Mit Robotern|Mit Flugzeugen
Wie heißt der Verräter in „Among Us“?|Impostor|Creeper|Boss|Ghost` },
].map(k => ({ ...k, fragen: k.fragen.trim().split("\n").map(z => { const [f, ...a] = z.split("|"); return { f, a }; }) }));
