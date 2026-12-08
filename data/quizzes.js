window.FU_DATA = window.FU_DATA || {};

window.FU_DATA.quizzes = [
  // ================= MODUL 1: OPRAVNÉ POLOŽKY =================
  {
    id: 'q-1-1',
    moduleId: 1,
    type: 'teoria',
    question: 'Ktorá účtovná zásada priamo vyžaduje tvorbu opravných položiek pri prechodnom znížení hodnoty majetku (§ 18 PÚ)?',
    options: [
      'Zásada opatrnosti a imparitný princíp',
      'Zásada nepretržitého pokračovania v činnosti',
      'Zásada stálosti účtovných metód',
      'Zásada priority obsahu nad formou'
    ],
    correct: 0,
    explanation: 'Podľa § 18 PÚ vychádzajú opravné položky zo zásady opatrnosti a imparitného princípu (vykazujú sa očakávané straty a riziká, nie nerealizované zisky).'
  },
  {
    id: 'q-1-2',
    moduleId: 1,
    type: 'teoria',
    question: 'Ako sa zúčtuje opravná položka k majetku v prípade, že pominuli dôvody jej existencie (napr. zvýšila sa trhová hodnota zásob), a ako pri vyradení majetku?',
    options: [
      'Pri zániku dôvodu výsledkovo (opačne k tvorbe), pri vyradení súvahovo pred vyradením majetku',
      'V oboch prípadoch výhradne na účet 648 – Ostatné výnosy z hospodárskej činnosti',
      'Pri zániku dôvodu súvahovo, pri vyradení na ťarchu účtu 549',
      'V oboch prípadoch sa zruší až pri zostavení konečného účtu súvahového 702'
    ],
    correct: 0,
    explanation: 'Pri zániku dôvodu sa OP zúčtuje výsledkovo opačným zápisom k tvorbe. Pri vyradení majetku sa OP zúčtuje súvahovo voči účtu oprávok (09x / 07x, 08x pri odpisovanom DM) alebo voči príslušnému majetkovému účtu (19x / 112, 132; 391 / 311).'
  },
  {
    id: 'q-1-3',
    moduleId: 1,
    type: 'predkontacia',
    question: 'Aká je správna predkontácia tvorby opravnej položky k dlhodobému hmotnému majetku?',
    options: [
      '553 / 092',
      '551 / 082',
      '547 / 092',
      '565 / 092'
    ],
    correct: 0,
    explanation: 'Tvorba OP k DHM sa účtuje na ťarchu účtu 553 – Tvorba a zúčtovanie opravných položiek k dlhodobému majetku a v prospech príslušného účtu 09x (092 pre DHM).'
  },
  {
    id: 'q-1-4',
    moduleId: 1,
    type: 'vypocet',
    question: 'Účtovná hodnota tovaru na sklade je 10 000 €. Odhadovaná predajná cena je 9 200 € a odhadované náklady na uskutočnenie predaja sú 500 €. Akú opravnú položku treba vytvoriť?',
    options: [
      '1 300 € (účtovanie 505 / 196)',
      '800 € (účtovanie 505 / 196)',
      '1 300 € (účtovanie 611 / 196)',
      '0 €, pretože predajná cena pokrýva náklady na predaj'
    ],
    correct: 0,
    explanation: 'Čistá realizačná hodnota (ČRH) = 9 200 − 500 = 8 700 €. Opravná položka k nakupovanému tovaru = ÚH − ČRH = 10 000 − 8 700 = 1 300 € (505 / 196).'
  },
  {
    id: 'q-1-5',
    moduleId: 1,
    type: 'teoria',
    question: 'Ktoré daňové limity tvorby opravných položiek k nepremlčaným pohľadávkam po lehote splatnosti platia podľa zákona o dani z príjmov (ZDP)?',
    options: [
      '> 360 dní: 20 %, > 720 dní: 50 %, > 1 080 dní: 100 %',
      '> 180 dní: 20 %, > 360 dní: 50 %, > 720 dní: 100 %',
      '> 360 dní: 25 %, > 720 dní: 50 %, > 1 080 dní: 75 %',
      '> 90 dní: 20 %, > 360 dní: 50 %, > 720 dní: 100 %'
    ],
    correct: 0,
    explanation: 'Podľa ZDP možno do daňových výdavkov zahrnúť OP k nepremlčaným pohľadávkam po splatnosti zahrnutým do zdaniteľných príjmov najviac do 20 % (> 360 dní), 50 % (> 720 dní) a 100 % (> 1 080 dní).'
  },
  {
    id: 'q-1-6',
    moduleId: 1,
    type: 'teoria',
    question: 'Ktorá skupina účtov má podľa postupov účtovania výslovný ZÁKAZ tvorby opravných položiek?',
    options: [
      '211, 213, 221, 353, 381, 382, 385',
      '022, 112, 132, 311, 063',
      '013, 121, 123, 315, 065',
      '311, 315, 042, 061, 062'
    ],
    correct: 0,
    explanation: 'Opravné položky sa nesmú tvoriť k peniazom a bankovým účtom (211, 213, 221), k pohľadávkam za upísané vlastné imanie (353) ani k účtom časového rozlíšenia (381, 382, 385).'
  },
  {
    id: 'q-1-7',
    moduleId: 1,
    type: 'predkontacia',
    question: 'Výrobný podnik tvorí opravnú položku k hotovým výrobkom vlastnej výroby z dôvodu nižšej ČRH. Ktorý zápis je správny?',
    options: [
      '613 / 194',
      '505 / 194',
      '547 / 194',
      '611 / 192'
    ],
    correct: 0,
    explanation: 'Pri zásobách vlastnej výroby sa tvorba OP účtuje na príslušnom účte zmeny stavu vnútroorganizačných zásob: pre výrobky (123) ide o 613 / 194.'
  },
  {
    id: 'q-1-8',
    moduleId: 1,
    type: 'vypocet',
    question: 'Stroj má účtovnú hodnotu 40 000 €. Jeho predajná cena znížená o náklady na predaj je 33 000 € a súčasná hodnota budúcich ekonomických úžitkov (PBEÚ) je 36 000 €. Aká je výška opravnej položky?',
    options: [
      '4 000 €',
      '7 000 €',
      '0 €',
      '3 000 €'
    ],
    correct: 0,
    explanation: 'ÚH (40 000 €) sa porovnáva s vyššou z hodnôt max(33 000; 36 000) = 36 000 €. Opravná položka = 40 000 − 36 000 = 4 000 €.'
  },
  {
    id: 'q-1-9',
    moduleId: 1,
    type: 'teoria',
    question: 'Čo nastane, ak je účtovná hodnota dlhodobého hmotného majetku nižšia ako jeho reálna predajná hodnota / PBEÚ?',
    options: [
      'Vzniká tichá rezerva, ktorá sa neúčtuje, len uvádza v poznámkach k účtovnej závierke',
      'Vytvorí sa záporná opravná položka na účet 092 / 553',
      'Majetok sa automaticky precení nahor na účet 414',
      'Rozdiel sa zaúčtuje ako výnos na účet 648'
    ],
    correct: 0,
    explanation: 'V súlade so zásadou opatrnosti a realizačným princípom sa pri kladnom rozdiele opravná položka netvorí – vzniká tzv. tichá rezerva.'
  },

  // ================= MODUL 2: REZERVY A DOTÁCIE =================
  {
    id: 'q-2-1',
    moduleId: 2,
    type: 'teoria',
    question: 'Čo charakterizuje rezervu podľa § 26 ods. 5 zákona o účtovníctve?',
    options: [
      'Záväzok predstavujúci existujúcu povinnosť so známym účelom, ale neistým časovým vymedzením alebo výškou',
      'Korekcia aktívneho účtu vykazovaná ako zníženie hodnoty majetku v súvahe',
      'Kapitálový fond vytvorený povinne zo zisku spoločnosti',
      'Pohľadávka voči štátnemu rozpočtu na úhradu budúcich výdavkov'
    ],
    correct: 0,
    explanation: 'Rezerva je záväzok (cudzí zdroj), ktorého účel je známy, avšak časové vymedzenie alebo presná výška plnenia je k súvahovému dňu neistá.'
  },
  {
    id: 'q-2-2',
    moduleId: 2,
    type: 'teoria',
    question: 'Akým spôsobom sa v účtovníctve inventarizujú rezervy?',
    options: [
      'Dokladovou inventúrou',
      'Fyzickou inventúrou každé 4 roky',
      'Kontrolným prepočtom bez dokladov',
      'Iba pri likvidácii účtovnej jednotky'
    ],
    correct: 0,
    explanation: 'Rezervy sú záväzkami bez hmotnej podstaty, preto sa k súvahovému dňu overujú dokladovou inventúrou (posúdenie opodstatnenosti a výšky).'
  },
  {
    id: 'q-2-3',
    moduleId: 2,
    type: 'predkontacia',
    question: 'Podnik tvorí rezervu na očakávané množstevné bonusy a rabaty pre odberateľov za predaný tovar. Aká je správna predkontácia tvorby?',
    options: [
      '604 / 323',
      '548 / 323',
      '504 / 323',
      '323 / 604'
    ],
    correct: 0,
    explanation: 'Tvorba rezervy na bonusy, rabaty a skontá sa účtuje ako zníženie pôvodne dosiahnutých výnosov (601, 602 alebo 604 pri tovare) na ťarchu výnosového účtu / 323.'
  },
  {
    id: 'q-2-4',
    moduleId: 2,
    type: 'predkontacia',
    question: 'Ako sa účtuje použitie rezervy na poskytnutý rabat odberateľovi, ak pôvodná faktúra ešte nebola inkasovaná (je otvorená na 311)?',
    options: [
      '323 / 311',
      '323 / 325',
      '323 / 604',
      '311 / 323'
    ],
    correct: 0,
    explanation: 'Ak pohľadávka ešte nebola inkasovaná, použitie rezervy pri vystavení dobropisu znižuje pohľadávku z obchodného styku zápisom 323 / 311 (pri inkasovanej pohľadávke cez 323 / 325).'
  },
  {
    id: 'q-2-5',
    moduleId: 2,
    type: 'teoria',
    question: 'Čo je podstatou súvahového prístupu pri tvorbe rezervy (napr. na obstaranie majetku)?',
    options: [
      'Tvorba aj použitie rezervy neovplyvňujú výsledok hospodárenia (účtovanie napr. 042 / 323 a 323 / 321)',
      'Tvorba sa účtuje na účty účtovej triedy 5 a použitie do výnosov triedy 6',
      'Rezerva sa vykazuje v aktívach súvahy so záporným znamienkom',
      'Používa sa výhradne pre zákonnú rezervu na lesnú pestovnú činnosť'
    ],
    correct: 0,
    explanation: 'Pri súvahovom prístupe sa rezerva tvorí priamo na ťarchu majetkového účtu obstarania (napr. 042 / 323) a pri prijatí faktúry sa zúčtuje 323 / 321 bez vplyvu na VH.'
  },
  {
    id: 'q-2-6',
    moduleId: 2,
    type: 'predkontacia',
    question: 'Ako sa zaúčtuje priznanie nároku na štátnu dotáciu na obstaranie neodpisovaného dlhodobého hmotného majetku (napr. pozemku)?',
    options: [
      '346 / 648',
      '346 / 384',
      '221 / 346',
      '346 / 413'
    ],
    correct: 0,
    explanation: 'Dotácia na obstaranie neodpisovaného DHM sa na rozdiel od odpisovaného majetku účtuje priamo do výnosov (346 / 648), pretože sa k nemu neúčtujú odpisy.'
  },
  {
    id: 'q-2-7',
    moduleId: 2,
    type: 'vypocet',
    question: 'Podnik dostal dotáciu 130 000 € na nákup stroja. Skutočná obstarávacia cena stroja (vrátane prepravy a montáže) bola 126 000 € a ročný odpis je 25 200 €. Aká suma sa rozpustí z 384 do 648 za prvý rok a koľko sa vráti poskytovateľovi?',
    options: [
      'Rozpustenie do výnosov 25 200 € (384 / 648) a vratka nevyčerpanej dotácie 4 000 € (384 / 346, 346 / 221)',
      'Rozpustenie do výnosov 26 000 € a vratka 0 €',
      'Rozpustenie do výnosov 126 000 € jednorazovo a vratka 4 000 €',
      'Rozpustenie do výnosov 4 000 € a vratka 25 200 €'
    ],
    correct: 0,
    explanation: 'Podľa príkladu z prezentácie sa z 384 na 648 rozpúšťa suma vo výške ročného odpisu (25 200 €) a nevyčerpaný rozdiel dotácie (130 000 − 126 000 = 4 000 €) sa vracia cez 384 / 346 a 346 / 221.'
  },
  {
    id: 'q-2-8',
    moduleId: 2,
    type: 'predkontacia',
    question: 'Podnik dostal dotáciu na obstaranie materiálu na sklad. Kedy a ako sa táto dotácia premietne do výnosov?',
    options: [
      'Až pri spotrebe materiálu vo vecnej súvislosti s účtovaním 501 zápisom 384 / 648',
      'Okamžite pri prijatí dotácie na bankový účet zápisom 221 / 648',
      'Pri nákupe materiálu na sklad zápisom 112 / 648',
      'Pri predaji výrobkov zápisom 384 / 601'
    ],
    correct: 0,
    explanation: 'Nárok na dotáciu na materiál sa zaúčtuje 346 / 384 a do výnosov (384 / 648) sa rozpúšťa pri spotrebe zásob do nákladov (501 / 112).'
  },

  // ================= MODUL 3: ČASOVÉ ROZLÍŠENIE =================
  {
    id: 'q-3-1',
    moduleId: 3,
    type: 'teoria',
    question: 'Aké tri podmienky musia byť súčasne splnené pre použitie účtov časového rozlíšenia (381–385)?',
    options: [
      'Známy vecný obsah, známa presná suma a známe účtovné obdobie, ktorého sa týkajú',
      'Známy dodávateľ, podpísaná faktúra a úhrada v hotovosti',
      'Presný zostatok na 221, rozhodnutie valného zhromaždenia a schválený rozpočet',
      'Výška nad 1 700 €, doba dlhšia ako 4 roky a existencia záložného práva'
    ],
    correct: 0,
    explanation: 'Ak chýba niektorá z troch podmienok (vecný obsah, suma alebo presné účtovné obdobie), účtuje sa cez rezervy alebo dohadné účty, nie cez časové rozlíšenie.'
  },
  {
    id: 'q-3-2',
    moduleId: 3,
    type: 'teoria',
    question: 'Ktoré položky podľa § 56 postupov účtovania PODLIEHAJÚ ZÁKAZU časového rozlišovania?',
    options: [
      'Náklady na školenia, prieskum trhu, reklamu, pokuty, manká a škody (výnimka: vopred platené služby ako prenájom reklamných plôch)',
      'Predplatené poistenie majetku a vopred zaplatené nájomné za kancelárie',
      'Prijaté dotácie na odpisovaný dlhodobý hmotný majetok',
      'Prebytok odpisovaného dlhodobého hmotného majetku zistený inventarizáciou'
    ],
    correct: 0,
    explanation: 'Podľa § 56 PÚ sa nesmú časovo rozlišovať náklady na založenie, školenia, štúdie, prieskum trhu, certifikáty, reklamu, pokuty a manká/škody (výnimkou je napr. vopred platený prenájom reklamných plôch cez 381).'
  },
  {
    id: 'q-3-3',
    moduleId: 3,
    type: 'vypocet',
    question: 'Firma zaplatila 1. 10. bežného roka ročné poistenie vozidiel vo výške 1 200 € na obdobie 12 mesiacov (1. 10. až 30. 9. budúceho roka). Koľko zúčtuje do nákladov bežného roka a koľko ostane na účte 381?',
    options: [
      'Do nákladov bežného roka 300 € (548 / 381) a na 381 ostane 900 €',
      'Do nákladov bežného roka 900 € a na 381 ostane 300 €',
      'Celých 1 200 € sa zaúčtuje do nákladov bežného roka',
      'Do nákladov bežného roka 400 € a na 383 ostane 800 €'
    ],
    correct: 0,
    explanation: 'V bežnom roku plynú 3 mesiace (október, november, december): (1 200 / 12) × 3 = 300 € do nákladov (548 / 381). Zvyšných 9 mesiacov (900 €) ostáva na aktívnom účte 381.'
  },
  {
    id: 'q-3-4',
    moduleId: 3,
    type: 'predkontacia',
    question: 'Prenajímateľ účtuje k 31. 12. nájomné za obdobie október – december bežného roka, ktoré mu nájomca podľa zmluvy uhradí až v januári budúceho roka. Ktorý zápis použije?',
    options: [
      '385 / 602 (Príjmy budúcich období / Tržby z predaja služieb)',
      '381 / 602',
      '384 / 602',
      '518 / 383'
    ],
    correct: 0,
    explanation: 'Výnos patrí vecne a časovo do bežného obdobia, ale príjem (úhrada) nastane až v budúcom období -> aktívny účet 385 Príjmy budúcich období.'
  },
  {
    id: 'q-3-5',
    moduleId: 3,
    type: 'teoria',
    question: 'Aký je rozdiel medzi mikro účtovnou jednotkou a malou/veľkou ÚJ pri časovom rozlišovaní nevýznamných a opakujúcich sa prípadov?',
    options: [
      'Mikro ÚJ nemusí rozlišovať medzi 2 obdobiami (okrem dotácií a emisných kvót); malá a veľká ÚJ len v rámci posledného a prvého mesiaca ÚO',
      'Mikro ÚJ musí časovo rozlišovať úplne každý cent, zatiaľ čo veľká ÚJ vôbec nemusí',
      'Malá ÚJ nesmie používať účty 381 a 384 vôbec',
      'Žiadny rozdiel neexistuje, pravidlá sú pre všetky ÚJ identické'
    ],
    correct: 0,
    explanation: 'Mikro ÚJ má širšiu výnimku (nevýznamné a opakujúce sa prípady medzi dvoma ÚO, okrem dotácií a emisných kvót), kým malé a veľké ÚJ ju majú zúženú na posledný a prvý mesiac ÚO.'
  },
  {
    id: 'q-3-6',
    moduleId: 3,
    type: 'predkontacia',
    question: 'Ako sa účtuje vznik komplexných nákladov budúcich období (napr. náklady na prípravu novej výroby)?',
    options: [
      '382 / 655 a postupné rozpúšťanie 555 / 382',
      '381 / 648 a rozpúšťanie 548 / 381',
      '383 / 518 a rozpúšťanie 518 / 383',
      '042 / 384 a rozpúšťanie 551 / 082'
    ],
    correct: 0,
    explanation: 'Komplexné náklady budúcich období sa aktivujú zápisom 382 / 655 a v obdobiach úžitku sa rozpúšťajú do nákladov zápisom 555 / 382.'
  },
  {
    id: 'q-3-7',
    moduleId: 3,
    type: 'teoria',
    question: 'Ktoré z nasledovných položiek sa okrem prijatého nájomného vopred účtujú na pasívny účet 384 – Výnosy budúcich období?',
    options: [
      'Dotácie na odpisovaný DM, dar od nespoločníka na odpisovaný DM, prebytok odpisovaného DM, emisné kvóty a preložky',
      'Manká na pokladnici a predplatené časopisy',
      'Pôžičky poskytnuté zamestnancom a daň z príjmov',
      'Zákonná rezerva na lesnú pestovnú činnosť a náklady na reklamu'
    ],
    correct: 0,
    explanation: 'Okrem klasických výnosov prijatých vopred slúži účet 384 aj pre dotácie na odpisovaný DM, dary od nespoločníkov na odpisovaný DM, prebytok odpisovaného DM, emisné kvóty a preložky.'
  },
  {
    id: 'q-3-8',
    moduleId: 3,
    type: 'predkontacia',
    question: 'Nájomca obýva priestory v decembri bežného roka, pričom faktúra a platba nájomného za december nastanú až v januári budúceho roka. Ako zaúčtuje nájomné k 31. 12.?',
    options: [
      '518 / 383',
      '381 / 321',
      '518 / 384',
      '385 / 518'
    ],
    correct: 0,
    explanation: 'Ide o náklad bežného obdobia, ku ktorému výdavok nastane až v budúcom období -> pasívny účet 383 Výdavky budúcich období (518 / 383).'
  },

  // ================= MODUL 4: CENNÉ PAPIERE A PODIELY =================
  {
    id: 'q-4-1',
    moduleId: 4,
    type: 'teoria',
    question: 'Ktoré cenné papiere musia mať podľa zákona o cenných papieroch (566/2001 Z. z.) POVINNE zaknihovanú podobu?',
    options: [
      'Akcie na doručiteľa, podielové listy uzavretých PF a otvorených PF na doručiteľa, dlhopisy na doručiteľa, investičné certifikáty a pokladničné poukážky',
      'Všetky zmenky a šeky',
      'Výhradne listinné akcie na meno a vkladné knižky',
      'Obchodné podiely v spoločnosti s ručením obmedzeným'
    ],
    correct: 0,
    explanation: 'Povinne zaknihovanú podobu majú akcie na doručiteľa, dlhopisy na doručiteľa, podielové listy uzavretých PF a otvorených PF na doručiteľa, investičné certifikáty a pokladničné poukážky.'
  },
  {
    id: 'q-4-2',
    moduleId: 4,
    type: 'teoria',
    question: 'Aký je rozdiel medzi účtovaním akcií a obchodných podielov (napr. v s. r. o.) z hľadiska členenia na DFM a KFM?',
    options: [
      'Akcie môžu byť DFM aj KFM (podľa zámeru držby), obchodný podiel v s. r. o. sa účtuje VŽDY v rámci DFM (061, 062, 063)',
      'Obchodné podiely sú vždy na účte 251 a akcie na účte 065',
      'Akcie sa musia účtovať iba ako KFM a dlhopisy iba ako DFM',
      'Oba druhy možno kedykoľvek účtovať na účte 259 bez rozlíšenia'
    ],
    correct: 0,
    explanation: 'Podľa postupov účtovania sú obchodné podiely v iných obchodných spoločnostiach vždy dlhodobým finančným majetkom (účty 061, 062, 063).'
  },
  {
    id: 'q-4-3',
    moduleId: 4,
    type: 'predkontacia',
    question: 'Účtovná jednotka má nárok na dividendu od dcérskej spoločnosti (prepojená ÚJ, účet 061). Ktorý zápis zachytáva predpis dividendy?',
    options: [
      '351 / 665',
      '355 / 665',
      '351 / 666',
      '315 / 661'
    ],
    correct: 0,
    explanation: 'Nárok na dividendu od prepojenej ÚJ (alebo s podielovou účasťou) sa účtuje cez 351 (Pohľadávky voči prepojeným ÚJ) a keďže ide o DFM, výnos je na 665.'
  },
  {
    id: 'q-4-4',
    moduleId: 4,
    type: 'predkontacia',
    question: 'Ako sa k súvahovému dňu účtuje zvýšenie reálnej hodnoty majetkových cenných papierov na obchodovanie (účet 251)?',
    options: [
      '251 / 664',
      '251 / 414',
      '251 / 666',
      '564 / 251'
    ],
    correct: 0,
    explanation: 'Zmena reálnej hodnoty majetkových CP na obchodovanie (251) sa účtuje výsledkovo cez účty 564 (pokles) a 664 (zvýšenie).'
  },
  {
    id: 'q-4-5',
    moduleId: 4,
    type: 'teoria',
    question: 'Aké špecifikum platí pri oceňovaní cenných papierov pre mikro účtovnú jednotku (§ 25 ods. 7 ZoÚ, § 14 ods. 19 PÚ)?',
    options: [
      'Prvotne ich ocení obstarávacou cenou a k súvahovému dňu NEÚČTUJE o zmene reálnej hodnoty',
      'Musí povinne používať metódu vlastného imania pre všetky akcie',
      'Oceňuje všetky cenné papiere priebežne každý deň reálnou hodnotou na 414',
      'Do obstarávacej ceny nesmie zahrnúť poplatky burze a maklérom'
    ],
    correct: 0,
    explanation: 'Mikro ÚJ cenné papiere prvotne ocení obstarávacou cenou a k súvahovému dňu ich nepreceňuje na reálnu hodnotu.'
  },
  {
    id: 'q-4-6',
    moduleId: 4,
    type: 'predkontacia',
    question: 'Pri nákupe dlhopisu držaného do splatnosti (065) vzniká nárok na alikvotný úrokový výnos (AÚV). Ako sa účtuje postupné nabiehanie AÚV?',
    options: [
      '065 / 665',
      '253 / 666',
      '385 / 662',
      '065 / 414'
    ],
    correct: 0,
    explanation: 'Pri dlhových CP držaných do splatnosti (065 v DFM, 256 v KFM) sa alikvotný úrokový výnos účtuje priamo na zvýšenie ocenenia CP (065 / 665, resp. 256 / 666).'
  },
  {
    id: 'q-4-7',
    moduleId: 4,
    type: 'teoria',
    question: 'Aké pravidlo platí, ak sa účtovná jednotka rozhodne pre ocenenie podielov na účtoch 061 a 062 metódou vlastného imania (MVI)?',
    options: [
      'Je to voliteľná metóda, no po zvolení sa musí použiť pre všetky takéto podiely; ak podiel na VI klesne na nulu alebo pod nulu, ocení sa nulou',
      'Používa sa povinne iba pre jeden vybraný podiel, zmena ide do výnosov 665',
      'Zmena ocenenia pri MVI sa účtuje cez účty 564 a 664',
      'Ak podiel na VI klesne pod nulu, zaúčtuje sa záporný majetok na účet 061'
    ],
    correct: 0,
    explanation: 'Metóda vlastného imania je dobrovoľná, ale po zvolení platí pre všetky podiely na 061 a 062; rozdiel sa účtuje cez 414 a hodnota podielu nemôže byť záporná (najnižšie 0).'
  },
  {
    id: 'q-4-8',
    moduleId: 4,
    type: 'predkontacia',
    question: 'Aká je správna účtovná dvojica pri predaji krátkodobých cenných papierov na obchodovanie (251) s príjmom tržby na pohľadávkový účet 378?',
    options: [
      'Tržba 378 / 661 a úbytok CP 561 / 251',
      'Tržba 378 / 641 a úbytok CP 541 / 251',
      'Tržba 311 / 604 a úbytok CP 504 / 251',
      'Tržba 221 / 251 a rozdiel 564 / 664'
    ],
    correct: 0,
    explanation: 'Predaj cenných papierov a podielov sa vždy účtuje cez výnosový účet 661 (Tržby z predaja cenných papierov a podielov) a nákladový účet 561 (Predané cenné papiere a podiely).'
  },
  {
    id: 'q-4-9',
    moduleId: 4,
    type: 'teoria',
    question: 'Ktoré cenné papiere môžu byť vydané podľa formy výhradne NA MENO (au nom)?',
    options: [
      'Vkladové listy a vkladné knižky',
      'Dlhopisy a akcie akciovej spoločnosti',
      'Zmenky a šeky',
      'Podielové listy a pokladničné poukážky'
    ],
    correct: 0,
    explanation: 'Vkladové listy a vkladné knižky môžu existovať len na meno. Na rad sa prevádzajú rubopisom (indosamentom) a na doručiteľa odovzdaním.'
  },

  // ================= MODUL 5: FINANČNÝ PRENÁJOM =================
  {
    id: 'q-5-1',
    moduleId: 5,
    type: 'teoria',
    question: 'Aká časová podmienka musí byť podľa § 2 ZDP splnená pri finančnom prenájme v pomere k dobe odpisovania majetku?',
    options: [
      'Doba prenájmu musí trvať najmenej 60 % doby odpisovania podľa ZDP (a vlastnícke právo prejde na nájomcu bez zbytočného odkladu)',
      'Doba prenájmu musí byť najviac 50 % doby odpisovania',
      'Doba prenájmu musí trvať presne 100 % doby účtovného odpisovania',
      'Stačí doba prenájmu 12 mesiacov bez ohľadu na odpisovú skupinu'
    ],
    correct: 0,
    explanation: 'Podľa ZDP musí nájom trvať najmenej 60 % doby odpisovania ustanovenej v ZDP a vlastnícke právo prechádza po skončení zmluvy na nájomcu.'
  },
  {
    id: 'q-5-2',
    moduleId: 5,
    type: 'teoria',
    question: 'Ako sa pri rovnomerných splátkach (anuitách) finančného prenájmu vyvíja výška úroku a splátky istiny počas trvania zmluvy?',
    options: [
      'Úrok v čase klesá a splátka istiny v čase narastá',
      'Úrok v čase narastá a splátka istiny klesá',
      'Úrok aj istina sú v každej splátke presne rovnaké',
      'Celý úrok sa uhradí až v poslednej splátke'
    ],
    correct: 0,
    explanation: 'Pri konštantnej celkovej splátke sa postupným umorovaním znižuje zostatková istina, z ktorej sa počíta úrok – preto úrok klesá a podiel istiny v splátke rastie.'
  },
  {
    id: 'q-5-3',
    moduleId: 5,
    type: 'predkontacia',
    question: 'Ktorým zápisom zaúčtuje NÁJOMCA prevzatie stroja do finančného prenájmu v sume istiny (ako platiteľ DPH)?',
    options: [
      '042 / 474 (istina) a 343 / 474 (DPH)',
      '022 / 321 (istina) a 343 / 321 (DPH)',
      '374 / 641 (istina) a 374 / 343 (DPH)',
      '518 / 474 (istina) a 343 / 474 (DPH)'
    ],
    correct: 0,
    explanation: 'Nájomca účtuje dlhodobý záväzok z prenájmu na účet 474 súvzťažne s obstaraním majetku 042 (a príslušnú DPH na 343).'
  },
  {
    id: 'q-5-4',
    moduleId: 5,
    type: 'predkontacia',
    question: 'Kto účtovne odpisuje majetok obstaraný formou finančného prenájmu a akou predkontáciou?',
    options: [
      'Nájomca podľa § 20 PÚ zápisom 551 / 08x',
      'Prenajímateľ zápisom 551 / 08x po celú dobu prenájmu',
      'Nájomca zápisom 562 / 474',
      'Majetok sa počas finančného prenájmu vôbec neodpisuje'
    ],
    correct: 0,
    explanation: 'Prenajímateľ majetok pri odovzdaní vyradí zo svojho majetku (541 / 022) a odpisuje ho nájomca (551 / 08x).'
  },
  {
    id: 'q-5-5',
    moduleId: 5,
    type: 'predkontacia',
    question: 'Akým zápisom účtuje PRENAJÍMATEĽ odovzdanie prenajatého dlhodobého hmotného majetku (istinu) a jeho vyradenie zo svojho majetku?',
    options: [
      '374 / 641 (pohľadávka istina) a 541 / 022 (vyradenie neodpisovaného/novonakúpeného majetku)',
      '042 / 474 a 022 / 042',
      '311 / 604 a 504 / 132',
      '374 / 662 a 551 / 082'
    ],
    correct: 0,
    explanation: 'Prenajímateľ zaúčtuje pohľadávku v istine na 374 / 641 (+ DPH 374 / 343) a novonakúpený majetok bez oprávok vyradí zápisom 541 / 022 (pri už odpisovanom majetku doúčtuje ZC 541 / 082 a vyradí 082 / 022).'
  },
  {
    id: 'q-5-6',
    moduleId: 5,
    type: 'predkontacia',
    question: 'Ako sa u nájomcu účtuje pravidelný mesačný predpis úroku z finančného prenájmu?',
    options: [
      '562 / 474',
      '518 / 321',
      '042 / 474',
      '374 / 662'
    ],
    correct: 0,
    explanation: 'Úrok z finančného prenájmu je pre nájomcu finančným nákladom: 562 / 474 (úroky zvyšujú záväzok 474, ktorý sa znižuje úhradou 474 / 221).'
  },
  {
    id: 'q-5-7',
    moduleId: 5,
    type: 'teoria',
    question: 'Vstupuje poplatok za uzavretie zmluvy, preprava a montáž u nájomcu do vstupnej ceny predmetu finančného prenájmu?',
    options: [
      'Áno, účtujú sa na ťarchu účtu 042 a stávajú sa súčasťou obstarávacej ceny pred zaradením (022 / 042)',
      'Nie, vždy sa povinne účtujú do prevádzkových nákladov 518',
      'Zvyšujú priamo účet 474 bez dopadu na 022',
      'Účtujú sa cez účet 382 Komplexné náklady budúcich období'
    ],
    correct: 0,
    explanation: 'Vedľajšie náklady súvisiace s obstaraním (poplatok za zmluvu, preprava, montáž) u nájomcu vstupujú na účet 042 a sú súčasťou ceny zaraďovaného DM.'
  },
  {
    id: 'q-5-8',
    moduleId: 5,
    type: 'predkontacia',
    question: 'Pri predčasnom ukončení finančného prenájmu vrátením majetku nájomca najprv doúčtuje ZC a vyradí majetok. Ktorým účtom sa vysporiada zostávajúci záväzok 474?',
    options: [
      '325 – Ostatné záväzky (474 / 325, prípadný rozdiel alebo pokuta na 548 / 325)',
      '641 – Tržby z predaja DM',
      '384 – Výnosy budúcich období',
      '413 – Ostatné kapitálové fondy'
    ],
    correct: 0,
    explanation: 'Pri predčasnom ukončení sa vysporiadanie medzi nájomcom a prenajímateľom účtuje cez účty pohľadávok/záväzkov 315 a 325 (u nájomcu 474, príp. 548 / 325).'
  },

  // ================= MODUL 6: MODERNÉ PLATOBNÉ PROSTRIEDKY =================
  {
    id: 'q-6-1',
    moduleId: 6,
    type: 'predkontacia',
    question: 'Zákazník v predajni zaplatil za tovar platobnou kartou cez POS terminál. Čo zaúčtuje predávajúci v momente platby?',
    options: [
      '315 / 604, 343 (pohľadávka voči banke / spracovateľovi karty)',
      '211 / 604, 343 (príjem v hotovosti do pokladnice)',
      '221 / 604, 343 (priamo bez použitia zúčtovacieho účtu)',
      '335 / 604, 343'
    ],
    correct: 0,
    explanation: 'Kým banka peniaze skutočne nepripíše na bankový účet (221 / 315), eviduje sa tržba kartou ako ostatná pohľadávka na účte 315.'
  },
  {
    id: 'q-6-2',
    moduleId: 6,
    type: 'predkontacia',
    question: 'Podnik zaplatil za nákup materiálu kreditnou (úverovou) kartou. Ktorý účet stojí na strane Dal v momente platby?',
    options: [
      '231 – Krátkodobé bankové úvery (501, 343 / 231)',
      '221 – Bankové účty',
      '211 – Pokladnica',
      '315 – Ostatné pohľadávky'
    ],
    correct: 0,
    explanation: 'Platba kreditnou kartou znamená čerpanie krátkodobého bankového úveru (231). Až následná splátka banke ide cez 261 / 221 a 231 / 261.'
  },
  {
    id: 'q-6-3',
    moduleId: 6,
    type: 'teoria',
    question: 'Prečo sa účet v systéme PayPal v slovenskom účtovníctve NEÚČTUJE na účte 221 – Bankové účty?',
    options: [
      'PayPal nie je bankou s bankovým účtom podľa PÚ – prostriedky na ňom sa účtujú ako pohľadávka na účte 315',
      'PayPal sa smie účtovať iba ako cenina na účte 213',
      'PayPal je zakázaný zákonný platobný prostriedok',
      'PayPal sa vedie len v podsúvahovej evidencii bez dopadu na účty'
    ],
    correct: 0,
    explanation: 'Podľa prezentácie PayPal nie je bankovým účtom, preto sa zostatky a pohyby na účte PayPal účtujú cez účet 315 – Ostatné pohľadávky.'
  },
  {
    id: 'q-6-4',
    moduleId: 6,
    type: 'predkontacia',
    question: 'Ako sa pri predaji cez PayPal účtuje provízia (poplatok), ktorú si PayPal strhol priamo zo zostatku na PayPal účte?',
    options: [
      '518 / 315',
      '568 / 221',
      '518 / 211',
      '546 / 315'
    ],
    correct: 0,
    explanation: 'Poplatok za službu znižuje pohľadávku na PayPale (315) a účtuje sa ako služba na ťarchu účtu 518 / 315.'
  },
  {
    id: 'q-6-5',
    moduleId: 6,
    type: 'predkontacia',
    question: 'Aká dvojica účtovných zápisov zachytáva postúpenie krátkodobej pohľadávky faktorovi pri faktoringu?',
    options: [
      '315 / 646 (cena postúpenia) a 546 / 311 (vyradenie pohľadávky v nominálnej hodnote)',
      '221 / 311 (inkaso pohľadávky) a 547 / 391 (opravná položka)',
      '378 / 604 a 504 / 311',
      '231 / 311 a 562 / 231'
    ],
    correct: 0,
    explanation: 'Postúpenie pohľadávky pri faktoringu sa účtuje výnosom na 646 (315 / 646) a odpisom/vyradením pôvodnej pohľadávky na 546 (546 / 311). Faktor vyplatí obvykle 80–90 % vopred (221 / 315).'
  },
  {
    id: 'q-6-6',
    moduleId: 6,
    type: 'teoria',
    question: 'Aký je rozdiel medzi reálnym a fiktívnym cash poolingom?',
    options: [
      'Pri reálnom dochádza k fyzickému prevodu zostatkov na hlavný účet; pri fiktívnom ostávajú zostatky na účtoch účastníkov a započítavajú sa len úroky',
      'Reálny cash pooling sa používa len pre hotovosť na pokladnici a fiktívny pre kryptomeny',
      'Pri fiktívnom cash poolingu sa prevádzajú peniaze medzi neprepojenými bankami bez zmluvy',
      'Rozdiel spočíva iba v použití európskej alebo americkej meny'
    ],
    correct: 0,
    explanation: 'Reálny cash pooling fyzicky prevádza kladné a záporné zostatky na master účet, kým fiktívny (notional) len konsoliduje úrokovú základňu bez pohybu peňazí.'
  },
  {
    id: 'q-6-7',
    moduleId: 6,
    type: 'predkontacia',
    question: 'Ktoré syntetické účty používajú pri cash poolingu V RÁMCI SKUPINY (konsolidovaného celku) účastník (dcéra) a správca (matka)?',
    options: [
      'Účastník používa účet 351 a správca účet 361',
      'Účastník používa účet 315 a správca účet 325',
      'Obaja používajú výhradne účet 261 Peniaze na ceste',
      'Účastník účtuje na 378 a správca na 379'
    ],
    correct: 0,
    explanation: 'V skupine prepojených podnikov účtuje účastník voči správcovi cez 351 (Pohľadávky v skupine) a správca cez 361 (Záväzky v skupine). V sieti neprepojených podnikov sú to účty 315 a 325.'
  },
  {
    id: 'q-6-8',
    moduleId: 6,
    type: 'predkontacia',
    question: 'Zamestnanec vybral debetnou firemnou kartou peniaze alebo zaplatil drobnú službu cez zúčtovací vzťah so zamestnancom. Ktorým účtom sa zachytí predpis voči zamestnancovi pri platbe z BÚ?',
    options: [
      '335 / 221',
      '231 / 221',
      '315 / 211',
      '521 / 331'
    ],
    correct: 0,
    explanation: 'Výber alebo platba debetnou kartou zverenou zamestnancovi sa účtuje ako pohľadávka voči zamestnancovi 335 / 221 a vyúčtovanie dokladu ako 518 (+343) / 335.'
  },

  // ================= MODUL 7: POĽNOHOSPODÁRSTVO A DRUŽSTVO =================
  {
    id: 'q-7-1',
    moduleId: 7,
    type: 'teoria',
    question: 'Aká je minimálna výška základného imania družstva (411) a minimálny počet zakladateľov podľa Obchodného zákonníka?',
    options: [
      'Minimálne 1 250 €; min. 5 fyzických osôb alebo 2 právnické osoby',
      'Minimálne 5 000 €; min. 1 fyzická alebo právnická osoba',
      'Minimálne 25 000 €; min. 3 fyzické osoby',
      'Minimálne 1 250 €; min. 2 fyzické alebo 5 právnických osôb'
    ],
    correct: 0,
    explanation: 'Družstvo musí mať základné imanie najmenej 1 250 € (polovica musí byť splatená pred zápisom do OR) a založiť ho môže min. 5 FO alebo 2 PO.'
  },
  {
    id: 'q-7-2',
    moduleId: 7,
    type: 'teoria',
    question: 'Aké limity platia pre povinný nedeliteľný fond družstva (418 / 422)?',
    options: [
      'Pri vzniku min. 10 % zapisovaného ZI, dopĺňať min. 10 % ročného čistého zisku do výšky 50 % zapisovaného ZI',
      'Pri vzniku min. 5 % ZI, dopĺňať 5 % zisku do výšky 10 % ZI',
      'Pri vzniku min. 20 % ZI, dopĺňať 15 % zisku do výšky 100 % ZI',
      'Nedeliteľný fond je dobrovoľný a nemá stanovenú výšku'
    ],
    correct: 0,
    explanation: 'Družstvo je povinné pri svojom vzniku vytvoriť nedeliteľný fond najmenej vo výške 10 % zapisovaného ZI a dopĺňať ho min. 10 % ročného čistého zisku do dosiahnutia 50 % zapisovaného ZI.'
  },
  {
    id: 'q-7-3',
    moduleId: 7,
    type: 'teoria',
    question: 'Kto je štatutárnym orgánom v malom družstve (menej ako 50 členov), ak tak určia stanovy?',
    options: [
      'Predseda družstva (prípadne ďalší člen poverený členskou schôdzou)',
      'Dozorná rada zložená z troch externých audítorov',
      'Každý člen družstva samostatne',
      'Generálny prokurista menovaný súdom'
    ],
    correct: 0,
    explanation: 'V družstve s menej ako 50 členmi môžu stanovy určiť, že pôsobnosť predstavenstva a kontrolnej komisie plní členská schôdza a štatutárnym orgánom je predseda.'
  },
  {
    id: 'q-7-4',
    moduleId: 7,
    type: 'teoria',
    question: 'Kedy vzniká družstvo ako právnická osoba a kto rozhoduje o použití prostriedkov nedeliteľného fondu?',
    options: [
      'Vzniká dňom zápisu do obchodného registra; o použití nedeliteľného fondu rozhoduje predstavenstvo',
      'Vzniká dňom konania ustanovujúcej schôdze; o použití fondu rozhoduje ministerstvo',
      'Vzniká dňom splatenia prvého vkladu; fond sa delí medzi členov každoročne',
      'Vzniká podpísaním stanov; fond spravuje kontrolná komisia'
    ],
    correct: 0,
    explanation: 'Družstvo vzniká dňom zápisu do OR (zaniká výmazom). Nedeliteľný fond sa nesmie rozdeliť medzi členov za trvania družstva a o jeho použití rozhoduje predstavenstvo.'
  },
  {
    id: 'q-7-5',
    moduleId: 7,
    type: 'teoria',
    question: 'Na ktorom účte sa účtujú trvalé porasty (napr. ovocný sad, vinohrad) s dobou plodnosti dlhšou ako 3 roky po dosiahnutí plodnosti?',
    options: [
      '025 – Pestovateľské celky trvalých porastov',
      '123 – Výrobky (rastlinná produkcia)',
      '031 – Pozemky',
      '026 – Základné stádo a ťažné zvieratá'
    ],
    correct: 0,
    explanation: 'Trvalé porasty s dobou plodnosti dlhšou ako 3 roky sa po dosiahnutí plodnosti zaraďujú na účet 025 (dovtedy ako nedokončená investícia na 042 / v rastlinnej výrobe).'
  },
  {
    id: 'q-7-6',
    moduleId: 7,
    type: 'teoria',
    question: 'Ktoré zvieratá sa účtujú v účtovej triede 1 na účte 124 a ktoré na účte 026?',
    options: [
      '124: mladé zvieratá, zvieratá vo výkrme, hydina, včely; 026: základné stádo a ťažné zvieratá po dosiahnutí zrelosti',
      '124: všetky zvieratá bez výnimky; 026: len ustajňovacie budovy',
      '026: hydina a ošípané vo výkrme; 124: plemenné býky a dojnice',
      '026: iba zvieratá kúpené v zahraničí; 124: tuzemské zvieratá'
    ],
    correct: 0,
    explanation: 'Na účte 124 sa účtujú mladé zvieratá, zvieratá vo výkrme, kožušinové zvieratá, ryby, včelstvá a hydina. Dospelé zvieratá základného stáda a ťažné zvieratá patria na 026 (odpisujú sa).'
  },
  {
    id: 'q-7-7',
    moduleId: 7,
    type: 'teoria',
    question: 'Na ktorom účte sa účtuje kúpený pozemok, ak účtovná jednotka nakupuje pozemky ako tovar s cieľom ich ďalšieho predaja v realitnej činnosti?',
    options: [
      '133 – Nehnuteľnosť na predaj',
      '031 – Pozemky',
      '069 – Ostatný dlhodobý finančný majetok',
      '123 – Výrobky'
    ],
    correct: 0,
    explanation: 'Pozemok určený na prevádzkovú činnosť patrí na 031, pozemok na dlhodobé uloženie voľných peňazí na 069 a pozemok nakúpený na ďalší predaj na 133.'
  },
  {
    id: 'q-7-8',
    moduleId: 7,
    type: 'predkontacia',
    question: 'Ktorým zápisom zachytí družstvo upísanie základného imania členmi (predpis pohľadávky za upísané vklady)?',
    options: [
      '353 / 411',
      '221 / 418',
      '411 / 422',
      '351 / 411'
    ],
    correct: 0,
    explanation: 'Upísanie základného imania členmi sa účtuje ako pohľadávka za upísané vlastné imanie 353 / 411 a splatenie vkladu na BÚ 221 / 353.'
  },

  // ================= MODUL 8: ÚČTOVNÁ UZÁVIERKA A ZÁVIERKA =================
  {
    id: 'q-8-1',
    moduleId: 8,
    type: 'predkontacia',
    question: 'Pri inventarizácii zásob tovaru účtovaných spôsobom A bol zistený prebytok tovaru. Ako sa zaúčtuje?',
    options: [
      '132 / 648',
      '504 / 132',
      '132 / 384',
      '132 / 549'
    ],
    correct: 0,
    explanation: 'Prebytok zásob (spôsob A) sa účtuje na zvýšenie zásob v prospech ostatných výnosov z hospodárskej činnosti: 132 / 648 (pri materiáli 112 / 648).'
  },
  {
    id: 'q-8-2',
    moduleId: 8,
    type: 'predkontacia',
    question: 'Pri inventarizácii bol zistený prebytok odpisovaného dlhodobého hmotného majetku (zariadenia), ktorý nebol zachytený v účtovníctve. Aká je správna predkontácia?',
    options: [
      '022 / 384 (a postupné rozpúšťanie do výnosov súbežne s odpismi 384 / 648)',
      '022 / 648 (okamžite celý do výnosov)',
      '022 / 413',
      '022 / 082'
    ],
    correct: 0,
    explanation: 'Prebytok odpisovaného DHM/DNM sa účtuje na účet 384 Výnosy budúcich období (02x, 01x / 384) a postupne sa rozpúšťa na 648 zároveň s účtovaním odpisov.'
  },
  {
    id: 'q-8-3',
    moduleId: 8,
    type: 'predkontacia',
    question: 'Ako sa účtuje schodok v pokladnici zistený pri inventarizácii?',
    options: [
      '335 / 211 (predpis pohľadávky hmotne zodpovednému zamestnancovi)',
      '549 / 211 (priamo do manka bez náhrady)',
      '211 / 668',
      '568 / 211'
    ],
    correct: 0,
    explanation: 'Schodok v pokladnici alebo na ceninách (211, 213) sa vždy účtuje ako pohľadávka voči hmotne zodpovednej osobe na 335 / 211 (príp. 213).'
  },
  {
    id: 'q-8-4',
    moduleId: 8,
    type: 'teoria',
    question: 'Pre ktoré položky v cudzej mene NEVZNIKAJÚ k súvahovému dňu 31. 12. kurzové rozdiely?',
    options: [
      'Poskytnuté a prijaté preddavky (314, 324, 475) a pohľadávky voči zamestnancom (335)',
      'Odberateľské faktúry (311) a dodávateľské faktúry (321)',
      'Devízové bankové účty (221) a valutová pokladnica (211)',
      'Poskytnuté dlhodobé úvery v cudzej mene (461)'
    ],
    correct: 0,
    explanation: 'Preddavky (314, 324, 475) a zúčtovanie so zamestnancami (335) sa nepovažujú za peňažné pohľadávky/záväzky, preto sa k 31. 12. nepreceňujú a nevznikajú pri nich kurzové rozdiely.'
  },
  {
    id: 'q-8-5',
    moduleId: 8,
    type: 'predkontacia',
    question: 'Do konca roka prišla faktúra na materiál (účtovaná na MD 111 / D 321), ale samotný materiál je ešte na ceste (nebol prevzatý na sklad). Ako sa k 31. 12. vynuluje účet 111?',
    options: [
      '119 / 111',
      '112 / 111',
      '111 / 326',
      '501 / 111'
    ],
    correct: 0,
    explanation: 'Podľa § 43 ods. 7 PÚ nesmú mať kalkulačné účty 111 a 131 k 31. 12. zostatok. Materiál na ceste sa preúčtuje zápisom 119 / 111 (tovar na ceste 139 / 131).'
  },
  {
    id: 'q-8-6',
    moduleId: 8,
    type: 'vypocet',
    question: 'V príklade na splatnú daň z príjmov je účtovný VH 2 864 €, pripočítateľné položky 208 € a odpočítateľné položky 43 €. Pri sadzbe dane 21 % aká je splatná daň (591 / 341)?',
    options: [
      '636,09 € (základ dane 3 029 € × 21 %)',
      '601,44 € (2 864 € × 21 %)',
      '645,12 €',
      '588,24 €'
    ],
    correct: 0,
    explanation: 'Základ dane = 2 864 + 208 − 43 = 3 029 €. Splatná daň z príjmov (21 %) = 3 029 × 0,21 = 636,09 € (účtuje sa 591 / 341).'
  },
  {
    id: 'q-8-7',
    moduleId: 8,
    type: 'teoria',
    question: 'Kedy vzniká odložený daňový záväzok (592 / 481) a prečo sa odložená daň NEPOČÍTA z účtu 513 (náklady na reprezentáciu)?',
    options: [
      'ODZ vzniká zo zdaniteľných dočasných rozdielov (napr. účtovná ZC > daňová ZC); účet 513 je trvalý rozdiel',
      'ODZ vzniká z odpočítateľných rozdielov; účet 513 sa do základu dane nepočíta nikdy',
      'ODZ vzniká vždy pri strate; 513 sa účtuje na 381',
      'ODP aj ODZ vznikajú aj z trvalých rozdielov ako 513'
    ],
    correct: 0,
    explanation: 'Odložená daň (§ 10 PÚ) vzniká len z dočasných rozdielov (zdaniteľných = ODZ 592/481; odpočítateľných = ODP 481/592). Náklady na reprezentáciu (513) sú trvalým rozdielom.'
  },
  {
    id: 'q-8-8',
    moduleId: 8,
    type: 'teoria',
    question: 'Čo overuje tzv. denníková skúška pri kontrole formálnej správnosti účtovníctva?',
    options: [
      'Rovnosť súčtu denníka so súčtom obratov MD a obratov D hlavnej knihy (Σ denníka = Σ MD = Σ D)',
      'Súlad fyzického stavu hotovosti v pokladnici so zostatkom 211',
      'Rovnosť začiatočného stavu 701 s ročným obratom tržieb',
      'Správnosť výpočtu daňových odpisov v pomocnej knihe'
    ],
    correct: 0,
    explanation: 'Denníková skúška kontroluje časovú (denník) a vecnú (hlavná kniha) evidenciu: celkový súčet súm v denníku sa musí rovnať súčtu obratov MD aj D všetkých účtov hlavnej knihy.'
  },

  // ================= MODUL 9: AGROFARMA, S. R. O. (2026) =================
  {
    id: 'q-9-1',
    moduleId: 9,
    type: 'teoria',
    question: 'Aká sadzba DPH a aký spôsob účtovania zásob sa používajú v komplexnom príklade AGROFARMA, s. r. o. (2026)?',
    options: [
      'DPH 23 % a spôsob A účtovania zásob',
      'DPH 20 % a spôsob B účtovania zásob',
      'DPH 23 % a spôsob B účtovania zásob',
      'Spoločnosť je neplatiteľom DPH a zásoby neúčtuje na sklad'
    ],
    correct: 0,
    explanation: 'V zadaní príkladu AGROFARMA, s. r. o. (2026) sa uplatňuje 23 % sadzba DPH a priebežné účtovanie zásob spôsobom A (111/112, 501/112).'
  },
  {
    id: 'q-9-2',
    moduleId: 9,
    type: 'vypocet',
    question: 'Aký je celkový bilančný súčet Začiatočného účtu súvahového (701) spoločnosti AGROFARMA na začiatku obdobia?',
    options: [
      '150 000 €',
      '142 792 €',
      '180 196 €',
      '125 000 €'
    ],
    correct: 0,
    explanation: 'Aktíva aj pasíva na Začiatočnom účte súvahovom (701) v príklade AGROFARMA dosahujú presne 150 000 €.'
  },
  {
    id: 'q-9-3',
    moduleId: 9,
    type: 'predkontacia',
    question: 'Ako sa v príklade AGROFARMA zaúčtuje dodávateľská faktúra za nákup nového traktora (prípad 3) a jeho zaradenie do používania (prípad 4)?',
    options: [
      'PFA 042 / 321 (základ 24 000 €) a 343 / 321 (DPH 23 %); zaradenie 022 / 042',
      'PFA 022 / 321 vrátane DPH; zaradenie 042 / 022',
      'PFA 111 / 321; zaradenie 112 / 111',
      'PFA 042 / 474 a 343 / 474; zaradenie 022 / 042'
    ],
    correct: 0,
    explanation: 'Nákup nového traktora (prípad 3) sa obstaráva cez účet 042 (24 000 €) a DPH 23 % na 343 / 321 (5 520 €); v prípade 4 sa zaradí do používania zápisom 022 / 042.'
  },
  {
    id: 'q-9-4',
    moduleId: 9,
    type: 'predkontacia',
    question: 'V príklade AGROFARMA vznikol nárok na dotáciu zo štátneho rozpočtu vo výške 50 % z obstarávacej ceny nového traktora (12 000 €). Ktorý zápis zachytáva nárok (prípad 6) a zúčtovanie časti dotácie pri odpise traktora (prípad 21)?',
    options: [
      'Nárok 346 / 384 (12 000 €) a rozpustenie vo výške 50 % odpisu traktora 384 / 648 (1 500 €)',
      'Nárok 346 / 648 ihneď pre celú výšku dotácie na traktor',
      'Nárok 221 / 417 bez účtovania cez účet 384',
      'Nárok 346 / 601'
    ],
    correct: 0,
    explanation: 'Dotácia zo ŠR na odpisovaný DHM sa účtuje na výnosy budúcich období (346 / 384 = 12 000 €) a postupne sa rozpúšťa do výnosov (384 / 648) v pomere k odpisom traktora (50 % z odpisu 3 000 € = 1 500 €).'
  },
  {
    id: 'q-9-5',
    moduleId: 9,
    type: 'vypocet',
    question: 'Aký výsledok hospodárenia vykáže AGROFARMA, s. r. o. na Účte ziskov a strát (710)?',
    options: [
      'Strata 8 854 € (náklady 25 454 € prevyšujú výnosy 16 600 €)',
      'Zisk 8 854 € (výnosy 25 454 €, náklady 16 600 €)',
      'Zisk 16 600 €',
      'Strata 25 454 €'
    ],
    correct: 0,
    explanation: 'Náklady v príklade sú 25 454 €, výnosy 16 600 €, výsledkom je účtovná strata 8 854 €, ktorá sa uzavrie na KÚS zápisom 702 / 710.'
  },
  {
    id: 'q-9-6',
    moduleId: 9,
    type: 'predkontacia',
    question: 'Ktorým zápisom sa na konci obdobia v príklade AGROFARMA preúčtuje strata 8 854 € z Účtu ziskov a strát (710) na Konečný účet súvahový (702)?',
    options: [
      '702 / 710',
      '710 / 702',
      '431 / 710',
      '701 / 710'
    ],
    correct: 0,
    explanation: 'Strata znamená prebytok strany MD (nákladov) nad stranou D (výnosov) na účte 710, ktorý sa vyrovná a uzavrie na KÚS zápisom 702 / 710.'
  },
  {
    id: 'q-9-7',
    moduleId: 9,
    type: 'vypocet',
    question: 'Aká je celková suma účtov na Konečnom účte súvahovom (702) v brutto ocenení a po úprave na netto súvahu v príklade AGROFARMA?',
    options: [
      'KÚS 702 = 180 196 €; Netto súvaha = 142 792 €',
      'KÚS 702 = 150 000 €; Netto súvaha = 150 000 €',
      'KÚS 702 = 142 792 €; Netto súvaha = 180 196 €',
      'KÚS 702 = 180 196 €; Netto súvaha = 180 196 €'
    ],
    correct: 0,
    explanation: 'Na Konečnom účte súvahovom (702) sú oprávky 082 a opravná položka 391 na strane D (súčet 180 196 €). V súvahe v netto ocenení znižujú aktíva na 142 792 €.'
  },
  {
    id: 'q-9-8',
    moduleId: 9,
    type: 'predkontacia',
    question: 'Pri prenose hrubých miezd a odvodov zamestnávateľa za zamestnancov v AGROFARMA sa zdravotné a sociálne poistenie hradené zamestnávateľom účtuje na akú predkontáciu?',
    options: [
      '524 / 336',
      '521 / 331',
      '331 / 336',
      '524 / 342'
    ],
    correct: 0,
    explanation: 'Zákonné sociálne poistenie platené zamestnávateľom sa účtuje ako náklad na 524 / 336 (odvody zrazené zamestnancovi znižujú záväzok 331 / 336).'
  },
  {
    id: 'q-9-9',
    moduleId: 9,
    type: 'teoria',
    question: 'Ako ovplyvní vytvorená opravná položka k pohľadávkam (účet 391) a oprávky k dlhodobému majetku (účet 082) konečnú súvahu AGROFARMA v netto ocenení?',
    options: [
      'Odpočítavajú sa od brutto aktív (171 342 € po presune straty 8 854 € do vlastného imania) v stĺpci Korekcia (24 550 + 4 000 = 28 550 €), čím vzniknú netto aktíva 142 792 €',
      'Pripisujú sa na stranu Pasív medzi vlastné zdroje',
      'Ostávajú v netto súvahe na strane Pasív ako dlhodobé záväzky',
      'Úplne sa vynulujú oproti základnému imaniu 411'
    ],
    correct: 0,
    explanation: 'KÚS 702 má obrat 180 196 €. Po presune účtovnej straty 8 854 € do vlastného imania na stranu Pasív (brutto aktíva = 171 342 €) sa v stĺpci Korekcia odpočítajú oprávky 082 (24 550 €) a OP 391 (4 000 €), výsledkom je netto súvaha 142 792 €.'
  }
];
