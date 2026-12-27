// Fragenkatalog. Pro Zeile: Frage | richtige Antwort | falsch | falsch | falsch
// Neue Fragen einfach als Zeile ergänzen; das Spiel mischt die Antworten selbst.
const KATEGORIEN = [
{ id: "wissenschaft", name: "Wissenschaft", farbe: "#7a3fd0", fragen: `
Welcher Bestandteil des Atoms bestimmt, um welches Element es sich handelt?|Zahl der Protonen|Zahl der Neutronen|Zahl der Elektronenhüllen|Zahl der Quarks
Welches Edelgas ist in der Erdatmosphäre am häufigsten?|Argon|Helium|Neon|Krypton
Was besagt der zweite Hauptsatz der Thermodynamik über ein abgeschlossenes System?|Die Entropie nimmt nicht ab|Die Energie nimmt stetig zu|Die Temperatur bleibt immer gleich|Der Druck sinkt mit der Zeit
Wer stellte 1869 ein Periodensystem auf, das unbekannte Elemente vorhersagte?|Dmitri Mendelejew|Antoine Lavoisier|John Dalton|Ernest Rutherford
Welche Einheit hat die Kraft im SI-System?|Newton|Joule|Pascal|Watt
Was beschreibt die Halbwertszeit?|Die Zeit, bis die Hälfte der Kerne zerfallen ist|Die Hälfte der Lebensdauer eines Atoms|Die Zeit bis zum vollständigen Zerfall|Die Dauer einer Kernspaltung
Wie heißt die Unschärferelation nach ihrem Entdecker?|Heisenbergsche|Schrödingersche|Bohrsche|Plancksche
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
Was macht einen Stoff zur Base nach Brønsted?|Er nimmt Protonen auf|Er gibt Protonen ab|Er gibt Neutronen ab|Er nimmt Neutronen auf` },
{ id: "technik", name: "Technik", farbe: "#c2410c", fragen: `
Was besagt das Ohmsche Gesetz?|U = R · I|P = U · I|F = m · a|E = m · c²
Welcher Motor arbeitet mit Selbstzündung statt mit Zündkerzen?|Dieselmotor|Ottomotor|Wankelmotor|Elektromotor
Wofür steht die Abkürzung GPS?|Global Positioning System|General Positioning Satellite|Global Phone Service|Geographic Position Signal
Welches Halbleitermaterial steckt in den meisten Computerchips?|Silizium|Germanium|Kupfer|Graphit
Welche Netzfrequenz hat das europäische Stromnetz?|50 Hertz|60 Hertz|100 Hertz|230 Hertz
Wozu dient ein Transformator?|Er ändert die Wechselspannung|Er macht aus Gleichstrom Licht|Er speichert elektrische Ladung|Er misst die Stromstärke
Was gewinnt ein Auto bei der Rekuperation zurück?|Bremsenergie|Abgaswärme|Regenwasser|Kühlmittel
Wer verbesserte im 18. Jahrhundert die Dampfmaschine entscheidend?|James Watt|George Stephenson|Nikola Tesla|Michael Faraday
Aus welchen Bestandteilen besteht Beton vor allem?|Zement, Gesteinskörnung und Wasser|Kalk, Ton und Stahl|Gips, Sand und Harz|Asche, Lehm und Wasser
Welche Legierung entsteht aus Kupfer und Zinn?|Bronze|Messing|Stahl|Amalgam
Was verhindert ein Antiblockiersystem?|Das Blockieren der Räder beim Bremsen|Das Überhitzen des Motors|Das Durchdrehen beim Anfahren|Das Verstellen der Lenkung
Welches Prinzip nutzt ein Glasfaserkabel?|Totalreflexion|Elektrische Leitung|Magnetische Induktion|Schallübertragung
Wie viel Watt sind ungefähr 1 PS?|735 Watt|100 Watt|1000 Watt|1500 Watt
Welches Element steckt in den Akkus der meisten Smartphones?|Lithium|Blei|Quecksilber|Zink
Warum fliegt ein Flugzeug?|Die Flügel erzeugen Auftrieb|Das Kerosin ist leichter als Luft|Die Triebwerke blasen nach unten|Die Kabine hat Unterdruck
Was heißt CAD in der Konstruktion?|Computer-aided Design|Central Automatic Drive|Computer Analog Display|Controlled Assembly Device
Wie funktioniert ein Induktionsherd?|Ein Magnetfeld erhitzt den Topfboden|Heißes Gas strömt unter die Platte|Mikrowellen erhitzen das Essen|Ein Glühdraht erwärmt das Glas
Welche Brücke hängt ihre Fahrbahn an schrägen Seilen direkt an Pylone?|Schrägseilbrücke|Bogenbrücke|Balkenbrücke|Fachwerkbrücke
Was bezeichnet der Wirkungsgrad?|Nutzenergie geteilt durch zugeführte Energie|Höchstleistung geteilt durch Gewicht|Drehzahl mal Drehmoment|Laufzeit bis zur vollen Leistung
Wer gilt als Erfinder des Wechselstrom-Induktionsmotors?|Nikola Tesla|Thomas Edison|Werner von Siemens|Alessandro Volta` },
{ id: "computer", name: "Computer", farbe: "#0369a1", fragen: `
Wofür steht die Abkürzung HTTP?|Hypertext Transfer Protocol|High Transfer Text Program|Home Tool Transfer Protocol|Hyperlink Text Test Page
Welche Dezimalzahl entspricht hexadezimal FF?|255|256|15|1515
Welche Suche halbiert in einer sortierten Liste bei jedem Schritt den Suchbereich?|Binäre Suche|Lineare Suche|Tiefensuche|Breitensuche
Was übersetzt das DNS?|Domainnamen in IP-Adressen|Passwörter in Hashwerte|Quellcode in Maschinencode|Bilder in Pixel
Nach welchem Prinzip arbeitet ein Stack?|Zuletzt hinein, zuerst heraus|Zuerst hinein, zuerst heraus|Das Größte zuerst heraus|In zufälliger Reihenfolge
Womit fragt man relationale Datenbanken ab?|SQL|HTML|CSS|XML
Welcher Informatikpionier half im Zweiten Weltkrieg, die Enigma zu knacken?|Alan Turing|Konrad Zuse|John von Neumann|Claude Shannon
Wer baute 1941 mit der Z3 einen der ersten programmgesteuerten Rechner?|Konrad Zuse|Heinz Nixdorf|Alan Turing|Charles Babbage
Welches Problem behebt eine Zwei-Faktor-Authentisierung vor allem?|Ein gestohlenes Passwort reicht nicht mehr|Der Rechner wird schneller|Viren werden gelöscht|Werbung wird blockiert
Was ist Git?|Eine Versionsverwaltung|Ein Betriebssystem|Eine Datenbank|Ein Webbrowser
Was unterscheidet einen Compiler von einem Interpreter?|Er übersetzt das Programm vor der Ausführung|Er führt Code Zeile für Zeile aus|Er prüft nur Rechtschreibung|Er läuft nur im Browser
Welche Zahl folgt binär auf 111?|1000|112|1110|1001
Was macht asymmetrische Verschlüsselung aus?|Ein öffentlicher und ein privater Schlüssel|Ein gemeinsamer geheimer Schlüssel|Gar kein Schlüssel|Ein Schlüssel nur für Bilder
Wer gilt mit einem Programm für die Analytical Engine als erste Programmiererin?|Ada Lovelace|Grace Hopper|Margaret Hamilton|Hedy Lamarr
Welches Bildformat ist vektorbasiert?|SVG|JPEG|PNG|BMP
Was ist ein Schadprogramm, das Dateien verschlüsselt und Lösegeld fordert?|Ransomware|Adware|Firmware|Freeware
Was beschreibt das Mooresche Gesetz?|Verdopplung der Transistoren etwa alle zwei Jahre|Verdopplung der Akkulaufzeit etwa alle zwei Jahre|Halbierung der Dateigrößen etwa alle zehn Jahre|Verdopplung der Internetnutzer in jedem Jahr
Wie lang ist eine IPv4-Adresse?|32 Bit|16 Bit|64 Bit|128 Bit
Welche Programmiersprache wurde nach einer britischen Komikertruppe benannt?|Python|Java|Ruby|Perl
Was bedeutet Open Source?|Der Quellcode ist frei einsehbar|Die Software läuft nur online|Das Programm hat keine Nutzer|Der Code ist fehlerfrei` },
{ id: "kunst", name: "Kunst", farbe: "#be185d", fragen: `
Welche Stilrichtung prägte Claude Monet?|Impressionismus|Expressionismus|Kubismus|Barock
Wer malte die Decke der Sixtinischen Kapelle?|Michelangelo|Raffael|Leonardo da Vinci|Sandro Botticelli
Zu welcher Stilrichtung gehört Picassos „Les Demoiselles d’Avignon“ als Wegbereiter?|Kubismus|Surrealismus|Romantik|Jugendstil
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
Wer malte „Die Geburt der Venus“ aus der Muschel?|Sandro Botticelli|Tizian|Giorgione|Raffael
Welche Säulenordnung erkennt man an den Blättern am Kapitell?|Korinthische|Dorische|Ionische|Toskanische
Welcher Künstler verhüllte 1995 mit Jeanne-Claude den Reichstag?|Christo|Joseph Beuys|Gerhard Richter|Anselm Kiefer
Welche Künstlerin zeigte 2010 im MoMA die Performance „The Artist Is Present“?|Marina Abramović|Yoko Ono|Cindy Sherman|Louise Bourgeois` },
{ id: "geschichte", name: "Geschichte", farbe: "#92400e", fragen: `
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
Welches Reich eroberte Dschingis Khan?|Das Mongolische Reich|Das Osmanische Reich|Das Persische Reich|Das Khmer-Reich
In welchem Jahr durften Frauen in Deutschland erstmals reichsweit wählen?|1919|1871|1933|1949
Welche Schlacht verlor Hannibals Karthago 202 v. Chr. gegen Rom?|Zama|Cannae|Marathon|Actium` },
{ id: "biologie", name: "Biologie", farbe: "#15803d", fragen: `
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
Wie heißt die Teilung, bei der Ei- und Samenzellen entstehen?|Meiose|Mitose|Osmose|Symbiose
Wie nennt man die Lebensgemeinschaft zum Nutzen beider Partner?|Mutualismus|Parasitismus|Prädation|Konkurrenz
Welche Inselgruppe inspirierte Darwin zu seiner Evolutionstheorie?|Galápagos|Hawaii|Seychellen|Kanaren
Welches Tier legt Eier und ist trotzdem ein Säugetier?|Schnabeltier|Känguru|Fledermaus|Faultier
Was transportieren rote Blutkörperchen vor allem?|Sauerstoff|Antikörper|Hormone|Fette
Was ist Osmose?|Wasser wandert durch eine halbdurchlässige Membran|Zellen verschmelzen miteinander|Zucker wird in Stärke umgewandelt|Pflanzen wachsen zum Licht
Welcher Nerv leitet Bildinformationen vom Auge zum Gehirn?|Sehnerv|Vagusnerv|Ischiasnerv|Trigeminus
Zu welchem Reich gehören Hefen?|Pilze|Pflanzen|Bakterien|Tiere
Welche Reihenfolge stimmt im Stammbaum der Lebewesen, von klein nach groß?|Gattung, Familie, Ordnung, Klasse|Familie, Gattung, Klasse, Ordnung|Klasse, Gattung, Ordnung, Familie|Ordnung, Gattung, Familie, Klasse
Welcher Knochen ist der längste im menschlichen Körper?|Oberschenkelknochen|Schienbein|Oberarmknochen|Wadenbein` },
{ id: "geografie", name: "Geografie", farbe: "#0f766e", fragen: `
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
Wie heißt der Feuerring aus Vulkanen und Erdbebengebieten rund um einen Ozean?|Pazifischer Feuerring|Atlantischer Rücken|Afrikanischer Graben|Indischer Bogen` },
{ id: "musik", name: "Musik", farbe: "#a21caf", fragen: `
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
Welcher Sänger von Nirvana starb 1994?|Kurt Cobain|Chris Cornell|Eddie Vedder|Layne Staley
Welche Stadt gilt als Geburtsort des Techno?|Detroit|Berlin|Chicago|London
Wie heißt ein Musikstück für vier Instrumente?|Quartett|Quintett|Trio|Oktett
Welcher Komponist schrieb das Ballett „Schwanensee“?|Pjotr Tschaikowsky|Igor Strawinsky|Sergei Prokofjew|Modest Mussorgski
Welche Schlüssel nutzen Klaviernoten normalerweise?|Violin- und Bassschlüssel|Nur Violinschlüssel|Alt- und Tenorschlüssel|Nur Bassschlüssel
Welche Künstlerin nahm „Back to Black“ auf?|Amy Winehouse|Adele|Duffy|Lily Allen` },
{ id: "film", name: "Film & Serien", farbe: "#b91c1c", fragen: `
Wer führte Regie bei „Pulp Fiction“?|Quentin Tarantino|Martin Scorsese|David Fincher|Guy Ritchie
Welcher deutsche Stummfilm von 1927 zeigt eine riesige Zukunftsstadt?|Metropolis|Nosferatu|Das Cabinet des Dr. Caligari|M
Wie heißt der Chemielehrer aus „Breaking Bad“?|Walter White|Saul Goodman|Jesse Pinkman|Hank Schrader
Wer drehte „Psycho“ und „Die Vögel“?|Alfred Hitchcock|Orson Welles|Billy Wilder|Stanley Kubrick
Welcher Film gewann 2020 als erster nicht englischsprachiger den Oscar als bester Film?|Parasite|Roma|Tiger and Dragon|Amour
Was darf man über den „Fight Club“ nicht?|Darüber sprechen|Dort Schuhe tragen|Früher gehen|Zweimal kämpfen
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
Wie heißt die Firma in „The Office“ (USA)?|Dunder Mifflin|Initech|Wernham Hogg|Sterling Cooper` },
{ id: "sport", name: "Sport", farbe: "#4d7c0f", fragen: `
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
Wie viele Minuten dauert ein Drittel beim Eishockey?|20|15|25|30` },
{ id: "literatur", name: "Literatur", farbe: "#57534e", fragen: `
Wer schrieb „Die Blechtrommel“?|Günter Grass|Heinrich Böll|Martin Walser|Siegfried Lenz
Welcher Roman beginnt mit der Verhaftung von Josef K.?|Der Process|Das Schloss|Die Verwandlung|Amerika
Wer schrieb „Die Räuber“ und „Kabale und Liebe“?|Friedrich Schiller|Gotthold Ephraim Lessing|Johann Wolfgang von Goethe|Georg Büchner
Von wem stammt „Schöne neue Welt“?|Aldous Huxley|George Orwell|Ray Bradbury|Margaret Atwood
Welcher Roman von Thomas Mann erzählt vom Verfall einer Lübecker Kaufmannsfamilie?|Buddenbrooks|Der Zauberberg|Doktor Faustus|Felix Krull
Wer schrieb „Schuld und Sühne“?|Fjodor Dostojewski|Leo Tolstoi|Anton Tschechow|Nikolai Gogol
Welches Stück von Lessing enthält die Ringparabel?|Nathan der Weise|Emilia Galotti|Minna von Barnhelm|Miss Sara Sampson
Wer ist der Autor der „Göttlichen Komödie“?|Dante Alighieri|Giovanni Boccaccio|Francesco Petrarca|Niccolò Machiavelli
Welche Irrfahrt beschreibt Homer nach dem Krieg um Troja?|Die Odyssee|Die Aeneis|Die Ilias|Die Argonautika
Wer schrieb „Stolz und Vorurteil“?|Jane Austen|Emily Brontë|Virginia Woolf|Mary Shelley
Wer schuf „Frankenstein“?|Mary Shelley|Bram Stoker|Edgar Allan Poe|Robert Louis Stevenson
Welches Theater prägte Bertolt Brecht?|Episches Theater|Absurdes Theater|Naturalistisches Theater|Commedia dell’arte
Was ist ein Sonett?|Ein Gedicht mit 14 Versen|Ein Gedicht mit 17 Silben|Ein Drama in fünf Akten|Ein Roman in Briefen
Wer schrieb „Der Fremde“?|Albert Camus|Jean-Paul Sartre|Marcel Proust|Samuel Beckett
Wer schrieb „Hundert Jahre Einsamkeit“?|Gabriel García Márquez|Isabel Allende|Mario Vargas Llosa|Jorge Luis Borges
Welche Figur kämpft bei Cervantes gegen Windmühlen?|Don Quijote|Sancho Panza|Don Juan|Gil Blas
Welche Form hat „Die Leiden des jungen Werthers“?|Briefroman|Versepos|Novelle|Tagebuchdrama
Welches Stilmittel steckt in „Der Himmel weint“?|Personifikation|Alliteration|Anapher|Ironie
Wer schrieb „Homo faber“?|Max Frisch|Friedrich Dürrenmatt|Peter Handke|Hermann Hesse
Welcher Dichter schrieb „Der Panther“?|Rainer Maria Rilke|Paul Celan|Gottfried Benn|Joseph von Eichendorff` },
{ id: "essen", name: "Essen & Trinken", farbe: "#b45309", fragen: `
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
Was passiert beim Blanchieren?|Kurz in kochendes Wasser, dann kalt abschrecken|Lange bei niedriger Hitze garen|In viel Fett ausbacken|Über Rauch haltbar machen` },
{ id: "weltraum", name: "Weltraum", farbe: "#312e81", fragen: `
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
Welcher Planet dreht sich fast liegend um die Sonne?|Uranus|Neptun|Saturn|Mars
Wer entdeckte 1610 die vier größten Jupitermonde?|Galileo Galilei|Isaac Newton|Christiaan Huygens|Edmond Halley
Was untersuchte die Mission Rosetta?|Einen Kometen|Den Merkur|Die Sonne|Einen Saturnmond
Wie lange dauert ein Umlauf der ISS um die Erde ungefähr?|90 Minuten|24 Stunden|12 Stunden|10 Minuten` },
{ id: "spiele", name: "Videospiele", farbe: "#6d28d9", fragen: `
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
Welche Reihe erzählt vom Kampf der Assassinen gegen die Templer?|Assassin’s Creed|Prince of Persia|Dishonored|Hitman
Welcher Held schleicht sich durch „Metal Gear Solid“?|Solid Snake|Sam Fisher|Agent 47|Leon Kennedy
Welche Firma betreibt die Spieleplattform Steam?|Valve|Epic Games|Ubisoft|Electronic Arts
Wie heißt der Bauernhof-Hit von Einzelentwickler ConcernedApe?|Stardew Valley|Harvest Moon|Animal Crossing|Farmville
Wer ist der männliche Held in „The Last of Us“?|Joel|Nathan Drake|Arthur Morgan|Kratos
In welcher Reihe führt man Zivilisationen rundenweise von der Steinzeit bis in die Zukunft?|Civilization|Age of Empires|Anno|StarCraft
Welche Genrebezeichnung steht für zufällige Level und dauerhaften Tod?|Roguelike|Metroidvania|Sandbox|Battle Royale` },
{ id: "erotik", name: "Erotik", farbe: "#9f1239", fragen: `
Welche griechische Gottheit gab der Erotik ihren Namen?|Eros|Dionysos|Hermes|Apollon
Aus welchem Land stammt das „Kamasutra“?|Indien|Japan|Persien|China
Wer veröffentlichte 1948 und 1953 berühmte Reports über das Sexualverhalten?|Alfred Kinsey|Sigmund Freud|Oswalt Kolle|Wilhelm Reich
Nach welchem Autor ist der Sadismus benannt?|Marquis de Sade|Giacomo Casanova|Leopold von Sacher-Masoch|Honoré de Balzac
Welcher Venezianer wurde durch die Memoiren seiner Liebschaften berühmt?|Giacomo Casanova|Marco Polo|Antonio Vivaldi|Tizian
Wer schrieb „Lady Chatterleys Liebhaber“?|D. H. Lawrence|Henry Miller|James Joyce|Oscar Wilde
Welches Hormon heißt umgangssprachlich Kuschelhormon?|Oxytocin|Adrenalin|Melatonin|Insulin
Wann kam die Antibabypille in der Bundesrepublik auf den Markt?|1961|1949|1975|1983
Welche Verhütungsmethode schützt auch vor vielen sexuell übertragbaren Infektionen?|Kondom|Pille|Hormonspirale|Verhütungsring
Wer gründete 1953 den „Playboy“?|Hugh Hefner|Larry Flynt|Bob Guccione|Helmut Newton
Welche Unternehmerin eröffnete 1962 in Flensburg den ersten Sexshop der Welt?|Beate Uhse|Alice Schwarzer|Dolly Buster|Jil Sander
Welches Hormon steuert bei allen Geschlechtern die Libido maßgeblich mit?|Testosteron|Thyroxin|Insulin|Melatonin
Wer schrieb „Fifty Shades of Grey“?|E. L. James|Stephenie Meyer|Anaïs Nin|Charlotte Roche
Wer gründete 1919 in Berlin das Institut für Sexualwissenschaft?|Magnus Hirschfeld|Sigmund Freud|Alfred Kinsey|Wilhelm Reich
Was wurde in Deutschland 1994 endgültig aus dem Strafgesetzbuch gestrichen?|Paragraf 175 gegen Homosexualität|Paragraf 218 zur Abtreibung|Das Verbot der Pille|Das Verbot von Sexshops
Wie heißen japanische Holzschnitte mit erotischen Motiven?|Shunga|Haiku|Origami|Kabuki
Welcher Tanz aus Buenos Aires galt anfangs als anrüchig?|Tango|Walzer|Flamenco|Foxtrott
Welcher Wirkstoff steckt in Viagra?|Sildenafil|Ibuprofen|Metformin|Loratadin
Welcher Film von 1992 machte Sharon Stone durch eine Verhörszene berühmt?|Basic Instinct|Eyes Wide Shut|9½ Wochen|Eine verhängnisvolle Affäre
Wofür steht das „S“ in der Abkürzung STI?|Sexuell|Seltene|Spontan|Systemisch` },
].map(k => ({ ...k, fragen: k.fragen.trim().split("\n").map(z => { const [f, ...a] = z.split("|"); return { f, a }; }) }));

