// Svi podaci aplikacije. Menja se samo ovde; izgled i logika su u index.html.
// Godine i snage su orijentacione: izvori se razlikuju za godinu-dve i po normi merenja snage.

const SISTEMI = [
  ["motor", "Motor"], ["menjac", "Menjač"], ["hidraulika", "Hidraulika"], ["elektrika", "Kabina i elektrika"],
  ["izduv", "Izduv i AdBlue"], ["prednji", "Prednji most"], ["zadnji", "Zadnji most, kočnice, kardan"]
];

// tip: vario | meh | struja   grupa: nova | vario | stara
const SERIJE = [
  { id: "200v3", ime: "200 Vario (V, F, P)", modeli: "207, 208, 209, 210, 211", god: "od 2020.", ps: [79, 124], motor: "AGCO Power, 3 cilindra, 3,3 l", tip: "vario", grupa: "nova", opis: "Uski traktori za voćnjak i vinograd, treća generacija." },
  { id: "300v5", ime: "300 Vario Gen4 i Gen5", modeli: "311, 312, 313, 314 i naslednici", god: "od 2020.", ps: [113, 152], motor: "AGCO Power, 4 cilindra, 4,4 l", tip: "vario", grupa: "nova", opis: "Kompaktan i lak, za stočarstvo, livadu i utovarivač. Najjači ima 152 KS uz DynamicPerformance." },
  { id: "500v4", ime: "500 Vario Gen4", modeli: "513, 514, 515, 516", god: "od 2025.", ps: [134, 174], motor: "AGCO Power, 4 cilindra", tip: "vario", grupa: "nova", opis: "Univerzalac srednje klase. Vrh opsega je sa DynamicPerformance." },
  { id: "600v", ime: "600 Vario", modeli: "614, 616, 618, 620", god: "od 2023.", ps: [149, 224], motor: "AGCO Power CORE50, 4 cilindra, 5,0 l", tip: "vario", grupa: "nova", opis: "Četvorocilindraš sa snagom šestocilindraša. 209 KS, uz DynamicPerformance 224 KS." },
  { id: "700v7", ime: "700 Vario Gen7", modeli: "720, 722, 724, 726, 728", god: "od 2022.", ps: [203, 303], motor: "AGCO Power CORE75, 6 cilindara, 7,5 l", tip: "vario", grupa: "nova", opis: "VarioDrive pogon, bez biranja opsega polje/put." },
  { id: "800v5", ime: "800 Vario Gen5", modeli: "826, 829, 832", god: "od 2024.", ps: [260, 343], motor: "AGCO Power, 6 cilindara", tip: "vario", grupa: "nova", opis: "Teška ratarska klasa u kompaktnijem telu." },
  { id: "900v7", ime: "900 Vario Gen6 i Gen7", modeli: "930, 933, 936, 939, 942", god: "od 2019.", ps: [296, 415], motor: "MAN, 6 cilindara, 9,0 l", tip: "vario", grupa: "nova", opis: "VarioDrive, obrtni moment 1.550 do 1.970 Nm." },
  { id: "1000v", ime: "1000 Vario", modeli: "1038, 1042, 1046, 1050; Gen4: 1040, 1044, 1048, 1052", god: "od 2015.", ps: [380, 550], motor: "MAN, 6 cilindara, 12,4 l", tip: "vario", grupa: "nova", opis: "Najjači standardni traktor sa točkovima iz ove kuće." },
  { id: "mt", ime: "900 MT i 1100 MT, gusenični", modeli: "938, 940, 943 MT; 1151, 1156, 1162, 1167 MT", god: "od 2017.", ps: [380, 673], motor: "MAN, 6 ili 12 cilindara", tip: "vario", grupa: "nova", opis: "Gusenični traktori iz SAD. Nova generacija 1100 MT najavljena je 2026." },
  { id: "e100", ime: "e100 Vario, električni", modeli: "e107 V, e107 S", god: "od 2024.", ps: [68, 90], motor: "Baterija 100 kWh, oko 4 do 7 sati rada", tip: "struja", grupa: "nova", opis: "Punjenje od 20 do 80 % za oko 45 minuta na brzom punjaču." },

  { id: "200v1", ime: "200 Vario, prve generacije", modeli: "207, 208, 209, 210, 211", god: "2009–2020.", ps: [70, 111], motor: "AGCO Sisu Power, 3 cilindra, 3,3 l", tip: "vario", grupa: "vario", opis: "Standardna, voćarska i vinogradarska izvedba." },
  { id: "300v1", ime: "300 Vario", modeli: "309, 310, 311, 312, 313", god: "2006–2020.", ps: [95, 135], motor: "4 cilindra", tip: "vario", grupa: "vario", opis: "Prvi 300 sa bezstepenim menjačem; od 2014. kao S4." },
  { id: "400v1", ime: "Farmer 400 Vario", modeli: "409, 410, 411, 412", god: "1999–2006.", ps: [86, 125], motor: "Deutz, 4 cilindra", tip: "vario", grupa: "vario", opis: "Prva mala serija sa Vario menjačem." },
  { id: "400v2", ime: "400 Vario", modeli: "411, 412, 413, 414, 415", god: "2006–2012.", ps: [115, 155], motor: "Deutz, 4 cilindra", tip: "vario", grupa: "vario", opis: "TMS upravljanje kao dodatna oprema." },
  { id: "500v1", ime: "500 Vario SCR i S4", modeli: "512, 513, 514, 516", god: "2012–2022.", ps: [125, 165], motor: "Deutz, 4 cilindra, 4,0 l", tip: "vario", grupa: "vario", opis: "Zamenio 400 Vario. AdBlue na svim modelima." },
  { id: "700v1", ime: "Favorit 700 Vario", modeli: "711, 712, 714, 716", god: "1998–2006.", ps: [115, 165], motor: "Deutz, 6 cilindara", tip: "vario", grupa: "vario", opis: "Prva generacija sedamstotke." },
  { id: "700v3", ime: "700 Vario i 700 TMS", modeli: "712, 714, 716, 718", god: "2006–2012.", ps: [125, 180], motor: "Deutz, 6 cilindara, 6,1 l", tip: "vario", grupa: "vario", opis: "Veoma tražena serija, bez AdBlue." },
  { id: "700v4", ime: "700 Vario SCR, S4, Gen6", modeli: "714, 716, 718, 720, 722, 724", god: "2011–2022.", ps: [144, 237], motor: "Deutz, 6 cilindara, 6,1 l", tip: "vario", grupa: "vario", opis: "VisioPlus kabina. SCR do 2014, posle S4 sa EGR i filterom čestica." },
  { id: "800v1", ime: "800 Vario i 800 TMS", modeli: "815, 817, 818, 820", god: "2002–2011.", ps: [150, 205], motor: "Deutz, 6 cilindara", tip: "vario", grupa: "vario", opis: "820 TMS je traženi polovnjak bez AdBlue." },
  { id: "800v3", ime: "800 Vario SCR i S4", modeli: "819, 822, 824, 826, 828", god: "2010–2021.", ps: [190, 287], motor: "Deutz, 6 cilindara, 6,1 l", tip: "vario", grupa: "vario", opis: "Kod kupovine tražiti papire o sanaciji motora." },
  { id: "900v1", ime: "Favorit 900 Vario", modeli: "916, 920, 924, 926, 930", god: "1995–2006.", ps: [170, 310], motor: "MAN, 6 cilindara, 6,9 l", tip: "vario", grupa: "vario", opis: "926 je prvi veliki traktor sa Vario menjačem (260 KS)." },
  { id: "900v3", ime: "900 Vario TMS, SCR, S4", modeli: "922, 924, 927, 930, 933, 936, 939", god: "2006–2019.", ps: [220, 396], motor: "Deutz, 6 cilindara, 7,1 do 7,8 l", tip: "vario", grupa: "vario", opis: "Tri generacije sa Deutz motorom, pre prelaska na MAN." },

  { id: "dieselross", ime: "Dieselross", modeli: "6 PS, F9, F12, F15, F18, F20, F24, F28, F40", god: "1930–1959.", ps: [6, 40], motor: "Deutz i MWM, 1 do 3 cilindra", tip: "meh", grupa: "stara", opis: "Traktor kojim je sve počelo. Kolekcionarski." },
  { id: "fix", ime: "Fix", modeli: "Fix 1, 2, 2D, 2E, 16", god: "1958–1970.", ps: [12, 19], motor: "MWM", tip: "meh", grupa: "stara", opis: "Mali traktor za male posede." },
  { id: "farmer1", ime: "Farmer, prva serija", modeli: "Farmer 1, 2, 2D, 3S, 4S, 5S", god: "1958–1973.", ps: [24, 65], motor: "MWM", tip: "meh", grupa: "stara", opis: "Farmer 2 doneo je turbo-spojku. Farmer 4S ima 55 KS." },
  { id: "favorit1", ime: "Favorit, prva serija", modeli: "Favorit 1, 2, 3, 4S, 10S, 11S, 12S", god: "1958–1975.", ps: [40, 120], motor: "MWM", tip: "meh", grupa: "stara", opis: "Veća klasa tog vremena." },
  { id: "farmer100", ime: "Farmer 100", modeli: "102, 103, 104, 105, 106, 108 (S, LS)", god: "1972–1980.", ps: [48, 80], motor: "MWM", tip: "meh", grupa: "stara", opis: "Direktan prethodnik serije 300." },
  { id: "farmer200", ime: "Farmer 200", modeli: "200, 201, 203, 204, 205, 240, 250, 260, 270, 275, 280", god: "1974–2003.", ps: [35, 80], motor: "MWM, kasnije Deutz", tip: "meh", grupa: "stara", opis: "Mala klasa i uske V, K i P izvedbe za voćnjak." },
  { id: "farmer300", ime: "Farmer 300", modeli: "303, 304, 305, 306, 307, 308, 309, 310, 311, 312 (LS, LSA, C)", god: "1980–2000.", ps: [60, 125], motor: "MWM 226; C modeli Deutz", tip: "meh", grupa: "stara", opis: "Najrasprostranjeniji stariji Fendt. Turbo-spojka i 40 km/h." },
  { id: "favorit600", ime: "Favorit 600", modeli: "610, 611, 612, 614, 615, 620, 622, 626", god: "1972–1993.", ps: [100, 252], motor: "MWM; najveći modeli MAN", tip: "meh", grupa: "stara", opis: "Velika klasa sa 6 cilindara." },
  { id: "favorit500", ime: "Favorit 500 C", modeli: "509, 510, 511, 512, 514, 515 C", god: "1993–1999.", ps: [95, 150], motor: "MWM TD 226, 4 i 6 cilindara", tip: "meh", grupa: "stara", opis: "Turboshift menjač, poslednji pre Varija." },
  { id: "favorit800", ime: "Favorit 800", modeli: "816, 818, 822, 824", god: "1993–2002.", ps: [165, 230], motor: "MAN D 0826, 6 cilindara, 6,9 l", tip: "meh", grupa: "stara", opis: "Oslonjena osovina i 50 km/h." },
  { id: "gt", ime: "GT nosač oruđa", modeli: "F 220, 231, 250, 345, 360, 365, 370, 380, 390, 395 GT", god: "1957–2004.", ps: [12, 115], motor: "MWM i Deutz, ispod kabine", tip: "meh", grupa: "stara", opis: "Radni prostor je ispred vozača." },
  { id: "xylon", ime: "Xylon", modeli: "520, 522, 524", god: "1994–2004.", ps: [110, 140], motor: "MAN, 4 cilindra", tip: "meh", grupa: "stara", opis: "Sistemski traktor sa kabinom u sredini. Retki delovi." }
];

