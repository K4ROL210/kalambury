// Hasła do gry. Aby dodać nowe, dopisz je w odpowiedniej kategorii.
const HASLA = {
  "Sport": [
    "Skok na nartach", "Gra w golfa", "Stanie na rękach", "Podnoszenie sztangi", "Rzut oszczepem",
    "Pchnięcie kulą", "Rzut dyskiem", "Skok w dal", "Skok przez płotki", "Start sprintera z bloków",
    "Pływanie kraulem", "Pływanie żabką", "Skok do wody na główkę", "Wiosłowanie w kajaku", "Surfing",
    "Jazda na snowboardzie", "Zjazd slalomem na nartach", "Bieg na nartach", "Jazda figurowa na lodzie", "Łyżwiarstwo", "Jazda na deskorolce",
    "Jazda na rowerze", "Jazda konna", "Strzelanie z łuku", "Boks", "Walka sumo",
    "Szermierka", "Kopnięcie karate", "Serwis w tenisie", "Gra w squasha", "Gra w ping-ponga",
    "Siatkówka", "Koszykówka", "Rzut karny w piłce nożnej", "Obrona bramkarza", "Wrzut piłki z autu",
    "Gra w kręgle", "Gra w bilard", "Rzucanie lotkami do tarczy", "Skakanie na skakance", "Robienie pompek",
    "Robienie brzuszków", "Przysiady", "Pajacyki", "Podciąganie na drążku", "Kręcenie hula-hopem",
    "Wspinaczka", "Przeciąganie liny", "Curling", "Uderzenie kijem baseballowym", "Joga: pozycja drzewa"
  ],
  "Łazienka i uroda": [
    "Mycie zębów", "Golenie się", "Branie prysznica", "Mycie włosów", "Suszenie włosów suszarką",
    "Czesanie włosów", "Malowanie paznokci", "Malowanie ust szminką", "Malowanie rzęs", "Używanie dezodorantu",
    "Psikanie się perfumami", "Nitkowanie zębów", "Płukanie gardła", "Obcinanie paznokci u stóp", "Czyszczenie uszu patyczkiem",
    "Zakładanie soczewek", "Smarowanie się kremem do opalania", "Wycieranie pleców ręcznikiem", "Siedzenie na toalecie", "Wyciskanie pryszcza"
  ],
  "Dom i kuchnia": [
    "Odkurzanie", "Mycie okien", "Zamiatanie podłogi", "Prasowanie", "Wieszanie prania",
    "Zmywanie naczyń", "Ścielenie łóżka", "Wkręcanie żarówki", "Wbijanie gwoździa", "Wiercenie dziury w ścianie",
    "Malowanie ściany wałkiem", "Piłowanie deski", "Przepychanie toalety", "Składanie koszulki", "Trzepanie dywanu",
    "Krojenie cebuli", "Wałkowanie ciasta", "Ubijanie piany", "Podrzucanie naleśnika na patelni", "Obieranie ziemniaków",
    "Rozbijanie jajka", "Tarcie sera na tarce", "Otwieranie wina korkociągiem", "Otwieranie słoika", "Mieszanie zupy w garnku",
    "Solenie potrawy", "Parzenie herbaty", "Lepienie pierogów", "Kręcenie pizzy w powietrzu", "Wyrzucanie śmieci"
  ],
  "Jedzenie i picie": [
    "Jedzenie spaghetti", "Jedzenie pałeczkami", "Obieranie i jedzenie banana", "Lizanie loda", "Jedzenie kukurydzy z kolby",
    "Picie przez słomkę", "Picie gorącej kawy", "Wznoszenie toastu", "Dmuchanie balonówki", "Jedzenie bardzo ostrej papryczki",
    "Jedzenie hamburgera", "Jedzenie zupy łyżką", "Gryzienie jabłka", "Jedzenie popcornu w kinie", "Ssanie cytryny"
  ],
  "Muzyka i taniec": [
    "Granie na bębenkach", "Gra na gitarze", "Gra na pianinie", "Gra na skrzypcach", "Gra na flecie",
    "Gra na trąbce", "Gra na harfie", "Gra na akordeonie", "Gra na perkusji", "Gra na trójkącie",
    "Dyrygowanie orkiestrą", "Miksowanie płyt przez DJ-a", "Śpiewanie do mikrofonu", "Taniec baletnicy", "Walc",
    "Kaczuszki", "Macarena", "Taniec na rurze", "Breakdance", "Moonwalk"
  ],
  "Na co dzień": [
    "Robienie sobie selfie", "Prowadzenie samochodu", "Tankowanie samochodu", "Zmiana koła w samochodzie", "Pisanie na klawiaturze",
    "Rozmowa przez telefon", "Wypłacanie pieniędzy z bankomatu", "Wiązanie butów", "Wiązanie krawata", "Zapinanie kurtki",
    "Zakładanie rajstop", "Zakładanie obcisłych spodni", "Otwieranie parasola", "Czytanie gazety", "Czytanie książki",
    "Nawlekanie igły", "Zmienianie pieluchy", "Usypianie niemowlaka", "Pchanie wózka w sklepie", "Spacer z ciągnącym psem",
    "Łapanie autostopu", "Zatrzymywanie taksówki", "Bieg do odjeżdżającego autobusu", "Niesienie ciężkich zakupów", "Ciągnięcie walizki",
    "Kichanie", "Ziewanie i przeciąganie się", "Zabijanie komara", "Drapanie się po plecach", "Zapalanie zapałki",
    "Oglądanie telewizji z pilotem", "Wchodzenie po schodach", "Stanie w zatłoczonym autobusie", "Pukanie do drzwi", "Szukanie kluczy w kieszeniach"
  ],
  "Praca i zawody": [
    "Kierowanie ruchem przez policjanta", "Strzyżenie klienta u fryzjera", "Robienie zdjęć aparatem", "Osłuchiwanie pacjenta stetoskopem", "Robienie zastrzyku",
    "Masaż serca", "Borowanie zęba", "Dojenie krowy", "Koszenie trawy", "Kopanie dołu łopatą",
    "Rąbanie drewna", "Grabienie liści", "Podlewanie kwiatów", "Gaszenie pożaru wężem", "Murowanie ściany",
    "Malowanie obrazu", "Lepienie garnka na kole", "Kelner niosący tacę", "Pokaz bezpieczeństwa stewardesy", "Robienie masażu"
  ],
  "Zabawa i wypoczynek": [
    "Łowienie ryb", "Puszczanie latawca", "Lepienie bałwana", "Rzucanie śnieżkami", "Robienie orzełka na śniegu",
    "Odśnieżanie samochodu", "Ubieranie choinki", "Zdmuchiwanie świeczek na torcie", "Pompowanie balonu", "Żonglowanie",
    "Chodzenie po linie", "Gra w klasy", "Zabawa w chowanego", "Puszczanie baniek mydlanych", "Opalanie się na leżaku",
    "Puszczanie kaczek na wodzie", "Rozbijanie namiotu", "Grzanie się przy ognisku", "Zbieranie grzybów", "Patrzenie przez lornetkę",
    "Jazda kolejką górską", "Skok na bungee", "Skok ze spadochronem", "Gra na konsoli", "Układanie kostki Rubika",
    "Rozdawanie kart", "Rzut kostką do gry", "Sztuczka z królikiem z kapelusza", "Huśtanie się na huśtawce", "Oświadczyny",
    "Medytacja", "Wykrywacz metalu"
  ]
};
