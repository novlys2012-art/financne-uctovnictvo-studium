window.FU_DATA = window.FU_DATA || {};

window.FU_DATA.studentQuizzes = [
  // ================= VŠEOBECNÉ (deduplikované z 4 súborov) =================
  {
    id: 'sq-vs-1',
    topic: 'vseobecne',
    author: 'Mateášová Martina',
    question: 'Ktoré z nasledujúcich tvrdení je PRAVDIVÉ o určení dňa uskutočnenia účtovného prípadu (DUÚP) a je v súlade s Postupmi účtovania v PÚ?',
    options: [
      'DUÚP je iba deň, kedy bol účtovný doklad fyzicky schválený a podpísaný štatutárnym orgánom spoločnosti.',
      'DUÚP je napríklad deň splnenia dodávky, platby záväzku, inkasa pohľadávky, započítania pohľadávky alebo zistenia manka a škody na majetku a pod.',
      'DUÚP je výhradne iba deň vystavenia faktúry alebo iného externého daňového dokladu dodávateľom.',
      'DUÚP je deň, kedy externý audítor overil správnosť zaúčtovania danej hospodárskej operácie.'
    ],
    correct: 1,
    explanation: '[§ 2 ods. 1 Postupov účtovania v PÚ]'
  },

  // ================= SÚBOR 1: FINANČNÝ PRENÁJOM A MODERNÉ NÁSTROJE =================
  {
    id: 'sq-fp-2',
    topic: 'prenajom',
    author: 'Samuel Vančo',
    question: 'Čo z nasledujúceho je podmienkou finančného prenájmu podľa zákona o dani z príjmov?',
    options: [
      'vlastnícke právo prechádza na daňovníka ihneď pri podpise zmluvy',
      'doba trvania nájmu je najmenej 60% doby odpisovania majetku',
      'nájomná zmluva sa uzatvára bez možnosti odkúpenia prenajatej veci',
      'cena odkúpenia nesmie byť súčasťou dohodnutých platieb'
    ],
    correct: 1,
    explanation: 'Zákon 595/2003 Z.z. o dani z príjmov §2 písm. s'
  },
  {
    id: 'sq-fp-3',
    topic: 'prenajom',
    author: 'Viktória Branišovičová',
    question: 'Na ktorom účte sa účtuje úhrada nakúpeného majetku kreditnou platobnou kartou?',
    options: [
      '221-Bankové účty',
      '231-krátkodobé bankové úvery',
      '335- Pohľadávky',
      '315 Ostatné pohľadávky'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR. č. 23054/2002-92 postupy účtovania v podvojnom účtovníctve §47 ods. 4'
  },
  {
    id: 'sq-fp-4',
    topic: 'prenajom',
    author: 'Márk Kozma',
    question: 'Aké kritérium musí podľa Zákona o dani z príjmov spĺňať doba trvania nájmu pri finančnom prenájme hmotného majetku?',
    options: [
      'Doba trvania nájmu musí byť najmenej 50 % doby odpisovania majetku',
      'Doba trvania nájmu musí byť najmenej 60 % doby odpisovania majetku',
      'Doba trvania nájmu musí byť presne 100 % doby odpisovania majetku',
      'Doba trvania nájmu nie je zákonne obmedzená, závisí výhradne od dohody zmluvných strán'
    ],
    correct: 1,
    explanation: 'Zákon č. 595/2003 Z. z. o dani z príjmov v znení neskorších predpisov – § 2 písm. s)'
  },
  {
    id: 'sq-fp-5',
    topic: 'prenajom',
    author: 'Karin Rajzíková',
    question: 'Aký je rozdiel medzi ekonomickým a právnym vlastníctvom prenajatého predmetu?',
    options: [
      'ekonomické - má ten kto majetok používa a kto o ňom účtuje, právne - má ten kto prenajatú vec vlastní',
      'ekonomické - má ten kto prenajatú vec vlastní, právne - majetok používa a účtuje o ňom',
      'ekonomické - majetok používa, právne - majetok vlastní a účtuje o ňom',
      'ekonomické - majetok vlastní a účtuje o ňom, právne - majetok používa'
    ],
    correct: 0,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 §30 ods. 1 písm. b) zároveň ods. 2 a ods. 7'
  },
  {
    id: 'sq-fp-6',
    topic: 'prenajom',
    author: 'Miroslava Harbutová',
    question: 'Medzi najčastejšie dôvody predčasného ukončenia prenájmu nepatrí',
    options: [
      'prevod zmluvy na nového nájomcu',
      'predčasne odkúpenie predmetu prenájmu nájomcom',
      'malá škoda na predmete prenájmu',
      'totálna škoda na predmete prenájmu'
    ],
    correct: 2,
    explanation: 'Obchodný zákonník (Zákon č. 513/1991 Zb.) – konkrétne § 269 ods. 2.'
  },
  {
    id: 'sq-fp-7',
    topic: 'prenajom',
    author: 'Tatiana Hološková',
    question: 'Finančným prenájmom sa rozumie:',
    options: [
      'obstaranie dlhodobého hmotného majetku na základe nájomnej zmluvy s dojednaným právom kúpy prenajatej veci za dohodnuté platby počas dohodnutej doby nájmu tohto majetku',
      'krátkodobý prenájom hmotného majetku, pri ktorom nevzniká právo na jeho odkúpenie a po skončení nájomnej zmluvy sa majetok vždy vracia prenajímateľovi',
      'priamy nákup dlhodobého hmotného majetku v hotovosti s okamžitým prechodom vlastníckeho práva v deň podpisu kúpnej zmluvy',
      'bezodplatné odovzdanie majetku do užívania inej osobe na základe darovacej zmluvy s povinnosťou majetok po dohodnutej dobe vrátiť'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR. č. 23054/2002-92 §30a ods. 1'
  },
  {
    id: 'sq-fp-8',
    topic: 'prenajom',
    author: 'Orsolya Kováčová',
    question: 'Aké účtovné a daňové špecifikum je typické pre finančný prenájom z pohľadu nájomcu?',
    options: [
      'Predmet lízingu účtovne aj daňovo odpisuje prenajímateľ, nie nájomca',
      'Nájomca si môže dať celé nájomné do daňových výdavkov naraz v momente podpisu zmluvy',
      'Predmet lízingu zaraďuje do svojho majetku a odpisuje ho nájomca, hoci právnym vlastníkom sa stáva až po splatení',
      'Finančný prenájom je úplne oslobodený od DPH a neúčtujú sa pri ňom žiadne úroky'
    ],
    correct: 2,
    explanation: 'Zákon č. 595/2003 Z. z. o dani z príjmov, §28 ods. 8'
  },
  {
    id: 'sq-fp-9',
    topic: 'prenajom',
    author: 'Eva Koňuchová',
    question: 'Majetok obstaraný finančným prenájmom sa odpisuje a odpisy sa účtujú:',
    options: [
      'v účtovníctve nájomcu vo výške daňových odpisov',
      'v účtovníctve nájomcu vo výške účtovných odpisov podľa odpisového plánu',
      'v účtovníctve prenajímateľa vo výške účtovných odpisov podľa odpisového plánu',
      'v účtovníctve prenajímateľa vo výške daňových odpisov'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR. č. 23054/2002-92 §20'
  },
  {
    id: 'sq-fp-10',
    topic: 'prenajom',
    author: 'Dávid Tchurik',
    question: 'Na ktorom účte sa u nájomcu účtuje záväzok z finančného prenájmu?',
    options: [
      '321 – Dodávatelia',
      '474 – Záväzky z nájmu',
      '221 – Bankové účty',
      '335 – Pohľadávky voči zamestnancom'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 30a'
  },
  {
    id: 'sq-fp-11',
    topic: 'prenajom',
    author: 'Henrieta Doričková',
    question: 'Aká je charakteristická črta splátok finančného prenájmu z hľadiska výšky úrokov a istiny počas trvania nájmu?',
    options: [
      'Výška úrokov aj istiny zostáva počas celej doby prenájmu rovnaká.',
      'Výška úrokov klesá jednotlivými splátkami a splátka istiny narastá.',
      'Výška úrokov narastá a splátka istiny klesá.'
    ],
    correct: 1,
    explanation: 'Zákon č. 595/2003 Z. z. o dani z príjmov (§ 2 písm. s)'
  },
  {
    id: 'sq-fp-12',
    topic: 'prenajom',
    author: 'Viktor Hámorník',
    question: 'Na ktorý účet účtuje prenajímateľ pohľadávku z finančného prenájmu, v deň odovzdania majetku nájomcovi?',
    options: [
      '374 - Pohľadávky z nájmu',
      '311 – Odberatelia',
      '315 – Ostatné pohľadávky',
      '314 – Poskytnuté preddavky'
    ],
    correct: 0,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 30a ods. 2'
  },
  {
    id: 'sq-fp-13',
    topic: 'prenajom',
    author: 'Igor Ivan',
    question: 'Môže byť pozemok, na ktorom nie je umiestnená budova alebo stavba predmetom finančného prenájmu?',
    options: [
      'áno, ak je jeho hodnota viacej ako 50 000 €',
      'áno, ak doba trvania nájmu predstavuje aspoň 60 % doby odpisovania hmotného majetku zaradeného v skupine 6',
      'áno, ak bude počas prenájmu odpísaný v plnej výške',
      'nie, nemôže byť predmetom finančného prenájmu'
    ],
    correct: 1,
    explanation: 'Zákon č. 595/2003 Z. z. o dani z príjmov (§ 2)'
  },
  {
    id: 'sq-fp-14',
    topic: 'prenajom',
    author: 'Bohdana Yurchuk',
    question: 'Nájomca predčasne ukončil zmluvu o finančnom nájme a vyraďuje majetok z účtovníctva. Ako účtuje finančné vysporiadanie s prenajímateľom, ak mu z ukončenia vznikol záväzok?',
    options: [
      'MD 474 – Záväzky z nájmu (do výšky zostatku záväzku z finančného nájmu), prípadne MD 548 – Ostatné náklady na HČ / D 325 – Ostatné záväzky',
      'MD 325 – Ostatné záväzky / D 648 – Ostatné výnosy z HČ',
      'MD 551 – Odpisy DNM a DHM / D 474 – Záväzky z nájmu'
    ],
    correct: 0,
    explanation: 'zákon č. 431/2002 Z. z. o účtovníctve a jeho vykonávací predpis, Opatrenie MF SR č. MF/23377/2007-74'
  },
  {
    id: 'sq-fp-15a',
    topic: 'prenajom',
    author: 'Tomáš Cifra',
    question: 'Na ktorý nákladový účet účtuje nájomca úrok, keď je splatná platba z finančného prenájmu?',
    options: [
      '548 - ostatné náklady na hospodársku činnosť',
      '562 - úroky',
      '568 - ostatné finančné náklady',
      '662 - úroky'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 30a'
  },
  {
    id: 'sq-fp-15b',
    topic: 'prenajom',
    author: 'Vitalii Potoki',
    question: 'Istina u prenajímateľa je:',
    options: [
      'kúpna cena, za ktorú prechádza vlastnícke právo na nájomcu',
      'súčet všetkých nerealizovaných finančných výnosov',
      'súčet jednotlivých mesačných splátok bez kúpnej ceny',
      'celková suma dohodnutých platieb znížená o nerealizované finančné výnosy'
    ],
    correct: 3,
    explanation: 'Opatrenie MF SR č. 23054/2002-92'
  },
  {
    id: 'sq-fp-16',
    topic: 'prenajom',
    author: 'Lucia Šipošová',
    question: 'Aký je rozdiel medzi finančným prenájmom a finančným lízingom?',
    options: [
      'žiadny.',
      'finančný prenájom je nájomný vzťah zo strany nájomcu, finančný lízing je nájomný vzťah zo strany prenajímateľa.',
      'finančný prenájom je založený na ekonomickom vlastníctve, finančný lízing je založený na právnom vlastníctve.',
      'ani jedna z možností nie je správna.'
    ],
    correct: 0,
    explanation: ''
  },
  {
    id: 'sq-fp-17',
    topic: 'prenajom',
    author: 'Tereza Melayová',
    question: 'Účtovná jednotka, ktorá nie je mikro účtovnou jednotkou, je lízingová spoločnosť a poskytuje finančný prenájom. Nájomca uhrádza splátky pozadu, pričom splátka za 12/2025 je splatná 15. 1. 2026. Ku dňu, ku ktorému sa zostavuje účtovná závierka za rok 2025, splátka ešte nebola uhradená. Úroková časť tejto splátky predstavuje finančný výnos patriaci do účtovného obdobia 2025. Ako prenajímateľ zaúčtuje tento finančný výnos k 31. 12. 2025?',
    options: [
      'MD 562 / D 474',
      'MD 385 / D 662',
      'MD 374 / D 662',
      'MD 474 / D 662'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002-92 § 30a ods. (4)'
  },
  {
    id: 'sq-fp-18',
    topic: 'prenajom',
    author: 'Hegedüšová Silvia',
    question: 'Kedy v štandardnom prípade prechádza vlastnícke právo k predmetu finančného prenájmu na nájomcu ?',
    options: [
      'Ihneď po podpise zmluvy a prevzatí predmetu.',
      'Až po úplnom zaplatení všetkých dohodnutých splátok a zostatkovej hodnoty predmetu.',
      'Vlastníkom predmetu je nájomca už od začiatku, spoločnosť má na ňom iba záložného právo.',
      'Vlastnícke právo prechádza automaticky po zaplatení polovice splátkového kalendára.'
    ],
    correct: 1,
    explanation: 'Zákon č. 595/2003 Z. z. o dani z príjmov § 2 písm. s'
  },
  {
    id: 'sq-fp-19',
    topic: 'prenajom',
    author: 'Michaela Hodásová',
    question: 'Aký je hlavný rozdiel medzi debetnou a kreditnou kartou?',
    options: [
      'debetná karta poskytuje úver, kreditná čerpá vlastné peniaze',
      'obe karty umožňujú čerpať úver, líšia sa splácaním',
      'debetná karta čerpá peniaze z účtu, kreditná umožňuje čerpať úver',
      'kreditná karta je viazaná na bežný účet, debetná na úverový rámec'
    ],
    correct: 2,
    explanation: 'Zákon č. 492/2009 Z. z. o platobných službách, Zákon č. 312/2025 Z. z. o spotrebiteľských úveroch'
  },
  {
    id: 'sq-fp-20',
    topic: 'prenajom',
    author: 'Vanesa Gašková',
    question: 'Čo predstavuje kladný zostatok na účte PayPal a na ktorom účte sa eviduje?',
    options: [
      'peňažné prostriedky na bankovom účte - 221',
      'peniaze na ceste - 261',
      'pohľadávku voči spoločnosti PayPal - 315',
      'záväzok voči spoločnosti PayPal - 325'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002-92 § 49 ods. (5)'
  },
  {
    id: 'sq-fp-21',
    topic: 'prenajom',
    author: 'Zoja Habániková',
    question: 'Čo rozumieme pod slovom Cash Pooling.',
    options: [
      'Automatické alebo manuálne investovanie voľných peňazí firmy do štátnych dlhopisov a akcií',
      'Spoločné ručenie dcérskych spoločností za všetky bankové úvery a hypotéky materskej firmy.',
      'Povinné rozdelenie zisku materskej spoločnosti medzi všetky prepojené dcérske firmy.',
      'Rozumieme zoskupenie (konsolidáciu) zostatkov viacerých bankových účtov'
    ],
    correct: 3,
    explanation: ''
  },
  {
    id: 'sq-fp-22',
    topic: 'prenajom',
    author: 'Kristína Žvachová',
    question: 'Ktorá možnosť charakterizuje operatívny lízing?',
    options: [
      'prenajímateľ prenajíma majetok na dohodnuté obdobie, pričom podstatná časť rizík a úžitkov spojených s vlastníctvom zostáva na jeho strane',
      'nájomca sa automaticky stáva vlastníkom predmetu lízingu po zaplatení prvej splátky',
      'predmet lízingu sa po skončení zmluvy vždy bezodplatne prevedie do vlastníctva nájomcu',
      'nájomca preberá podstatnú časť rizík a úžitkov a postupne spláca obstarávaciu cenu majetku'
    ],
    correct: 0,
    explanation: ''
  },
  {
    id: 'sq-fp-23',
    topic: 'prenajom',
    author: 'Zuzana Petrášová',
    question: 'Doplň vetu: "Istina predstavuje u prenajímateľa celkovú sumu dohodnutých platieb zníženú o nerealizované ......',
    options: [
      'finančné náklady',
      'finančné výnosy',
      'finančné príjmy',
      'finančné výdavky'
    ],
    correct: 1,
    explanation: 'prezentácia'
  },
  {
    id: 'sq-fp-24',
    topic: 'prenajom',
    author: 'Šimon Schneider',
    question: 'Ako sa v účtovníctve klienta (postupcu) účtuje postúpenie (predaj) pohľadávky voči odberateľovi faktoringovej spoločnosti a jej vyradenie z účtovníctva?',
    options: [
      'Postúpenie pohľadávky: MD 315 / D 646 ; vyradenie pohľadávky: MD 546 / D 311',
      'Postúpenie pohľadávky: MD 221 / D 604; vyradenie pohľadávky: MD 518 / D 311',
      'Postúpenie pohľadávky: MD 311 / D 646; vyradenie pohľadávky: MD 546 / D 315',
      'Postúpenie pohľadávky: MD 315 / D 311 ; vyradenie pohľadávky sa samostatne do nákladov neúčtuje'
    ],
    correct: 0,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 (Postupy účtovania v PÚ), § 68 a § 78; prezentácia Moderné platobné prostriedky (snímka 11)'
  },
  {
    id: 'sq-fp-25',
    topic: 'prenajom',
    author: 'Ella Janigová',
    question: 'Ako nájomca účtuje zaradenie predmetu finančného prenájmu do užívania?',
    options: [
      'MD 042 – Obstaranie DHM / D 474 – Záväzky z nájmu',
      'MD 022 – Samostatné hnuteľné veci a súbory hnuteľných vecí / D 042 – Obstaranie DHM',
      'MD 022 – Samostatné hnuteľné veci a súbory hnuteľných vecí / D 321 – Dodávatelia',
      'MD 551 – Odpisy DHM / D 022 – Samostatné hnuteľné veci a súbory hnuteľných vecí'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, Postupy účtovania v podvojnom účtovníctve, § 30a.'
  },

  // ================= SÚBOR 2: CENNÉ PAPIERE A PODIELY =================
  {
    id: 'sq-cp-2',
    topic: 'cp',
    author: 'Lenka Matušíková',
    question: 'Aké sú cenné papiere podľa spôsobu emisie',
    options: [
      'CP prevoditeľné , CP neprevoditeľné',
      'CP zaknihované, CP listinné',
      'CP vydávané individuálne, CP vydávané hromadne'
    ],
    correct: 2,
    explanation: 'Zákon č. 566/2001 Z. z. o cenných papieroch a investičných službách'
  },
  {
    id: 'sq-cp-3',
    topic: 'cp',
    author: 'Márk Kozma',
    question: 'Ako sa podľa Obchodného zákonníka definuje podiel spoločníka v obchodnej spoločnosti',
    options: [
      'Ako výhradne zaknihovaný cenný papier potvrdzujúci nárok na vyplatenie dividendy',
      'Ako miera účasti spoločníka na čistom obchodnom imaní spoločnosti',
      'Ako rozdiel medzi menovitou hodnotou akcie a jej emisným kurzom',
      'Ako krátkodobý peňažný záväzok spoločnosti voči spoločníkovi'
    ],
    correct: 1,
    explanation: 'Zákon č. 513/1991 Zb. Obchodný zákonník v znení neskorších predpisov – § 61'
  },
  {
    id: 'sq-cp-4',
    topic: 'cp',
    author: 'Trusiková Viera',
    question: 'Čo je to emitent?',
    options: [
      'PO alebo FO, ktorá kúpila alebo sa rozhodla kúpiť cenné papiere',
      'PO alebo FO, ktorá vydala, vydáva alebo sa rozhodla vydať cenné papiere',
      'ÚJ, ktorá predáva alebo predala svoj majetok',
      'ÚJ, ktorá kúpila alebo sa rozhodla kúpiť cenné papiere'
    ],
    correct: 1,
    explanation: 'Zákon č. 566/2001 Z. z. Zákon o cenných papieroch a investičných službách §7 ods.1'
  },
  {
    id: 'sq-cp-5',
    topic: 'cp',
    author: 'Michaela Hodásová',
    question: 'Ako sa členia cenné papiere podľa charakteru a zámeru investora?',
    options: [
      'majetkové, dlhové a derivátne',
      'podielové, úverové a dispozičné',
      'podielové, úverové a zabezpečovacie',
      'majetkové, dlhové a dispozičné'
    ],
    correct: 3,
    explanation: 'MF SR - druhy cenných papierov, časť B'
  },
  {
    id: 'sq-cp-6',
    topic: 'cp',
    author: 'Hana Miháliková',
    question: 'Ako sa zaúčtuje upísanie akcií v ÚJ, ak spoločnosť získala minimálne 20% podiel na jej ZI?',
    options: [
      '043/367',
      '367/043',
      '043/379',
      '379/043'
    ],
    correct: 0,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 14 ods. 2'
  },
  {
    id: 'sq-cp-7',
    topic: 'cp',
    author: 'Tomáš Horný',
    question: 'Menovitou hodnotou cenného papiera je:',
    options: [
      'peňažná suma, na ktorú CP znie',
      'cena CP určená a zverejnená burzou CP postupom podľa burzových pravidiel',
      'cena, za ktorú emitent predáva CP pri jeho vydaní',
      'súbor zastupiteľných cenných papierov s rovnakým dátumom vydania emisie'
    ],
    correct: 0,
    explanation: '§ 7 ods. 5 zákona č. 566/2001Z. z. v znení neskorších predpisov'
  },
  {
    id: 'sq-cp-8',
    topic: 'cp',
    author: 'Simon Schneider',
    question: 'Na ktorom účte sa účtujú vlastné akcie a vlastné obchodné podiely?',
    options: [
      '251 – Majetkové cenné papiere na obchodovanie',
      '252 – Vlastné akcie a vlastné obchodné podiely',
      '255 – Vlastné dlhopisy',
      '062 – Podielové cenné papiere a podiely v spoločnosti alebo družstve s podielovou účasťou'
    ],
    correct: 1,
    explanation: '',
    note: 'V zdrojovom CSV chýbala správna odpoveď – doplnené podľa PÚ/ZoÚ.'
  },
  {
    id: 'sq-cp-9',
    topic: 'cp',
    author: 'Tatiana Hološková',
    question: 'Medzi dlhodobý finančný majetok nepatrí:',
    options: [
      'dlhodobé pôžičky',
      'cenné papiere a podiely',
      'pozemky, ktoré sú obstarané za účelom dlhodobého uloženia voľných peňažných prostriedkov',
      'pozemky, ktoré sú obstarané za účelom výstavby'
    ],
    correct: 3,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, § 13 ods. 8'
  },
  {
    id: 'sq-cp-10',
    topic: 'cp',
    author: 'Táňa Drgoňová',
    question: 'Čo je kurz cenného papiera?',
    options: [
      'peňažná suma, na ktorú CP znie',
      'cena CP určená a zverejnená burzou CP postupom podľa burzových pravidiel',
      'cena, za ktorú emitent predáva CP pri jeho vydaní',
      'súbor zastupiteľných cenných papierov s rovnakým dátumom vydania emisie'
    ],
    correct: 1,
    explanation: '566/2001 Z. z. Zákon o cenných papieroch a investičných službách v znení neskorších predpisov § 7 ods. 7'
  },
  {
    id: 'sq-cp-11',
    topic: 'cp',
    author: 'Tomáš Cifra',
    question: 'Emitent vydáva akcie s menovitou hodnotou 100 Eur/ks a pri ich vydaní ich predáva investorom za 120 Eur/ks. Ako sa nazýva cena 120 Eur/ks?',
    options: [
      'Menovitá hodnota cenného papiera',
      'Emisný kurz cenného papiera',
      'Kurz cenného papiera',
      'ISIN'
    ],
    correct: 1,
    explanation: 'Podľa § 7 ods. 4,5,6,7 zákona č. 566/2001 Z. z. o cenných papieroch a investičných službách'
  },
  {
    id: 'sq-cp-12',
    topic: 'cp',
    author: 'Viktor Hámorník',
    question: 'V ktorom prípade sa cenné papiere a podiely neúčtujú ako dlhodobý finančný majetok?',
    options: [
      'ak ide o cenné papiere a podiely v dcérskej účtovnej jednotke',
      'ak ide o cenné papiere a podiely v spoločnosti alebo družstve s podielovou účasťou',
      'ak ide o realizovateľné cenné papiere a podiely a dlhové cenné papiere držané do doby splatnosti',
      'ak ide o majetkové cenné papiere určené na obchodovanie'
    ],
    correct: 3,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 14 ods. 2'
  },
  {
    id: 'sq-cp-13',
    topic: 'cp',
    author: 'Orsolya Kováčová',
    question: 'Ktorý cenný papier potvrdzuje majetkový podiel v a.s. a právo na dividendu?',
    options: [
      'Dlhopis',
      'Akcia',
      'Zmenka',
      'Šek'
    ],
    correct: 1,
    explanation: '§ 155 ods. 1 Zákonníka č. 513/1991 Zb. (Obchodný zákonník)'
  },
  {
    id: 'sq-cp-14',
    topic: 'cp',
    author: 'Patrícia Repková',
    question: 'Ktoré cenné papiere podľa slovenskej legislatívy môžu mať z hľadiska podoby výhradne iba zaknihovanú (dematerializovanú) podobu?',
    options: [
      'Akcie na doručiteľa a dlhopisy na doručiteľa.',
      'Zmenky a šeky používané v platobnom styku',
      'Listinné vkladové listy a vkladové knižky.',
      'Všetky majetkové CP a vydávané hromadne'
    ],
    correct: 0,
    explanation: ''
  },
  {
    id: 'sq-cp-15',
    topic: 'cp',
    author: 'Dominika Hroncová',
    question: 'Cenné papiere a podiely sa účtujú ako:',
    options: [
      'iba dlhodobý finančný majetok',
      'iba krátkodobý finančný majetok',
      'dlhodobý finančný majetok alebo krátkodobý finančný majetok',
      'dlhodobý hmotný majetok'
    ],
    correct: 2,
    explanation: 'opatrenia MFSR č. 23054/2002-92, § 14 ods. 2'
  },
  {
    id: 'sq-cp-16',
    topic: 'cp',
    author: 'Eva Koňuchová',
    question: 'Ktorý z nasledujúcich účtov sa použije na zaúčtovanie zaradenia akcií do majetku spoločnosti, pričom nákupom týchto akcií sme získali 65% podiel na ZI danej spoločnosti?',
    options: [
      'účet 061 - Podielové cenné papiere a podiely v dcérskej účtovnej jednotke',
      'účet 062 - Podielové cenné papiere a podiely v spoločnosti alebo družstve s podielovou účasťou',
      'účet 063 - Realizovateľné cenné papiere a podiely',
      'účet 251 - Majetkové cenné papiere na obchodovanie'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR č. 23054/200-92, § 14, ods. 21 a Zákon č. 431/2002 Z. z. o účtovníctve, § 22 ods. 3 a ods. 4'
  },
  {
    id: 'sq-cp-17',
    topic: 'cp',
    author: 'Samuel Vančo',
    question: 'Čo je to ISIN?',
    options: [
      'peňažná suma, na ktorú cenný papier znie',
      'označenie cenného papiera podľa medzinárodného systému číslovania na identifikáciu cenných papierov',
      'súbor zastupiteľných cenných papierov',
      'cena cenného papiera určená a zverejnená burzou cenných papierov postupom podľa burzových pravidiel'
    ],
    correct: 1,
    explanation: '566/2001 Z. z. Zákon o cenných papieroch a investičných službách v znení neskorších predpisov § 7 ods. 4'
  },
  {
    id: 'sq-cp-18',
    topic: 'cp',
    author: 'Tereza Melayová',
    question: 'Účtovná jednotka predala krátkodobé cenné papiere, ktoré evidovala na účte 251 – Majetkové cenné papiere na obchodovanie. V ktorej možnosti je správne zaúčtovaný výnos z predaja a úbytok predaných cenných papierov?',
    options: [
      'Výnos z predaja 315/561; úbytok cenných papierov 661/251',
      'Výnos z predaja 378/661; úbytok cenných papierov 561/251',
      'Výnos z predaja 315/604; úbytok cenných papierov 504/251',
      'Výnos z predaja 378/666; úbytok cenných papierov 566/251'
    ],
    correct: 1,
    explanation: 'Opatrenie Ministerstva financií SR č. 23054/2002-92, ktorým sa ustanovujú podrobnosti o postupoch účtovania a rámcovej účtovej osnove pre podnikateľov účtujúcich v sústave podvojného účtovníctva - § 80 ods. 1; § 70 ods. 1.'
  },
  {
    id: 'sq-cp-19',
    topic: 'cp',
    author: 'Nina Zelinová',
    question: 'Ktorý znak platí pre dlhové cenné papiere?',
    options: [
      'Vyjadrujú mieru účasti na vlastnom imaní inej účtovnej jednotky',
      'Nezakladajú nárok na vrátenie investovaných peňažných prostriedkov',
      'Sú založené na úverovom vzťahu medzi investorom a dlžníkom a zakladajú nárok na vrátenie investovaných peňažných prostriedkov',
      'Majú vždy premenlivý výnos'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 14 ods. 2'
  },
  {
    id: 'sq-cp-20',
    topic: 'cp',
    author: 'Jakub Adamove',
    question: 'Čo je to emitent?',
    options: [
      'označenie cenného papiera podľa medzinárodného systému čislovania na identifikáciu cenných papierov',
      'súbor zastupiteľných cenných papierov s rovnakým dátumom vydania emisie',
      'PO alebo FO, ktorá vydala, vydáva alebo sa rozhodla vydať CP podľa zákona o CP alebo osob.predpisov',
      'peňažná suma na, ktorú CP znie'
    ],
    correct: 2,
    explanation: '566/2001 Z. z. Zákon o cenných papieroch a investičných službách v znení neskorších predpisov § 7 ods. 4'
  },
  {
    id: 'sq-cp-21',
    topic: 'cp',
    author: 'Karin Rajzíková',
    question: 'Ktoré z následujúcich môže a nemusí byť v účtovníctve cenným papierom?',
    options: [
      'akcia',
      'dlhopis',
      'zmenka',
      'podielový list'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002-92 zo 16. decembra 2002, § 15 ods. 1 a 2'
  },
  {
    id: 'sq-cp-22',
    topic: 'cp',
    author: 'Samuel Almáši',
    question: 'Aký musí byť podiel na základnom imaní aby sme mohli účtovať na účte 062 ?',
    options: [
      '100%',
      'viac ako 50%',
      'medzi 20% až 50%',
      'pod 20%'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, zo 16. decembra 2002, § 14 ods. 3 a 22'
  },
  {
    id: 'sq-cp-23',
    topic: 'cp',
    author: 'Bujačková Michaela',
    question: 'Čo je dividenda ?',
    options: [
      'úrok z dlhopisu',
      'podiel na zisku akciovej spoločnosti',
      'menovitá hodnota akcie',
      'poplatok za vydanie akcie'
    ],
    correct: 1,
    explanation: 'Zákon č. 513/1991 Zb. Obchodný zákonník - §178'
  },
  {
    id: 'sq-cp-24',
    topic: 'cp',
    author: 'Vitalii Potoki',
    question: 'Ako sa zaúčtuje obstaranie akcií určených na obchodovanie, uhradené prevodom z bankového účtu?',
    options: [
      '221/251',
      '261/251',
      '251/221',
      '061/221'
    ],
    correct: 2,
    explanation: 'opatrenie MF SR č. 23054/2002-92',
    note: 'Zjednodušený zápis z otázky; v postupoch účtovania sa KFM zvyčajne obstaráva cez účet 259 (259 / 221 a zaradenie 251 / 259).'
  },
  {
    id: 'sq-cp-25',
    topic: 'cp',
    author: 'Paulína Gódányová',
    question: 'Čo sú to anonymné obchody?',
    options: [
      'Obchody, kde nikto nevie čo sa predáva',
      'Obchody bez zmluvy',
      'Obchody uzavreté na burze na základe ponúk pre vopred neurčený okruh FO a PO',
      'Obchod s kradnutými CP'
    ],
    correct: 2,
    explanation: 'Zákon č. 566/2001 Z. z. o cenných papieroch a investičných službách § 7 ods. 10'
  },
  {
    id: 'sq-cp-26',
    topic: 'cp',
    author: 'Sofia Ivančová',
    question: 'Ktoré z nasledujúcich tvrdení o cenných papieroch je správne?',
    options: [
      'Cenným papierom je výlučne listina, ktorá oprávňuje majiteľa na peňažné plnenie.',
      'Medzi cenné papiere patria akcie, dlhopisy, šeky a zmenky.',
      'Cenným papierom je každý dokument, ktorý má určitú trhovú hodnotu, bez ohľadu na práva, ktoré sú s ním spojené.',
      'Cenné papiere môžu vydávať výlučne banky a štát.'
    ],
    correct: 1,
    explanation: 'Zákon č. 566/2001 Z. z. § 2 ods. 1 a 2'
  },
  {
    id: 'sq-cp-27',
    topic: 'cp',
    author: 'Lucia Šipošová',
    question: 'Kto rozhoduje o podobe cenných papierov?',
    options: [
      'akcionár.',
      'emitent, ak zákon neustanovuje inak.',
      'dozorná rada spoločnosti.',
      'riaditeľ burzy.'
    ],
    correct: 1,
    explanation: 'Zákon č. 566/2001 Z. z. o cenných papieroch a investičných službách §7 ods. 1'
  },
  {
    id: 'sq-cp-28',
    topic: 'cp',
    author: 'Tünde Virág Hodosiová',
    question: 'Čo je cenný papier?',
    options: [
      'Je každý hmotný majetok účtovnej jednotky',
      'Je to peniazmi oceniteľný zápis, s ktorým sú spojené určité práva',
      'Je to iba hotovosť uložená v banke',
      'Je to iba akcia obchodnej spoločnosti'
    ],
    correct: 1,
    explanation: 'Zákon č. 566/2001 Z. z.'
  },
  {
    id: 'sq-cp-29',
    topic: 'cp',
    author: 'Anastasiia Davydiuk',
    question: 'Čo je emisný kurz cenného papiera (CP)?',
    options: [
      'Cena, za ktorú emitent predáva CP pri jeho vydaní',
      'Cena, za ktorú investor predáva CP na burze',
      'Suma na ktorú CP znie',
      'Cena, za ktorú emitent spláca CP pri jeho splatnosti, za ktorú emitent predáva CP pri jeho vydaní'
    ],
    correct: 0,
    explanation: 'Zákon č. 566/2001 Z. z. o cenných papieroch a investičných službách'
  },
  {
    id: 'sq-cp-30',
    topic: 'cp',
    author: 'Sabina Kollárová',
    question: 'Aké sú zákonné podmienky prevodu zaknihovaneho CP na nového majiteľa?',
    options: [
      'Odovzdanie listiny potvrdzujúcej vlastníctvo cenného papiera.',
      'Uzatvorenie ústnej dohody medzi prevodcom a nadobúdateľom.',
      'Registrácia prevodu v zákonom ustanovenej evidencii zaknihovaných cenných papierov.',
      'Zverejnenie prevodu v Obchodnom vestníku.'
    ],
    correct: 2,
    explanation: ''
  },
  {
    id: 'sq-cp-31',
    topic: 'cp',
    author: 'Kristína Krchnárová',
    question: 'Čo vyjadruje pojem lombardný úver vo vzťahu k cenným papierom?',
    options: [
      'Úver, ktorý poskytuje emitent priamo pri vydaní akcií na pokrytie rozdielu medzi emisným kurzom a menovitou hodnotou.',
      'Úver poskytovaný štátom na nákup štátnych dlhopisov s nulovou úrokovou sadzbou.',
      'Bankový úver, ktorý je zabezpečený (krytý) záložným právom k cenným papierom dlžníka.',
      'Krátkodobá pôžička medzi dvoma akcionármi bez potreby bankovej záruky.'
    ],
    correct: 2,
    explanation: 'Zákon č. 566/2001 Z. z. o cenných papieroch'
  },
  {
    id: 'sq-cp-32',
    topic: 'cp',
    author: 'Zoja Habániková',
    question: 'Čo je to portfólio?',
    options: [
      'cenný papier tvorený investičnými nástrojmi, inými cennými papiermi alebo peňažnými prostriedkami určenými na kúpu investičných nástrojov alebo iných CP.',
      'majetok tvorený investičnými nástrojmi, inými cennými papiermi alebo peňažnými prostriedkami určenými na kúpu investičných nástrojov alebo iných CP.',
      'celkový objem hotovosti uloženej na bežnom účte bez možnosti investovania.',
      'zoznam všetkých dlhov a úverov, ktoré má fyzická osoba voči bankám.'
    ],
    correct: 1,
    explanation: 'Zákone č. 566/2001 Z. z. o cenných papieroch a investičných službách § 8 a)'
  },
  {
    id: 'sq-cp-33',
    topic: 'cp',
    author: 'Hegedüšová Silvia',
    question: 'Aký je hlavný rozdiel medzi vlastníkom akcie a vlastníkom dlhopisu emitovaného tou istou spoločnosťou ?',
    options: [
      'Vlastník akcie je spoluvlastníkom spoločnosti a má právo na podiel na zisku, zatiaľ čo vlastník dlhopisu je veriteľom spoločnosti s nárokom na pevný úrok.',
      'Vlastník dlhopisu má hlasovacie právo na valnom zhromaždení, zatiaľ čo vlastník akcie toto právo nemá.',
      'Dlhopisy sú vždy rizikovejšie ako akcie a prinášajú neobmedzený potenciál zisku.',
      'Akcie majú vždy prednostné právo na uspokojenie pohľadávok v prípade konkurzu spoločnosti pred dlhopismi.'
    ],
    correct: 0,
    explanation: 'Zákon č. 530/ 1990 Z. z. o dlhopisoch § 1 ods. 1; Zákon č. 513/ 1991 Obchodný zákonník § 155 ods. 1'
  },
  {
    id: 'sq-cp-34',
    topic: 'cp',
    author: 'Henrieta Doričková',
    question: 'Čo všetko zahŕňa obstarávacia cena cenného papiera pri jeho nákupe?',
    options: [
      'Iba samotnú kúpnu cenu cenného papiera.',
      'Kúpnu cenu a priame náklady súvisiace s obstaraním (napr. provízie brokerovi či poplatky burze).',
      'Očakávanú budúcu výnosovú hodnotu.'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve v znení neskorších predpisov (všeobecné pravidlá oceňovania majetku pri obstaraní) v nadväznosti na Postupy účtovania v podvojnom účtovníctve.'
  },
  {
    id: 'sq-cp-35',
    topic: 'cp',
    author: 'Ella Janigová',
    question: 'Ako sa zaúčtuje prijatý úrok z dlhopisov na bankový účet účtovnej jednotky?',
    options: [
      '221 /261',
      '221 / 662',
      '662 / 221',
      '251 / 221'
    ],
    correct: 1,
    explanation: 'opatrenie MF SR č. 23054/2002-92',
    note: 'Autorka označila B (221 / 662); pri dlhopisoch v DFM/KFM sa výnosové úroky podľa PÚ účtujú aj cez účty 665 (DFM) a 666 (KFM).'
  },
  {
    id: 'sq-cp-36',
    topic: 'cp',
    author: 'Katarína Habdáková',
    question: 'Spoločnosť ABC, s. r. o., sa rozhodla získať dodatočné finančné prostriedky na hospodársku činnosť tak, že vydala dlhodobé dlhopisy. Ako označujeme spoločnosť ABC, s. r. o., ktorá cenné papiere vydáva do obehu?',
    options: [
      'akcionár',
      'emitent',
      'tichý spoločník',
      'obchodník s cennými papiermi'
    ],
    correct: 1,
    explanation: 'Zákon č. 566/2001 Z. z. Zákon o cenných papieroch a investičných službách a o zmene a doplnení niektorých zákonov, § 7 ods. 1'
  },
  {
    id: 'sq-cp-37',
    topic: 'cp',
    author: 'Bohdana Yurchuk',
    question: 'Ako sa podľa zákona o účtovníctve oceňujú cenné papiere určené na obchodovanie?',
    options: [
      'OC',
      'RH',
      'MH'
    ],
    correct: 1,
    explanation: 'Podľa § 25 ods. 1 písm. e) tretieho bodu zákona č. 431/2002 Z. z. o účtovníctve sa cenné papiere určené na obchodovanie oceňujú reálnou hodnotou.'
  },
  {
    id: 'sq-cp-38',
    topic: 'cp',
    author: 'Miroslava Harbutová',
    question: 'Ako sa nazýva označenie CP podľa medzinárodného systému číslovania na identifikáciu?',
    options: [
      'emisia CP',
      'ISIN',
      'ICIN',
      'PIN'
    ],
    correct: 1,
    explanation: '566/2001 Z. z. Zákon o cenných papieroch a investičných službách v znení neskorších predpisov § 7 ods. 4'
  },
  {
    id: 'sq-cp-39',
    topic: 'cp',
    author: 'Vanda Paulisová',
    question: 'Ako sa nazýva cenný papier, s ktorým sú spojené práva podieľať sa na riadení, zisku a likvidačnom zostatku spoločnosti?',
    options: [
      'akcia',
      'dlhopis',
      'zmenka',
      'šek'
    ],
    correct: 0,
    explanation: 'Zákon č. 513/1991 § 155 ods. 1'
  },
  {
    id: 'sq-cp-40',
    topic: 'cp',
    author: 'Viktória Branišovičová',
    question: 'Ako sa oceňujú cenné papiere a podiely pri ich prvotnom obstaraní podľa zákona o účtovníctve?',
    options: [
      'Reálnou hodnotou bez ohľadu na spôsob ich obstarania.',
      'Obstarávacou cenou, ktorá zahŕňa kúpnu cenu cenného papiera a priame náklady súvisiace s obstaraním.',
      'Menovitou hodnotou, ktorá je vytlačená priamo na cennom papieri.',
      'Čistou realizačnou hodnotou zistenou ku dňu predchádzajúcemu dňu obstarania.'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve v znení neskorších predpisov – § 25 ods. 1 písm. a) (majetok sa pri obstaraní oceňuje obstarávacou cenou) v nadväznosti na Opatrenie MF SR č. 23054/2002-92 (Postupy účtovania v PÚ)'
  },
  {
    id: 'sq-cp-41',
    topic: 'cp',
    author: 'Zuzana Petrášová',
    question: 'Pri obstaraní dlhopisov určených na obchodovanie, účtujeme poplatok maklérovi:',
    options: [
      '259/379',
      '259/378',
      '568/379',
      '568/378'
    ],
    correct: 2,
    explanation: 'Zákon 431/2002 Z. z. o účtovníctve v z. n. p., § 25, ods. 1, písm. e) bod 3a'
  },
  {
    id: 'sq-cp-42',
    topic: 'cp',
    author: 'Dávid Tchurik',
    question: 'Na ktorom účte sa účtujú dlhové cenné papiere držané do splatnosti so splatnosťou dlhšou ako jeden rok?',
    options: [
      '063 – Realizovateľné cenné papiere a podiely',
      '065 – Dlhové cenné papiere držané do splatnosti',
      '251 – Majetkové cenné papiere na obchodovanie',
      '062 – Podielové cenné papiere a podiely v spoločnosti s podstatným vplyvom'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 14 ods. 4'
  },
  {
    id: 'sq-cp-43',
    topic: 'cp',
    author: 'Emma Gubová',
    question: 'Spoločnosť A, s. r. o., vlastní 70 % obchodný podiel v spoločnosti B, s. r. o. Spoločnosť A poskytla spoločnosti B dlhodobú peňažnú pôžičku so splatnosťou 3 roky. Ako zaúčtuje spoločnosť A poskytnutie tejto pôžičky?',
    options: [
      '067 / 221',
      '066 / 221',
      '249 / 221',
      '355 / 221'
    ],
    correct: 1,
    explanation: '§ 14 ods. 23 opatrenia MF SR č. 23054/2002-92'
  },
  {
    id: 'sq-cp-44',
    topic: 'cp',
    author: 'Kristína Žvachová',
    question: 'Ktorý z nasledujúcich cenných papierov predstavuje dlhový cenný papier, pri ktorom sa emitent zaväzuje splatiť investorovi požičanú sumu a prípadne aj úrok?',
    options: [
      'akcia',
      'dlhopis',
      'podielový list',
      'šek'
    ],
    correct: 1,
    explanation: 'Zákon č. 530/1990 Zb. o dlhopisoch'
  },

  // ================= SÚBOR 3: REZERVY, DOTÁCIE A ČASOVÉ ROZLÍŠENIE =================
  {
    id: 'sq-rz-2',
    topic: 'rezervy',
    author: 'Márk Kozma',
    question: 'Ako definuje rezervu slovenská účtovná legislatíva podľa ZoÚ?',
    options: [
      'Ako majetok, pri ktorom došlo k trvalému zníženiu jeho ocenenia',
      'Ako záväzok s neistým časovým vymedzením alebo výškou',
      'Ako výnos budúcich období viazaný na peňažný príjem',
      'Ako prechodné zníženie majetku'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve v znení neskorších predpisov – § 26 ods. 5'
  },
  {
    id: 'sq-rz-3',
    topic: 'rezervy',
    author: 'Barbora Kňažková',
    question: 'Rezervy sa z časového hľadiska členia na:',
    options: [
      'krátkodobé a dlhodobé',
      'krátkodobé a strednodobé',
      'strednodobé a dlhodobé',
      'krátkodobé, strednodobé a dlhodobé'
    ],
    correct: 0,
    explanation: '',
    note: 'V zdrojovom CSV chýbala správna odpoveď – doplnené podľa PÚ/ZoÚ.'
  },
  {
    id: 'sq-rz-4',
    topic: 'rezervy',
    author: 'Patrícia Repková',
    question: 'Aký zostatok môžu vykazovať účty rezerv v súvahe na strane pasív?',
    options: [
      'iba aktívny zostatok',
      'iba pasívny zostatok',
      'aj aktívny aj pasívny',
      'na konci roka musia mať vždy nulový zostatok'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 – § 26 ods. 5'
  },
  {
    id: 'sq-rz-5',
    topic: 'rezervy',
    author: 'Kristína Hulíková',
    question: 'Ktorá z týchto situácií môže byť dôvodom na tvorbu rezervy?',
    options: [
      'Nákup kancelárskeho nábytku',
      'Výplata dividend',
      'Očakávané náklady na reklamácie',
      'Zvýšenie základného imania'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 19 ods. 4'
  },
  {
    id: 'sq-rz-6',
    topic: 'rezervy',
    author: 'Michaela Hodásová',
    question: 'Ktoré tvrdenie o tvorbe a použití rezerv je správne?',
    options: [
      'rezervy sa môžu použiť na akýkoľvek účel podľa rozhodnutia účtovnej jednotky',
      'rezervy sa tvoria bez ohľadu na možné riziká a straty',
      'rezervy sa môžu použiť iba na účel, na ktorý boli vytvorené',
      'výška rezervy sa po jej vytvorení už pri inventarizácii neposudzuje'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 19 ods. 2'
  },
  {
    id: 'sq-rz-7',
    topic: 'rezervy',
    author: 'Vanesa Gašková',
    question: 'Kde ÚJ uvedie spôsob tvorby a používania rezerv?',
    options: [
      'v daňovom priznaní',
      'vo vnútornom predpise účtovnej jednotky',
      'v obchodnom registri',
      'na každej vystavenej faktúre'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, § 19 ods. 2'
  },
  {
    id: 'sq-rz-8',
    topic: 'rezervy',
    author: 'Katarína Habdáková',
    question: 'Ako sa zaúčtuje použitie rezervy, ktorá bola v predchádzajúcom období vytvorená na účel vyhotovenia účtovnej závierky?',
    options: [
      '518 / 323',
      '323 / 321',
      '323 / 518',
      '321 / 323'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 § 19 ods. 8'
  },
  {
    id: 'sq-rz-9',
    topic: 'rezervy',
    author: 'Zoja Habániková',
    question: 'Ako členíme rezervy z hľadiska uznania tvorby rezervy za daňový výdavok?',
    options: [
      'rezerva, kt. tvorba účtovaná ako náklad je uznaná za daňový výdavok',
      'rezerva, kt. tvorba účtovaná ako náklad nie je uznaná za daňový výdavok',
      'rezerva, kt. tvorba účtovaná ako náklad je uznaná za daňový výdavok, ale daňovo uznané budú náklady, na ktoré sa viaže použitie rezervy',
      'rezerva, kt. tvorba účtovaná ako náklad je uznaná za daňový výdavok a ani náklad, na ktorý sa viaže použitie rezervy, nebude nikdy uznaný za daňový výdavok'
    ],
    correct: 0,
    explanation: 'Zákon č. 595/2003 Z. z. o dani z príjmov - § 19 ods. 3',
    note: 'Všetky 4 možnosti predstavujú kategórie členenia rezerv z prednášky; autorka označila ako kľúč A.'
  },
  {
    id: 'sq-rz-10',
    topic: 'rezervy',
    author: 'Viera Trusiková',
    question: 'Ako sa účtuje tvorba rezervy na bonusy, rabaty, skontá a na vrátenie kúpnej ceny pri reklamácií?',
    options: [
      'MD 323 / D 601, 602, 604',
      'MD 601, 602, 604 / D 459',
      'MD 459 / D 601, 602, 604',
      'MD 601, 602, 604 / D 323'
    ],
    correct: 3,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 § 19 ods. 9'
  },
  {
    id: 'sq-rz-11',
    topic: 'rezervy',
    author: 'Nina Zelinová',
    question: 'Ktoré tvrdenie o rezervách je správne?',
    options: [
      'Rezervy majú vždy aktívny zostatok',
      'Rezervy sa môžu použiť na akýkoľvek účel podľa rozhodnutia vedenia',
      'Rezervy sa tvoria na základe opatrnosti na rizika a straty',
      'Rezervy niesu predmetom inventury'
    ],
    correct: 2,
    explanation: '431/2002 Z. z. o účtovníctve'
  },
  {
    id: 'sq-rz-12',
    topic: 'rezervy',
    author: 'Paulína Gódányová',
    question: 'Ktoré podmienky musia byť splnené na zaúčtovanie časového rozlíšenia?',
    options: [
      'Známy výlučne druh nákladu',
      'Známy vecný obsah,suma a účtovné obdobie',
      'Známy iba dátum úhrady a bankový účet',
      'Známy iba účtovný doklad a partner'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, § 5 ods. 5 - Časové rozlíšenie nákladov a výnosov'
  },
  {
    id: 'sq-rz-13',
    topic: 'rezervy',
    author: 'Lucia Šipošová',
    question: 'Kedy vykazujeme o podmienenom záväzku v poznámkach?',
    options: [
      'Keď časové vymedzenie a výška ceny je neistá.',
      'Keď časové vymedzenie je isté, ale výška ceny je neistá.',
      'Keď časové vymedzenie je neisté, ale výška ceny je istá.',
      'Ak neplatí ani jedna z vyššie uvedených podmienok.'
    ],
    correct: 3,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, §86, ods. 2'
  },
  {
    id: 'sq-rz-14',
    topic: 'rezervy',
    author: 'Dominika Hroncová',
    question: 'V účtovníctve sa dotácia účtuje priamo v prospech účtu:',
    options: [
      'len výnosov',
      'len účtu 384 – Výnosy budúcich období',
      'výnosov alebo účtu 384 – Výnosy budúcich období',
      'nákladov a výnosov'
    ],
    correct: 2,
    explanation: 'opatrenia MF SR č. 23054/2002-92, §52a ods. 1'
  },
  {
    id: 'sq-rz-15',
    topic: 'rezervy',
    author: 'Jakub Adamove',
    question: 'Rezervy sa vytvárajú na:',
    options: [
      'budúce investície',
      'nákup auta alebo strojov',
      'nevyfakturované dodávky a služby',
      'na mzdy ktoré sa týkajú budúceho obdobia'
    ],
    correct: 2,
    explanation: 'Zákon č. 431/2002 – § 26 ods. 5'
  },
  {
    id: 'sq-rz-16',
    topic: 'rezervy',
    author: 'Samuel Vančo',
    question: 'Tvorba ktorej z týchto rezerv je daňovo uznaným výdavkom?',
    options: [
      'Rezerva na budúce straty firmy.',
      'Rezerva na hroziace pokuty.',
      'Rezerva na nevyčerpané dovolenky zamestnancov.',
      'Rezerva na budúce odmeny konateľom.'
    ],
    correct: 2,
    explanation: 'zákona č. 595/2003 Z. z. o dani z príjmov § 20 ods. 9 písm. a)'
  },
  {
    id: 'sq-rz-17',
    topic: 'rezervy',
    author: 'Eva Koňuchová',
    question: 'Ako sa správne účtuje tvorba rezervy na nevyčerpané dovolenky a tvorba rezervy na poistné súvisiace s nevyčerpanými dovolenkami?',
    options: [
      'tvorba rezervy na nevyčerpané dovolenky sa účtuje na ťarchu účtu 521 a v prospech účtu 323 a rezerva na poistné k nim sa účtuje na ťarchu účtu 524 a v prospech účtu 323',
      'tvorba rezervy na nevyčerpané dovolenky sa účtuje na ťarchu účtu 524 a v prospech účtu 323 a rezerva na poistné k nim sa účtuje na ťarchu účtu 521 a v prospech účtu 323',
      'tvorba rezervy na nevyčerpané dovolenky sa účtuje na ťarchu účtu 524 a v prospech účtu 336 a rezerva na poistné k nim sa účtuje na ťarchu účtu 521 a v prospech účtu 331',
      'tvorba rezervy na nevyčerpané dovolenky sa účtuje na ťarchu účtu 521 a v prospech účtu 331 a rezerva na poistné k nim sa účtuje na ťarchu účtu 524 a v prospech účtu 336'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, § 19 ods. 8'
  },
  {
    id: 'sq-rz-18',
    topic: 'rezervy',
    author: 'Tereza Melayová',
    question: 'Účtovná jednotka ku dňu zostavenia účtovnej závierky vie, že za nájomné jej v decembri vznikol záväzok voči dodávateľovi. Dodávateľ však faktúru ešte nevystavil. Výška záväzku je účtovnej jednotke známa presne. Ako má účtovná jednotka postupovať?',
    options: [
      'Vytvorí rezervu, pretože faktúra ešte nebola doručená.',
      'Vytvorí rezervu iba v prípade, ak je pravdepodobné, že faktúra bude doručená v nasledujúcom účtovnom období.',
      'Neúčtuje rezervu, ale účtuje záväzok na príslušný účet záväzkov, pretože jeho výška aj časové vymedzenie sú určité.',
      'Rezervu vytvorí vo výške predpokladanej faktúry a po jej doručení ju zúčtuje do výnosov.'
    ],
    correct: 2,
    explanation: 'Opatrenie MFSR č. 23054/2002-92, § 19 ods. 1 – Zásady pre tvorbu a použitie rezerv.'
  },
  {
    id: 'sq-rz-19',
    topic: 'rezervy',
    author: 'Tatiana Hološková',
    question: 'Ktoré z nasledujúcich nákladov sa časovo nerozlišujú?',
    options: [
      'Ročné poistné firemných áut platené v októbri na rok dopredu',
      'Nájomné za kancelárske priestory zaplatené na 2 roky vopred',
      'Predplatné odborných novín a časopisov na nasledujúci rok',
      'Náklady na reklamu a prieskum trhu'
    ],
    correct: 3,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, § 56 ods. 6'
  },
  {
    id: 'sq-rz-20',
    topic: 'rezervy',
    author: 'Miriama Králiková',
    question: 'Čo sú rezervy podľa zákona o účtovníctve?',
    options: [
      'pohľadávky s neistým časovým vymedzením alebo výškou',
      'záväzky s neistým časovým vymedzením alebo výškou',
      'náklady s presne určeným časovým vymedzením',
      'vlastné imanie s neistým časovým vymedzením alebo výškou'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z.z.– § 26 ods. 5'
  },
  {
    id: 'sq-rz-21',
    topic: 'rezervy',
    author: 'Ella Janigová',
    question: 'Ktoré tvrdenie o dotáciách je správne?',
    options: [
      'Dotácia sa účtuje vždy jednorazovo do výnosov bez ohľadu na účel, na ktorý bola poskytnutá',
      'Dotácia na obstaranie dlhodobého hmotného majetku sa účtuje vždy do vlastného imania',
      'Dotácia sa účtuje do výnosov alebo na účet 384 – Výnosy budúcich období podľa okolností, na ktoré bola poskytnutá.',
      'Dotácie sa v účtovníctve vôbec neúčtujú, ale uvádzajú sa iba v poznámkach účtovnej závierky.'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, § 52a ods. 1'
  },
  {
    id: 'sq-rz-22',
    topic: 'rezervy',
    author: 'Vanda Paulisová',
    question: 'Čo je cieľom účtovania časového rozlíšenia nákladov a výnosov?',
    options: [
      'Zabezpečiť, aby boli náklady a výnosy vykázané v účtovnm období s ktorým časovo a vecne súvisia',
      'Znížiť celkovú výšku nákladov podniku',
      'Zvýšiť výšku výnosov podniku',
      'Zjednodušiť evidenciu majetku a záväzkov'
    ],
    correct: 0,
    explanation: 'Zákon č. 431/2002 Z.z.– § 3 ods. 1'
  },
  {
    id: 'sq-rz-23',
    topic: 'rezervy',
    author: 'Kristína Flajsová',
    question: 'Kedy sa účtuje o výnosoch budúcich období?',
    options: [
      'keď účtovná jednotka prijala peňažné jednotky, ktoré sa týkajú výnosov budúcich účtovných období',
      'keď účtovná jednotka zaplatí faktúru za dodaný materiál',
      'keď vznikne záväzok voči dodávateľovi',
      'keď účtovná jednotka vytvorí rezervu na opravu majetku'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, § 19'
  },
  {
    id: 'sq-rz-24',
    topic: 'rezervy',
    author: 'Vitalii Potoki',
    question: 'Spoločnosť dostala dotáciu 60 000 € na obstaranie výrobného stroja. Ktoré účtovanie nároku je správne?',
    options: [
      '221 / 648',
      '346 / 384',
      '384 / 346',
      '022 / 346'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve'
  },
  {
    id: 'sq-rz-25',
    topic: 'rezervy',
    author: 'Emma Vandžalová',
    question: 'Ktoré tvrdenie správne rozlišuje rezervu a záväzok?',
    options: [
      'rezerva je vždy pohľadávka',
      'rezerva je majetok s neistou hodnotou',
      'rezerva je záväzok, pri ktorom existuje neistota týkajúca sa času alebo výšky',
      'rezerva nie je súčasťou záväzkov účtovnej jednotky'
    ],
    correct: 2,
    explanation: 'Zákon č. 431/2002 Z. z. - § 26 ods. 5'
  },
  {
    id: 'sq-rz-26',
    topic: 'rezervy',
    author: 'Miroslava Robotová',
    question: 'Kedy je účtovná jednotka podľa zákon o účtovníctve povinná vytvoriť rezervy?',
    options: [
      'vždy na začiatku účtovného obdobia',
      'ku dňu, ku ktorému sa zostavuje účtovná závierka',
      'iba v deň úhrady záväzku',
      'až po schválení účtovnej závierky valným zhromaždením'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. - § 26 ods. 3'
  },
  {
    id: 'sq-rz-27',
    topic: 'rezervy',
    author: 'Mykola Ostrogliad',
    question: 'Aká je výška opravnej položky, ak účtovná hodnota majetku je 100 000 € a jeho predpokladané budúce ekonomické úžitky 95 000 €?',
    options: [
      '0 €',
      '5 000 €',
      '95 000 €',
      '100 000 €'
    ],
    correct: 1,
    explanation: 'Výška opravnej položky sa určí ako rozdiel medzi účtovnou hodnotou majetku a predpokladanými budúcimi ekonomickými úžitkami. 100 000 € − 95 000 € = 5 000 €'
  },
  {
    id: 'sq-rz-28',
    topic: 'rezervy',
    author: 'Peter Zúzik',
    question: 'Dotácie sú _______ poskytnutie prostriedkov zo ŠR, z rozpočtov miest, obcí, vyšších územných celkov, zo štátnych fondov, od vládnych organizácií.',
    options: [
      'návratné',
      'nenávratné',
      'poistné',
      'finančné'
    ],
    correct: 1,
    explanation: 'Zákon č. 523/2004 Z.z. - §8a'
  },
  {
    id: 'sq-rz-29',
    topic: 'rezervy',
    author: 'Nikol Ďurečková',
    question: 'Kedy sa rezerva ruší?',
    options: [
      'po uplynutí účtovného obdobia',
      'keď pominie dôvod jej vytvorenia',
      'pri úhrade faktúry',
      'pri inventarizácii majetku'
    ],
    correct: 1,
    explanation: 'rezerva sa ruší, ak pominie dôvod, na ktorý bola vytvorená'
  },
  {
    id: 'sq-rz-30',
    topic: 'rezervy',
    author: 'Hana Poniger',
    question: 'Ako sa účtuje platba prijatá vopred za službu, ktorá bude poskytnutá až v budúcom období?',
    options: [
      'ako výnos bežného obdobia',
      'ako náklad budúceho obdobia',
      'ako výnos budúcich období',
      'ako rezerva'
    ],
    correct: 2,
    explanation: 'výnos vecne patrí do budúceho obdobia, preto sa časovo rozlíši ako výnos budúcich období'
  },
  {
    id: 'sq-rz-31',
    topic: 'rezervy',
    author: 'Sarah Štefulová',
    question: 'Ako sú definované rezervy v účtovníctve a na základe akého princípu sa tvoria?',
    options: [
      'Sú to záväzky s neistým časovým vymedzením alebo výškou, pričom sa tvoria na základe zásady opatrnosti pri existujúcej povinnosti z minulých udalostí.',
      'Sú to pohľadávky s pevne určenou sumou a časom splatnosti, tvorené na základe zásady realizačnej.',
      'Sú to trvalé zníženia hodnoty dlhodobého majetku, tvorené na základe zásady nepretržitosti trvania podniku.',
      'Sú to prebytky hotovosti v pokladnici, ktoré sa vytvárajú výhradne pri likvidácii firmy.'
    ],
    correct: 0,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 26 ods. 3 a 5'
  },
  {
    id: 'sq-rz-32',
    topic: 'rezervy',
    author: 'Ivan Igor',
    question: 'Pri tvorbe rezervy musíme vždy presne poznať:',
    options: [
      'časové vymedzenie',
      'výšku rezervy',
      'účel tvorby',
      'ani jedna z predchádzajúcich možností nie je potrebná'
    ],
    correct: 2,
    explanation: 'vždy musíme poznať účel tvorby rezervy, časové vymedzenie a výška rezervy môžu isté alebo neisté'
  },
  {
    id: 'sq-rz-33',
    topic: 'rezervy',
    author: 'Ema Líšková',
    question: 'Čo je charakteristické pre rezervy?',
    options: [
      'Účel tvorby je vždy neznámy.',
      'Časové vymedzenie aj výška musia byť vždy neisté.',
      'Vecný obsah, teda účel tvorby, je známy.',
      'Rezervy môžu mať aktívny aj pasívny zostatok.'
    ],
    correct: 2,
    explanation: 'Z prezentácie -vecný obsah je známy, časové obmedzenie môže byt iste a neisté a aj výška môže byt istá alebo neistá.'
  },
  {
    id: 'sq-rz-34',
    topic: 'rezervy',
    author: 'Karin Rajzíková',
    question: 'Aký je rozdiel v účtovaní o použití rezervy a zrušení rezervy súvisiacej s obstaraním majetku?',
    options: [
      'použitie - 316/321, zrušenie - 316/042 opačný zápis ako tvorba',
      'použitie - 323/042 opačný zápis ako tvorba, zrušenie - 323/321',
      'použitie - 321/323, zrušenie - 042/323 opačný zápis ako tvorba',
      'použitie - 323/321, zrušenie - 323/042 opačný zápis ako tvorba'
    ],
    correct: 3,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 → § 19 → ods. 2 a 3.'
  },
  {
    id: 'sq-rz-35',
    topic: 'rezervy',
    author: 'Michal Hlivjak',
    question: 'Aký je rozdiel medzi rezervou a rezervným fondom z hľadiska ich vykazovania v súvahe?',
    options: [
      'Rezerva patrí medzi záväzky, rezervný fond do vlastného imania.',
      'Rezerva patrí do vlastného imania, rezervný fond medzi záväzky.',
      'Obidve položky patria do vlastného imania.',
      'Obidve položky patria medzi záväzky.'
    ],
    correct: 0,
    explanation: ''
  },
  {
    id: 'sq-rz-36',
    topic: 'rezervy',
    author: 'Miroslava Harbutová',
    question: 'Ako sa účtuje poukázaná dotácia určená na úhradu prevázdkových nákladov, ak bola prijatá v tom istom účtovnom období, s ktorým tieto náklady súvisia?',
    options: [
      '221/384 bez zúčtovania do výnosov v danom roku',
      '221/346 a následne 346/648',
      '221/413',
      '221/518'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 → § 52a ods. 5'
  },
  {
    id: 'sq-rz-37',
    topic: 'rezervy',
    author: 'Emma Vojtašáková',
    question: 'Rezervy sa z hľadiska financovania a z hľadiska slovenskej právnej úpravy účtovníctva podnikateľov považujú za:',
    options: [
      'Interný a cudzí zdroj',
      'Externý a cudzí zdroj',
      'Interný a vlastný zdroj',
      'Externý a vlastný zdroj'
    ],
    correct: 0,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 § 19 ods. 1'
  },
  {
    id: 'sq-rz-38',
    topic: 'rezervy',
    author: 'Darko Jonaš',
    question: 'Ktoré tvrdenie o dotáciách je pravdivé?',
    options: [
      'Dotácie sú návratné finančné prostriedky poskytnuté podniku bez určeneho účelu.',
      'Pri účtovaní dotácií sa zohľadňuje iba poskytovateľ dotácie, nie jej účel.',
      'Pri účtovaní dotácií sa zohľadňuje poskytovateľ a účel dotácie.',
      'Dotácie poskytované z rozpočtov miest a obcí sa v účtovníctve evidujú vždy na účte 346.'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 § 52a ods. 1'
  },
  {
    id: 'sq-rz-39',
    topic: 'rezervy',
    author: 'Tomáš Cifra',
    question: 'Ako sa účtuje tvorba rezervy na stratu zo zákazkovej výroby?',
    options: [
      'MD 548 / D 316',
      'MD 548 / D 323',
      'MD 316 / D 548',
      'MD 548 / D 451'
    ],
    correct: 0,
    explanation: '§ 19 ods. 10'
  },
  {
    id: 'sq-rz-40',
    topic: 'rezervy',
    author: 'Kristína Krchnárová',
    question: 'Spoločnosť ABC, s.r.o. zaplatila v decembri bankovým prevodom nájomné za administratívne priestory na nasledujúci rok. Ako sa správne zaúčtuje tento úhradený výdavok ku dňu platby?',
    options: [
      '381/221',
      '518/221',
      '384/221',
      '385/221'
    ],
    correct: 0,
    explanation: '§ 56 ods. 2 Opatrenia MF SR č. 23054/2002-92'
  },
  {
    id: 'sq-rz-41',
    topic: 'rezervy',
    author: 'Sára Pajdučáková',
    question: 'Dotácia na úhradu nákladov kompenzuje _________ náklady spojené s činnosťou ÚJ.',
    options: [
      'všeobecné',
      'konkrétne',
      'abstraktné',
      'vecné'
    ],
    correct: 1,
    explanation: '§ 52a ods. 3 Opatrenie Ministerstva financií SR č. 23054/2002-92'
  },
  {
    id: 'sq-rz-42',
    topic: 'rezervy',
    author: 'Bibiána Šurinčíková',
    question: 'Aký je základný účtovný princíp tvorby rezerv v súlade so zákonom o účtovníctve a postupmi účtovania?',
    options: [
      'zásada vecnej a časovej súvislosti',
      'zásada úplnosti účtovnej závierky',
      'zásada opatrnosti',
      'zásada stálosti metód'
    ],
    correct: 2,
    explanation: '§ 7 Zákon č. 431/2002 Z. z. o účtovníctve'
  },
  {
    id: 'sq-rz-44',
    topic: 'rezervy',
    author: 'Letícia Čmelíková',
    question: 'Na ktorý z uvedených nákladov platí zákaz uplatnenia časového rozlíšenia?',
    options: [
      'náklady na pokuty a penále',
      'náklady na vopred zaplatené nájomné',
      'náklady na vopred zaplatené poistenie',
      'náklady na predplatné'
    ],
    correct: 0,
    explanation: 'Opatrenie MFSR 2002 č. 23054/2002-92 §56 odsek (6)'
  },
  {
    id: 'sq-rz-45',
    topic: 'rezervy',
    author: 'Ellis Rybáriková',
    question: 'Ako sa účtuje nárok na dotáciu zo štátneho rozpočtu na odpisovaný DHM pred jej pripísaním na bankový účet?',
    options: [
      '221/346',
      '346/648',
      '346/384',
      '384/648'
    ],
    correct: 2,
    explanation: 'Opatrenie MFSR č. 23054/2002-92, §52a, §56'
  },
  {
    id: 'sq-rz-46',
    topic: 'rezervy',
    author: 'Martin Karoľ',
    question: 'Na ktorom účte časového rozlíšenia sa účtujú výnosy, ktoré vecnosťou a časovo prislúchajú do bežného účtovného obdobia, avšak peňažný príjem za ne nastane až v budúcom účtovnom období?',
    options: [
      '381 – Náklady budúcich období',
      '383 – Výdavky budúcich období',
      '384 – Výnosy budúcich období',
      '385 – Príjmy budúcich období'
    ],
    correct: 3,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 (Postupy účtovania v PÚ), § 56 ods. 5.'
  },
  {
    id: 'sq-rz-47',
    topic: 'rezervy',
    author: 'Emma Gubová',
    question: 'V ktorej sústave účtovníctva sa časové rozlíšenie účtuje prostredníctvom účtov účtovej skupiny 38?',
    options: [
      'V jednoduchom účtovníctve',
      'V podvojnom účtovníctve',
      'V jednoduchom aj podvojnom účtovníctve',
      'Ani v jednom'
    ],
    correct: 1,
    explanation: '§ 3 ods. 1 Zákona č. 431/2002 Z. z. o účtovníctve a § 56 Opatrenia MF SR č. 23054/2002-92'
  },
  {
    id: 'sq-rz-48',
    topic: 'rezervy',
    author: 'Bohdana Yurchuk',
    question: 'Ktorá z nasledovných účtovných jednotiek nemusí za určitých podmienok časovo rozlišovať nevýznamné a stále sa opakujúce účtovné prípady (s výnimkou dotácií a emisných kvót)?',
    options: [
      'Iba veľká účtovná jednotka',
      'Mikro účtovná jednotka, malé aj veľké účtovné jednotky',
      'Iba malá účtovná jednotka'
    ],
    correct: 1,
    explanation: 'Zákone o účtovníctve č. 431/2002 Z. z. v znení neskorších predpisov, konkrétne v ustanovení § 3 ods. 2.'
  },
  {
    id: 'sq-rz-49',
    topic: 'rezervy',
    author: 'Táňa Drgoňová',
    question: 'Vyberte nepravdivé tvrdenie:',
    options: [
      'zostatky rezerv sa prevádzajú do nasledujúceho účtovného obdobia',
      'na účte rezerv sa účtuje záväzok s určitým časovým vymedzením a určitou výškou',
      'rezervy nemajú aktívny zostatok'
    ],
    correct: 1,
    explanation: 'Opaternie MF SR č. 23054/2009-92, § 19 ods. 1, 4, 5'
  },
  {
    id: 'sq-rz-50',
    topic: 'rezervy',
    author: 'Samuel Almáši',
    question: 'Ktorý účet v účtovej osnove prislúcha účtu - dotácie zo štátneho rozpočtu?',
    options: [
      '331',
      '648',
      '346',
      '325'
    ],
    correct: 2,
    explanation: 'Opatrenie Ministerstva financií SR zo 16. decembra 2002 č. 23054/2002-92 § 52a odsek 1'
  },
  {
    id: 'sq-rz-51',
    topic: 'rezervy',
    author: 'Simona Krajčíková',
    question: 'Ktoré tvrdenie o dotáciach je správne ?',
    options: [
      'Dotácia sa vždy účtuje priamo do výnosov v momente jej prijatia na bankový účet',
      'Dotácia sa účtuje do výnosov v období, v ktorom súvisí s nákladmi, na ktorých úhradu bola poskytnutá',
      'Dotácia sa nikdy neúčtuje do výnosov'
    ],
    correct: 1,
    explanation: 'Opatrenie Ministerstva financií SR č. 23054/2002 - 92 §52a ods. 1'
  },
  {
    id: 'sq-rz-52',
    topic: 'rezervy',
    author: 'Maroš Bošeľa',
    question: 'Účtovná jednotka vytvorila v ÚO1 rezervu na očakávané náklady vo výške 20 000 €. V ÚO2 skutočne vznikli náklady vo výške 17 000 €. Ako sa správne zaúčtuje použitie rezervy a čo sa stane so zvyšnými 3 000 €?',
    options: [
      'Celých 20 000 € sa zaúčtuje ako nový náklad v ÚO2 a rezerva sa ponechá v rovnakej výške.',
      'Rezerva 20 000 € sa použije na krytie nákladov 17 000 € a zostávajúca časť 3 000 € sa zruší.',
      'Celá rezerva 20 000 € sa zruší a náklady 17 000 € sa nezaúčtujú.',
      'Rezerva sa nemôže použiť, pretože bola vytvorená v predchádzajúcom účtovnom období.'
    ],
    correct: 1,
    explanation: 'Opatrenie Ministerstva financií Slovenskej republiky č. 23054/2002-92 § 19 ods. 8, v znení neskorších predpisov.'
  },
  {
    id: 'sq-rz-53',
    topic: 'rezervy',
    author: 'Veronika Vanáková',
    question: 'Účtovná jednotka vytvorila rezervu na očakávané náklady súvisiace so súdnym sporom. Neskôr súdny spor skončil a ukázalo sa, že tieto náklady už nevzniknú. Ako má účtovná jednotka postupovať?',
    options: [
      'Rezervu ponechá vytvorenú až do konca účtovného obdobia.',
      'Rezervu zruší a zaúčtuje jej zrušenie v prospech príslušného nákladového účtu.',
      'Rezervu preúčtuje do výnosov budúcich období.',
      'Rezervu prevedie do základného imania.'
    ],
    correct: 1,
    explanation: 'Ak pominie dôvod tvorby rezervy, rezerva sa zruší a jej zrušenie sa účtuje v prospech príslušného nákladového účtu.'
  },
  {
    id: 'sq-rz-54',
    topic: 'rezervy',
    author: 'Henrieta Doričková',
    question: 'Ako sa účtuje dotácia určená na okamžitú finančnú výpomoc bez vzniku súvisiacich nákladov z minulých období ?',
    options: [
      'Do výnosov v tom účtovnom období, v ktorom sú splnené podmienky na účtovanie nároku na dotáciu.',
      'Na účet časového rozlíšenia (výnosy budúcich období) a rozpúšťa sa postupne počas 5 rokov.',
      'Priamo do vlastného imania ako nerozdelený zisk minulých rokov.',
      'Ako zníženie obstarávacej ceny dlhodobého hmotného majetku.'
    ],
    correct: 0,
    explanation: '',
    note: 'V zdrojovom CSV chýbala správna odpoveď – doplnené podľa PÚ/ZoÚ.'
  },
  {
    id: 'sq-rz-55',
    topic: 'rezervy',
    author: 'Tomáš Horný',
    question: 'Aké dvojice pojmov charakterizujú účet 381 – Náklady budúcich období v bežnom a v nasledujúcom účtovnom období?',
    options: [
      'V bežnom ÚO vzniká náklad a v nasledujúcom ÚO vzniká výdavok',
      'V bežnom ÚO vzniká výdavok a v nasledujúcom ÚO vzniká náklad',
      'V bežnom ÚO vzniká príjem a v nasledujúcom ÚO vzniká výnos',
      'V bežnom ÚO vzniká výnos a v nasledujúcom ÚO vzniká príjem'
    ],
    correct: 1,
    explanation: 'Pri nákladoch budúcich období (napr. vopred zaplatené nájomné) peňažné prostriedky odídu v bežnom období (výdavok), no do nákladov sa suma dostane až v budúcom období'
  },
  {
    id: 'sq-rz-56',
    topic: 'rezervy',
    author: 'Stanislava Jančová',
    question: 'Rezervy podľa zákona o účtovníctve sú:',
    options: [
      'záväzky s neistým časovým vymedzením alebo výškou',
      'náklady s istým časovým vymedzením a výškou',
      'pohľadávky s neistým časovým vymedzením a výškou'
    ],
    correct: 0,
    explanation: '',
    note: 'V zdrojovom CSV chýbala správna odpoveď – doplnené podľa PÚ/ZoÚ.'
  },
  {
    id: 'sq-rz-57',
    topic: 'rezervy',
    author: 'Orsolya Kováčová',
    question: 'Spoločnosť zaplatila v decembri 2025 nájomné za kancelárske priestory na 1. štvrťrok 2026. Aké účtovné predkontácie použije pri účtovaní tohto výdavku v roku 2025?',
    options: [
      '381/221',
      '383/221',
      '518/221',
      '384/221'
    ],
    correct: 0,
    explanation: 'Účet 381 sa používa vtedy, keď výdavok nastal v bežnom ÚO, ale samotný náklad vecne prislúcha do budúceho obdobia.'
  },
  {
    id: 'sq-rz-58',
    topic: 'rezervy',
    author: 'Hegedüšová Silvia',
    question: 'Aká povinnosť obvykle vyplýva prijímateľovi dotácie po skončení realizácie projektu alebo rozpočtového roka?',
    options: [
      'Automaticky požiadať o navýšenie dotácie na ďalší rok.',
      'Vrátiť celú sumu bez ohľadu na to, či bola minutá.',
      'Vykonať finančné vyúčtovanie dotácie a nevyčerpané prostriedky vrátiť poskytovateľovi.',
      'Ponechať si nevyčerpané prostriedky.'
    ],
    correct: 2,
    explanation: 'Zákon č. 523/2004 Z. z. o rozpočtových pravidlách verejnej správy § 8 ods. 7'
  },
  {
    id: 'sq-rz-59',
    topic: 'rezervy',
    author: 'Alžbeta Šoltésová',
    question: 'Na čo je určená dotácia na majetok?',
    options: [
      'Na splatenie všetkých aktuálnych a existujúcich záväzkoch firmy',
      'Na tvorbu zákonných rezerv',
      'Na úhradu dividend spoločníkov',
      'Na kúpu, zhotovenie alebo technické zhodnotenie majetku'
    ],
    correct: 3,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 §52a'
  },
  {
    id: 'sq-rz-60',
    topic: 'rezervy',
    author: 'Sofia Ivančová',
    question: 'Účtovná jednotka k 31. 12. 2026 zostavuje účtovnú závierku. V januári nasledujúceho roka očakáva opravu výrobného zariadenia, pričom presný termín opravy ani konečná suma nákladov nie sú známe. Oprava súvisí s jej doterajšou činnosťou a účtovná jednotka vie náklady spoľahlivo odhadnúť na 4 500 €.',
    options: [
      'Rezervu nemožno vytvoriť, pretože presná suma nákladov nie je známa.',
      'Účtovná jednotka musí vytvoriť rezervu vo výške 4 500 €, pretože ide o záväzok s neistým časovým vymedzením alebo výškou.',
      'Rezerva sa vytvorí až vtedy, keď bude oprava zaplatená.',
      'Ide o opravnú položku k výrobnému zariadeniu, nie o rezervu.'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve §26 ods. 3'
  },
  {
    id: 'sq-rz-61',
    topic: 'rezervy',
    author: 'Tereza Melayová',
    question: 'Podnikateľ, ktorý je platiteľom DPH, prijal faktúru za ročné predplatné účtovného softvéru na obdobie od 1. 10. 2026 do 30. 09. 2027. Cena služby s DPH je 2 952 € z toho cena bez je DPH 2 400 € a DPH 552 €. Účtovným obdobím je kalendárny rok. Ktorá možnosť správne vyjadruje sumu nákladov roku 2026 a nákladov budúcich období k 31. 12. 2026 a ich účtovanie?',
    options: [
      'Náklady 2026 = 738 € 518/321; náklady budúcich období = 2 214 € 381/321.',
      'Náklady 2026 = 600 € 518/321; náklady budúcich období = 1 800 € 381/321.',
      'Náklady 2026 = 400 € 518/321; náklady budúcich období = 2 000 € 381/321.',
      'Náklady 2026 = 2 400 € 501/321; náklady budúcich období = 0 € -/-.'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 3 ods. 1; Opatrenie MF SR č. 23054/2002-92, § 5'
  },
  {
    id: 'sq-rz-62',
    topic: 'rezervy',
    author: 'Agneša Hajtmanová',
    question: 'Ktoré z nasledujúcich nákladov sa podľa predpisov nesmú časovo rozlišovať, ak nie sú spojené s vopred platenými službami?',
    options: [
      'Vopred platené poistenie',
      'Vopred platené nájomné',
      'Náklady na školenia, semináre, reklamu a propagáciu',
      'Nájomné platené pozadu'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 (Postupy účtovania v PÚ) – § 56 (Zákaz uplatnenia časového rozlišovania nákladov)'
  },
  {
    id: 'sq-rz-63',
    topic: 'rezervy',
    author: 'Kevin Szabó',
    question: 'Na aký účet účtujeme dotácie od mestského úradu?',
    options: [
      '345 - Ostatné dane a poplatky',
      '346 - Dotácie zo štátneho rozpočtu',
      '347 - Ostatné dotácie',
      '378 - Iné pohľadávky'
    ],
    correct: 2,
    explanation: 'Zákon č. 584/2004 Zákon o rozpočtových pravidlách územnej samosprávy a o zmene a doplnení niektorých zákonov §7 ods. 4'
  },
  {
    id: 'sq-rz-64',
    topic: 'rezervy',
    author: 'Anastasiia Davydiuk',
    question: 'Ktoré z uvedených tvrdení o rezervách je správne?',
    options: [
      'Účel tvorby rezervy môže byť známy alebo neznámy',
      'Časové vymedzenie rezervy je vždy isté',
      'Výška rezervy je vždy istá',
      'Žiadna z možností nie je správna'
    ],
    correct: 3,
    explanation: 'Účel tvorby je vždy známy, časové vymedzenie aj výška môžu byť isté alebo neisté'
  },
  {
    id: 'sq-rz-65',
    topic: 'rezervy',
    author: 'Kristína Žvachová',
    question: 'Ktorá situácia je dôvodom na vytvorenie rezervy?',
    options: [
      'firma vie presnú výšku aj termín budúceho výdavku',
      'firma už uhradila faktúru ale ešte ju nezaúčtovala',
      'firma očakáva budúci výdavok, ale jeho presná výška alebo čas vzniku ešte nie sú známe',
      'firma očakáva zníženie tržieb v budúcom roku'
    ],
    correct: 2,
    explanation: 'rezerva sa tvorí na budúci záväzok alebo výdavok, pri ktorom existuje opodstatnený predpoklad jeho vzniku, ale nie je presne známa jeho výška alebo časove vymedzenie'
  },
  {
    id: 'sq-rz-66',
    topic: 'rezervy',
    author: 'Viktor Hámorník',
    question: 'Aká výnimka platí pri nákladoch, ktoré časovo nerozlišujeme?',
    options: [
      'Časovo sa rozlišujú, ak ide o náklady na služby platené vopred',
      'Časovo sa rozlišujú, ak výška nákladu presahuje 1 000 €',
      'Neexistuje situácia, kedy by sa časovo rozlišovali',
      'Časovo sa môžu rozlišovať, ale iba s účtami z iných učtových skupín ako 38'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR č. 23054/2002-92 (Postupy účtovania v PÚ) - §56 ods. 6'
  },
  {
    id: 'sq-rz-67',
    topic: 'rezervy',
    author: 'Lenka Sitková',
    question: 'Ktoré tvrdenie o časovom rozlíšení je správne?',
    options: [
      'Časové rozlíšenie sa používa iba pri dlhodobom majetku',
      'Časové rozlíšenie rieši časový nesúlad medzi nákladom a výdavkom alebo výnosom a príjmom',
      'Časové rozlíšenie sa účtuje len pri dotáciách',
      'Časové rozlíšenie sa účtuje iba v mikro účtovných jednotkách'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 (Postupy účtovania pre podnikateľov v PÚ) § 5 – Časové rozlíšenie nákladov a výnosov'
  },
  {
    id: 'sq-rz-68',
    topic: 'rezervy',
    author: 'Tomáš Hanák',
    question: 'Ktorá z uvedených možností nie je podmienkou na zaúčtovanie časového rozlíšenia',
    options: [
      'Známe účtovné obdobie',
      'Známy vecný obsah',
      'Výsledok hospodárenia',
      'Známa suma'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002-92 (Postupy účtovania v PÚ) - §56 ods. 6'
  },
  {
    id: 'sq-rz-69',
    topic: 'rezervy',
    author: 'Adela Demitrovičová',
    question: 'Aký zostatok majú rezervy z hľadiska účtovníctva?',
    options: [
      'Majú vždy len aktívny zostatok',
      'Majú vždy len pasívny zostatok',
      'Môžu mať aktívny aj pasívny zostatok',
      'Nemajú žiadny zostatok'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR č. 23054/2002-92 (Postupy účtovania v PÚ) - §19 ods. 5'
  },
  {
    id: 'sq-rz-70',
    topic: 'rezervy',
    author: 'Patrícia Dobošová',
    question: 'Časovo sa môže rozlišovať:',
    options: [
      'náklady na školenia a semináre',
      'náklady na reklamu a propagáciu',
      'náklady na marketingové a iné štúdie',
      'nájomné prijaté vopred'
    ],
    correct: 3,
    explanation: 'Opatrenie Ministerstva financií SR č. 23054/2002-92 §56'
  },
  {
    id: 'sq-rz-71',
    topic: 'rezervy',
    author: 'Lucia Lukačovičová',
    question: 'Na ktorom účte sa účtuje dotácia poskytovaná z prostriedkov Európskej únie?',
    options: [
      '346 - Dotácie zo štátneho rozpočtu',
      '347 - Ostatné dotácie',
      '384 - Výnosy budúcich období',
      '221 - Bankové účty'
    ],
    correct: 0,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 - § 52a ods. 1'
  },
  {
    id: 'sq-rz-72',
    topic: 'rezervy',
    author: 'Sofia Štefanovičová',
    question: 'Čo sa posudzuje pri inventarizácii rezerv?',
    options: [
      'iba dátum, kedy rezerva vznikla',
      'peňažné prostriedky na bankovom účte',
      'výška a odôvodnenosť rezervy',
      'výška nákladov v danom období'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 19'
  },
  {
    id: 'sq-rz-73',
    topic: 'rezervy',
    author: 'Dávid Tchurik',
    question: 'Kedy sa pri rezervách posudzuje ich výška a odôvodnenosť?',
    options: [
      'Pri každej úhrade záväzku',
      'Pri inventarizácii',
      'Len pri daňovej kontrole',
      'Až pri zrušení rezervy'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 19 ods. 6'
  },
  {
    id: 'sq-rz-74',
    topic: 'rezervy',
    author: 'Sabina Kollárová',
    question: 'Aký je hlavný ekonomický a účtovný význam tvorby rezerv v súlade so zásadou opatrnosti',
    options: [
      'Znižujú stav peňažných prostriedkov na bankovom účte tým, že sa ihned realizujú platby dodávateľom.',
      'Slúžia na legálne presúvanie zisku medzi jednotlivými účtovnými obdobiami s cieľom znižovať daňovú povinnosť bez ohľadu na skutočné riziká.',
      'Zabezpečujú, že budúce predpokladané záväzky alebo straty s neistou výškou a časovým vymedzením zaťažia výsledok hospodárenia toho obdobia, s ktorým vecne súvisia.',
      'Predstavujú špeciálny fond tvorený zo čistého zisku po jeho zdanení na krytie nepredvídaných strát.'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 19 ods. 1)'
  },
  {
    id: 'sq-rz-75',
    topic: 'rezervy',
    author: 'Hana Miháliková',
    question: 'Účtovná jednotka tvorí rezervu na nevyčerpané dovolenky za zamestnancov za rok 2026. Ktorý účtovný zápis je správny pri tvorbe rezervy?',
    options: [
      '518/221',
      '381/221',
      '383/221',
      '384/221'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 56 ods. 2 a 3',
    note: 'Pozor – chybná študentská otázka: pýta sa na rezervu na dovolenky (správne 521/323), ale možnosti a kľúč B (381/221, § 56) patria k nákladom budúcich období.'
  },
  {
    id: 'sq-rz-76',
    topic: 'rezervy',
    author: 'Lenka Matušíková',
    question: 'Ako účtujeme rezervu na náklady',
    options: [
      'MD-vecne príslušný účet rezerv/D-vecne príslušný účet záväzku',
      'MD-vecne príslušný účet záväzku/D-vecne príslušný účet rezerv',
      'MD-vecne príslušný účet rezerv/D-vecne príslušný účet nákladov'
    ],
    correct: 0,
    explanation: '§19 ods. 8 Opatrenia Ministerstva financií SR č. 23054/2002-92',
    note: 'Pozor – kľúč A (MD rezerva / D záväzok, § 19 ods. 8) zachytáva použitie rezervy, zatiaľ čo tvorba na náklady je 5xx / 323, 451, 459.'
  },
  {
    id: 'sq-rz-77',
    topic: 'rezervy',
    author: 'Miroslava Harbutová',
    question: 'Akú podmienku NEmusí mikro ÚJ posúdiť na to, aby nemusela účtovať ČR?',
    options: [
      'významnosť účtovného prípadu',
      'frekvenciu výskytu účtovného prípadu',
      'nevýznamnosť účt. prípadu',
      'časové vymedzenie účtovného prípadu'
    ],
    correct: 2,
    explanation: 'Opatrenie Ministerstva financií SR č. 23054/2002-92 §56'
  },
  {
    id: 'sq-rz-78',
    topic: 'rezervy',
    author: 'Zuzana Petrášová',
    question: '383 - Výdavky budúcich období predstavujú:',
    options: [
      'pohľadávku ÚJ',
      'záväzok ÚJ',
      'náklady ÚJ',
      'žiadna z možností'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 - § 56 ods. 7'
  },
  {
    id: 'sq-rz-79',
    topic: 'rezervy',
    author: 'Viktória Branišovičová',
    question: 'Kedy je účtovná jednotka povinná vykonať inventarizáciu rezerv?',
    options: [
      'Iba pri zrušení spoločnosti alebo pri likvidácii.',
      'Ku dňu ku ktorému sa zostavuje riadna alebo mimoriadna účtovná závierka.',
      'Každý mesiac počas celého účtovného obdobia.',
      'Len na základe rozhodnutia externého auditora alebo daňového úradu'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve v znení neskorších predpisov – § 29 ods. 1'
  },

  // ================= SÚBOR 4: OPRAVNÉ POLOŽKY =================
  {
    id: 'sq-op-2',
    topic: 'op',
    author: 'Ivančová Sofia',
    question: 'Spoločnosť eviduje pohľadávku v hodnote 10 000€, pri ktorej existuje predpoklad že odberateľ uhradí iba 50 % hodnoty. Aká opravná položka sa vytvorí?',
    options: [
      '10000€',
      '2500 €',
      '5000 €',
      '4300 €'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, §18 ods. 2 a 7'
  },
  {
    id: 'sq-op-3',
    topic: 'op',
    author: 'Melayová Tereza',
    question: 'Účtovná jednotka zistila, že pri zásobách vlastnej výroby - polotovar existuje opodstatnený predpoklad, že budúce ekonomické úžitky tohto majetku sú nižšie ako jeho ocenenie v účtovníctve. Ktoré účtovanie tvorby opravnej položky je správne?',
    options: [
      '505/191',
      '547/391',
      '612/193',
      '553/092'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, §18, ods. (11)'
  },
  {
    id: 'sq-op-4',
    topic: 'op',
    author: 'Hološková Tatiana',
    question: 'Ocenenie majetku sa upraví opravnými položkami, ak:',
    options: [
      'nastane trvalé zníženie hodnoty majetku z dôvodu jeho opotrebenia.',
      'existuje opodstatnený predpoklad zníženia hodnoty majetku pod jeho účtovnú hodnotu. Opravné položky sa zrušia alebo sa zmení ich výška, ak nastane zmena predpokladu zníženia hodnoty.',
      'existuje opodstatnený predpoklad zvýšenia hodnoty majetku nad jeho účtovnú hodnotu. Opravné položky sa zrušia alebo sa zmení ich výška, ak nastane zmena predpokladu zvýšenia hodnoty.',
      'o tom rozhodne správca dane.'
    ],
    correct: 1,
    explanation: '§ 26 ods. 4 Zákona o účtovníctve'
  },
  {
    id: 'sq-op-5',
    topic: 'op',
    author: 'Hegedüšová Silvia',
    question: 'Ku ktorej majetkovej položke sa netvoria opravné položky ?',
    options: [
      'Materiál',
      'Tovar',
      'Bankové účty',
      'Pohľadávka voči odberateľovi'
    ],
    correct: 2,
    explanation: 'Zákon o účtovníctve, § 26 ods. 4'
  },
  {
    id: 'sq-op-6',
    topic: 'op',
    author: 'Paulisová Vanda',
    question: 'Účtuje sa tvorba opravnej položky k zásobám na rovnaký nákladový účet pri spôsobe A aj spôsobe B?',
    options: [
      'Áno, na účte 505',
      'Nie, pri spôsobe B na účet 501',
      'Nie, pri spôsobe A na účet 501',
      'Pri spôsobe B sa opravné položky netvoria'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, §18'
  },
  {
    id: 'sq-op-7',
    topic: 'op',
    author: 'Márk Kozma',
    question: 'V akej maximálnej výške sa môže vytvoriť daňová opravná položka k nezaistenej pohľadávke, ak od jej splatnosti uplynula doba dlhšia ako 1080 dní',
    options: [
      '20%',
      '50%',
      '75%',
      '100%'
    ],
    correct: 3,
    explanation: 'Zákon č. 595/2003 Z. z. o dani z príjmov v znení neskorších predpisov § 20 ods. 14'
  },
  {
    id: 'sq-op-8',
    topic: 'op',
    author: 'Nina Zelinová',
    question: 'Na základe akej účtovnej zásady sa tvoria opravné položky?',
    options: [
      'Zásada opatrnosti',
      'Zásada významnosti',
      'Zásada verného zobrazenia',
      'Zásada porovnateľnosti'
    ],
    correct: 0,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 26 ods.3'
  },
  {
    id: 'sq-op-9',
    topic: 'op',
    author: 'Dominika Hroncová',
    question: 'Kedy sa tvorí opravná položka k pohľadávke?',
    options: [
      'keď dlžník skrachuje a definitívne zanikne',
      'opravná položka k pohľadávkam sa nikdy netvorí',
      'len vtedy, keď dlžník posiela pravidelné splátky',
      'prebieha súdny spor o jej uznanie alebo hrozí jej čiastočné či úplné nezaplatenie'
    ],
    correct: 3,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, §18 ods. (7)'
  },
  {
    id: 'sq-op-10',
    topic: 'op',
    author: 'Ella Janigová',
    question: 'Kedy sa opravná položka k majetku účtuje ako náklad?',
    options: [
      'Vždy, keď sa zvýši účtovná hodnota majetku.',
      'Keď existuje opodstatnený predpoklad, že hodnota majetku je nižšia ako jeho ocenenie v účtovníctve.',
      'Iba vtedy, keď dôjde k úplnému vyradeniu majetku z účtovníctva.',
      'Len v prípade, ak o jej vytvorení rozhodne správca dane.'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve. § 26 ods. 4'
  },
  {
    id: 'sq-op-11',
    topic: 'op',
    author: 'Trusiková Viera',
    question: 'Opravná položka k zásobám sa tvorí, ak je opodstatnené predpokladať, že:',
    options: [
      'budúce ekonomické úžitky< ocenenie v účtovníctve',
      'čistá realizačná hodnota> ocenenie v účtovníctve',
      'budúce ekonomické úžitky> ocenenie v účtovníctve',
      'čistá realizačná hodnota< ocenenie v účtovníctve'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, §18 ods. (5)'
  },
  {
    id: 'sq-op-12',
    topic: 'op',
    author: 'Peter Zúzik',
    question: 'Zúčtovanie OP k pohľadávke z dôvodu čiastočného alebo úplného zániku opodstatneného predpokladu sa účtuje?',
    options: [
      '391/3xx',
      '211/547',
      '391/547',
      '391/648'
    ],
    correct: 2,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 26 ods.4'
  },
  {
    id: 'sq-op-13',
    topic: 'op',
    author: 'Jakub Adamove',
    question: 'Ku ktorým druhom pohľadávok nesmie ÚJ tvoriť OP?',
    options: [
      '311 odberatelia',
      '353 pohľadávky za upísané vlastné imanie',
      '354 pohľadávky voči spoločníkom a členom pri úhrade straty',
      '371 pohľadávky z predaja podniku'
    ],
    correct: 1,
    explanation: 'Zákon o účtovníctve, § 26 ods. 3'
  },
  {
    id: 'sq-op-14',
    topic: 'op',
    author: 'Králiková Miriama',
    question: 'Predpokladaná predajná cena zásob znížená o predpokladané náklady na ich dokončenie a náklady súvisiace s predajom je:',
    options: [
      'čistá realizačná hodnota',
      'obstarávacia cena',
      'reálna hodnota',
      'účtovna hodnota'
    ],
    correct: 0,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 26 ods.1'
  },
  {
    id: 'sq-op-15',
    topic: 'op',
    author: 'Ronia Mrázová',
    question: 'Kedy sa podľa zákona o účtovníctve opravná položka zruší alebo sa zmení jej výška?',
    options: [
      'Vždy po skončení účtovného obdobia.',
      'Keď ÚJ dosiahne zisk.',
      'Ak nastane zmena predpokladu zníženia hodnoty majetku.',
      'Keď dôjde k zvýšeniu základného imania.'
    ],
    correct: 2,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 26 ods. 4'
  },
  {
    id: 'sq-op-16',
    topic: 'op',
    author: 'Tünde Virág Hodosiová',
    question: 'Na akom princípe sa tvoria opravné položky?',
    options: [
      'Na základe opatrnosti',
      'Na základe rovnomernosti',
      'Na základe likvidity',
      'Na základe časového rozlíšenia'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, §18'
  },
  {
    id: 'sq-op-17',
    topic: 'op',
    author: 'Lucia Šipošová',
    question: 'Čistá realizačná hodnota:',
    options: [
      'sa rovná účtovnej hodnote.',
      'je hodnota majetku alebo záväzku, v ktorej je tento majetok alebo záväzok ocenený v účtovníctve.',
      'sa rovná reálnej hodnote.',
      'je predpokladaná predajná cena majetku alebo zásob znížená o odhadované náklady na ich dokončenie a odhadované náklady spojené s ich predajom.'
    ],
    correct: 3,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, §23 ods. 1'
  },
  {
    id: 'sq-op-18',
    topic: 'op',
    author: 'Zoja Habániková',
    question: 'Ako sa určuje hodnota vytváranej opravnej položky v účtovníctve?',
    options: [
      'presným matematickým výpočtom bez odchýlky',
      'stanovuje sa odhadom',
      'určuje sa výhradne podľa tabuliek daňového úradu',
      'vždy vo výške 100% z obstarávacej ceny'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, §18 ods. 1'
  },
  {
    id: 'sq-op-19',
    topic: 'op',
    author: 'Sarah Štefulová',
    question: 'Na základe akej účtovnej zásady sa tvoria opravné položky a v akom prípade vzniká povinnosť ich vytvoriť?',
    options: [
      'Na základe zásady vernej a poctivej prezentácie, no iba v prípade, ak bol majetok úspešne predaný so ziskom.',
      'Na základe zásady opatrnosti, ak je opodstatnené predpokladať, že nastalo zníženie hodnoty majetku oproti jeho oceneniu v účtovníctve.',
      'Na základe zásady časovej rozlíšenosti, pričom sa tvoria výhradne pri trvalom zvýšení trhovej ceny majetku.',
      'Na základe zásady nepretržitosti trvania podniku, a to len pri ročnom vyraďovaní odpisovaného majetku.'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 26 ods. 3'
  },
  {
    id: 'sq-op-20',
    topic: 'op',
    author: 'Filip Titka',
    question: 'K čomu sa NETVORIA opravne položky',
    options: [
      'Pohľadávky',
      'Dlhodobý majetok',
      'Záväzky',
      'Zásoby'
    ],
    correct: 2,
    explanation: 'K záväzkom sa OP netvoria, pretože OP slúžia na vyjadrenie dočasného zníženia hodnoty majetku. Záväzok neni majetok.'
  },
  {
    id: 'sq-op-21',
    topic: 'op',
    author: 'Miroslava Harbutová',
    question: 'Ako sa postupuje s opravnou položkou, ak dôvody na jej existenciu pominú?',
    options: [
      'ponechá sa v účtovníctve bez zmeny až do vyradenia majetku',
      'zruší sa alebo sa upraví jej výška',
      'preúčtuje sa trvalo do základného imania spoločnosti',
      'pripočíta sa k oprávkam a zvýši trvalé odpisy'
    ],
    correct: 1,
    explanation: '§ 26 ods. 4 Zákona o účtovníctve'
  },
  {
    id: 'sq-op-22',
    topic: 'op',
    author: 'Miroslava Robotová',
    question: 'Firma má stroj, ktorý sa používaním opotrebúva. Pri posudzovaní, či treba vytvoriť OP, sa vychádza z:',
    options: [
      'pôvodnej obstarávacej ceny stroja',
      'ceny, za ktorú bol stroj vyrobený',
      'ocenenia po zohľadnení oprávok a už vytvorenej OP',
      'iba z predajnej ceny stroja'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, §18 ods. 4'
  },
  {
    id: 'sq-op-23',
    topic: 'op',
    author: 'Emma Vandžalová',
    question: 'Kedy sa vytvára opravná položka k zásobám?',
    options: [
      'keď sa zásoby predajú',
      'keď je opodstatnené predpokladať, že budúce ekonomické úžitky zo zásob sú nižšie ako ich ocenenie v účtovníctve',
      'vždy na konci mesiaca',
      'len keď sú zásoby poškodené'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, §18 ods. 5'
  },
  {
    id: 'sq-op-24',
    topic: 'op',
    author: 'Vitalii Potoki',
    question: 'Ak dlžník uhradí pohľadávku, ku ktorej bola otvorená opravná položka, tak účtovná jednotka má:',
    options: [
      'Opravnú položku zrušiť',
      'Opravnú položku zvýšiť',
      'Opravnú položku automaticky odpísať',
      'Opravnú položku zaúčtovať ako záväzok'
    ],
    correct: 0,
    explanation: '§ 26 ods. 3 zákona č. 431/2002 Z.z. o účtovníctve'
  },
  {
    id: 'sq-op-25',
    topic: 'op',
    author: 'Dávid Tchurik',
    question: 'Opravná položka sa v účtovníctve viaže najmä na:',
    options: [
      'Majetok',
      'Základné imanie',
      'Výnosy budúcich období',
      'Rezervný fond'
    ],
    correct: 0,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 26 ods. 4'
  },
  {
    id: 'sq-op-26',
    topic: 'op',
    author: 'Sofia Štefanovičová',
    question: 'Aký účtovný zápis sa používa pri tvorbe OP k pohľadávkam?',
    options: [
      '391 / 547',
      '505 / 196',
      '553 / 092',
      '547 / 391'
    ],
    correct: 3,
    explanation: 'Opatrenie MF SR č. 23054/2002-92, § 18 ods. 11'
  },
  {
    id: 'sq-op-27',
    topic: 'op',
    author: 'Letícia Čmelíková',
    question: 'Ku dňu, ku ktorému sa zostavuje účtovná závierka, je účtovná hodnota DM 150€, pričom jeho predpokladaná predajná cena znížená o náklady na predaj je 160€ a predpokladané budúce ekonomické úžitky sú 170€. Má účtovná jednotka povinnosť účtovať opravnú položku?',
    options: [
      'Áno, a to vo výške rozdielu medzi účtovnou hodnotou a predpokladanou predajnou cenou.',
      'Áno, a to vo výške rozdielu medzi účtovnou hodnotou a predpokladanými budúcimi ekonomickými úžitkami.',
      'Nie, vzniká tichá rezerva, ktorá sa uvádza v poznámkach.',
      'Nie, vzniká tichá rezerva, ktorá sa uvádza vo výkaze ziskov a strát.'
    ],
    correct: 2,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 18 ods. 5; Opatrenie MF SR zo 16. decembra 2002 č. 23054/2002-92 § 18'
  },
  {
    id: 'sq-op-28',
    topic: 'op',
    author: 'Patrícia Repková',
    question: 'Akým spôsobom sa účtuje zúčtovanie OP z dôvodu vyradenia majetku (napr. predaj, likvidácia)?',
    options: [
      'výsledkovo (opačne ako tvorba OP)',
      'účtuje sa iba v poznámkach účtovnej závierky',
      'súvahovo (pred vyradením majetku)',
      'účtuje sa priamo do fondov VI'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002- 92 § 18 ods. 12'
  },
  {
    id: 'sq-op-29',
    topic: 'op',
    author: 'Tomáš Horný',
    question: 'Opravné položky sa tvoria na základe zásady:',
    options: [
      'opatrnosti',
      'efektívnosti',
      'spoľahlivosti',
      'akruálnosti'
    ],
    correct: 0,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 § 18 ods. 1'
  },
  {
    id: 'sq-op-30',
    topic: 'op',
    author: 'Samuel Vančo',
    question: 'Účtovná jednotka tvorí opravné položky k:',
    options: [
      'všetkým druhom pohľadávok',
      'iba niektorým druhom pohľadávok',
      'prvej polovici pohľadávok',
      'žiadnym druhom pohľadávok'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 § 18 ods. 7'
  },
  {
    id: 'sq-op-31',
    topic: 'op',
    author: 'Eva Koňuchová',
    question: 'Čo sa v súlade s Postupmi účtovania rozumie pod pojmom účtovná hodnota majetku?',
    options: [
      'pôvodná obstarávacia cena, za ktorú bol majetok nakúpený a zaradený do účtovníctva',
      'ocenenie majetku po zohľadnení oprávok (odpisov) a opravných položiek',
      'trhová cena majetku, ktorú by účtovná jednotka dosiahla, ak by majetok predala ku dňu zostavenia účtovnej závierky',
      'hodnota majetku určená znaleckým posudkom pre potreby výpočtu daňových odpisov podľa zákona o dani z príjmov'
    ],
    correct: 1,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 § 26 ods. 2'
  },
  {
    id: 'sq-op-32',
    topic: 'op',
    author: 'Vanesa Gašková',
    question: 'Kedy sa tvorí opravná položka k majetku?',
    options: [
      'pri kúpe majetku',
      'keď je opodstatnené predpokladať zníženie hodnoty oproti oceneniu v účtovníctve',
      'keď je majetok znehodnotený',
      'na konci každého mesiaca'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR č. 23054/2002- 92 § 18 ods. 1'
  },
  {
    id: 'sq-op-33',
    topic: 'op',
    author: 'Michaela Hodásová',
    question: 'Aká výška opravnej položky k pohľadávke sa môže podľa Zákona o dani z príjmov vytvoriť, ak od splatnosti pohľadávky uplynulo viac ako 720 dní?',
    options: [
      '20 %',
      '30 %',
      '50 %',
      '100 %'
    ],
    correct: 2,
    explanation: 'Zákon č. 595/2003 Z. z. o dani z príjmov, § 20 ods. 14'
  },
  {
    id: 'sq-op-34',
    topic: 'op',
    author: 'Barbora Kňažková',
    question: 'Opravná položka k zásobám sa tvorí ak:',
    options: [
      'je opodstatnené predpokladať, že budúce ekonomické úžitky z tohto majetku sú nižšie ako ocenenie v účtovníctve.',
      'nie je opodstatnené predpokladať, že budúce ekonomické úžitky z tohto majetku sú nižšie ako ocenenie v účtovníctve.',
      'je neopodstatnené predpokladať, že budúce ekonomické úžitky z tohto majetku sú nižšie ako ocenenie v účtovníctve.',
      'je opodstatnené nepredpokladať, že budúce ekonomické úžitky z tohto majetku sú nižšie ako ocenenie v účtovníctve.'
    ],
    correct: 0,
    explanation: '',
    note: 'V zdrojovom CSV chýbala správna odpoveď – doplnené podľa PÚ/ZoÚ.'
  },
  {
    id: 'sq-op-35',
    topic: 'op',
    author: 'Sára Pajdučáková',
    question: 'kedy dochádza k zúčtovaniu OP?',
    options: [
      'z dôvodu vyradenia majetku z účtovníctva',
      'z dôvodu poklesu predpokladaných budúcich ekonomických úžitkov pod účtovnú hodnotu majetku',
      'z dôvodu pravidelného ročného odpisovania dlhodobého hmotného a nehmotného majetku',
      'z dôvodu zistenia inventarizačného prebytku majetku pri riadnej fyzickej inventarizácii'
    ],
    correct: 0,
    explanation: '§ 18 Postupov účtovania v PÚ (Opatrenie MF SR č. 23054/2002-92).'
  },
  {
    id: 'sq-op-36',
    topic: 'op',
    author: 'Katarína Habdáková',
    question: 'Čo sa rozumie pod pojmom čistá realizačná hodnota zásob?',
    options: [
      'predpokladaná predajná cena zásob znížená o predpokladané náklady na ich dokončenie',
      'predpokladaná predajná cena zásob znížená o predpokladané náklady na ich dokončenie a náklady súvisiace s ich obstaraním',
      'predpokladaná predajná cena zásob znížená o predpokladané náklady na ich dokončenie a náklady súvisiace s ich predajom',
      'predpokladaná predajná cena zásob znížena o náklady súvisiace s predajom'
    ],
    correct: 2,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 26 ods. 1'
  },
  {
    id: 'sq-op-37',
    topic: 'op',
    author: 'Simona Krajčíková',
    question: 'Kedy účtovná jednotka vytvára opravnú položku k pohľadávke?',
    options: [
      'Vždy, keď je pohľadávka po splatnosti viac ako 30 dní.',
      'Ak existuje dôvodné riziko, že pohľadávka nebude úplne alebo čiastočne zaplatená.',
      'Iba vtedy, keď dlžník oficiálne vyhlásil konkurz.',
      'Opravné položky k pohľadávkam sa neotvoria.'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z.z.o účtovníctve, §26 ods. 4'
  },
  {
    id: 'sq-op-38',
    topic: 'op',
    author: 'Alžbeta Šoltésová',
    question: 'Ako sa účtuje opravná položka z dôvodu vyradenia majetku?',
    options: [
      'účtuje sa až po vyradení majetku',
      'účtuje sa súvahovo, ešte pred vyradením majetku z účtovníctva',
      'účtuje sa až pri úplnom odpísaní majetku',
      'účtuje sa až pri predaji majetku'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR č. 23054/2002- 92 § 18 ods. 12'
  },
  {
    id: 'sq-op-39',
    topic: 'op',
    author: 'Tomáš Cifra',
    question: 'Aky zostatok môže mať súvahový účet opravnej položky?',
    options: [
      'Môže mať aktívny aj pasívny zostatok',
      'Nemá aktívny zostatok',
      'Nemá pasívny zostatok',
      'Závisí od rozhodnutia vedenia účtovnej jednotky'
    ],
    correct: 1,
    explanation: '§ 18 ods. 10 Postupov účtovania v PÚ (Opatrenie MF SR č. 23054/2002-92)'
  },
  {
    id: 'sq-op-40',
    topic: 'op',
    author: 'Kristína Hulíková',
    question: 'Ktorá skutočnosť je dôvodom na tvorbu opravnej položky?',
    options: [
      'Dočasné zníženie hodnoty majetku',
      'Zvýšenie tržieb účtovnej jednotky',
      'Vznik nového záväzku účtovnej jednoty',
      'Zvýšenie výnosov účtovnej jednotky'
    ],
    correct: 0,
    explanation: 'Zákon č. 431/2002 Z.z.o účtovníctve, §26 ods. 4'
  },
  {
    id: 'sq-op-41',
    topic: 'op',
    author: 'Suzana Traljič',
    question: 'Oprávky k dlhodobému majetku sa zvyšujú:',
    options: [
      'účtovaním odpisov',
      'obstaraním nového majetku',
      'predajom majetku',
      'úhradou záväzku'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR č. 23054/2002- 92 § 20 ods. 1'
  },
  {
    id: 'sq-op-42',
    topic: 'op',
    author: 'Martina Penyaková',
    question: 'Podľa zákona o účtovníctve sa opravné položky tvoria pri:',
    options: [
      'zvýšení účtovnej hodnoty majetku',
      'predpokladanom znížení hodnoty majetku pod účtovnú hodnotu',
      'vzniku každého záväzku',
      'vyradení každého majetku'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z.z.o účtovníctve, §26 ods. 3'
  },
  {
    id: 'sq-op-43',
    topic: 'op',
    author: 'Darko Jonaš',
    question: 'Aký je rozdiel medzi opravnou položkou a oprávkou?',
    options: [
      'Opravná položka vyjadruje trvalé zníženie hodnoty majetku; oprávky vyjadrujú iba dočasné zníženie hodnoty',
      'Oprávky sa tvoria iba k pohľadávkam; opravné položky sa tvoria iba k dlhodobému majetku',
      'Opravná položka vyjadruje zníženie hodnoty majetku, ktoré nemusí byť trvalé; oprávky súvisia s opotrebením dlhodobého majetku a jeho zahrnovaním do nákladov',
      'Medzi opravnou položkou a oprávkami nie je z účtovného hľadiska žiadny rozdiel'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002- 92 § 18 ods. 4'
  },
  {
    id: 'sq-op-44',
    topic: 'op',
    author: 'Kristína Krchnárová',
    question: 'Ako zaúčtujem zrušenie nepotrebnej OP k pohľadávke z dôvodu plnej úhrady pohľadávky dlžníkom?',
    options: [
      '547/391',
      '391/547',
      '391/648',
      '391/311'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR č. 23054/2002- 92 § 18 ods. 11 a 12'
  },
  {
    id: 'sq-op-45',
    topic: 'op',
    author: 'Igor Ivan',
    question: 'Ak účtovná jednotka eviduje pohľadávku voči odberateľovi, ktorá je viac ako 360 a zároveň menej ako 720 dní po dátume splatnosti:',
    options: [
      'vytvára opravnú položku vo výške 55 % z hodnoty pohľadávky',
      'opravnú položku nevytvára',
      'môže vytvoriť opravnú položku vo výške 100 % z hodnoty pohľadávky',
      'vytvára opravnú položku vo výške 20 % z hodnoty pohľadávky'
    ],
    correct: 3,
    explanation: '595/2003 Z. z. Zákon o dani z príjmov'
  },
  {
    id: 'sq-op-46',
    topic: 'op',
    author: 'Emma Vojtašáková',
    question: 'Kde v účtovnej závierke môžeme nájsť opravné položky?',
    options: [
      'v časti Brutto',
      'v časti Netto',
      'v časti korekcia',
      'nevykazujú sa'
    ],
    correct: 2,
    explanation: ''
  },
  {
    id: 'sq-op-47',
    topic: 'op',
    author: 'Lenka Sitková',
    question: 'Ako sa vypočíta suma opravnej položky k zásobám?',
    options: [
      'ÚH - čistá realizačná hodnota',
      'Obstarávacia cena - reálna hodnota',
      'Reálna hodnota - účtovná hodnota',
      'ÚH - predajná cena'
    ],
    correct: 0,
    explanation: '§ 23 ods. 1 Postupov účtovania v PÚ'
  },
  {
    id: 'sq-op-48',
    topic: 'op',
    author: 'Maroš Bošeľa',
    question: 'Za akých podmienok je účtovná jednotka povinná upraviť ocenenie majetku vytvorením opravnej položky?',
    options: [
      'Pri opodstatnenom predpoklade zníženia jeho hodnoty.',
      'Pri trvalom a nezvratnom znehodnotení majetku.',
      'Pri náraste trhovej hodnoty nad účtovnú (na precenenie).',
      'Tvorba je výlučne dobrovoľná z daňových dôvodov.'
    ],
    correct: 0,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 26 ods. 4.'
  },
  {
    id: 'sq-op-49',
    topic: 'op',
    author: 'Sabina Kollárová',
    question: 'Kedy sa podľa zákona o účtovníctve zruší opravná položka alebo zmeni jej vyska?',
    options: [
      'Ak sa zmení predpoklad zníženia hodnoty majetku',
      'Vždy na konci účtovného obdobia',
      'Ak účtovná jednotka dosiahne zisk',
      'Po uplynutí troch rokov od jej vytvorenia'
    ],
    correct: 0,
    explanation: '§ 26 ods. 4 zákona č. 431/2002 Z. z. o účtovníctve'
  },
  {
    id: 'sq-op-50',
    topic: 'op',
    author: 'Kristína Somsedíková',
    question: 'Kedy účtovná jednotka tvorí opravnú položku?',
    options: [
      'Ak je opodstatnené predpokladať, že došlo k zníženiu hodnoty majetku oproti jeho účtovnej hodnote.',
      'Vždy, keď účtovná jednotka dosiahne v danom účtovnom období zisk.',
      'Iba vtedy, keď dôjde k úplnému zániku alebo odcudzeniu majetku.'
    ],
    correct: 0,
    explanation: '',
    note: 'V zdrojovom CSV chýbala správna odpoveď – doplnené podľa PÚ/ZoÚ.'
  },
  {
    id: 'sq-op-51',
    topic: 'op',
    author: 'Táňa Drgoňová',
    question: 'Aký je účtovací predpis tvorbe OP k DNM a DHM?',
    options: [
      '551/09x',
      '09x/553',
      '553/09x'
    ],
    correct: 2,
    explanation: '',
    note: 'V zdrojovom CSV chýbala správna odpoveď – doplnené podľa PÚ/ZoÚ.'
  },
  {
    id: 'sq-op-52',
    topic: 'op',
    author: 'Zuzana Petrášová',
    question: 'Ktorá z metód nepatrí medzi metódy odhadu sumy opravnej položky k pohľadávkam?',
    options: [
      'Metóda percenta z predaja faktúr',
      'Metóda veku pohľadávok',
      'trhová metóda',
      'Žiadna z možností'
    ],
    correct: 2,
    explanation: 'z prezentácie'
  },
  {
    id: 'sq-op-53',
    topic: 'op',
    author: 'Karin Rajzíková',
    question: 'Čo je to brutto, netto a korekcia v súvahe?',
    options: [
      'brutto: netto - korekcia; netto: pôvodná cena; korekcia: oprávky, OP',
      'brutto: pôvodná cena; netto: opravné položky; korekcia: oprávky',
      'brutto: zostatková cena; netto: brutto - korekcia; korekcia: oprávky',
      'brutto: pôvodná cena; netto: brutto - korekcia; korekcia: oprávky a OP'
    ],
    correct: 3,
    explanation: 'Opatrenie Ministerstva financií Slovenskej republiky z 31. marca 2003 č. 4455/2003-92: §2, ods. 3'
  },
  {
    id: 'sq-op-54',
    topic: 'op',
    author: 'Samuel Almáši',
    question: 'Na ktorej strane a s akým znamienkom sú uvedené OP k finančnému majetku v súvahe?',
    options: [
      'Strana aktív (-)',
      'Strana aktív (+)',
      'Strana pasív (-)',
      'Strana pasív (+)'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR č. 23054/2002-92 §18 ods.10'
  },
  {
    id: 'sq-op-55',
    topic: 'op',
    author: 'Bohdana Yurchuk',
    question: 'Ktoré z nasledujúcich tvrdení správne definuje základnú podmienku pre vznik povinnosti účtovania OP?',
    options: [
      'ÚH je vyššia ako predpokladané budúce ekonomické úžitky',
      'ÚH je nižšia ako predpokladané budúce ekonomické úžitky',
      'Predajná cena znížená o náklady na predaj sa rovná ÚH'
    ],
    correct: 0,
    explanation: 'Podľa § 26 zákona č. 431/2002 Z. z. o účtovníctve v znení neskorších predpisov sa pri oceňovaní majetku uplatňuje princíp opatrnosti.'
  },
  {
    id: 'sq-op-56',
    topic: 'op',
    author: 'Veronika Vanáková',
    question: 'Kedy účtovná jednotka zruší alebo zníži vytvorenú opravnú položku?',
    options: [
      'Vždy po uplynutí jedného účtovného obdobia.',
      'Ak pominie alebo sa zmení opodstatnený predpoklad zníženia hodnoty majetku.',
      'Iba v prípade, ak o tom rozhodne správca dane.',
      'Ak sa zvýši obstarávacia cena majetku.'
    ],
    correct: 1,
    explanation: 'Opravná položka sa zruší alebo sa zmení jej výška v prípade, ak nastane zmena v predpoklade zníženia hodnoty majetku.'
  },
  {
    id: 'sq-op-58',
    topic: 'op',
    author: 'Emma Gubová',
    question: 'Ako sa postupuje pri cenných papieroch oceňovaných metódou vlastného imania v súvislosti s opravnou položkou?',
    options: [
      'Metóda vlastného imania sa cenných papierov netýka, preto sa pri nich opravná položka nevytvára.',
      'Pri cenných papieroch sa opravná položka účtuje iba v prípade, ak vznikne riziko zníženia ich hodnoty.',
      'Opravná položka sa účtuje pri vzniku dôvodu na zníženie hodnoty a ak dôvod na jej vytvorenie zanikne, opravná položka sa zúčtuje; pri následnom zvýšení hodnoty sa zohľadní príslušná zmena ocenenia.',
      'Pri cenných papieroch sa opravná položka vytvára pri každom poklese hodnoty a po zvýšení hodnoty sa vždy ponecháva v pôvodnej výške.'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002-92 § 18 ods. 3'
  },
  {
    id: 'sq-op-59',
    topic: 'op',
    author: 'Paulína Gódányová',
    question: 'Ku ktorým účtom finančného majetku sa opravná položka NESMIE tvoriť?',
    options: [
      '211 - Pokladnica, 213 - Ceniny, 221 - Bankové účty',
      '311 - Odberatelia',
      '251 - Majetkové cenné papiere',
      '378 - Iné pohľadávky'
    ],
    correct: 0,
    explanation: 'Opatrenia MF SR č. 23054/2002-92 § 18 - Zásady pre tvorbu a zúčtovanie opravných položiek'
  },
  {
    id: 'sq-op-60',
    topic: 'op',
    author: 'Kevin Szabó',
    question: 'Kedy nám vzniká tichá rezerva?',
    options: [
      'Ak je predajná cena vyššia ako predpokladané budúce ekonomické úžitky',
      'Ak sú predpokladané budúce ekonomické úžitky vyššie ako predajná cena',
      'Ak je účtovná hodnota nižšia ako predpokladané budúce ekonomické úžitky',
      'Ak je čistá realizačná hodnota vyššia ako predpokladané budúce ekonomické úžitky'
    ],
    correct: 2,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 18 ods. 5.'
  },
  {
    id: 'sq-op-61',
    topic: 'op',
    author: 'Henrieta Doričková',
    question: 'Ako sa v zmysle Postupov účtovania v podvojnom účtovníctve pre podnikateľov účtuje zúčtovanie (zrušenie) vytvorenej opravnej položky k dlhodobému hmotnému majetku z dôvodu jeho predaja (vyradenia)?',
    options: [
      'Účtuje sa ako výnos na účte 648 – Ostatné výnosy z hospodárskej činnosti so súvzťažným zápisom na Má dať účtu opravných položiek.',
      'Účtuje sa na ťarchu (stranu MD) príslušného účtu opravných položiek (skupina 09) so súvzťažným zápisom v prospech (strana D) príslušného účtu nákladov, na ktorom sa účtovala jej tvorba (napr. 553).',
      'Účtuje sa priamo v prospech účtu 428 – Nerozdelený zisk minulých rokov, nakoľko ide o úpravu ocenenia z minulých účtovných období.'
    ],
    correct: 1,
    explanation: 'Podľa § 18 ods. 11 Opatrenia MF SR č. 23054/2002-92',
    note: 'Pozor – pri vyradení/predaji DHM sa OP zúčtuje súvahovo (09x / 08x resp. 02x, § 18 ods. 12); kľúč B (09x / 553, § 18 ods. 11) platí pri zániku dôvodu.'
  },
  {
    id: 'sq-op-62',
    topic: 'op',
    author: 'Agneša Hajtmanová',
    question: 'Ktorá účtovná zásada vyžaduje tvorbu opravnej položky pri prechodnom znížení hodnoty majetku?',
    options: [
      'Zásada akruálneho princípu',
      'Zásada opatrnosti',
      'Zásada stálosti účtovných metód',
      'Zásada vykazovania v reálnej hodnote'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve – § 26 ods. 4'
  },
  {
    id: 'sq-op-63',
    topic: 'op',
    author: 'Bujačková Michaela',
    question: 'ÚJ vytvorila OP k DM, môže mať vytvorenie OP za následok zvýšenie účtovnej hodnoty tohto majetku ?',
    options: [
      'Áno, ak sa zvýšila jeho trhová cena',
      'Áno, ale iba na konci účtovného obdobia',
      'Nie, OP vyjadruje zníženie hodnoty majetku a nemôže viesť k zvýšeniu jeho účtovnej hodnoty',
      'Áno, ak o zvýšení rozhodne účtovná jednotka'
    ],
    correct: 2,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve – § 26 ods. 4'
  },
  {
    id: 'sq-op-64',
    topic: 'op',
    author: 'Réka Királyová',
    question: 'Kedy sa tvorí OP k dlhodobým pohľadávkam?',
    options: [
      'ak hodnota pohľadávky v čase inkasovanie bude nižšia ako súčasná hodnota pohľadávky',
      'ak hodnota pohľadávky v čase inkasovanie sa rovná súčasnou hodnotou pohľadávky',
      'ak hodnota pohľadávky v čase inkasovanie bude vyššia ako súčasná hodnota pohľadávky',
      'ak hodnota pohľadávky v čase inkasovanie bude nižšia len o 10% ako súčasná hodnota pohľadávky'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 – § 18 ods. 7–8',
    note: 'Pozor – v znení kľúča C je obrátené porovnanie: OP k dlhodobej pohľadávke sa tvorí, ak je súčasná hodnota (SH) nižšia než účtovná hodnota pohľadávky.'
  },
  {
    id: 'sq-op-65',
    topic: 'op',
    author: 'Žáková Žaneta',
    question: 'Čo nastane, ak pominie dôvod, pre ktorý bola opravná položka vytvorená?',
    options: [
      'OP sa automatický zmení na oprávky',
      'OP sa musí zúčtovať úplne alebo čiastočne podľa toho, do akej miery dôvod zníženia hodnoty pominul',
      'OP zostáva v účtovníctve až do vyradenia majetku',
      'OP sa musí zdvojnásobiť'
    ],
    correct: 1,
    explanation: '',
    note: 'V zdrojovom CSV chýbala správna odpoveď – doplnené podľa PÚ/ZoÚ.'
  },
  {
    id: 'sq-op-66',
    topic: 'op',
    author: 'Kristína Flajsová',
    question: 'Čo je rozhodujúce pri posudzovaní potreby vytvorenia OP k dlhodobému majetku?',
    options: [
      'iba jeho obstarávacia cena',
      'účtovná hodnota v porovnaní s predpokladanými budúcimi ekonomickými úžitkami',
      'výška základného imania',
      'výška tržieb účtovnej jednotky'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, § 18 ods. 4'
  },
  {
    id: 'sq-op-67',
    topic: 'op',
    author: 'Hana Miháliková',
    question: 'Aký je účtovný predpis k tvorbe OP k zásobám tovaru?',
    options: [
      '504/196',
      '196/505',
      '505/196',
      '196/504'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, § 18 ods. 11'
  },
  {
    id: 'sq-op-68',
    topic: 'op',
    author: 'Viktor Hámorník',
    question: 'Pri ktorých zložkách majetku sa využívajú pri tvorbe OP účty z účtovej triedy 6 - výnosy?',
    options: [
      'Zásoby vlastnej výroby',
      'Pohľadávky',
      'Dlhodobý hmotný majetok',
      'Dlhodobý nehmotný majetok'
    ],
    correct: 0,
    explanation: 'sa účtuje na stranu Má dať vecne príslušného účtu ÚS 61 – so súvzťažným zápisom na stranu Dal vecne príslušného súvahového účtu opravných položiek ÚS 19, Opatrenia MF SR č. 23054/2002-92, § 18 ods. 14 a § 76'
  },
  {
    id: 'sq-op-69',
    topic: 'op',
    author: 'Boglárka Márkus',
    question: 'Ako sa účtuje zrušenie alikvotnej čiastky OP k zásobám tovaru?',
    options: [
      '132/196',
      '196/132',
      '505/196',
      '196/505'
    ],
    correct: 1,
    explanation: 'Opatrenia MF SR č. 23054/2002-92, § 18 ods. 13'
  },
  {
    id: 'sq-op-70',
    topic: 'op',
    author: 'Nikol Ďurečková',
    question: 'Ktoré tvrdenie o účtovaní opravnej položky je správne?',
    options: [
      'tvorba opravnej položky sa účtuje vždy priamo proti základnému imaniu',
      'tvorba opravnej položky sa účtuje na ťarchu nákladov a v prospech príslušného účtu opravnej položky',
      'tvorba opravnej položky sa účtuje vždy ako výnos',
      'opravná položka sa pri jej vytvorení účtuje iba v podsúvahovej evidencii'
    ],
    correct: 1,
    explanation: '§ 26 ods. 3 zákona č. 431/2002 Z. z. o účtovníctve'
  },
  {
    id: 'sq-op-71',
    topic: 'op',
    author: 'Hana Poniger',
    question: 'Kedy sa OP zruší alebo sa zmení jej výška?',
    options: [
      'Vždy po skončení účtovného obdobia',
      'Keď nastane zmena predpokladu zníženia hodnoty majetku',
      'Iba v prípade predaja majetku'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve'
  },
  {
    id: 'sq-op-72',
    topic: 'op',
    author: 'Viktória Branišovičová',
    question: 'Ako sa posudzuje tvorba opravnej položky k zásobám z hľadiska zákona o dani z príjmov na Slovensku (je uznaným daňovým výdavkom)?',
    options: [
      'Áno, tvorba opravnej položky k zásobám je plne daňovo uznaným výdavkom, ak je zníženie ich hodnoty preukázateľné.',
      'Áno, ale iba do maximálnej výšky 20 % z obstarávacej ceny zásob.',
      'Nie, tvorba opravnej položky k zásobám patrí medzi pripočítateľné položky a nie je uznaným daňovým výdavkom (ide výlučne o účtovný náklad).',
      'Áno, avšak daňovo uznaná je len pri zásobách vlastnej výroby, nie pri tovare.'
    ],
    correct: 2,
    explanation: 'Podľa zákona č. 595/2003 Z. z. o dani z príjmov tvorba opravných položiek k zásobám nie je daňovým výdavkom. Daňovo uznané sú len striktne vymedzené opravné položky (napríklad k určitým nepremlčaným pohľadávkam podľa § 20). Tvorba opravnej položky k zásobám (účtovaná na účet 505 alebo 504) ovplyvní len účtovný hospodársky výsledok a v daňovom priznaní sa musí pripočítať k základu dane.'
  },
  {
    id: 'sq-op-73',
    topic: 'op',
    author: 'Ema Líšková',
    question: 'Čo sa stane pri úplnom alebo čiastočnom zániku dôvodu na tvorbu OP?',
    options: [
      'OP sa zvýši',
      'OP sa zúčtuje opačným zápisom',
      'OP sa ponechá bez zmeny',
      'majetok sa automaticky odpíše'
    ],
    correct: 1,
    explanation: ''
  },
  {
    id: 'sq-op-74',
    topic: 'op',
    author: 'Michal Hlivjak',
    question: 'Aký vplyv má tvorba opravnej položky k pohľadávke na výsledok hospodárenia a peňažné prostriedky?',
    options: [
      'Znižuje výsledok hospodárenia aj peňažné prostriedky.',
      'Znižuje výsledok hospodárenia, ale nemení peňažné prostriedky.',
      'Zvyšuje výsledok hospodárenia aj peňažné prostriedky.',
      'Neovplyvňuje výsledok hospodárenia ani peňažné prostriedky.'
    ],
    correct: 1,
    explanation: ''
  },
  {
    id: 'sq-op-75',
    topic: 'op',
    author: 'Lucia Lukačovičová',
    question: 'Spoločnosť predala dlhodobý hmotný majetok, ku ktorému mala v minulosti vytvorenú opravnú položku. Ako sa zaúčtuje zúčtovanie (zrušenie) tejto opravnej položky pri vyradení majetku?',
    options: [
      '092/082',
      '092/553',
      '082/092',
      '541/082'
    ],
    correct: 0,
    explanation: 'Opatrenie MF SR k postupom účtovania v PÚ; Zákon č. 431/2002 Z. z. o účtovníctve – § 26 ods. 4'
  },
  {
    id: 'sq-op-76',
    topic: 'op',
    author: 'Adela Demitrovičová',
    question: 'Ku ktorým z nasledujúcich účtov nesmie účtovná jednotka podľa platných pravidiel tvoriť opravnú položku?',
    options: [
      '311 - Odberatelia',
      '353 - Pohľadávky za upísané vlastné imanie',
      '063 - Realizované cenné papiere a podiely',
      '132 - Tovar na sklade a v predajniach'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve – § 26 ods. 4'
  },
  {
    id: 'sq-op-77',
    topic: 'op',
    author: 'Paulína Šuranová',
    question: 'Kedy sa tvorí OP k odpisovanému dlhodobému majetku?',
    options: [
      'pri každom odpisovaní',
      'ak sú budúce ekonomické úžitky nižšie ako ocenenie v účtovníctve',
      'len pri predaji majetku',
      'len pri likvidácii majetku'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve'
  },
  {
    id: 'sq-op-78',
    topic: 'op',
    author: 'Bibiána Šurinčíková',
    question: 'Na akom účte účtujeme tvorbu alebo zúčtovanie OP?',
    options: [
      'nákladový',
      'pasívny',
      'aktívny',
      'je to účet s premenlivým zostatkom'
    ],
    correct: 1,
    explanation: '§ 26 ods. 3 Zákon č. 431/2002 Z. z. o účtovníctve a § 2 ods. 4 písm. b) Opatrenie MF SR č. 23054/2002-92',
    note: 'Súvahové účty OP (09x, 19x, 29x, 391) majú pasívny zostatok (korekcia aktív); samotná tvorba ide súvzťažne na nákladové účty (505, 547, 553, 565) alebo skupinu 61.'
  },
  {
    id: 'sq-op-79',
    topic: 'op',
    author: 'Martin Karoľ',
    question: 'Aký je základný rozdiel v účtovnom riešení, ak dôjde k zníženiu hodnoty majetku?',
    options: [
      'Pri trvalom znížení hodnoty sa tvoria opravné položky a pri prechodnom znížení sa účtujú mimoriadne odpisy.',
      'Pri prechodnom znížení hodnoty sa tvorí opravná položka a pri trvalom znížení hodnoty sa úprava vykoná prostredníctvom odpisov.',
      'Pri oboch typoch zníženia hodnoty sa povinné účtuje výhradne opravná položka.',
      'Prechodné zníženie hodnoty sa neúčtuje vôbec a trvalé zníženie sa účtuje ako rezerva.'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 26 ods. 3 a ods. 4.'
  },
  {
    id: 'sq-op-80',
    topic: 'op',
    author: 'Hai Duc Truong Anh',
    question: 'Kedy je tvorba opravnej položky daňovo uznaným výdavkom?',
    options: [
      'Vždy, keď ju účtovná jednotka zaúčtuje v súlade so zásadou verného a pravdivého zobrazenia podľa § 7 zákona č. 431/2002 Z. z. o účtovníctve.',
      'Len vtedy, ak jej tvorbu výslovne umožňuje zákon č. 595/2003 Z. z. o dani z príjmov (napr. podľa § 20).',
      'Výhradne pri trvalom vyradení majetku z účtovníctva.',
      'Automaticky pri akomkoľvek znížení hodnoty majetku.'
    ],
    correct: 1,
    explanation: 'Z hľadiska daní sú však opravné položky všeobecne daňovo neuznané (§ 21 ods. 1 písm. j) zákona o dani z príjmov), pokial ich tvorbu výslovne nepovoľuje zákon o dani z príjmov (najmä § 20, napr. pre nepremlčané rizikové pohľadávky v ods. 14).'
  },
  {
    id: 'sq-op-81',
    topic: 'op',
    author: 'Orsolya Kováčová',
    question: 'Na akom princípe a v akej situácií sa v sústave podvojného účtovníctva tvorí opravná položka k majetku?',
    options: [
      'Tvorí sa pri trvalom znížení hodnoty majetku a účtuje sa v prospech účtov oprávok',
      'Tvorí sa na základe zásady opatrnosti pri prechodnom znížení hodnoty majetku',
      'Tvorí sa povinne každý rok k celému majetku firmy bez ohľadu na jeho trhovú hodnotu',
      'Tvorí sa výlučne len pri likvidácií a vyradení majetku v dôsledku škody'
    ],
    correct: 1,
    explanation: 'OP vyjadruje prechodné (dočasné) zníženie hodnoty majetku v súlade so zásadou opatrnosti.'
  },
  {
    id: 'sq-op-82',
    topic: 'op',
    author: 'Anastasiia Davydiuk',
    question: 'Ku ktorým z uvedených druhov pohľadávok NESMIE ÚJ tvoriť opravné položky?',
    options: [
      '311 – Odberatelia',
      '353 – Pohľadávky za upísané vlastné imanie',
      '315 – Ostatné pohľadávky',
      'Žiadna z možností nie je správna'
    ],
    correct: 1,
    explanation: ''
  },
  {
    id: 'sq-op-83',
    topic: 'op',
    author: 'Kristína Žvachová',
    question: 'Firma eviduje pohľadávku voči odberateľovi vo výške 5000€. Odberateľ sa dostal do finančných problémov a firma predpokladá, že z pohľadávky vymôže iba 3500€. Čo by mala firma v tejto situácií vytvoriť?',
    options: [
      'rezervu vo výške 1500€',
      'opravné položky vo výške 1500€',
      'odpis pohľadávky vo výške 5000€',
      'nič, pretože pohľadávka ešte nie je splatná'
    ],
    correct: 1,
    explanation: 'Hodnota pohľadávky sa znížila o 1500€, čiže vznikol opodstatnený predpoklad, že hodnota majetku bude nižšia než jeho účtovná hodnota'
  },
  {
    id: 'sq-op-84',
    topic: 'op',
    author: 'Tomáš Hanák',
    question: 'Účtovná jednotka vytvorila ku dňu uskutočnenia účtovnej závierky opravnú položku k zásobám vo výške 1000 eur. Účtovací predpis bol 505/196. Nasledujúce účtovné obdobie pominul dôvod tvoriť opravnú položku a účtovná jednotka ju v celej sume zrušila. Ako by vyzerala správna predkontácia takého účtovného prípadu?',
    options: [
      '196/132',
      '196/604',
      '196/505',
      '132/505'
    ],
    correct: 2,
    explanation: 'Opatrenia MF SR č. 23054/2002-92 (Postupy účtovania v PÚ) §18 ods. 12 a 14.'
  },
  {
    id: 'sq-op-85',
    topic: 'op',
    author: 'Patrícia Dobošová',
    question: 'Ako sa účtuje tvorba opravnej položky k dlhodobému finančnému majetku?',
    options: [
      '565/067',
      '505/096',
      '565/096',
      '565/061'
    ],
    correct: 2,
    explanation: 'Opatrenie MF SR k postupom účtovania v PÚ; Zákon č. 431/2002 Z. z. o účtovníctve – § 26 ods. 4'
  },

  // ================= SÚBOR 5: DRUŽSTVO =================
  {
    id: 'sq-dr-1',
    topic: 'druzstvo',
    author: 'Lucia Ondrušová',
    question: 'Družstvo môže založiť',
    options: [
      'min. 1 fyzická osoba',
      'min. 1 právnická osoba',
      'min. 2 fyzické osoby',
      'min. 2 právnické osoby'
    ],
    correct: 3,
    explanation: 'družstvo môžu založiť min. 5 fyzických osôb alebo 2 právnické osoby'
  },
  {
    id: 'sq-dr-2',
    topic: 'druzstvo',
    author: 'Orsolya Kováčová',
    question: 'Aká je minimálna výška nedeliteľného fondu, ktorý je družstvo povinné zriadiť pri svojom vzniku, a do akej maximálnej sumy ho musí povinne dopĺňať z ročného čistého zisku?',
    options: [
      'Pri vzniku najmenej 5% zapisovaného ZI, dopĺňa sa do výšky 25% zapísaného ZI',
      'Pri vzniku najmenej 10% zapisovaného ZI, dopĺňa sa do výšky 50% zapísaného ZI',
      'Pri vzniku najmenej 20% zapisovaného ZI, dopĺňa sa do výšky 100% zapísaného ZI',
      'Pri vzniku najmenej 50% zapisovaného ZI, dopĺňa sa do výšky 200% zapísaného ZI'
    ],
    correct: 1,
    explanation: 'Družstvo pri vzniku zriaďuje nedeliteľný fond najmenej vo výške 10% zapisovaného ZI a dopĺňa ho do výšky 50% tohto imania'
  },
  {
    id: 'sq-dr-3',
    topic: 'druzstvo',
    author: 'Samuel Vančo',
    question: 'Pri vzniku je družstvo povinné tvoriť nedeliteľný fond? Ak áno v akej výške?',
    options: [
      'áno, 20%',
      'nie',
      'áno, 10%',
      'neexistuje'
    ],
    correct: 2,
    explanation: '§ 235 ods. 1 Obchodného zákonníka'
  },
  {
    id: 'sq-dr-4',
    topic: 'druzstvo',
    author: 'Márk Kozma',
    question: 'Aké pravidlá platia pre povinné zriadenie a dopĺňanie nedeliteľného fondu družstva?',
    options: [
      'Pri vzniku sa zriaďuje najmenej vo výške 5 % zapisovaného základného imania a dopĺňa sa o 5 % ročného čistého zisku, až kým nedosiahne štvrtinu základného imania.',
      'Pri vzniku sa zriaďuje najmenej vo výške 10 % zapisovaného základného imania a dopĺňa sa najmenej o 10 % ročného čistého zisku, až kým nedosiahne polovicu zapisovaného základného imania.',
      'Pri vzniku sa zriaďuje najmenej vo výške 20 % zapisovaného základného imania a dopĺňa sa o 10 % hrubého zisku, až kým nedosiahne celú výšku základného imania.',
      'Zriadenie nedeliteľného fondu je dobrovoľné a jeho minimálna výška nie je zákonom určená.'
    ],
    correct: 1,
    explanation: 'Zákon č. 513/1991 Zb. Obchodný zákonník v znení neskorších predpisov – § 221 – § 260 (Druhá časť – Obchodné spoločnosti a družstvá – Hlava II Družstvo)'
  },
  {
    id: 'sq-dr-5',
    topic: 'druzstvo',
    author: 'Tomáš Horný',
    question: 'Aká je minimálna výška zapisovaného základného imania družstva?',
    options: [
      '5 000 €',
      '1 250 €',
      '25 000 €',
      '750 €'
    ],
    correct: 1,
    explanation: 'Obchodný zákonník (zákon č. 513/1991 Zb.), § 223 ods. 3'
  },
  {
    id: 'sq-dr-6',
    topic: 'druzstvo',
    author: 'Ema Lišková',
    question: 'Kto zodpovedá za záväzky družstva?',
    options: [
      'Členovia ručia vždy neobmedzene celým svojím majetkom',
      'Družstvo zodpovedá celým svojím majetkom, členovia za jeho záväzky v zásade neručia',
      'Členovia ručia do výšky 1 250 € každý',
      'Za záväzky ručí iba predseda družstva'
    ],
    correct: 1,
    explanation: 'Obchodný zákonník (zákon č. 513/1991 Zb.), časť Družstvo, § 221'
  },
  {
    id: 'sq-dr-7',
    topic: 'druzstvo',
    author: 'Šimon Schneider',
    question: 'Kedy vzniká družstvo a aká časť zapisovaného základného imania musí byť splatená pred podaním návrhu na tento zápis?',
    options: [
      'Dňom podpisu stanov; splatená musí byť minimálne tretina zapisovaného základného imania',
      'Dňom zápisu do obchodného registra; splatená musí byť aspoň polovica zapisovaného základného imania',
      'Dňom konania ustanovujúcej členskej schôdze; splatené musí byť celé zapisované základné imanie',
      'Dňom zápisu do obchodného registra; splatených musí byť najmenej 10 % zapisovaného základného imania'
    ],
    correct: 1,
    explanation: 'Zákon č. 513/1991 Zb. Obchodný zákonník, § 221 – § 260'
  },
  {
    id: 'sq-dr-8',
    topic: 'druzstvo',
    author: 'Miroslava Harbutová',
    question: 'Ktorý z nasledujúcich typov družstiev NEPATRÍ medzi základné typy družstiev?',
    options: [
      'výrobné družstvo',
      'spotrebné družstvo',
      'bytové družstvo',
      'akciové družstvo'
    ],
    correct: 3,
    explanation: 'Zákon č. 513/1991 Zb. Obchodný zákonník v znení neskorších predpisov – § 221 – § 260'
  },
  {
    id: 'sq-dr-9',
    topic: 'druzstvo',
    author: 'Tereza Melayová',
    question: 'Ktoré z nasledujúcich možností správne uvádza orgány družstva podľa Obchodného zákonníka?',
    options: [
      'Valné zhromaždenie, konateľ a dozorná rada.',
      'Členská schôdza, konateľ a správna rada.',
      'Valné zhromaždenie, predstavenstvo a dozorná rada.',
      'Členská schôdza, predstavenstvo a kontrolná komisia.'
    ],
    correct: 3,
    explanation: 'Zákon č. 513/1991 Zb. Obchodný zákonník v z. n. p. - § 237 – Orgány družstva'
  },
  {
    id: 'sq-dr-10',
    topic: 'druzstvo',
    author: 'Vitalii Potoki',
    question: 'Na aké účely nemôže byť nedeliteľný fond použitý?',
    options: [
      'Na hospodárske účely určené stanovami družstva',
      'Na prekonanie nepriaznivého priebehu hospodárenia družstva',
      'Na krytie strát družstva',
      'Na priame rozdelenie medzi jednotlivých členov družstva na ich súkromnú spotrebu'
    ],
    correct: 3,
    explanation: 'Zákon č. 513/1991 Zb. Obchodný zákonník, § 221 – § 260'
  },
  {
    id: 'sq-dr-11',
    topic: 'druzstvo',
    author: 'Viktor Hámorník',
    question: 'Ktorý z daných orgánov nie je orgánom družstva podľa zákona?',
    options: [
      'členská schôdza',
      'predstavenstvo',
      'kontrolná komisia',
      'valné zhromaždenie'
    ],
    correct: 3,
    explanation: 'Zákon č. 513/1991 Zb. Obchodný zákonník, § 237'
  },
  {
    id: 'sq-dr-12',
    topic: 'druzstvo',
    author: 'Tatiana Hološková',
    question: 'Ako je definované družstvo podľa Obchodného zákonníka?',
    options: [
      'Družstvo je spoločenstvom uzavretého počtu osôb založeným výlučne za účelom dosahovania zisku pre svojich členov.',
      'Družstvo je spoločenstvom neuzavretého počtu osôb založeným za účelom podnikania alebo zabezpečovania hospodárskych, sociálnych alebo iných potrieb svojich členov.',
      'Družstvo je združením obcí a štátnych orgánov zriadeným na správu verejného majetku bez právnej subjektivity.',
      'Družstvo je obchodnou spoločnosťou, v ktorej všetci spoločníci ručia za záväzky neobmedzene celým svojím majetkom.'
    ],
    correct: 1,
    explanation: 'Zákon č. 513/1991 Zb. Obchodný zákonník, § 221 ods. 1'
  },
  {
    id: 'sq-dr-13',
    topic: 'druzstvo',
    author: 'Eva Koňuchová',
    question: 'Ako sa určí podiel člena družstva na zisku určenom na rozdelenie medzi členov, ak zo stanov družstva nevyplýva niečo iné?',
    options: [
      'rovnakým dielom pre každého člena bez ohľadu na výšku jeho členského vkladu',
      'pomerom výšky splateného vkladu člena k splateným vkladom všetkých členov',
      'pomerom výšky upísaného vkladu člena k základnému imaniu družstva',
      'pomerom dĺžky členstva v družstve k celkovému počtu členov'
    ],
    correct: 1,
    explanation: 'Zákon č. 513/1991 Zb. Obchodný zákonník, § 236 ods. 2'
  },

  // ================= SÚBOR 6: ÚČTOVNÁ UZÁVIERKA =================
  {
    id: 'sq-uz-1',
    topic: 'uzavierka',
    author: 'Lucia Ondrušová',
    question: 'Uzávierkové práce sa skladajú z:',
    options: [
      'účtovnej analýzy',
      'daňovej analýzy',
      'finančnej analýzy',
      'právnej analýzy'
    ],
    correct: [0, 1],
    explanation: ''
  },
  {
    id: 'sq-uz-2',
    topic: 'uzavierka',
    author: 'Orsolya Kováčová',
    question: 'Ktoré 2 kalkulačné účty nesmú mať ku dňu, ku ktorému sa zostavuje ÚZ, KZ a na aké účty sa tieto zostatky preúčtujú?',
    options: [
      'Účty 111 a 131 - preúčtujú sa na účty 119 a 139',
      'Účty 112 a 132 - preúčtujú sa na účty 501 a 504',
      'Účty 314 a 324 - preúčtujú sa na účty 381 a 384',
      'Účty 549 a 569 - preúčtujú sa na účty 335 a 648'
    ],
    correct: 0,
    explanation: 'Kalkulačné účty 111 a 131 nesmú mať ku dňu zostavenie ÚZ KZ, preto sa ich zostatky preúčtujú na účty 119 a 139'
  },
  {
    id: 'sq-uz-3',
    topic: 'uzavierka',
    author: 'Samuel Vančo',
    question: 'Pokiaľ sa zistí účtovný zisk ako to zaúčtujem na konečnom účte súvahovom?',
    options: [
      'na ťarchu účtu 702',
      'v prospech účtu 702',
      'neúčtuje sa',
      'zapisuje sa len do daňového priznania'
    ],
    correct: 1,
    explanation: '§8 ods. 2 pís. f Opatrenia MF SR o postupoch účtovania'
  },
  {
    id: 'sq-uz-4',
    topic: 'uzavierka',
    author: 'Márk Kozma',
    question: 'Aké tri kritériá musia byť splnené na účtovanie časového rozlíšenia nákladov a výnosov ku dňu, ku ktorému sa zostavuje účtovná závierka, a ktorý účet sa použije pre náklad bežného obdobia, pri ktorom dôjde k výdavku až v budúcom účtovnom období?',
    options: [
      'Musí byť známy vecný obsah, suma a určené obdobie, ktorého sa týkajú; účtuje sa na účet 381 – Náklady budúcich období',
      'Musí byť známy vecný obsah, suma a určené obdobie, ktorého sa týkajú; účtuje sa na účet 383 – Výdavky budúcich období',
      'Musí byť známa len približná suma a neisté časové vymedzenie; účtuje sa na účet 383 – Výdavky budúcich období',
      'Musí byť známy vecný obsah, suma a určené obdobie, ktorého sa týkajú; účtuje sa na účet 385 – Príjmy budúcich období'
    ],
    correct: 1,
    explanation: 'Postupy účtovania, § 5'
  },
  {
    id: 'sq-uz-5',
    topic: 'uzavierka',
    author: 'Ema Líšková',
    question: 'Čo sa overuje a preukazuje inventarizáciou podľa zákona o účtovníctve?',
    options: [
      'Len správnosť výpočtu dane z príjmov',
      'Vecná správnosť účtovníctva a reálnosť ocenenia majetku, záväzkov a vlastného imania',
      'Len stav peňažných prostriedkov v pokladnici',
      'Zhoda ročnej účtovnej závierky s Obchodným zákonníkom'
    ],
    correct: 1,
    explanation: 'zákon č. 431/2002 Z. z. o účtovníctve, § 29 – § 30.'
  },
  {
    id: 'sq-uz-6',
    topic: 'uzavierka',
    author: 'Šimon Schneider',
    question: 'Čo sa overuje prostredníctvom denníkovej skúšky pri kontrole formálnej správnosti účtovníctva?',
    options: [
      'Súlad obsahu účtovných dokladov s jednotlivými účtovnými zápismi v účtovných knihách',
      'Nadväznosť zostatkov a obratov analytických účtov na príslušný syntetický účet',
      'Číselná zhoda medzi chronologickými zápismi v denníku a systematickými zápismi v hlavnej knihe',
      'Správnosť zvolených súvzťažných účtov pri jednotlivých účtovných prípadoch'
    ],
    correct: 2,
    explanation: ''
  },
  {
    id: 'sq-uz-7',
    topic: 'uzavierka',
    author: 'Tomáš Horný',
    question: 'Ako sa účtuje schodok peňažných prostriedkov v pokladnici?',
    options: [
      '335/211',
      '211/668',
      '568/211',
      '549/112'
    ],
    correct: 0,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 § 11 ods. 1 písm. b)'
  },
  {
    id: 'sq-uz-8',
    topic: 'uzavierka',
    author: 'Miroslava Harbutová',
    question: 'Ktorá z nasledujúcich činností NEPATRÍ medzi tri základné fázy (etapy) účtovnej uzávierky, ktoré na seba časovo nadväzujú?',
    options: [
      'uzávierkové práce',
      'otvorenie účtovných kníh',
      'uzatvorenie účtovných kníh',
      'zostavenie účtovnej závierky'
    ],
    correct: 1,
    explanation: 'otvorenie účtovných kníh sa robí na začiatku účtovného obdobia, Zákon č. 431/2002 Z. z. o účtovníctve, § 16 (uzavretie účtovných kníh)'
  },
  {
    id: 'sq-uz-9',
    topic: 'uzavierka',
    author: 'Tereza Melayová',
    question: 'Kedy účtovná jednotka účtujúca v podvojnom účtovníctve uzatvára účtovné knihy pri riadnej účtovnej závierke?',
    options: [
      'K prvému dňu nasledujúceho účtovného obdobia.',
      'K poslednému dňu účtovného obdobia.',
      'Kedykoľvek počas účtovného obdobia podľa rozhodnutia účtovnej jednotky.',
      'Až po schválení účtovnej závierky valným zhromaždením.'
    ],
    correct: 1,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 16 ods. 4 písm. b)'
  },
  {
    id: 'sq-uz-10',
    topic: 'uzavierka',
    author: 'Vitalii Potoki',
    question: 'Na ktorých z uvedených účtov preddavkov kurzové rozdiely nevznikajú',
    options: [
      'Na účte 314',
      'Na účte 324',
      'Na účte 475',
      'Na každom z uvedených účtov'
    ],
    correct: 3,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve'
  },
  {
    id: 'sq-uz-11',
    topic: 'uzavierka',
    author: 'Tatiana Hološková',
    question: 'Ako nazývame inventarizačný rozdiel pri peňažných prostriedkoch a ceninách, keď zistený skutočný stav je nižší ako stav v účtovníctve?',
    options: [
      'schodok',
      'manko',
      'prebytok',
      'strata'
    ],
    correct: 0,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve § 30 ods. 5 písm. a)'
  },
  {
    id: 'sq-uz-12',
    topic: 'uzavierka',
    author: 'Eva Koňuchová',
    question: 'Manko dlhodobého hmotného majetku odpisovaného sa účtuje:',
    options: [
      'na ťarchu účtu 549 a v prospech účtov účtovej skupiny 08x',
      'na ťarchu účtov účtovej skupiny 08x a v prospech účtu 549',
      'na ťarchu účtov účtovej skupiny 07x a v prospech účtu 549',
      'na ťarchu účtu 549 a v prospech účtov účtovej skupiny 07x'
    ],
    correct: 0,
    explanation: 'Opatrenie MF SR č. 23054/2002-92 § 36 ods. 4 písm. e) a § 68 ods. 8'
  },

  // ================= SÚBOR 7: ÚČTOVNÁ ZÁVIERKA =================
  {
    id: 'sq-za-1',
    topic: 'zavierka',
    author: 'Lucia Ondrušová',
    question: 'Súčasti účtovnej závierky v sústave podvojného účtovníctva sú:',
    options: [
      'výkaz o príjmoch a výdavkoch',
      'súvaha',
      'výkaz o majetku a záväzkoch',
      'výkaz ziskov a strát'
    ],
    correct: [1, 3],
    explanation: '',
    note: 'V sústave podvojného účtovníctva tvoria účtovnú závierku súvaha, výkaz ziskov a strát a poznámky (§ 17 ods. 4 ZoÚ).'
  },
  {
    id: 'sq-za-2',
    topic: 'zavierka',
    author: 'Orsolya Kováčová',
    question: 'Koľko rokov nasledujúcich po roku, ktorého sa týkajú, sa musia podľa zákona o účtovníctve uchovávať ÚZ a výročná správa?',
    options: [
      '5 rokov',
      '7 rokov',
      '10 rokov',
      '15 rokov'
    ],
    correct: 2,
    explanation: 'Podľa zákona o účtovníctve sa musia ÚZ a výročná správa uchovávať počas 10 rokov nasledujúcich po roku, ktorého sa týkajú'
  },
  {
    id: 'sq-za-3',
    topic: 'zavierka',
    author: 'Samuel Vančo',
    question: 'Musí mať účtovná jednotka riadnu individuálnu a mimoriadnu individuálnu účtovnú závierku overenú audítorom?',
    options: [
      'áno',
      'nie',
      'audítorom z finančnej správy',
      'je to na rozhodnutí podniku'
    ],
    correct: 0,
    explanation: '§19 ods. 1 Zákon o účtovníctve 431/2002 Z.z',
    note: 'Pozor – povinnosť overenia audítorom podľa § 19 ods. 1 ZoÚ sa vzťahuje len na ÚJ, ktoré spĺňajú zákonné kritériá (veľkostné podmienky alebo osobitný predpis).'
  },
  {
    id: 'sq-za-4',
    topic: 'zavierka',
    author: 'Márk Kozma',
    question: 'Ktoré z nasledujúcich tvrdení správne vystihuje obsahovú náplň poznámok k účtovnej závierke podľa Zákona o účtovníctve?',
    options: [
      'V poznámkach sa uvádzajú výlučne číselné údaje zo súvahy a výkazu ziskov a strát zaokrúhlené na tisíce eur, pričom účtovná jednotka musí uviesť aj tie časti, pre ktoré nemá obsahovú náplň.',
      'V poznámkach sa uvádzajú informácie vysvetľujúce a dopĺňajúce údaje v súvahe a vo výkaze ziskov a strát, informácie o použitých účtovných zásadách a metódach, prípadne ďalšie výkazy, ako aj skutočnosti nevykázané v ostatných súčastiach účtovnej závierky, ktorých dôsledky významne menia pohľad na finančnú situáciu účtovnej jednotky.',
      'V poznámkach sa uvádzajú len skutočnosti, o ktorých sa účtovná jednotka dozvedela až po dni zostavenia účtovnej závierky, a prehľad peňažných tokov zostavený výhradne priamou metódou.',
      'Poznámky v sústave podvojného účtovníctva nahrádzajú výkaz ziskov a strát a sumy sa v nich vykazujú len v cudzej mene.'
    ],
    correct: 1,
    explanation: 'Zákon o účtovníctve – § 18 ods. 5'
  },
  {
    id: 'sq-za-5',
    topic: 'zavierka',
    author: 'Ema Líšková',
    question: 'Čo je cieľom účtovnej závierky?',
    options: [
      'Vypočítať a zaplatiť daň z príjmov',
      'Poskytovať informácie o finančnej situácii, výnosnosti a zmenách vo finančnej situácii účtovnej jednotky, užitočné pre širokú skupinu používateľov pri ekonomickom rozhodovaní',
      'Zistiť skutočný stav majetku fyzickým spočítaním',
      'Preveriť len správnosť účtovných zápisov'
    ],
    correct: 1,
    explanation: ''
  },
  {
    id: 'sq-za-6',
    topic: 'zavierka',
    author: 'Šimon Schneider',
    question: 'Ako sa v súvahe ku dňu, ku ktorému sa zostavuje účtovná závierka, vykazuje účet 261 – Peniaze na ceste?',
    options: [
      'Pri kladnom zostatku na strane aktív a pri zápornom zostatku na strane pasív ako krátkodobý záväzok',
      'Vždy na strane pasív ako položka znižujúca bežné bankové úvery',
      'Bez ohľadu na charakter zostatku vždy na strane aktív ako súčasť položky Účty v bankách, kde sa pripočíta alebo odpočíta',
      'Účet 261 nesmie mať ku dňu zostavenia účtovnej závierky konečný zostatok, preto sa v súvahe nevykazuje'
    ],
    correct: 2,
    explanation: ''
  },
  {
    id: 'sq-za-7',
    topic: 'zavierka',
    author: 'Tomáš Horný',
    question: 'Ako sa člení účtovná závierka z hľadiska času?',
    options: [
      'riadna, mimoriadna a priebežná',
      'individuálna a konsolidovaná',
      'externá a interná',
      'primárna, sekundárna a terciárna'
    ],
    correct: 0,
    explanation: 'zákon č. 431/2002 Z. z. o účtovníctve, § 17 ods. 5 až 7'
  },
  {
    id: 'sq-za-8',
    topic: 'zavierka',
    author: 'Miroslava Harbutová',
    question: 'Ktorá z nasledujúcich súčastí NEPATRÍ do účtovnej závierky v sústave podvojného účtovníctva?',
    options: [
      'súvaha',
      'výkaz ziskov a strát',
      'výkaz o príjmoch a výdavkoch',
      'poznámky'
    ],
    correct: 2,
    explanation: 'výkaz o príjmoch a výdavkoch je súčasťou účtovnej závierky v sústave jednoduchého účtovníctva;'
  },
  {
    id: 'sq-za-9',
    topic: 'zavierka',
    author: 'Tereza Melayová',
    question: 'Ako sa uvádzajú číselné údaje v súvahe individuálnej účtovnej závierky mikro účtovnej jednotky, ktorá účtuje v sústave podvojného účtovníctva?',
    options: [
      'V eurách a centoch bez zaokrúhľovania.',
      'V celých eurách.',
      'V tisícoch eur.',
      'Sumy sa zaokrúhľujú matematicky na dve desatinné miesta.'
    ],
    correct: 1,
    explanation: 'Opatrenie Ministerstva financií SR č. MF/15464/2013-74, ktorým sa ustanovujú podrobnosti o individuálnej účtovnej závierke pre mikro účtovné jednotky - § 2 ods. 6'
  },
  {
    id: 'sq-za-10',
    topic: 'zavierka',
    author: 'Tatiana Hološková',
    question: 'Podľa ktorých troch kritérií sa účtovná jednotka zatrieďuje do veľkostnej skupiny (mikro, malá, veľká)?',
    options: [
      'základné imanie, počet pobočiek, zisk po zdanení',
      'suma aktív, suma záväzkov, daň z príjmov',
      'celková suma majetku, čistý obrat, priemerný prepočítaný počet zamestnancov',
      'vlastné imanie, peňažné toky, dĺžka pôsobenia na trhu'
    ],
    correct: 2,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 2 ods. 5,6,7'
  },
  {
    id: 'sq-za-11',
    topic: 'zavierka',
    author: 'Eva Koňuchová',
    question: 'Účtovná závierka v sústave jednoduchého účtovníctva okrem všeobecných náležitostí obsahuje tieto povinné súčasti:',
    options: [
      'výkaz o príjmoch a výdavkoch, výkaz o majetku a záväzkoch',
      'súvahu, výkaz ziskov a strát',
      'výkaz o príjmoch a výdavkoch, hlavnú knihu',
      'výkaz o majetku a záväzkoch, výročnú správu'
    ],
    correct: 0,
    explanation: 'Zákon č. 431/2002 Z. z. o účtovníctve, § 17 ods. 3'
  }
];