const IZV = {
  fwi: ["Farmers Weekly", "https://www.fwi.co.uk/machinery/tractors/fendt-tractors-common-problems-and-how-to-fix-them"],
  profi: ["Profi, test polovnih 828", "https://www.profi.co.uk/test-centre/fendt-828-vario-scr-and-vario-s4-tactors-not-quite-a-fan-favorit/"],
  ny: ["Nick Young Tractor Parts", "https://www.nytractorparts.co.uk/resources/fendt-vario-transmission-common-problems-warning-signs-and-maintenance"],
  landtreff: ["Landtreff, forum vlasnika", "https://www.landtreff.de/threads/kaufueberlegungen-fendt-farmer-310-lsa.106974/"],
  deutz: ["Deutzforum, iskustva", "https://www.deutzforum.de/threads/fendt-farmer.37460/"],
  agridiag: ["AgriDiagInfo", "https://agridiaginfo.co.uk/top-10-most-common-fendt-tractor-problems/"]
};
const SVI_VARIO = SERIJE.filter(s => s.tip === "vario").map(s => s.id);
const SCR = ["200v3", "300v5", "500v4", "600v", "700v7", "800v5", "900v7", "1000v", "500v1", "700v4", "800v3", "900v3"];
const STARI = ["farmer100", "farmer200", "farmer300", "favorit500", "favorit600", "favorit800"];

