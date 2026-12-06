window.FU_DATA = window.FU_DATA || {};
window.FU_DATA.modules = window.FU_DATA.modules || [];

window.FU_DATA.modules.push(
  {
    id: 5,
    shortTitle: 'Finančný prenájom',
    title: '5. Finančný prenájom (lízing)',
    subtitle: '§ 30a ods. 1 Postupov účtovania, § 2 ZDP • Účtovanie u prenajímateľa (374) a nájomcu (474)',
    objectives: [
      'Rozpoznať podmienky dlhodobého majetku v ÚT 0 aj bez vlastníckeho práva a podmienky finančného prenájmu podľa PÚ a ZDP.',
      'Rozlíšiť istinu, dohodnuté platby, kúpnu cenu a nerealizované finančné výnosy/náklady.',
      'Presne účtovať finančný prenájom u prenajímateľa (374, 662) aj u nájomcu (042, 022, 474, 562, 551/08x).',
      'Ovládať účtovný postup pri predčasnom ukončení finančného prenájmu u oboch strán.'
    ],
    sections: [
      {
        title: 'Dlhodobý majetok a definícia finančného prenájmu',
        type: 'cards',
        items: [
          {
            heading: 'Dlhodobý majetok (DM) – kedy účtujeme v ÚT 0 bez vlastníckeho práva',
            points: [
              'DM: doba použiteľnosti > 1 rok (účel obstarania), dohodnutá doba splatnosti > 1 rok (pohľadávky), alebo iné vyrovnanie > 1 rok (napr. zmenkou). Členenie: DNM, DHM, DFM, dlhodobé pohľadávky.',
              'ÚJ nemá vlastnícke právo, ale účtuje v ÚT 0 pri: 1. hnuteľnom DM s výhradou vlastníctva do zaplatenia (ak ho užíva), 2. nehnuteľnosti do vkladu do katastra (ak ju užíva), 3. technickom zhodnotení prenajatého DHM odpisovanom nájomcom, 4. technickej rekultivácii na cudzích pozemkoch, 5. DHM obstaranom formou finančného prenájmu.'
            ]
          },
          {
            heading: 'Finančný prenájom: PÚ § 30a ods. 1 vs. ZDP § 2',
            points: [
              'Ekonomická podstata: oddelenie právneho vlastníctva (prenajímateľ) a ekonomického vlastníctva (nájomca).',
              'PÚ § 30a ods. 1: obstaranie DHM na základe nájomnej zmluvy s dojednaným právom kúpy prenajatej veci za dohodnuté platby počas dohodnutej doby nájmu.',
              'ZDP § 2: vlastnícke právo má prejsť bez zbytočného odkladu po skončení nájmu na nájomcu a doba trvania nájmu je najmenej 60 % doby odpisovania podľa § 26 ods. 1 (pri odpisovej skupine 5 a 6 aj pre pozemky min. 60 % doby odpisovania).'
            ]
          }
        ]
      },
      {
        title: 'Základné pojmy finančného prenájmu',
        type: 'comparison',
        headers: ['Pojem', 'Definícia podľa právnej úpravy'],
        rows: [
          ['Dohodnuté platby', 'Jednotlivé platby uhrádzané nájomcom prenajímateľovi počas dohodnutej doby finančného prenájmu (súčasťou je aj kúpna cena na konci nájmu).'],
          ['Istina u prenajímateľa', 'Celková suma pohľadávky = celková suma dohodnutých platieb znížená o nerealizované finančné výnosy.'],
          ['Istina u nájomcu', 'Celková suma dohodnutých platieb znížená o nerealizované finančné náklady (nájomné). Suma istiny u nájomcu sa ROVNÁ sume istiny u prenajímateľa!'],
          ['Nerealizované finančné výnosy / náklady', 'Budúce finančné výnosy prenajímateľa (= budúce finančné náklady nájomcu), vypočítané napr. metódou efektívnej úrokovej miery alebo prírastkovej výpožičkovej úrokovej miery.'],
          ['Vlastnosť rovnomerných splátok', 'Hoci jednotlivé mesačné/štvrťročné splátky sú rovnomerné, výška úrokov postupne klesá a splátka istiny narastá.']
        ]
      },
      {
        title: 'Porovnanie účtovania: Prenajímateľ vs. Nájomca',
        type: 'comparison',
        headers: ['Okamih účtovania', 'Prenajímateľ (lízingová spoločnosť)', 'Nájomca (užívateľ)'],
        rows: [
          ['Deň odovzdania / prijatia majetku', 'MD 374 / D 6xx (istina + poplatok) a D 343 (DPH); vyradenie majetku 541 / majetok', 'MD 042 / D 474 (istina + poplatok za zmluvu), MD 343 / D 474 (DPH); zaradenie 022 / 042'],
          ['Odpisovanie majetku', 'Neodpisuje (majetok vyradil pri odovzdaní)', 'Odpisuje nájomca podľa § 20 PÚ: 551 / 08x'],
          ['Deň splatnosti dohodnutých platieb', 'Splatný finančný výnos: 374 / 662; inkaso splátky: 221 / 374', 'Splatný finančný náklad: 562 / 474; úhrada splátky: 474 / 221'],
          ['Ku dňu, ku ktorému sa zostavuje ÚZ', 'Finančný výnos od poslednej splatnosti do dňa ÚZ: 374 / 662', 'Finančný náklad od poslednej splatnosti do dňa ÚZ: 562 / 474']
        ]
      },
      {
        title: 'Predčasné ukončenie finančného prenájmu (Slajdy 28–31)',
        type: 'cards',
        items: [
          {
            heading: 'Dôvody a postup u nájomcu',
            points: [
              'Dôvody: predčasné odkúpenie, prevod zmluvy, odovzdanie predmetu pri platobnej neschopnosti, konkurz/reštrukturalizácia. Neželané ukončenie (bez zavinenia): totálna škoda alebo krádež.',
              '1. Zostatková cena majetku: 551 / ÚS 08 (Oprávky k DHM).',
              '2. Vyradenie majetku: ÚS 08 / príslušný účet majetku (02x).',
              '3. Finančné vysporiadanie záväzku: 474 (do výšky zostatku záväzku) a príp. 548 / 325; nárok na plnenie: 474 príp. 315 / 648.'
            ]
          },
          {
            heading: 'Postup u prenajímateľa',
            points: [
              '1. Prijatie odobratého majetku v ocenení podľa zmluvy (obvykle vo výške nesplatenej istiny): príslušný účet majetku / 325.',
              '2a. Ak majetok odobral nájomcovi – započítanie s pohľadávkou z nájmu: 325 / 374.',
              '2b. Finančné vysporiadanie pohľadávky: 315 / 374 (do výšky zostatku pohľadávky) a prípadný rozdiel v prospech 648.'
            ]
          }
        ]
      },
      {
        title: 'Predkontácie finančného prenájmu z cvičného príkladu',
        type: 'journal',
        rows: [
          { doc: 'PFA', text: 'Prenajímateľ: obstaranie predmetu lízingu (10 000 + DPH 23 %)', md: '042 / 343', d: '321' },
          { doc: 'IÚD', text: 'Prenajímateľ: odovzdanie predmetu (istina 10 500 + DPH 2 415)', md: '374', d: '641 / 343' },
          { doc: 'IÚD', text: 'Prenajímateľ: vyradenie prenajatého majetku v OC', md: '541', d: '022' },
          { doc: 'IÚD', text: 'Nájomca: prijatie predmetu (istina + poplatok) a DPH 23 %', md: '042 / 343', d: '474' },
          { doc: 'PZÚ', text: 'Nájomca: zaradenie stroja (istina + poplatok + preprava + montáž)', md: '022', d: '042' },
          { doc: 'IÚD', text: 'Nájomca: predpis úrokov zo splátkového kalendára / ku dňu ÚZ', md: '562', d: '474' }
        ]
      }
    ],
    exercises: [
      {
        id: 'm5-ex1',
        title: 'Príklad A: Finančný prenájom u prenajímateľa (PDF Obstaranie a prenajímateľ)',
        description: 'Prenajímateľ (platiteľ DPH 23 %) kúpil stroj za 10 000 € + DPH, v hotovosti zaplatil prepravu 500 € + DPH a prevzal ho na 022 (10 500 €). Následne uzavrel lízingovú zmluvu: istina 10 500 € + DPH 2 415 €, poplatok za uzatvorenie zmluvy 100 € + DPH 23 €.',
        rows: [
          { id: 'r1', doc: 'PFA', text: '1a. Obstaranie majetku určeného na lízing – cena bez DPH', amount: '10000', md: '042', d: '321', hint: 'Cena majetku bez DPH na 042 / 321.' },
          { id: 'r2', doc: 'PFA', text: '1b. DPH 23 % z nákupu majetku', amount: '2300', md: '343', d: '321', hint: '10 000 × 23 % = 2 300 €.' },
          { id: 'r3', doc: 'VPD', text: '2a. V hotovosti uhradená preprava majetku – cena bez DPH', amount: '500', md: '042', d: '211', hint: 'Súvisiace náklady obstarania idú do OC na 042.' },
          { id: 'r4', doc: 'VPD', text: '2b. DPH 23 % z prepravy v hotovosti', amount: '115', md: '343', d: '211', hint: '500 × 23 % = 115 €.' },
          { id: 'r5', doc: 'PZÚ', text: '3. Prevzatie obstarávaného majetku do používania (10 000 + 500)', amount: '10500', md: '022', d: '042', hint: 'OC majetku = 10 500 €.' },
          { id: 'r6', doc: 'IÚD', text: 'Zmluva 1a: Zaúčtovanie pohľadávky z nájmu vo výške istiny', amount: '10500', md: '374', d: '641', hint: 'V deň odovzdania: MD 374 / D príslušný účet výnosov (641).' },
          { id: 'r7', doc: 'IÚD', text: 'Zmluva 1b: DPH 23 % z istiny', amount: '2415', md: '374', d: '343', hint: '10 500 × 23 % = 2 415 € (374 / 343).' },
          { id: 'r8', doc: 'IÚD', text: 'Zmluva 1c: Poplatok za uzatvorenie lízingovej zmluvy', amount: '100', md: '374', d: '648', hint: 'Výnos z poplatku za zmluvu: 374 / 648 (príp. 602).' },
          { id: 'r9', doc: 'IÚD', text: 'Zmluva 1d: DPH 23 % z poplatku', amount: '23', md: '374', d: '343', hint: '100 × 23 % = 23 €.' },
          { id: 'r10', doc: 'IÚD', text: 'Zmluva 1e: Vyradenie predmetu lízingu z majetku prenajímateľa', amount: '10500', md: '541', d: '022', hint: 'Odovzdanie majetku nájomcovi = vyradenie u prenajímateľa 541 / 022.' }
        ]
      },
      {
        id: 'm5-ex2',
        title: 'Príklad B: Finančný prenájom u nájomcu (PDF Nájomca)',
        description: 'Nájomca obstaral stroj formou finančného prenájmu: istina 10 500 € (+ DPH 2 415 €), poplatok za zmluvu 100 € (+ DPH 23 €). Preprava stroja vo vlastnej réžii 20 €, faktúra za montáž stroja 100 € (+ DPH 23 €). Zaradenie stroja = 10 720 €.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: '1a. Obstaranie stroja formou finančného prenájmu – istina', amount: '10500', md: '042', d: '474', hint: 'Istina vrátane prvej zvýšenej splátky na 042 / 474.' },
          { id: 'r2', doc: 'IÚD', text: '1b. DPH 23 % z istiny', amount: '2415', md: '343', d: '474', hint: 'DPH k istine: 343 / 474 = 2 415 €.' },
          { id: 'r3', doc: 'IÚD', text: '1c. Poplatok za uzatvorenie lízingovej zmluvy (súčasť OC)', amount: '100', md: '042', d: '474', hint: 'Poplatok za uzatvorenie zmluvy vstupuje do OC stroja na 042 / 474.' },
          { id: 'r4', doc: 'IÚD', text: '1d. DPH 23 % z poplatku', amount: '23', md: '343', d: '474', hint: '343 / 474 = 23 €.' },
          { id: 'r5', doc: 'IÚD', text: '2. Preprava stroja uskutočnená vo vlastnej réžii', amount: '20', md: '042', d: '622', hint: 'Vnútroorganizačná preprava sa aktivuje: 042 / 622 = 20 €.' },
          { id: 'r6', doc: 'PFA', text: '3a. Faktúra za inštaláciu a montáž stroja – cena bez DPH', amount: '100', md: '042', d: '321', hint: 'Montáž patrí do OC na 042 / 321.' },
          { id: 'r7', doc: 'PFA', text: '3b. DPH 23 % z montáže', amount: '23', md: '343', d: '321', hint: '100 × 23 % = 23 € (343 / 321).' },
          { id: 'r8', doc: 'PZÚ', text: '4. Zaradenie stroja do používania (10 500 + 100 + 20 + 100)', amount: '10720', md: '022', d: '042', hint: 'Súčet všetkých zložiek OC na účte 042 = 10 720 €.' }
        ]
      }
    ]
  },
  {
    id: 6,
    shortTitle: 'Moderné platobné prostriedky',
    title: '6. Moderné platobné prostriedky',
    subtitle: 'Platobné karty, PayPal, Faktoring a Cash pooling (v skupine vs. v sieti)',
    objectives: [
      'Rozlíšiť účtovanie debetnej platobnej karty (221, 335) od kreditnej platobnej karty (úver 231, 261) a tržieb platených kartou (315).',
      'Ovládať účtovanie internetového platobného systému PayPal pri nákupe aj predaji (účet 315 – nie je bankový účet).',
      'Pochopiť princíp faktoringu (80–90 % vopred, úrok a poplatok, storno pri nezinkasovaní) a účtovanie postúpenia pohľadávky (315/646, 546/311).',
      'Porovnať cash pooling v skupine (351 / 361) a v sieti (315 / 325) z pohľadu účastníka aj správcu.'
    ],
    sections: [
      {
        title: 'Tradičné vs. moderné platobné prostriedky a bankové karty',
        type: 'cards',
        items: [
          {
            heading: 'Platobné karty: Debetná vs. Kreditná',
            points: [
              'Tradičné platobné prostriedky: hotovosť, prevod z BÚ na BÚ, započítanie pohľadávok a záväzkov.',
              'Moderné platobné prostriedky: platobné bankové úvery (karty), PayPal, faktoring (forfaiting), cash pooling.',
              'Debetná karta: slúži na platby a výbery priamo z bežného účtu (221). Výpis z BÚ pri platbe zamestnancom = 335 / 221, následné vyúčtovanie dokladu = 518 a 343 / 335.',
              'Kreditná karta: predstavuje formu úveru (231). Pri nákupe sa čerpá úver (501 a 343 / 231), splátka úveru pri osobitnom účtovaní výpisu z BÚ a úverového účtu ide cez 261 (231 / 261 a 261 / 221).'
            ]
          },
          {
            heading: 'PayPal a Faktoring',
            points: [
              'PayPal: najznámejší internetový platobný systém viazaný na kartu a e-mail. NIE JE bankovým účtom! Zostatok predstavuje pohľadávku voči PayPal na účte 315 – Ostatné pohľadávky.',
              'Faktoring: financovanie krátkodobých pohľadávok pred lehotou splatnosti ich postúpením faktorovi (v MH). Faktor vyplatí spravidla 80 % až 90 % hodnoty pohľadávky a účtuje si úrok a poplatok.',
              'Ak faktor zinkasuje od dlžníka, doplatí klientovi zvyšok znížený o úrok a poplatok. Ak nezinkasuje, stornuje faktoring a zinkasuje od klienta uhradenú časť zvýšenú o poplatok a úrok.'
            ]
          }
        ]
      },
      {
        title: 'Cash pooling – podstata a členenie (Slajdy 12–17)',
        type: 'comparison',
        headers: ['Hľadisko', 'Variant 1', 'Variant 2'],
        rows: [
          ['Forma zoskupenia zostatkov', 'Reálne (skutočný presun prostriedkov medzi bankovými účtami)', 'Fiktívne (viaceré BÚ sa posudzujú ako jeden účet bez fyzického presunu)'],
          ['Vzťah zúčastnených subjektov', 'V skupine (materský podnik M a dcérske podniky D – prepojené ÚJ: účty 351 / 361)', 'V sieti (nezávislé podniky v združení/sieti – nie sú prepojené: účty 315 / 325)'],
          ['Územné hľadisko', 'Tuzemský (všetky ÚJ majú sídlo v tuzemsku)', 'Medzinárodný (niektoré ÚJ majú sídlo v zahraničí)']
        ]
      },
      {
        title: 'Cash pooling: Účtovanie v skupine vs. v sieti (všetkých 8 operácií zo slajdov 14–17)',
        type: 'comparison',
        headers: ['Operácia', 'Účastník v skupine (D)', 'Správca v skupine (M)', 'Účastník v sieti (U)', 'Správca v sieti'],
        rows: [
          ['1. Prevod prostriedkov na účet správcu / inkaso správcom', '351 / 221', '221 / 361', '315 / 221', '221 / 325'],
          ['2. Správca uhradil prijaté faktúry účastníka', '321 / 351', '361 / 221', '321 / 315', '325 / 221'],
          ['3. Správca uhradil mzdy zamestnancom účastníka', '331 / 351', '361 / 221', '331 / 315', '325 / 221'],
          ['4. Správca uhradil sociálne a zdravotné poistenie', '336 / 351', '361 / 221', '336 / 315', '325 / 221'],
          ['5. Správca inkasoval vystavené faktúry účastníka', '351 / 311', '221 / 361', '315 / 311', '221 / 325'],
          ['6. Správca inkasoval nadmerný odpočet DPH účastníka', '351 / 343', '221 / 361', '315 / 343', '221 / 325'],
          ['7. Prijatý úrok (pomerná časť pripadajúca účastníkovi)', '351 / 662', '221 / 361', '315 / 662', '221 / 325'],
          ['8. Prevod späť na účet účastníka / inkaso od správcu', '221 / 351', '361 / 221', '221 / 315', '325 / 221']
        ]
      },
      {
        title: 'Tabuľka predkontácií: Karty, PayPal a Faktoring (Slajdy 4–11)',
        type: 'journal',
        rows: [
          { doc: 'VBÚ', text: 'Debetná karta: platba zamestnancom z BÚ (do vyúčtovania)', md: '335', d: '221' },
          { doc: 'IÚD', text: 'Debetná karta: vyúčtovanie nákupu služieb + DPH', md: '518 / 343', d: '335' },
          { doc: 'IÚD', text: 'Kreditná karta: vyúčtovanie úhrady nákupu PHM + DPH', md: '501 / 343', d: '231' },
          { doc: 'VBÚ', text: 'Kreditná karta: splátka úveru (výpis z úveru / výpis z BÚ)', md: '231 -> 261', d: '261 -> 221' },
          { doc: 'IÚD', text: 'Tržba inkasovaná platobnou kartou (cena + DPH) -> príjem na BÚ', md: '315 -> 221', d: '604, 343 -> 315' },
          { doc: 'VBÚ', text: 'PayPal nákup: registračný depozit (vrátený depozit 221 / 315)', md: '315', d: '221' },
          { doc: 'VBÚ', text: 'PayPal nákup: preddavok na nákup kanc. techniky -> FA + DPH', md: '314 -> 501, 343', d: '221 -> 314' },
          { doc: 'IÚD', text: 'PayPal predaj: prijatý preddavok -> FA (604, 343) -> poplatok PayPal', md: '315 -> 324 -> 518', d: '324 -> 604,343 -> 315' },
          { doc: 'IÚD', text: 'Faktoring: postúpenie pohľadávky voči odberateľovi a jej vyradenie', md: '315 / 546', d: '646 / 311' },
          { doc: 'VBÚ', text: 'Faktoring: inkaso za postúpenú pohľadávku na BÚ', md: '221', d: '315' }
        ]
      }
    ],
    exercises: [
      {
        id: 'm6-ex1',
        title: 'Príklad A: Platobné karty – debetná, kreditná a tržby kartou (Slajdy 4–6)',
        description: 'Precvičte si predkontácie pre všetky tri schémy platobných kariet z prednášky (sadzba DPH 23 % pri nákupe služby za 100 € a PHM za 200 €, tržba za tovar kartou 1 000 € + DPH).',
        rows: [
          { id: 'r1', doc: 'VBÚ', text: 'Debetná karta: výpis z BÚ – platba zamestnancom (100 + 23 DPH)', amount: '123', md: '335', d: '221', hint: 'Platba zamestnanca debetnou kartou sa najprv zaúčtuje ako pohľadávka voči zamestnancovi 335 / 221.' },
          { id: 'r2', doc: 'IÚD', text: 'Debetná karta: vyúčtovanie nákupu služby bez DPH', amount: '100', md: '518', d: '335', hint: 'Služby na 518 / 335.' },
          { id: 'r3', doc: 'IÚD', text: 'Debetná karta: vyúčtovanie DPH 23 %', amount: '23', md: '343', d: '335', hint: 'DPH na vstupe: 343 / 335.' },
          { id: 'r4', doc: 'IÚD', text: 'Kreditná karta: nákup PHM bez DPH (čerpanie úveru)', amount: '200', md: '501', d: '231', hint: 'Kreditná karta je krátkodobý bankový úver (231): 501 / 231.' },
          { id: 'r5', doc: 'VBÚ', text: 'Kreditná karta: výpis z BÚ – prevod splátky úveru (246 € s DPH)', amount: '246', md: '261', d: '221', hint: 'Pri osobitnom účtovaní dvoch výpisov ide úhrada z BÚ na 261 / 221.' },
          { id: 'r6', doc: 'VÚÚ', text: 'Kreditná karta: výpis z úverového účtu – splátka úveru', amount: '246', md: '231', d: '261', hint: 'Zníženie úveru na 231 / 261.' },
          { id: 'r7', doc: 'IÚD', text: 'Tržba platená kartou: tržba za tovar bez DPH', amount: '1000', md: '315', d: '604', hint: 'Pohľadávka voči kartovej spoločnosti na 315 / 604.' },
          { id: 'r8', doc: 'VBÚ', text: 'Tržba platená kartou: prijatá platba na BÚ (1 000 + 230 DPH)', amount: '1230', md: '221', d: '315', hint: 'Inkaso tržby s DPH na bankový účet: 221 / 315.' }
        ]
      },
      {
        id: 'm6-ex2',
        title: 'Príklad B: Predaj cez PayPal a postúpenie pohľadávky (Slajdy 9 a 11)',
        description: 'ÚJ predala kancelársku techniku cez PayPal (preddavok 1 230 € s DPH, cena 1 000 € + 230 € DPH, poplatok PayPal 30 €, obstarávacia cena tovaru na sklade 700 €). Následne postúpila inú pohľadávku faktorovi za 4 000 € (MH pohľadávky 4 500 €).',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'PayPal 1: Prijatý preddavok na predaj kanc. techniky', amount: '1230', md: '315', d: '324', hint: 'Prijatie prostriedkov na PayPal účet = pohľadávka 315 voči prijatému preddavku 324.' },
          { id: 'r2', doc: 'VFA', text: 'PayPal 2a: Faktúra za kanc. techniku bez DPH (zúčtovanie preddavku)', amount: '1000', md: '324', d: '604', hint: 'Zúčtovanie preddavku do tržieb za tovar: 324 / 604.' },
          { id: 'r3', doc: 'VFA', text: 'PayPal 2b: DPH 23 %', amount: '230', md: '324', d: '343', hint: 'DPH 230 € na 324 / 343.' },
          { id: 'r4', doc: 'IÚD', text: 'PayPal 3: Poplatok strhnutý systémom PayPal', amount: '30', md: '518', d: '315', hint: 'Poplatok PayPal znižuje pohľadávku na účte 315 (518 / 315).' },
          { id: 'r5', doc: 'VBÚ', text: 'PayPal 4: Prevod zostávajúcich prostriedkov z PayPal na BÚ (1 230 − 30)', amount: '1200', md: '221', d: '315', hint: 'Inkaso čistej sumy 1 200 € na bankový účet.' },
          { id: 'r6', doc: 'VÝD', text: 'PayPal 5: Vyskladnenie predaného tovaru v OC', amount: '700', md: '504', d: '132', hint: 'Úbytok tovaru zo skladu: 504 / 132.' },
          { id: 'r7', doc: 'IÚD', text: 'Faktoring 1: Postúpenie pohľadávky faktorovi (dohodnutá cena 4 000 €)', amount: '4000', md: '315', d: '646', hint: 'Pohľadávka voči faktorovi na 315 oproti výnosom z odpísaných pohľadávok 646.' },
          { id: 'r8', doc: 'IÚD', text: 'Faktoring 2: Vyradenie postúpenej pohľadávky v menovitej hodnote', amount: '4500', md: '546', d: '311', hint: 'Vyradenie pohľadávky voči odberateľovi: 546 / 311.' },
          { id: 'r9', doc: 'VBÚ', text: 'Faktoring 3: Inkaso od faktora na BÚ', amount: '4000', md: '221', d: '315', hint: 'Prijatie platby od faktora 221 / 315.' }
        ]
      },
      {
        id: 'm6-ex3',
        title: 'Príklad C: Cash pooling v skupine vs. v sieti (Slajdy 14–17)',
        description: 'Účastník poslal správcovi 10 000 €, správca uhradil dodávateľskú faktúru účastníka 3 000 € a inkasoval vystavenú faktúru účastníka 5 000 €. Doplňte predkontácie v skupine (D a M) aj v sieti (U a správca).',
        rows: [
          { id: 'r1', doc: 'VBÚ', text: 'Skupina – účastník D: Prevod na účet materského podniku M', amount: '10000', md: '351', d: '221', hint: 'Účastník v skupine účtuje pohľadávku na 351 (prepojené ÚJ).' },
          { id: 'r2', doc: 'VBÚ', text: 'Skupina – správca M: Inkaso z účtu dcérskeho podniku D', amount: '10000', md: '221', d: '361', hint: 'Správca v skupine účtuje záväzok voči dcérskej ÚJ na 361.' },
          { id: 'r3', doc: 'IÚD', text: 'Skupina – účastník D: Materský podnik uhradil prijatú faktúru D', amount: '3000', md: '321', d: '351', hint: 'Zníženie záväzku voči dodávateľovi (321) a pohľadávky voči M (351).' },
          { id: 'r4', doc: 'VBÚ', text: 'Skupina – správca M: Úhrada prijatej faktúry za podnik D', amount: '3000', md: '361', d: '221', hint: 'Zníženie záväzku správcu voči D (361 / 221).' },
          { id: 'r5', doc: 'VBÚ', text: 'Sieť – účastník U: Prevod prostriedkov na účet správcu', amount: '10000', md: '315', d: '221', hint: 'V sieti (nezávislé podniky) používa účastník účet 315.' },
          { id: 'r6', doc: 'VBÚ', text: 'Sieť – správca: Inkaso z účtu podniku U', amount: '10000', md: '221', d: '325', hint: 'V sieti používa správca účet 325 – Ostatné záväzky.' },
          { id: 'r7', doc: 'IÚD', text: 'Sieť – účastník U: Správca inkasoval vystavenú faktúru podniku U', amount: '5000', md: '315', d: '311', hint: 'Zvyšuje sa pohľadávka voči správcovi (315) a zaniká pohľadávka voči odberateľovi (311).' },
          { id: 'r8', doc: 'VBÚ', text: 'Sieť – správca: Inkaso vystavenej faktúry podniku U', amount: '5000', md: '221', d: '325', hint: 'Na BÚ správcu pribudli peniaze a zvýšil sa jeho záväzok na 325.' }
        ]
      }
    ]
  },
  {
    id: 7,
    shortTitle: 'Poľnohospodárstvo a družstvo',
    title: '7. Poľnohospodárska produkcia a družstvo',
    subtitle: '§ 221–§ 260 ObZ • Vznik a fondy družstva, rastlinná a živočíšna výroba, pozemky',
    objectives: [
      'Ovládať právne a účtovné základy družstva (min. počet členov, ZI min. 1 250 €, nedeliteľný fond 418/422, orgány malého družstva).',
      'Rozlíšiť návratné (231, 461, 249) a nenávratné (subvencia, dotácia 346/347) zdroje financovania družstva.',
      'Presne zatriediť majetok v rastlinnej výrobe (ÚT 1 / 123 vs. 025), živočíšnej výrobe (124 vs. 026) a pozemky (031, 069, 133).',
      'Vyriešiť príklady poľnohospodárskej výroby, chovu zvierat a dotácií.'
    ],
    sections: [
      {
        title: 'Družstvo (§ 221 – § 260 Obchodného zákonníka č. 513/1991 Zb.)',
        type: 'cards',
        items: [
          {
            heading: 'Založenie, základné imanie a nedeliteľný fond',
            points: [
              'Spoločenstvo neuzavretého počtu osôb; členovia: min. 5 fyzických osôb alebo min. 2 právnické osoby. Za záväzky zodpovedá celým svojím majetkom.',
              'Typy družstiev: jednotné roľnícke, výrobné, spotrebné, ľudové, bytové.',
              'Základné imanie (411): súhrn členských vkladov (peňažné aj nepeňažné). Zapisované ZI musí byť min. 1 250 €; pred zápisom do OR musí byť splatená aspoň polovica.',
              'Vznik družstva = dňom zápisu do OR; Zánik družstva = výmazom z OR.',
              'Nedeliteľný fond (418, 422): pri vzniku min. 10 % zapisovaného ZI; dopĺňa sa najmenej o 10 % ročného čistého zisku až do polovice zapisovaného ZI. O jeho použití rozhoduje predstavenstvo.'
            ]
          },
          {
            heading: 'Orgány družstva, zisk a financovanie',
            points: [
              'Štandardné orgány: Členská schôdza (najvyšší orgán), Predstavenstvo (štatutárny orgán), Kontrolná komisia (kontrolný orgán).',
              'Malé družstvo (do 50 členov): Členská schôdza vykonáva aj pôsobnosť Predstavenstva a Kontrolnej komisie; štatutárnym orgánom je Predseda.',
              'Rozdelenie zisku: schvaľuje členská schôdza v pomere splateného vkladu člena k splateným vkladom všetkých členov (ak trvalo členstvo len časť roka, pomerne sa kráti).',
              'Financovanie: návratné zdroje (úvery 231, 461; finančné výpomoci 249) a nenávratné zdroje (subvencia, dotácia zo ŠR/EÚ 346 a ostatné dotácie 347).'
            ]
          }
        ]
      },
      {
        title: 'Členenie majetku v poľnohospodárskej činnosti (Slajdy 22–26)',
        type: 'comparison',
        headers: ['Oblasť', 'Krátkodobý majetok (ÚT 1 – Zásoby)', 'Dlhodobý majetok (ÚT 0)'],
        rows: [
          ['Rastlinná výroba', 'ÚT 1 (121 NV, 122 polotovary, 123 Výrobky – osivá, sadenice, dopestovaná úroda)', '025 – Pestovateľské celky trvalých porastov (doba plodnosti dlhšia ako 3 roky: ovocné sady, vinice, chmelnice)'],
          ['Živočíšna výroba', '124 – Zvieratá (mladé chovné zvieratá, zvieratá vo výkrme, ryby, kožušinové zvieratá, včelstvá, kŕdle sliepok, kačíc, moriek, perličiek, husí, psy)', '026 – Základné stádo a ťažné zvieratá (zvieratá po dosiahnutí zrelosti – spôsobilosť reprodukcie: kone, dobytok)'],
          ['Pozemky', '133 – Nehnuteľnosti na predaj (zásoby)', '031 – Pozemky (DHM) alebo 069 – Ostatný DFM (pozemky na dlhodobé uloženie voľných PP)']
        ]
      },
      {
        title: 'Typické predkontácie v poľnohospodárskej produkcii',
        type: 'journal',
        rows: [
          { doc: 'PFA', text: 'Nákup zvierat základného stáda (resp. sadeníc na sad)', md: '042', d: '321' },
          { doc: 'IÚD', text: 'Preprava zvierat alebo materiálu vlastným automobilom', md: '042 (111)', d: '622' },
          { doc: 'IÚD', text: 'Zaradenie dospelých zvierat do základného stáda / sadu do majetku', md: '026 (025)', d: '042' },
          { doc: 'IÚD', text: 'Narodenie teliatok / prírastok hmotnosti zvierat vo vlastných nákladoch', md: '124', d: '614' },
          { doc: 'IÚD', text: 'Preradenie teliatok zo zásob do základného stáda (dospelosť)', md: '614 / 026', d: '124 / 624' },
          { doc: 'IÚD', text: 'Zavinený úhyn kravy: doúčtovanie ZC a vyradenie', md: '549 / 086', d: '086 / 026' },
          { doc: 'IÚD', text: 'Zber úrody (výrobky) / predaj a vyskladnenie v vlastných nákladoch', md: '123 / 613', d: '613 / 123' }
        ]
      }
    ],
    exercises: [
      {
        id: 'm7-ex1',
        title: 'Príklad A: Poľnohospodárske družstvo DOBYTOK (PDF Príklad č. 6)',
        description: 'Kúpa stáda: 10 kráv × 500 € = 5 000 € a 2 plemenné býky × 800 € = 1 600 €. Veterinárna prehliadka 240 €, vlastná preprava 120 € (rozpočítanie vedľajších nákladov 360 € na 12 ks = 30 €/ks => krava 530 €, býk 830 €). Ročný odpis celého stáda = 636 € (53 €/ks, takže ZC 1 kravy po 1. roku = 477 €).',
        rows: [
          { id: 'r1', doc: 'PFA', text: '1. Kúpa stáda (10 kráv × 500 + 2 býky × 800)', amount: '6600', md: '042', d: '321', hint: '5 000 + 1 600 = 6 600 € na obstaranie DHM 042 / 321.' },
          { id: 'r2', doc: 'VPD', text: '2. Veterinárna prehliadka pri obstaraní stáda', amount: '240', md: '042', d: '211', hint: 'Náklady súvisiace s obstaraním v hotovosti: 042 / 211.' },
          { id: 'r3', doc: 'IÚD', text: '3. Preprava dobytka vlastným automobilom', amount: '120', md: '042', d: '622', hint: 'Vnútropodniková preprava: 042 / 622.' },
          { id: 'r4', doc: 'IÚD', text: '4a. Zaradenie 10 kráv do majetku (10 × 530 €)', amount: '5300', md: '026', d: '042', hint: '5 000 + (10 × 30 € vedľajších nákladov) = 5 300 € na 026 / 042.' },
          { id: 'r5', doc: 'IÚD', text: '4b. Zaradenie 2 plemenných býkov do majetku (2 × 830 €)', amount: '1660', md: '026', d: '042', hint: '1 600 + (2 × 30 € vedľajších nákladov) = 1 660 € na 026 / 042.' },
          { id: 'r6', doc: 'IÚD', text: '5. Zaúčtovanie ročného odpisu stáda', amount: '636', md: '551', d: '086', hint: 'Ročné odpisy základného stáda: 551 / 086 (príp. 08x).' },
          { id: 'r7', doc: 'IÚD', text: '6a. Zavinený úhyn kravy – doúčtovanie zostatkovej ceny', amount: '477', md: '549', d: '086', hint: 'Zavinený úhyn ide na 549 – Manká a škody (549 / 086 = 477 €).' },
          { id: 'r8', doc: 'IÚD', text: '6b. Zavinený úhyn kravy – vyradenie z majetku v OC', amount: '530', md: '086', d: '026', hint: 'Oprávky 53 + doúčtovaná ZC 477 = 530 € na 086 / 026.' },
          { id: 'r9', doc: 'VFA', text: '7. Predaj jednej kravy (fakturovaná cena)', amount: '700', md: '311', d: '641', hint: 'Výnos z predaja DHM: 311 / 641.' },
          { id: 'r10', doc: 'IÚD', text: '8a. Vyradenie predanej kravy – doúčtovanie ZC', amount: '477', md: '541', d: '086', hint: 'Pri predaji ide ZC na účet 541 / 086.' },
          { id: 'r11', doc: 'IÚD', text: '8b. Vyradenie predanej kravy z majetku v OC', amount: '530', md: '086', d: '026', hint: 'Vyradenie 086 / 026 = 530 €.' },
          { id: 'r12', doc: 'IÚD', text: '9. Narodenie 2 teliatok – príchovky (2 × 250 €)', amount: '500', md: '124', d: '614', hint: 'Príchovky vo vlastných nákladoch: 124 / 614 = 500 €.' },
          { id: 'r13', doc: 'IÚD', text: '10. Prírastok hmotnosti teliatok', amount: '150', md: '124', d: '614', hint: 'Zvýšenie ocenenia zvierat: 124 / 614 = 150 €.' },
          { id: 'r14', doc: 'IÚD', text: '11a. Preradenie teliatok do základného stáda – úbytok v zásobách', amount: '650', md: '614', d: '124', hint: '500 + 150 = 650 € vyradenie zo zásob 124 (614 / 124).' },
          { id: 'r15', doc: 'IÚD', text: '11b. Preradenie teliatok – aktivácia v základnom stáde', amount: '650', md: '026', d: '624', hint: 'Zaradenie do dlhodobého majetku: 026 / 624 = 650 €.' }
        ]
      },
      {
        id: 'm7-ex2',
        title: 'Príklad B: Družstvo Poľnohospodár – dotácia na nájomné 2025/2026 (PDF Príklad č. 2)',
        description: 'Družstvo (neplatiteľ DPH) má schválenú dotáciu zo ŠR na 80 % výdavkov na nájomné. Nájomné za 06/2025 – 05/2026 je 15 000 € (1 250 €/mes.; 7 mes. v 2025 = 8 750 €, 5 mes. v 2026 = 6 250 €). Dotácia 80 % = 12 000 € (7 000 € za 2025; 5 000 € za 2026). V júni 2026 prišiel dobropis 1 000 €.',
        rows: [
          { id: 'r1', doc: 'PFA', text: 'Máj 2025: Nájomné pripadajúce na jún – december 2025 (7 mes.)', amount: '8750', md: '518', d: '321', hint: '15 000 / 12 × 7 = 8 750 € do nákladov roka 2025.' },
          { id: 'r2', doc: 'PFA', text: 'Máj 2025: Nájomné pripadajúce na január – máj 2026 (5 mes.)', amount: '6250', md: '381', d: '321', hint: '15 000 / 12 × 5 = 6 250 € na náklady budúcich období (381).' },
          { id: 'r3', doc: 'VBÚ', text: 'Jún 2025: Úhrada faktúry za nájomné', amount: '15000', md: '321', d: '221', hint: 'Úhrada celej faktúry 15 000 €.' },
          { id: 'r4', doc: 'IÚD', text: 'September 2025: Nárok na dotáciu 80 % z 15 000 €', amount: '12000', md: '346', d: '384', hint: '80 % z 15 000 = 12 000 € (346 / 384).' },
          { id: 'r5', doc: 'VBÚ', text: 'September 2025: Pripísanie dotácie na bežný účet', amount: '12000', md: '221', d: '346', hint: 'Inkaso dotácie 221 / 346.' },
          { id: 'r6', doc: 'IÚD', text: '31. 12. 2025: Zúčtovanie dotácie do výnosov 2025 (80 % z 8 750 €)', amount: '7000', md: '384', d: '648', hint: '80 % z 8 750 = 7 000 € do výnosov roka 2025 (384 / 648).' },
          { id: 'r7', doc: 'IÚD', text: 'Rok 2026: Zúčtovanie nájomného pripadajúceho na rok 2026', amount: '6250', md: '518', d: '381', hint: 'Rozpustenie 381 do nákladov roka 2026.' },
          { id: 'r8', doc: 'IÚD', text: 'Rok 2026: Zúčtovanie zvyšnej časti dotácie do výnosov 2026', amount: '5000', md: '384', d: '648', hint: '80 % zo 6 250 = 5 000 € do výnosov roka 2026.' },
          { id: 'r9', doc: 'IÚD', text: 'Jún 2026: Dobropis na nájomné 1 000 € – predpis zníženia nákladu', amount: '1000', md: '321', d: '518', hint: 'Dobropis znižuje náklad 518 (alternatívne pohľadávka 315 / 518, keďže FA už bola uhradená).' },
          { id: 'r10', doc: 'IÚD', text: 'Jún 2026: Predpis vrátenia 80 % dotácie z dobropisu (80 % z 1 000 €)', amount: '800', md: '648', d: '346', hint: 'Po znížení nákladov o 1 000 € vzniká povinnosť vrátiť alikvotnú časť dotácie 800 € (648 / 346 a VBÚ 346 / 221).' }
        ]
      },
      {
        id: 'm7-ex3',
        title: 'Príklad C: Družstvo Poľnohospodár – traktor s dotáciou (PDF Príklad č. 1)',
        description: 'Platiteľ DPH (23 %). Traktor stál vrátane DPH 45 000 € (ZD = 36 585,37 €, DPH = 8 414,63 €). Zaradený a uhradený 1. 7. V júli požiadaná a prijatá dotácia zo ŠR 30 000 €. Odpisovanie 6 rokov (72 mes.) od mesiaca zaradenia (t.j. 6 mes. v roku), mesačný odpis zaokrúhlený matematicky na celé € (508 €/mes.).',
        rows: [
          { id: 'r1', doc: 'PFA', text: 'Nákup traktora – základ dane (45 000 / 1,23)', amount: '36585.37', md: '042', d: '321', hint: '45 000 / 1,23 = 36 585,37 €.' },
          { id: 'r2', doc: 'PFA', text: 'DPH 23 % z obstarania traktora', amount: '8414.63', md: '343', d: '321', hint: '45 000 − 36 585,37 = 8 414,63 €.' },
          { id: 'r3', doc: 'PZÚ', text: '1. 7.: Zaradenie traktora do používania', amount: '36585.37', md: '022', d: '042', hint: 'Zaradenie v obstarávacej cene bez DPH.' },
          { id: 'r4', doc: 'VBÚ', text: '1. 7.: Úhrada faktúry dodávateľovi', amount: '45000', md: '321', d: '221', hint: 'Úhrada celkovej fakturovanej sumy 45 000 €.' },
          { id: 'r5', doc: 'IÚD', text: 'Júl: Nárok na dotáciu zo ŠR vo forme refundácie', amount: '30000', md: '346', d: '384', hint: 'Dotácia na odpisovaný DHM: 346 / 384.' },
          { id: 'r6', doc: 'VBÚ', text: 'Júl: Pripísanie dotácie na BÚ', amount: '30000', md: '221', d: '346', hint: 'Príjem prostriedkov dotácie na bankový účet.' },
          { id: 'r7', doc: 'IÚD', text: '31. 12.: Účtovné odpisy za 6 mesiacov (6 × 508 €)', amount: '3048', md: '551', d: '082', hint: '36 585,37 / 72 = 508,13 € -> zaokrúhlene 508 €/mes. × 6 mes. = 3 048 €.' },
          { id: 'r8', doc: 'IÚD', text: '31. 12.: Zúčtovanie časti dotácie do výnosov (3 048 × 30 000 / 36 585,37)', amount: '2499.36', md: '384', d: '648', hint: 'Pomer dotácie na OC je 30 000 / 36 585,37 = 82,00 % -> 3 048 × (30 000 / 36 585,37) = 2 499,36 € (príp. 6 × 416,67 = 2 500 €).' }
        ]
      }
    ]
  },
  {
    id: 8,
    shortTitle: 'Účtovná uzávierka a závierka',
    title: '8. Účtovná uzávierka a závierka',
    subtitle: '§ 17–22b, § 29–30 ZoÚ a § 10, § 43 ods. 7 PÚ • Inventarizácia, dane a formálna kontrola',
    objectives: [
      'Poznať postupnosť uzávierkových prác (účtovná a daňová analýza, uzatvorenie kníh, zostavenie ÚZ) a udalosti po dni ÚZ.',
      'Presne účtovať inventarizačné rozdiely (manko/schodok vs. prebytok) pri spôsobe A aj spôsobe B.',
      'Ovládať závierkové operácie (kurzové rozdiely, nulovanie 111/131 na 119/139, nevyfakturované dodávky, výpočet VH).',
      'Vypočítať a zaúčtovať splatnú daň (591/341) aj odloženú daň z príjmov (592/481, 481/592) a ovládať nástroje formálnej kontroly.'
    ],
    sections: [
      {
        title: 'Účtovná uzávierka, závierka a udalosti po dni ÚZ',
        type: 'cards',
        items: [
          {
            heading: 'Účtovná uzávierka a jej 3 fázy',
            points: [
              'Účtovná uzávierka = súhrn prác a činností na konci ÚO na uzavretie účtovníctva; výsledkom je účtovná závierka (§ 17–22b ZoÚ).',
              'Fázy: 1. Uzávierkové práce (účtovná analýza + daňová analýza), 2. Uzatvorenie účtovných kníh, 3. Zostavenie účtovnej závierky (v PÚ: súvaha, výkaz ziskov a strát, poznámky).',
              '9 krokov uzávierkových prác (a–i): inventarizácia, zhoda syntetiky a analytiky, bilančná kontinuita, preverenie účtu 431, závierkové ÚP, ostatné skutočnosti (výpis z BÚ z januára, odpisy, mzdy za 12. mes.), VH pred zdanením, daň z príjmov a VH po zdanení, preverenie správnosti zápisov.'
            ]
          },
          {
            heading: 'Udalosti po dni, ku ktorému sa zostavuje ÚZ',
            points: [
              'Súvisiace so stavom ku dňu ÚZ -> účtujú sa ako UPRAVUJÚCE závierkové účtovné prípady do uzatváraného obdobia.',
              'Nesúvisiace so stavom ku dňu ÚZ -> neúčtujú sa do obdobia 01; ak sú významné, uvedú sa v poznámkach ÚZ (ak nie sú významné, neuvádzajú sa).'
            ]
          }
        ]
      },
      {
        title: 'Inventarizácia (§ 29–30 ZoÚ) – Manká a prebytky (Slajdy 14–15)',
        type: 'comparison',
        headers: ['Druh majetku', 'Manko / schodok (MD / D)', 'Prebytok (MD / D)'],
        rows: [
          ['Dlhodobý majetok odpisovaný', '549 / 07x, 08x', '01x, 02x / 384 (Výnosy budúcich období!)'],
          ['Dlhodobý hmotný majetok neodpisovaný', '549 / 03x', '03x / 648'],
          ['Obstarávaný dlhodobý majetok', '549 / 04x', '04x / 648'],
          ['Nakupované zásoby – spôsob A', '549 / 112, 132', '112, 132 / 648'],
          ['Nakupované zásoby – spôsob B', '549 / 501, 504', '501, 504 / 648'],
          ['Zásoby vlastnej výroby – spôsob A', '1. 61x / 12x ; 2. 549 / 61x', '12x / 61x'],
          ['Zásoby vlastnej výroby – spôsob B', '549 / 61x', '— (neúčtuje sa)'],
          ['Peňažné prostriedky a ceniny (schodok / prebytok)', '335 / 211, 213', '211, 213 / 668']
        ]
      },
      {
        title: 'Závierkové prípady: kurzové rozdiely, kalkulačné účty, nevyfakturované dodávky',
        type: 'cards',
        items: [
          {
            heading: 'Kurzové rozdiely (KR) a kalkulačné účty (§ 43 ods. 7 PÚ)',
            points: [
              'Prepočet majetku a záväzkov v cudzej mene ku dňu ÚZ referenčným kurzom ECB alebo NBS: s vplyvom na VH (563/663, 564/664, 566/666, 567/667) alebo s vplyvom na VI (414).',
              'KR NEVZNIKAJÚ pri poskytnutých/prijatých preddavkoch na účtoch: 314, 324, 475 a pri preddavku na účte 335!',
              'Účty 111 a 131 ku dňu ÚZ nesmú mať konečný zostatok: 111 -> 119 (Materiál na ceste), 131 -> 139 (Tovar na ceste).',
              'Nevyfakturované dodávky: 323 / 451 / 459 (rezervy, ak cena nie je istá) alebo 326 / 476 (ak je dodávka splnená a cena známa).'
            ]
          },
          {
            heading: 'Výpočet VH a splatná vs. odložená daň (§ 10 PÚ)',
            points: [
              'VH (§ 2 ods. 4 písm. h) ZoÚ) = VH z hospodárskej činnosti (ÚS 60,61,62,64,65 − ÚS 50–55) + VH z finančnej činnosti (ÚS 66 − ÚS 56).',
              'Splatná daň z príjmov: VH pred zdanením + pripočítateľné položky − odpočítateľné položky = Základ dane -> sadzba dane -> účtovanie 591 / 341.',
              'Odložená daň (§ 10 PÚ): objektivizuje VH po zdanení a nemá vplyv na splatnú daň. Vzniká z dočasných a ostatných rozdielov (NIE z trvalých rozdielov ako 513 Reprezentačné).',
              'Zdaniteľné dočasné rozdiely (budúce zvýšenie ZD) => Odložený daňový záväzok (592 / 481). Odpočítateľné dočasné rozdiely (budúce zníženie ZD) => Odložená daňová pohľadávka (481 / 592).'
            ]
          }
        ]
      },
      {
        title: 'Nástroje kontroly formálnej správnosti účtovníctva (Slajdy 56–62)',
        type: 'comparison',
        headers: ['Nástroj kontroly', 'Čo overuje', 'Čo NEMÔŽE odhaliť'],
        rows: [
          ['Predvaha (tabuľková)', 'Dodržanie podvojnosti v hlavnej knihe: zhoda ZS (MD=D), obratov (MD=D) a KZ/KS (MD=D).', 'Nesprávne zvolené súvzťažné účty, nesprávnu sumu pri dodržaní podvojnosti, nezaúčtovanie všetkých ÚP, chýbajúce zápisy v analytickej evidencii.'],
          ['Denníková skúška', 'Číselná zhoda medzi denníkom a hlavnou knihou: Σ zápisov v denníku = Σ obratov MD = Σ obratov D.', 'Nesprávne zvolené súvzťažné účty, nesprávne zaúčtovanú sumu, chýbajúce účtovné prípady.'],
          ['Kontrolná súpiska analytických účtov', 'Súčet ZS, obratov MD, obratov D a KZ všetkých analytických účtov sa musí rovnať príslušnému syntetickému účtu.', 'Vecné chyby na správne zosúladených účtoch.'],
          ['Kolacionovanie', 'Porovnávanie obsahu účtovných dokladov so zápismi v účtovných knihách (súlad sa odčiarkne ✓).', 'Doklady, ktoré neboli vôbec predložené do účtovníctva.']
        ]
      }
    ],
    exercises: [
      {
        id: 'm8-ex1',
        title: 'Príklad A: Inventarizačné rozdiely a uzávierkové účty (Slajdy 14–15, 22)',
        description: 'Zaúčtujte inventarizačné rozdiely (každý v sume 500 €) a vynulovanie kalkulačných účtov ku dňu ÚZ (800 €).',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'Prebytok odpisovaného DHM zistený pri inventarizácii', amount: '500', md: '02x', d: '384', hint: 'Prebytok odpisovaného DM sa účtuje na D 384 (Výnosy budúcich období), nie 648!' },
          { id: 'r2', doc: 'IÚD', text: 'Prebytok neodpisovaného DHM (napr. pozemok)', amount: '500', md: '03x', d: '648', hint: 'Neodpisovaný DHM ide priamo do výnosov 648.' },
          { id: 'r3', doc: 'IÚD', text: 'Schodok peňažných prostriedkov v pokladnici', amount: '500', md: '335', d: '211', hint: 'Schodok pokladnice a cenín sa predpisuje ako pohľadávka voči zamestnancom: 335 / 211.' },
          { id: 'r4', doc: 'IÚD', text: 'Manko na materiáli (účtovanie spôsobom A)', amount: '500', md: '549', d: '112', hint: 'Spôsob A: 549 / 112 (pri spôsobe B: 549 / 501).' },
          { id: 'r5', doc: 'IÚD', text: 'Manko na výrobkoch (spôsob A) – 1. krok zmena stavu', amount: '500', md: '613', d: '123', hint: 'Manko na zásobách VV spôsobom A: najprv 61x / 12x, potom 549 / 61x.' },
          { id: 'r6', doc: 'IÚD', text: 'Manko na výrobkoch (spôsob A) – 2. krok predpis manka', amount: '500', md: '549', d: '613', hint: 'Druhý zápis: 549 / 61x.' },
          { id: 'r7', doc: 'IÚD', text: 'Prebytok v pokladnici', amount: '500', md: '211', d: '668', hint: 'Prebytok peňažných prostriedkov a cenín = 211, 213 / 668.' },
          { id: 'r8', doc: 'IÚD', text: 'Preúčtovanie konečného zostatku účtu 111 ku dňu ÚZ', amount: '800', md: '119', d: '111', hint: 'Kalkulačný účet 111 sa vynuluje na 119 – Materiál na ceste.' }
        ]
      },
      {
        id: 'm8-ex2',
        title: 'Príklad B: Výpočet a zaúčtovanie splatnej dane z príjmov (Slajdy 41–42)',
        description: 'ÚJ vykázala VH pred zdanením = 2 864 € (zisk). Účet 513 Reprezentačné = 208 € (pripočítateľná položka). Účtovné odpisy (551) = 512 €, daňové odpisy = 555 €. Sadzba dane v príklade = 21 %.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'Zaúčtovanie splatnej dane z príjmov (ZD = 2 864 + 208 − 43 = 3 029 €; 21 %)', amount: '636.09', md: '591', d: '341', hint: 'Odpočítateľný rozdiel odpisov: 555 − 512 = 43 €. Základ dane = 2 864 + 208 − 43 = 3 029 €. Daň 21 % z 3 029 = 636,09 € (591 / 341). VH po zdanení = 2 227,91 €.' }
        ]
      },
      {
        id: 'm8-ex3',
        title: 'Príklad C: Splatná a odložená daň z príjmov – 2 obdobia (Slajdy 47–54)',
        description: 'Sadzba dane v príklade = 10 %. Obdobie 1: 501 (520 €), 513 Reprezentačné (56 € – trvalý rozdiel), 518 Daňové poradenstvo neuhradené (250 € – daňovo uznané až po zaplatení), 602 (1 020 €). Obdobie 2: 501 (360 €), 513 (80 €), 518 (120 €), 602 (890 €), pričom záväzok 250 € z 1. obdobia bol uhradený.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'Obdobie 1: Splatná daň z príjmov (VH 194 + 56 + 250 = ZD 500 € × 10 %)', amount: '50', md: '591', d: '341', hint: 'Výnosy 1 020 − Náklady 826 = VH 194 €. ZD = 194 + 56 + 250 = 500 €. Splatná daň 10 % = 50 €.' },
          { id: 'r2', doc: 'IÚD', text: 'Obdobie 1: Odložená daňová pohľadávka (z dočasného rozdielu 250 € × 10 %)', amount: '25', md: '481', d: '592', hint: 'V budúcnosti si po zaplatení ÚJ zníži ZD o 250 € -> odpočítateľný dočasný rozdiel -> ODP 481 / 592 = 25 €.' },
          { id: 'r3', doc: 'IÚD', text: 'Obdobie 2: Splatná daň z príjmov (VH 330 + 80 − 250 = ZD 160 € × 10 %)', amount: '16', md: '591', d: '341', hint: 'Výnosy 890 − Náklady 560 = VH 330 €. ZD = 330 + 80 − 250 = 160 €. Daň 10 % = 16 €.' },
          { id: 'r4', doc: 'IÚD', text: 'Obdobie 2: Rozpustenie / zníženie ODP po zaplatení záväzku 250 €', amount: '25', md: '592', d: '481', hint: 'Zníženie odloženej daňovej pohľadávky sa technicky účtuje ako odložený daňový záväzok 592 / 481 = 25 €.' }
        ]
      }
    ]
  }
);