// Schätzfragen. Pro Zeile: Frage | Zahl | Einheit. Bei der Einheit Jahr wird die Zahl ohne Punkt geschrieben.
const SCHAETZFRAGEN = `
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
Wie lang war die Berliner Mauer rund um West-Berlin?|155|Kilometer
In welchem Jahr wurde der Suezkanal eröffnet?|1869|Jahr
In welchem Jahr entdeckte Wilhelm Conrad Röntgen die nach ihm benannten Strahlen?|1895|Jahr
Wie viele Minuten hat eine Woche?|10080|Minuten
Wie viele Sekunden hat ein Tag?|86400|Sekunden
Wie lang ist der Nil ungefähr?|6650|Kilometer
Wie tief ist der Marianengraben an seiner tiefsten Stelle ungefähr?|10935|Meter
Wie schwer ist das Gehirn eines Erwachsenen im Schnitt ungefähr?|1400|Gramm
Wie viele Karten hat das klassische UNO-Spiel?|108|Karten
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
`.trim().split("\n").map(z => { const [f, zahl, einheit] = z.split("|"); return { f, zahl: +zahl, einheit }; });

// Schwere Fragen an der Barriere vor dem Ziel, gleiches Format wie oben
const BARRIERE = { id: "barriere", name: "Barriere", farbe: "#8c1a24", fragen: `
Welcher Satz begrenzt jedes widerspruchsfreie, hinreichend starke formale System?|Gödelscher Unvollständigkeitssatz|Satz des Euklid|Fermats letzter Satz|Satz von Bayes
Welche Schlacht beendete 1453 das Byzantinische Reich?|Fall von Konstantinopel|Schlacht bei Manzikert|Schlacht bei Lepanto|Schlacht auf dem Amselfeld
Welcher Philosoph schrieb die „Kritik der reinen Vernunft“?|Immanuel Kant|Georg W. F. Hegel|Arthur Schopenhauer|Gottfried W. Leibniz
Welches Enzym schreibt in Retroviren RNA in DNA um?|Reverse Transkriptase|RNA-Polymerase|Ligase|Helikase
Wie heißt die Hauptstadt von Kasachstan heute?|Astana|Almaty|Taschkent|Bischkek
Welches Teilchen wurde 2012 am CERN nachgewiesen?|Higgs-Boson|Neutrino|Positron|Top-Quark
Wer schrieb „Ulysses“?|James Joyce|Marcel Proust|T. S. Eliot|Ezra Pound
Welche Laufzeit hat Mergesort im schlechtesten Fall?|O(n log n)|O(n²)|O(n)|O(log n)
Welcher Vertrag gründete 1957 die Europäische Wirtschaftsgemeinschaft?|Römische Verträge|Vertrag von Maastricht|Vertrag von Lissabon|Schengener Abkommen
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
Welcher Staat hat die meisten Pyramiden der Welt?|Sudan|Ägypten|Mexiko|Peru
Welches Schiff brachte Charles Darwin um die Welt?|HMS Beagle|HMS Endeavour|HMS Victory|HMS Bounty
Welcher Architekt entwarf das Guggenheim-Museum in Bilbao?|Frank Gehry|Norman Foster|Zaha Hadid|Renzo Piano
Welche Schicht der Atmosphäre enthält den Großteil des Ozons?|Stratosphäre|Troposphäre|Mesosphäre|Thermosphäre
Welcher Friede beendete 1918 den Krieg zwischen Russland und den Mittelmächten?|Brest-Litowsk|Versailles|Trianon|Sèvres
Welche Oper von Verdi spielt im alten Ägypten?|Aida|Nabucco|Otello|Rigoletto
Welches Metall hat den höchsten Schmelzpunkt?|Wolfram|Platin|Titan|Eisen
Wer formulierte den kategorischen Imperativ?|Immanuel Kant|Friedrich Nietzsche|Jean-Jacques Rousseau|David Hume
Welche Zellen des Immunsystems bilden Antikörper?|Plasmazellen|T-Killerzellen|Makrophagen|Thrombozyten
In welcher Stadt tagte 1814 und 1815 der Kongress zur Neuordnung Europas?|Wien|Paris|Berlin|London
Welcher Mathematiker bewies 1994 Fermats letzten Satz?|Andrew Wiles|Grigori Perelman|Terence Tao|John Nash
Welche Insel ist die größte im Mittelmeer?|Sizilien|Sardinien|Zypern|Kreta
`.trim().split("\n").map(z => { const [f, ...a] = z.split("|"); return { f, a }; }) };