// tezina: 3 = stani odmah, 2 = reši uskoro, 1 = prati.  izvor bez vrednosti = opšta dijagnostika
const KVAROVI = [
  { sis: "motor", tezina: 3, ime: "Naslage ugljenika i oštećene košuljice cilindara", serije: ["800v3", "900v3"], znak: "Raste potrošnja ulja, plavičast dim, pad snage. U težim slučajevima strada blok motora.", uzrok: "Na S4 motorima sa EGR i filterom čestica ugljenik se skuplja na vrhu cilindra.", resenje: "Fabrička sanacija su nazubljene košuljice koje skidaju naslage. Kod kupovine tražiti račun da je ugrađeno, naročito za 828.", izvor: ["fwi", "profi"] },
  { sis: "menjac", tezina: 3, ime: "Otkaz Vario menjača ML180", serije: ["700v1", "700v3", "700v4"], znak: "Gubi vuču kad se zagreje, ulje se pregreva, javlja se kod iz grupe 4.1.", uzrok: "Naglo puštanje gasa pri velikoj brzini i težak rad u putnom opsegu. Staro ulje ubrzava kvar.", resenje: "Težak rad u polju samo u poljskom opsegu. Ulje i filteri na vreme. Remont radi samo servis sa iskustvom na Variju.", izvor: ["fwi"] },
  { sis: "menjac", tezina: 3, ime: "Izlizana cev ulja menjača uz šasiju", serije: ["700v1", "700v3", "700v4", "900v1", "900v3"], znak: "Vlažna cev ili kap ulja ispod traktora nedeljama pre pucanja.", uzrok: "Cev zbog vibracija tare o nosače i kablove. Kad pukne, menjač ostaje bez ulja.", resenje: "Pri svakom servisu pregledati cevi duž šasije, obložiti dodirna mesta. Ako cev pukne, odmah ugasiti motor.", izvor: ["ny"] },
  { sis: "motor", tezina: 2, ime: "Ležaj viskoznog ventilatora", serije: ["700v1", "700v3", "700v4", "800v1", "800v3", "900v1", "900v3"], znak: "Zujanje spreda, ventilator ima zazor kad se pomeri rukom.", uzrok: "Istrošen ležaj.", resenje: "Proveriti zazor na ugašenom motoru. Zameniti pre nego što ventilator ošteti hladnjak.", izvor: ["fwi", "profi"] },
  { sis: "elektrika", tezina: 1, ime: "Čaure amortizera kabine", serije: ["700v1", "700v3", "700v4", "800v1", "800v3"], znak: "Kabina lupa i njiše se na lošem putu.", uzrok: "Gumene čaure propadaju od brze vožnje po rupama.", resenje: "Zameniti čaure u kompletu, pregledati i amortizere.", izvor: ["fwi"] },
  { sis: "prednji", tezina: 2, ime: "Krajevi spona i čaure prednjeg mosta", serije: ["700v1", "700v3", "700v4", "800v1", "800v3"], znak: "Prazan hod volana, traktor pliva na putu, gume se troše neravnomerno.", uzrok: "Veliko opterećenje mosta i zazor na svim zglobovima.", resenje: "Podići prednji kraj i proveriti zazor. Posle zamene podesiti trap.", izvor: ["fwi", "profi"] },
  { sis: "zadnji", tezina: 2, ime: "Elektromagnetni ventili kardana i prednje vuče", serije: ["500v1", "700v4", "800v3"], znak: "Kardan ili prednja vuča se ne uključuju, ili ostaju uključeni.", uzrok: "Neispravan ventil na traktorima građenim posle 2014.", resenje: "Izmeriti napon na ventilu, očistiti konektor, zatim zameniti ventil.", izvor: ["fwi"] },
  { sis: "izduv", tezina: 2, ime: "Napukla pregrada i izduv", serije: ["700v1", "700v3", "700v4"], znak: "Miris gasova, čađ oko spoja, vibracija i buka.", uzrok: "Pukotina pregrade iza motora povlači i izduv.", resenje: "Većinom može da se zavari, ili se menja izduv.", izvor: ["fwi"] },
  { sis: "motor", tezina: 1, ime: "Stvrdnuti nosači motora i procurela creva", serije: ["800v3"], znak: "Vibracije u praznom hodu, masni tragovi oko creva.", uzrok: "Starenje gume.", resenje: "Zameniti nosače i sva sumnjiva creva zajedno.", izvor: ["profi"] },
  { sis: "izduv", tezina: 2, ime: "AdBlue: kristali, dizna, pumpa ili NOx senzor", serije: SCR, znak: "Upozorenje na ekranu, smanjena snaga, ograničena brzina.", uzrok: "Kristalisan ili star AdBlue, zapušena dizna, neispravan senzor ili pumpa.", resenje: "Proveriti nivo i kvalitet tečnosti, očistiti diznu, pa očitati kod dijagnostikom. Koristiti samo AdBlue po ISO 22241.", izvor: ["agridiag"] },
  { sis: "izduv", tezina: 2, ime: "EGR i filter čestica", serije: ["500v1", "700v4", "800v3", "900v3"], znak: "Česta regeneracija, gubitak snage, veća potrošnja.", uzrok: "Naslage u EGR vodovima i filteru, najčešće zbog mnogo rada u praznom hodu. SCR modeli do 2014. uglavnom nisu pogođeni.", resenje: "Pokrenuti stacionarnu regeneraciju, očistiti EGR, izbegavati dug prazan hod.", izvor: ["fwi"] },

  { sis: "motor", tezina: 2, ime: "Zaptivke košuljica na MWM 226", serije: ["farmer300", "favorit500"], znak: "Nestaje rashladna tečnost, ulje postaje mlečno, pritisak u hladnjaku.", uzrok: "Gumice košuljica vremenom popuštaju; vlasnici ih smatraju potrošnim delom.", resenje: "Ne voziti sa vodom u ulju. Zameniti zaptivke na svim cilindrima. Vlasnici pominju oko 1.000 € po cilindru.", izvor: ["landtreff"] },
  { sis: "menjac", tezina: 2, ime: "Sinhroni i menjač na visokim satima", serije: ["farmer300"], znak: "Škripi pri ubacivanju, ispada iz brzine, ručica se zaglavi.", uzrok: "Istrošeni sinhroni prstenovi; prijavljen je kvar menjača na oko 9.000 sati.", resenje: "Prvo proveriti ulje i podešenost spojke. Zamena sinhrona traži otvaranje menjača.", izvor: ["landtreff", "deutz"] },
  { sis: "zadnji", tezina: 2, ime: "Spojka kardana", serije: ["farmer300"], znak: "Kardan staje pod opterećenjem ili se vrti kad je isključen.", uzrok: "Istrošene lamele ili nizak pritisak ulja.", resenje: "Izmeriti pritisak, očistiti filter, pa zameniti lamele i zaptivke.", izvor: ["landtreff"] },
  { sis: "zadnji", tezina: 3, ime: "Istrošene kočnice", serije: STARI, znak: "Papučica propada, traktor vuče u stranu, dug put kočenja.", uzrok: "Istrošene obloge ili cilindar koji curi.", resenje: "Ne izlaziti na put. Proveriti tečnost, cilindre i obloge na obe strane.", izvor: ["deutz"] },
  { sis: "elektrika", tezina: 2, ime: "Prignječeni kablovi i loša masa", serije: ["farmer300", "favorit500", "favorit800"], znak: "Instrumenti skaču, svetla trepere, povremeno neće da upali.", uzrok: "Uklještena instalacija i oksidisali spojevi mase.", resenje: "Očistiti mase na šasiji i menjaču, pregledati snop kod kabine, zameniti oštećene kablove.", izvor: ["deutz"] },
  { sis: "menjac", tezina: 2, ime: "Turbo-spojka curi ili proklizava", serije: ["farmer1", "farmer100", "farmer200", "farmer300", "favorit500", "favorit600", "favorit800"], znak: "Slabo kreće pod teretom, ulje oko zvona, miris pregrejanog ulja.", uzrok: "Nizak nivo ulja u spojci ili istrošena zaptivka.", resenje: "Proveriti nivo prema uputstvu. Ako opet padne, zameniti zaptivke." },

  { sis: "motor", tezina: 3, ime: "Pregrevanje motora", serije: ["*"], znak: "Raste temperatura, ekran upozorava, snaga se smanjuje.", uzrok: "Najčešće prljav hladnjak, zatim nizak nivo tečnosti, termostat, pumpa vode ili remen.", resenje: "Smanjiti opterećenje i pustiti da se ohladi. Hladnjak ne otvarati vruć. Izduvati saće iznutra ka spolja." },
  { sis: "motor", tezina: 2, ime: "Teško pali ili gubi snagu", serije: ["*"], znak: "Dugo vergla, trza pod opterećenjem, crn ili beo dim.", uzrok: "Zapušen filter goriva, vazduh u gorivu, voda u rezervoaru, slab akumulator ili zapušen filter vazduha.", resenje: "Ići redom: akumulator, filter goriva i odvajač vode, spojevi cevi, filter vazduha, zatim pumpa i dizne." },
  { sis: "hidraulika", tezina: 2, ime: "Podizač neće da diže ili tone", serije: ["*"], znak: "Spor je, spušta se sam ili se zaustavi na pola.", uzrok: "Malo ulja, zapušen filter, istrošene zaptivke cilindra ili senzor položaja.", resenje: "Proveriti nivo i filter. Ako tone sa ugašenim motorom, curi cilindar ili ventil. Na Variju proveriti i kalibraciju senzora." },
  { sis: "hidraulika", tezina: 1, ime: "Curenje na brzim spojnicama", serije: ["*"], znak: "Masne spojnice i prljavština, pad nivoa ulja.", uzrok: "Istrošene gumice ili prljavština u spojnici.", resenje: "Rasteretiti pritisak, očistiti, zameniti gumice. Uvek stavljati poklopce." },
  { sis: "menjac", tezina: 2, ime: "Vario trza ili se ne odaziva na džojstik", serije: SVI_VARIO, znak: "Cima pri polasku, prazan hod na komandi, poruka na ekranu.", uzrok: "Nekalibrisana spojka ili papučica, slab napon, loš konektor, staro ulje.", resenje: "Proveriti napon akumulatora i nivo ulja, očitati kod, pa kalibrisati u servisu." },
  { sis: "elektrika", tezina: 1, ime: "Klima slabo hladi", serije: ["*"], znak: "Topao vazduh, slabo duva.", uzrok: "Prljav filter kabine ili kondenzator, malo gasa.", resenje: "Zameniti filter kabine i izduvati kondenzator. Punjenje gasa radi ovlašćen servis." },
  { sis: "prednji", tezina: 2, ime: "Curenje na glavčini prednjeg točka", serije: ["*"], znak: "Mastan naplatak sa unutrašnje strane.", uzrok: "Istrošen semering, često i ležaj.", resenje: "Proveriti nivo ulja u reduktoru, zameniti semering i pregledati ležaj." }
];

// Kodovi iz starijih tabela za Vario 400/700/800/900 (do oko 2007) i 200 Vario.
const KODOVI = [
  ["1.1.01", "motor", "Elektronika motora: prekid veze upravljačke jedinice ili signal papučice gasa", "Izvori se razlikuju po modelu. Proveriti konektore i senzor gasa."],
  ["1.1.03", "motor", "Senzor nožnog gasa (B029, B038)", "Ograničen rad. Proveriti kabl, zatim zameniti senzor."],
  ["1.1.05", "motor", "Podešavanje motora nije učitano", "TMS ne radi. Potrebna dijagnostika."],
  ["1.1.9E", "elektrika", "Prekid CAN veze između jedinica A002 i A004", "Proveriti konektore, napon i masu."],
  ["1.1.A0", "motor", "Signal pritiska je van opsega (A021)", "Smanjena snaga. Proveriti senzor pritiska i vodove."],
  ["1.1.F1", "izduv", "Greška povezana sa filterom čestica, prijavljena na 826", "Smanjena snaga. Očitati dijagnostikom."],
  ["1.2.31", "motor", "Previsoka temperatura rashladne tečnosti (B048)", "Očistiti hladnjak, proveriti nivo, pa senzor B048."],
  ["4.1.01", "menjac", "Prekidač ubrzanja na džojstiku", "Proveriti džojstik i konektor."],
  ["4.1.04", "menjac", "Senzor papučice spojke (B017)", "Tempomat i TMS ne rade. Proveriti senzor i kalibraciju. Na nekim 900 kod znači nadzor prenosnog odnosa."],
  ["4.1.05", "menjac", "Senzor visokog pritiska II", "Proveriti konektor i senzor pritiska."],
  ["4.1.07", "menjac", "Senzor visokog pritiska", "Vršna opterećenja menjača se više ne prate. Ne opterećivati, zvati servis."],
  ["4.1.21", "menjac", "Senzor vožnje unazad (S045)", "Obrnuti način vožnje ne radi. Proveriti prekidač."],
  ["5.1.33", "prednji", "Elektromagnetni ventil prednje vuče", "Prednja vuča ostaje uključena. Proveriti ventil i kabl."],
  ["6.1.05", "zadnji", "Senzor obrtaja kardana", "Kardan se pali samo dugmetom iz kabine. Proveriti senzor."],
  ["6.1.10", "zadnji", "Senzor obrtaja kardana, signal", "Proveriti kabl i senzor."],
  ["8.1.B0", "hidraulika", "Senzor položaja zadnjeg podizača nije kalibrisan (B030)", "Radi samo spoljno dugme. Potrebna kalibracija, kod 8002."],
  ["8.3.22", "hidraulika", "Senzor položaja zadnjeg podizača (B030), prekid signala", "Podizač je zaključan. Proveriti kabl i napajanje 9,5 V."]
];

// broj = proveren na sajtu prodavca (izvor). Bez broja: naći po broju šasije u AGCO Parts Books.
const DELOVI = [
  { sis: "motor", ime: "Filter motornog ulja", broj: "F836200510010", za: "712 do 724 Vario, 828 Vario SCR", zamena: "Fleetguard LF3827", izvor: "https://www.mkhmachinery.com/product/oil-filter-element-for-fendt-vario-712-714-716-718-720-722-724-tractors/" },
  { sis: "motor", ime: "Filter motornog ulja", broj: "W 962", za: "Farmer 309 LSA", zamena: "Mann. Prodavci navode varijante W 962/28 i W 962/38; uporedi sa starim", izvor: "https://www.malpasonline.co.uk/s/m/fendt-farmer-309-lsa" },
  { sis: "motor", ime: "Filter vazduha", broj: "H737200092100", za: "714 do 724 Vario SCR", zamena: "AGCO 72442542", izvor: "https://www.amazon.com/JXGZXJMY-72442542-73337834-H737200092100-Compatible/dp/B0FF3L7LFX" },
  { sis: "motor", ime: "Komplet filtera za ceo servis", broj: "FK86512", za: "716 Vario, serija od 2006.", zamena: "Ulje, gorivo, vazduh, hidraulika, menjač i kabina", izvor: "https://ricoeurope.com/gb/filter-service-kits/73364-fendt-vario-716-filter-service-kit-5059597511951.html" },
  { sis: "motor", ime: "Pumpa za vodu", broj: "F731200610010", za: "Proveri model kod prodavca", zamena: "BEPCO, Agrimar", izvor: "https://www.agrimar.rs/pumpa-vode-fendt-f731200610010_1009628/" },
  { sis: "elektrika", ime: "Filter kabine", broj: "H816810140070", za: "411, 412, 712 do 718, 817, 924, 930 Vario", zamena: "AGCO 72478600, Baldwin PA5695", izvor: "https://www.tractorpartsasap.com/baldwin-cabin-air-filter-new-agco-72478600-158945.html" },
  { sis: "prednji", ime: "Semering 60×90×8", broj: "X545727300000", za: "Proveri mesto ugradnje po broju", zamena: "BEPCO, Agrimar", izvor: "https://www.agrimar.rs/60x90x8-semering-fendt-x545727300000_1008675/" },
  { sis: "motor", ime: "Filter goriva i odvajač vode", za: "Svi modeli" },
  { sis: "motor", ime: "Termostat i zaptivka", za: "Svi modeli" },
  { sis: "motor", ime: "Klinasti i kanalni remen", za: "Svi modeli" },
  { sis: "motor", ime: "Viskozna spojka ventilatora", za: "700, 800, 900 Vario" },
  { sis: "motor", ime: "Turbina", za: "Turbo modeli" },
  { sis: "motor", ime: "Dizne i pumpa visokog pritiska", za: "Svi modeli" },
  { sis: "motor", ime: "Zaptivke košuljica i glave", za: "Farmer 300, Favorit 500 (MWM 226)" },
  { sis: "menjac", ime: "Usisni filter ulja menjača", za: "Vario modeli" },
  { sis: "menjac", ime: "Ulje menjača", za: "916 do 930 Vario: oko 65 do 67 l pri zameni. Oznaku ulja uzeti iz uputstva." },
  { sis: "menjac", ime: "Komplet zaptivki turbo-spojke", za: "Farmer i Favorit" },
  { sis: "menjac", ime: "Sinhroni prstenovi", za: "Farmer 300" },
  { sis: "menjac", ime: "Senzor pritiska i obrtaja menjača", za: "Vario modeli" },
  { sis: "hidraulika", ime: "Filter hidraulike", za: "Svi modeli" },
  { sis: "hidraulika", ime: "Hidraulična pumpa", za: "Svi modeli" },
  { sis: "hidraulika", ime: "Zaptivke cilindra podizača", za: "Svi modeli" },
  { sis: "hidraulika", ime: "Brze spojnice i gumice", za: "Svi modeli" },
  { sis: "hidraulika", ime: "Senzor položaja podizača (B030)", za: "Vario modeli" },
  { sis: "elektrika", ime: "Akumulator", za: "Svi modeli; meru uzeti sa starog" },
  { sis: "elektrika", ime: "Alternator i anlaser", za: "Svi modeli" },
  { sis: "elektrika", ime: "Čaure i amortizeri kabine", za: "700 i 800 Vario" },
  { sis: "elektrika", ime: "Stakla, gasne opruge vrata, brave", za: "Svi modeli" },
  { sis: "izduv", ime: "NOx senzor", za: "SCR i noviji Vario" },
  { sis: "izduv", ime: "AdBlue dizna, pumpa i filter", za: "SCR i noviji Vario" },
  { sis: "izduv", ime: "Izduvni lonac i obujmice", za: "Svi modeli" },
  { sis: "prednji", ime: "Krajevi spona", za: "Svi modeli" },
  { sis: "prednji", ime: "Čaure i osovinica mosta", za: "700 i 800 Vario, Farmer 300" },
  { sis: "prednji", ime: "Ventil prednje vuče", za: "500, 700, 800 Vario" },
  { sis: "zadnji", ime: "Kočione obloge i cilindri", za: "Svi modeli" },
  { sis: "zadnji", ime: "Lamele spojke kardana", za: "Farmer 300, Favorit" },
  { sis: "zadnji", ime: "Senzor obrtaja kardana", za: "Vario modeli" }
];

const DOBAVLJACI = [
  { ime: "Inter Agrar", vrsta: "Zvanični distributer", srb: 1, opis: "Od 1. septembra 2025. zvanični Fendt distributer za Srbiju, Hrvatsku i Sloveniju. Original delovi i ovlašćen servis.", adresa: "Međunarodni put 166, Čenej, Novi Sad", tel: [["Centrala", "+381 21 714 366"], ["Delovi", "021 210 2493"], ["Servis", "021 210 0553"]], mejl: "info@inter-agrar.com", url: "https://inter-agrar.rs/servis-i-rezervni-delovi/" },
  { ime: "Arma Agro", vrsta: "Delovi i servis", srb: 1, opis: "Specijalizovani za Fendt: servis, original i zamenski delovi. Imaju i internet prodavnicu.", adresa: "Narodnooslobodilačke vojske 3, Bačko Gradište", tel: [["Telefon", "+381 21 29 06 594"], ["Mobilni", "+381 69 645 079"]], mejl: "info@armaagro.rs", url: "https://shop.armaagro.rs/kontakt/" },
  { ime: "Agrimar", vrsta: "Zamenski delovi", srb: 1, opis: "BEPCO zamenski delovi po originalnom Fendt broju: pumpe, semerinzi, lamele. Preko 150 artikala za 200, 300, 700 i 800 Vario.", adresa: "Maršala Tita 133, Dobanovci, Beograd", tel: [["Prodaja", "+381 11 8465 859"], ["Mobilni", "+381 60 0359 953"]], mejl: "sales@agrimar.rs", url: "https://www.agrimar.rs/rezervni-delovi/fendt/strana-2/" },
  { ime: "Agroline", vrsta: "Oglasi, novo i polovno", srb: 1, opis: "Najveći izbor polovnih Fendt delova na srpskom: motori, turbine, kabine. Prodavci su iz više zemalja.", url: "https://agroline24.rs/-/rezervni-delovi/traktori/Fendt--c2906fc228tm2556" },
  { ime: "AGCO Parts Books", vrsta: "Katalog brojeva", opis: "Zvanični katalog sa šemama. Tu se po broju šasije nalazi tačan broj dela. Za pun pristup pitati distributera.", url: "https://www.fendt.com/int/parts-service/spareparts" },
  { ime: "Partao", vrsta: "Original delovi, EU", opis: "Original Fendt delovi po broju i baza kodova grešaka. Pitati za dostavu u Srbiju.", url: "https://partao.com/brands/fendt-fault-codes" },
  { ime: "Kespa Parts", vrsta: "Filteri, EU", opis: "Filteri i delovi za servis poređani po modelu traktora.", url: "https://kespaparts.com/collections/fendt-828varioscr-836" },
  { ime: "Treckerteile24", vrsta: "Stariji modeli, Nemačka", opis: "Filteri i delovi za Farmer i druge starije serije.", url: "https://www.treckerteile24.de/Filter/Fendt-Farmer" },
  { ime: "Mascus", vrsta: "Polovni menjači", opis: "Oglasi za polovne i remontovane menjače i veće sklopove.", url: "https://www.mascus.de/landmaschinen/getriebe/fendt,820,1,relevance,search.html" }
];

// [id, naziv, Vario sati, Vario meseci, stariji sati, stariji meseci]; 0 = ne prati se
const PLAN = [
  ["podmaz", "Podmazivanje", 50, 0, 50, 0],
  ["ulje", "Motorno ulje i filter", 500, 12, 250, 12],
  ["gorivo", "Filteri goriva", 500, 12, 500, 12],
  ["kabina", "Filter kabine", 500, 12, 500, 12],
  ["vazduh", "Filter vazduha", 1000, 12, 1000, 12],
  ["ventili", "Zazor ventila", 1000, 0, 1000, 0],
  ["menjac", "Ulje menjača i usisni filter", 2000, 24, 1000, 24],
  ["hidraulika", "Ulje i filter hidraulike", 2000, 24, 1000, 24],
  ["mostovi", "Ulje u mostovima", 2000, 24, 1000, 24],
  ["antifriz", "Rashladna tečnost", 2000, 24, 2000, 24]
];
