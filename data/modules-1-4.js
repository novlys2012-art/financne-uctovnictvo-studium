window.FU_DATA = window.FU_DATA || {};
window.FU_DATA.modules = window.FU_DATA.modules || [];

window.FU_DATA.modules.push(
  {
    id: 1,
    shortTitle: 'Opravné položky',
    title: '1. Opravné položky',
    subtitle: '§ 18 Postupov účtovania • Zásada opatrnosti, realizačný a imparitný princíp',
    objectives: [
      'Rozlíšiť tvorbu opravných položiek a dva spôsoby ich zúčtovania (zánik dôvodu vs. vyradenie majetku).',
      'Vypočítať OP k DHM/DNM (ÚH, PBEÚ, predajná cena − náklady na predaj, tichá rezerva) a k zásobám (čistá realizačná hodnota).',
      'Ovládať daňové limity OP k pohľadávkam podľa ZDP (360 / 720 / 1 080 dní) a účty so zákazom tvorby OP.',
      'Vypočítať súčasnú hodnotu dlhodobej pôžičky pomocou diskontného faktora a účtovať zmenu reálnej hodnoty CP.'
    ],
    sections: [
      {
        title: 'Podstata a zásady tvorby a zúčtovania OP',
        type: 'cards',
        items: [
          {
            heading: 'Zásada opatrnosti (§ 18 PÚ)',
            points: [
              'ÚJ je povinná ku dňu zostavenia ÚZ upraviť ocenenie majetku, ak je opodstatnené predpokladať, že hodnota majetku je nižšia ako jeho ocenenie v účtovníctve (účtovná hodnota – ÚH).',
              'Uplatňuje sa realizačný a imparitný princíp (dočasné zníženie hodnoty majetku sa zachytáva ako náklad, zatiaľ čo prípadné zvýšenie hodnoty nad OC je tichá rezerva).',
              'Hodnota OP sa stanovuje odhadom a tvorí sa ku konkrétnemu majetku alebo rovnorodej skupine majetku.'
            ]
          },
          {
            heading: 'Kedy dochádza k zúčtovaniu OP?',
            points: [
              '1. Úplný alebo čiastočný zánik opodstatneného predpokladu trvania zníženia hodnoty -> účtuje sa VÝSLEDKOVO (opačným zápisom ako tvorba).',
              '2. Vyradenie majetku z účtovníctva (predaj, likvidácia, inkaso, odpis, spotreba) -> účtuje sa SÚVAHOVO, a to ešte pred vyradením majetku z účtovníctva.'
            ]
          }
        ]
      },
      {
        title: 'Porovnanie: Zúčtovanie OP pri zániku dôvodu vs. pri vyradení',
        type: 'comparison',
        headers: ['Skupina majetku', 'Tvorba OP (MD / D)', 'Zánik dôvodu – výsledkovo', 'Vyradenie majetku – súvahovo'],
        rows: [
          ['DHM a DNM (vrátane obstarania a preddavkov)', '553 / 09x', '09x / 553', '09x / 07x, 08x (odpisovaný) resp. 03x, 041, 042, 05x'],
          ['Zásoby nakupované (materiál 112, tovar 132)', '505 / 191, 196', '191, 196 / 505', '191 / 112 ; 196 / 132'],
          ['Zásoby vlastnej výroby (NV, polotovary, výrobky, zvieratá)', '611–614 / 192–195', '192–195 / 611–614', '192 / 121 ; 193 / 122 ; 194 / 123 ; 195 / 124'],
          ['Pohľadávky (ÚT 3)', '547 / 391', '391 / 547', '391 / 3xx'],
          ['Dlhodobé pôžičky a DFM (066, 067, 063)', '565 / 096', '096 / 565', '096 / 066, 067 (resp. 063)']
        ]
      },
      {
        title: 'OP k DHM a DNM – podmienky a varianty posúdenia',
        type: 'note',
        callout: 'warning',
        text: 'Účtovná hodnota (ÚH) odpisovaného DM = OC − oprávky − už vytvorená OP. Porovnávame ju s vyššou z hodnôt: (Predajná cena − náklady na predaj) alebo Predpokladané budúce ekonomické úžitky (PBEÚ). Ak je ÚH nižšia ako obe veličiny, OP sa netvorí – vzniká tichá rezerva, ktorú treba uviesť v poznámkach ÚZ.'
      },
      {
        title: 'Tabuľka variantov výpočtu OP k DHM (Slajd 7)',
        type: 'comparison',
        headers: ['Variant', 'ÚH', 'Predajná cena − náklady', 'PBEÚ', 'Posúdenie a výška OP'],
        rows: [
          ['V1', '100', '80', '90', 'ÚH (100) > obe; (80) < PBEÚ (90) => Suma OP = 100 − 90 = 10'],
          ['V2', '100', '95', '80', 'ÚH (100) > obe; (95) > PBEÚ (80) => Suma OP = 100 − 95 = 5'],
          ['V3', '100', '110', '120', 'ÚH (100) < obe => OP sa netvorí (0); vzniká tichá rezerva']
        ]
      },
      {
        title: 'OP k zásobám (Čistá realizačná hodnota)',
        type: 'cards',
        items: [
          {
            heading: 'Vzorec pre zásoby',
            points: [
              'Suma OP = Účtovná hodnota (ÚH) − Čistá realizačná hodnota (ČRH).',
              'Čistá realizačná hodnota = predpokladaná predajná cena znížená o predpokladané náklady na dokončenie a o predpokladané náklady súvisiace s predajom.',
              'Príklad (slajd 13): 100 ks tovaru × 50 € = 5 000 €; predajná cena po odpočítaní nákladov = 40 €/ks (ČRH = 4 000 €) => tvorba OP = 1 000 € (505 / 196).'
            ]
          },
          {
            heading: 'Účtovanie zásob vlastnej výroby vs. nakupovaných',
            points: [
              'Nakupované zásoby používajú nákladový účet 505: materiál (505 / 191), tovar (505 / 196).',
              'Zásoby vlastnej výroby používajú účtovú skupinu 61: nedokončená výroba (611 / 192), polotovary (612 / 193), výrobky (613 / 194), zvieratá (614 / 195).'
            ]
          }
        ]
      },
      {
        title: 'OP k pohľadávkam, dlhodobým pôžičkám a finančnému majetku',
        type: 'cards',
        items: [
          {
            heading: 'OP k pohľadávkam a limity podľa ZDP',
            points: [
              'Tvorba OP k pohľadávkam podľa Zákona o dani z príjmov (ZDP): 20 % (> 360 dní po splatnosti), 50 % (> 720 dní po splatnosti), 100 % (> 1 080 dní po splatnosti).',
              'Metódy odhadu OP: metóda percenta z predaja na faktúru, metóda veku pohľadávok, individuálne posúdenie pohľadávok.',
              'ZÁKAZ tvorby OP k pohľadávkam na účtoch: 353 (Pohľadávky za upísané VI), 381 (NBO), 382 (KNBO), 385 (PBO).'
            ]
          },
          {
            heading: 'OP k dlhodobým pôžičkám a finančnému majetku',
            points: [
              'Pri zostatkovej dobe splatnosti > 1 rok sa hodnota upravuje na súčasnú hodnotu (SH): SH = k × hodnota pohľadávky/pôžičky, kde diskontný faktor k = 1 / (1 + a)^n.',
              'Pôžičky: tvorba 565 / 096, zánik 096 / 565, vyradenie pri inkase 096 / 066 (067).',
              'ZÁKAZ tvorby OP k FM na účtoch: 211 (Pokladnica), 213 (Ceniny), 221 (Bankové účty).'
            ]
          }
        ]
      },
      {
        title: 'Prehľad kľúčových predkontácií modulu Opravné položky',
        type: 'journal',
        rows: [
          { doc: 'IÚD', text: 'Tvorba OP k DHM / DNM', md: '553', d: '09x' },
          { doc: 'IÚD', text: 'Zúčtovanie OP k DHM pri predaji (pred vyradením)', md: '092', d: '082' },
          { doc: 'IÚD', text: 'Tvorba OP k tovaru (pokles ČRH)', md: '505', d: '196' },
          { doc: 'IÚD', text: 'Tvorba OP k výrobkom vlastnej výroby', md: '613', d: '194' },
          { doc: 'IÚD', text: 'Tvorba OP k pohľadávke', md: '547', d: '391' },
          { doc: 'IÚD', text: 'Zánik dôvodu tvorby OP k pohľadávke', md: '391', d: '547' },
          { doc: 'IÚD', text: 'Zúčtovanie OP pri vyradení pohľadávky', md: '391', d: '311' },
          { doc: 'IÚD', text: 'Tvorba OP k dlhodobej pôžičke (diskontovanie)', md: '565', d: '096' },
          { doc: 'IÚD', text: 'Pokles RH realizovateľných CP (063) pod OC', md: '565', d: '096' },
          { doc: 'IÚD', text: 'Zvýšenie RH realizovateľných CP (063) nad OC', md: '063', d: '414' }
        ]
      }
    ],
    exercises: [
      {
        id: 'm1-ex1',
        title: 'Príklad A: Predaj DHM s vytvorenou opravnou položkou (Slajd 10)',
        description: 'ÚJ vlastní DHM v obstarávacej cene 180 000 €, oprávky sú 60 000 € a v minulosti vytvorená OP je 20 000 €. ÚJ stroj predala za predajnú cenu 115 000 € (bez DPH). Doplňte sumy a predkontácie.',
        rows: [
          { id: 'r1', doc: 'VFA', text: 'Predaj DHM v predajnej cene', amount: '115000', md: '315', d: '641', hint: 'Pohľadávka z predaja DHM sa účtuje na 315 súvzťažne s výnosovým účtom 641.' },
          { id: 'r2', doc: 'IÚD', text: 'Zúčtovanie OP k DHM z dôvodu vyradenia', amount: '20000', md: '092', d: '082', hint: 'Pred vyradením majetku sa OP zúčtuje súvahovo na účet oprávok: 092 / 082.' },
          { id: 'r3', doc: 'IÚD', text: 'Doúčtovanie zostatkovej ceny (po zohľadnení OP)', amount: '100000', md: '541', d: '082', hint: 'ZC pred OP bola 180 000 − 60 000 = 120 000 €. Po zúčtovaní OP (20 000 €) zostáva doúčtovať 100 000 € na 541 / 082.' },
          { id: 'r4', doc: 'IÚD', text: 'Vyradenie DHM v obstarávacej cene', amount: '180000', md: '082', d: '022', hint: 'Účet 082 teraz obsahuje 60 000 + 20 000 + 100 000 = 180 000 €, čo presne vyrovná OC na 022.' }
        ]
      },
      {
        id: 'm1-ex2',
        title: 'Príklad B: Opravné položky k DHM – 4 varianty BEÚ (Slajd 9)',
        description: 'Zariadenie má OC = 180 000 €, oprávky = 60 000 €, v ÚO 01 bola vytvorená OP = 10 000 € (ÚH = 110 000 €). Predpokladáme, že predajná cena znížená o náklady je nižšia ako BEÚ. Riešte všetky 4 varianty k 31. 12. ÚO 02.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'Variant A: BEÚ = 120 000 € (ZC = 120 000 €, potrebná OP = 0 €)', amount: '10000', md: '092', d: '553', hint: 'Keďže ZC (120 000) sa rovná BEÚ (120 000), predpoklad zníženia hodnoty úplne zanikol -> zrušíme OP 10 000 € výsledkovo.' },
          { id: 'r2', doc: 'IÚD', text: 'Variant B: BEÚ = 115 000 € (potrebná OP = 5 000 €, máme 10 000 €)', amount: '5000', md: '092', d: '553', hint: '120 000 − 115 000 = 5 000 € potrebná OP. Keďže máme 10 000 €, čiastočne rozpustíme 5 000 € (092 / 553).' },
          { id: 'r3', doc: 'IÚD', text: 'Variant C: BEÚ = 130 000 € (ZC = 120 000 €, vzniká tichá rezerva 10 000 €)', amount: '10000', md: '092', d: '553', hint: 'Zrušíme celú pôvodnú OP 10 000 € (092 / 553). Majetok nad ZC nezvyšujeme, tichú rezervu 10 000 € uvedieme v poznámkach ÚZ.' },
          { id: 'r4', doc: 'IÚD', text: 'Variant D: BEÚ = 100 000 € (potrebná OP = 20 000 €, máme 10 000 €)', amount: '10000', md: '553', d: '092', hint: '120 000 − 100 000 = 20 000 € potrebná OP. Keďže už máme OP 10 000 €, dotvoríme rozdiel 10 000 € (553 / 092).' }
        ]
      },
      {
        id: 'm1-ex3',
        title: 'Príklad C: OP k zásobám tovaru – 3 varianty (Slajd 16)',
        description: 'Na sklade je 100 ks tovaru (OC = 50 €/ks, spolu 5 000 €), v minulom ÚO bola vytvorená OP = 1 000 € (ÚH = 4 000 €). Doplňte účtovanie v 3 samostatných variantoch (neplatiteľ DPH).',
        rows: [
          { id: 'r1', doc: 'VFA', text: 'Variant 1a: Predaj polovice tovaru (50 ks po 45 €/ks)', amount: '2250', md: '311', d: '604', hint: '50 ks × 45 €/ks = 2 250 €.' },
          { id: 'r2', doc: 'IÚD', text: 'Variant 1b: Zúčtovanie alikvotnej OP (50 %) pri vyradení tovaru', amount: '500', md: '196', d: '132', hint: 'Predala sa polovica tovaru, preto zúčtujeme polovicu OP (500 €) súvahovo pred vyskladnením: 196 / 132.' },
          { id: 'r3', doc: 'VÝD', text: 'Variant 1c: Vyskladnenie predaného tovaru v zostatkovej ÚH', amount: '2000', md: '504', d: '132', hint: 'OC polovice tovaru (2 500 €) mínus zúčtovaná OP (500 €) = 2 000 € na 504 / 132.' },
          { id: 'r4', doc: 'IÚD', text: 'Variant 2: Čistá realizačná hodnota stúpla na 55 €/ks (5 500 € > OC 5 000 €)', amount: '1000', md: '196', d: '505', hint: 'Dôvod OP úplne zanikol -> zrušíme OP 1 000 € výsledkovo (196 / 505). Rozdiel nad OC (500 €) je tichá rezerva.' },
          { id: 'r5', doc: 'IÚD', text: 'Variant 3: Čistá realizačná hodnota klesla na 38 €/ks (3 800 € < ÚH 4 000 €)', amount: '200', md: '505', d: '196', hint: 'Potrebná OP je 5 000 − 3 800 = 1 200 €. Keďže OP 1 000 € už existuje, dotvoríme 200 € (505 / 196).' }
        ]
      },
      {
        id: 'm1-ex4',
        title: 'Príklad D: OP k pohľadávke 8 600 € (OP 3 440 €) – 4 varianty (Slajd 20)',
        description: 'ÚJ A má pohľadávku voči odberateľovi B v sume 8 600 € (140 dní po splatnosti) a vytvorenú OP 3 440 €. Doplňte riešenie pre jednotlivé varianty A, B, C, D.',
        rows: [
          { id: 'r1', doc: 'VBÚ', text: 'Variant A1: Odberateľ B uhradil celú sumu pohľadávky na BÚ', amount: '8600', md: '221', d: '311', hint: 'Inkaso celej pohľadávky 8 600 € na bankový účet.' },
          { id: 'r2', doc: 'IÚD', text: 'Variant A2: Zánik dôvodu tvorby OP po úplnom inkase', amount: '3440', md: '391', d: '547', hint: 'Po úplnom inkase zanikol dôvod zníženia hodnoty -> OP 3 440 € sa zúčtuje výsledkovo 391 / 547.' },
          { id: 'r3', doc: 'VBÚ', text: 'Variant B1: Odberateľ B uhradil len časť pohľadávky (4 000 €)', amount: '4000', md: '221', d: '311', hint: 'Čiastočná úhrada 4 000 € na účet 221 / 311 (zostatok pohľadávky = 4 600 €).' },
          { id: 'r4', doc: 'IÚD', text: 'Variant B2: Zúčtovanie OP pri vyradení zvyšku nevymožiteľnej pohľadávky', amount: '3440', md: '391', d: '311', hint: 'Pri odpise zvyšnej časti pohľadávky sa najskôr súvahovo zúčtuje OP 3 440 € (391 / 311).' },
          { id: 'r5', doc: 'IÚD', text: 'Variant B3: Odpis zvyšnej nepokrytej časti pohľadávky (4 600 − 3 440)', amount: '1160', md: '546', d: '311', hint: 'Do nákladov na odpis pohľadávky ide iba rozdiel nad výšku OP: 8 600 − 4 000 − 3 440 = 1 160 €.' },
          { id: 'r6', doc: 'IÚD', text: 'Variant C: Vyhlásenie konkurzu na B – dotvorenie OP na 100 %', amount: '5160', md: '547', d: '391', hint: 'Potrebná OP = 8 600 €, vytvorená = 3 440 € => dotvoríme rozdiel 5 160 € (547 / 391).' },
          { id: 'r7', doc: 'IÚD', text: 'Variant D1: Výmaz dlžníka z OR – zúčtovanie OP pri vyradení celej pohľadávky', amount: '3440', md: '391', d: '311', hint: 'Najskôr zúčtujeme existujúcu OP 3 440 € súvahovo oproti účtu 311.' },
          { id: 'r8', doc: 'IÚD', text: 'Variant D2: Výmaz dlžníka z OR – odpis nepokrytej časti pohľadávky', amount: '5160', md: '546', d: '311', hint: 'Zvyšok 8 600 − 3 440 = 5 160 € sa odpíše na 546 / 311.' }
        ]
      },
      {
        id: 'm1-ex5',
        title: 'Príklad E: OP k dlhodobej bezúročnej pôžičke (Slajd 23)',
        description: 'ÚJ A poskytla v ÚO 01 bezúročnú pôžičku 50 000 € prepojenej ÚJ B so splatnosťou o 4 roky (v ÚO 05). Diskontný faktor: ÚO 01 = 0,9238 (SH = 46 190 €); ÚO 02 = 0,9423 (SH = 47 115 €); ÚO 03 = 0,9612 (SH = 48 060 €). Zaúčtujte pohyby OP v ÚO 01–04 a inkaso v ÚO 05.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'ÚO 01: Tvorba OP k dlhodobej pôžičke (50 000 − 46 190)', amount: '3810', md: '565', d: '096', hint: 'Rozdiel medzi menovitou hodnotou 50 000 € a súčasnou hodnotou 46 190 € je 3 810 €.' },
          { id: 'r2', doc: 'IÚD', text: 'ÚO 02: Zúčtovanie časti OP (celková OP klesla z 3 810 na 2 885 €)', amount: '925', md: '096', d: '565', hint: '50 000 − 47 115 = 2 885 €. Zníženie OP = 3 810 − 2 885 = 925 € (096 / 565).' },
          { id: 'r3', doc: 'IÚD', text: 'ÚO 03: Zúčtovanie časti OP (celková OP klesla z 2 885 na 1 940 €)', amount: '945', md: '096', d: '565', hint: '50 000 − 48 060 = 1 940 €. Zníženie OP = 2 885 − 1 940 = 945 €.' },
          { id: 'r4', doc: 'IÚD', text: 'ÚO 04: Zostatková splatnosť <= 1 rok (SH = 50 000 €, zúčtovanie zvyšku OP)', amount: '1940', md: '096', d: '565', hint: 'Krátkodobá časť pôžičky je 50 000 €, OP klesá na 0 => zúčtujeme zvyšok 1 940 €.' },
          { id: 'r5', doc: 'VBÚ', text: 'ÚO 05: Inkaso pôžičky na bankový účet', amount: '50000', md: '221', d: '066', hint: 'Inkaso istiny pôžičky 50 000 € z účtu prepojenej ÚJ (066).' }
        ]
      },
      {
        id: 'm1-ex6',
        title: 'Príklad F: Zmena reálnej hodnoty CP na účte 063 (Slajdy 27–28)',
        description: 'ÚJ v ÚO 01 zaradila realizovateľné CP v OC 200 €. Ku dňu ÚZ: v ÚO 01 je RH = 250 €; v ÚO 02 je RH = 180 €; v ÚO 03 je RH = 230 €. Doplňte účtovanie.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'ÚO 01: Zaradenie CP do majetku v OC', amount: '200', md: '063', d: '043', hint: 'Zaradenie z účtu obstarania DFM (043) na 063.' },
          { id: 'r2', doc: 'IÚD', text: 'ÚO 01: Zvýšenie RH zo 200 € na 250 €', amount: '50', md: '063', d: '414', hint: 'Zvýšenie RH pri účte 063 sa účtuje s vplyvom na vlastné imanie (414).' },
          { id: 'r3', doc: 'IÚD', text: 'ÚO 02a: Pokles RH z 250 € na 180 € – zrušenie predchádzajúceho zvýšenia RH', amount: '50', md: '414', d: '063', hint: 'Najprv sa zníži ocenenie z 250 € na OC 200 € na ťarchu účtu 414.' },
          { id: 'r4', doc: 'IÚD', text: 'ÚO 02b: Pokles pod OC (z 200 € na 180 €) – tvorba opravnej položky', amount: '20', md: '565', d: '096', hint: 'Pokles RH pod obstarávaciu cenu (200 − 180 = 20 €) sa účtuje ako OP 565 / 096.' },
          { id: 'r5', doc: 'IÚD', text: 'ÚO 03a: Rast RH zo 180 € na 230 € – zrušenie vytvorenej OP', amount: '20', md: '096', d: '565', hint: 'Najprv sa výsledkovo rozpustí OP 20 € (096 / 565) späť na úroveň OC 200 €.' },
          { id: 'r6', doc: 'IÚD', text: 'ÚO 03b: Rozdiel nad OC (z 200 € na 230 €)', amount: '30', md: '063', d: '414', hint: 'Rozdiel nad OC (230 − 200 = 30 €) sa zaúčtuje na 063 / 414.' }
        ]
      }
    ]
  },
  {
    id: 2,
    shortTitle: 'Rezervy a dotácie',
    title: '2. Rezervy a dotácie',
    subtitle: '§ 26 ods. 5 ZoÚ, § 19 PÚ • Súvahový vs. výsledkový prístup a účty 346, 347',
    objectives: [
      'Charakterizovať rezervu (známy účel, neisté časové vymedzenie alebo výška) a zásady jej tvorby.',
      'Rozlíšiť účtovanie rezerv pri obstaraní majetku (súvahový prístup), na náklady a na bonusy/rabaty (výsledkový prístup).',
      'Ovládať daňové členenie rezerv a účty 323, 451, 459, 316.',
      'Účtovať dotácie (346, 347) na odpisovaný DM, neodpisovaný DHM, materiál a na úhradu nákladov.'
    ],
    sections: [
      {
        title: 'Podstata rezerv (§ 26 ods. 5 ZoÚ, § 19 PÚ)',
        type: 'cards',
        items: [
          {
            heading: 'Charakteristika a zásady rezerv',
            points: [
              'Rezervy sú záväzky s neistým časovým vymedzením alebo výškou (účel tvorby je vždy známy).',
              'V slovenskej právnej úprave sa považujú za cudzie zdroje majetku; z hľadiska financovania za interný zdroj financovania.',
              'Tvoria sa na základe zásady opatrnosti na riziká a straty, majú vždy len pasívny zostatok a môžu sa použiť iba na účel, na ktorý boli vytvorené.',
              'Sú predmetom dokladovej inventúry (posudzuje sa ich výška a odôvodnenosť).'
            ]
          },
          {
            heading: 'Účty rezerv a daňové hľadisko',
            points: [
              'Krátkodobé rezervy: 323 – Krátkodobé rezervy.',
              'Dlhodobé rezervy: 451 – Rezervy zákonné, 459 – Ostatné rezervy (tiež 316 – Čistá hodnota zákazky pri strate zo zákazkovej výroby).',
              'Z daňového hľadiska poznáme 3 skupiny: 1. tvorba je daňový výdavok; 2. tvorba nie je daňový výdavok, ale daňovo uznané budú náklady pri použití; 3. ani tvorba, ani náklad pri použití nebudú nikdy daňovým výdavkom.'
            ]
          }
        ]
      },
      {
        title: 'Kedy ide o rezervu (kombinácia istoty a neistoty)',
        type: 'comparison',
        headers: ['Účel tvorby', 'Časové vymedzenie', 'Výška', 'Účtuje sa'],
        rows: [
          ['je známy', 'neisté', 'neistá', 'rezerva'],
          ['je známy', 'isté', 'neistá', 'rezerva'],
          ['je známy', 'neisté', 'istá', 'rezerva']
        ]
      },
      {
        title: 'Porovnanie prístupov účtovania rezerv',
        type: 'comparison',
        headers: ['Druh rezervy', 'Prístup', 'Tvorba', 'Použitie', 'Zrušenie nepotrebnej časti'],
        rows: [
          ['Rezervy súvisiace s obstaraním majetku (napr. dodávka bez FA)', 'Súvahový (bez vplyvu na VH)', 'Majetok (04x, 111, 131) / 323', '323 / 321 (záväzok)', '323 / účet majetku (opačne)'],
          ['Rezervy na náklady (dovolenky, audit, DP, pokuty, reklamácie)', 'Výsledkový (s vplyvom na VH)', '5xx / 323 (451, 459)', '323 / 321 (331, 336)', '323 / 5xx (opačne)'],
          ['Rezervy na bonusy, rabaty, skontá a vrátenie kúpnej ceny', 'Výsledkový (s vplyvom na VH)', '601, 602, 604 / 323', '323 / 311 (neinkasovaná) alebo 323 / 325 (inkasovaná)', '323 / 601, 602, 604']
        ]
      },
      {
        title: 'Dotácie (účty 346 a 347)',
        type: 'cards',
        items: [
          {
            heading: 'Podstata a účty dotácií',
            points: [
              'Nenávratné poskytnutie peňažných prostriedkov zo ŠR, rozpočtov miest, obcí, VÚC, štátnych fondov alebo od vládnych organizácií na vopred stanovený účel.',
              'Účet 346 – Dotácie zo štátneho rozpočtu (vrátane prostriedkov Európskej únie).',
              'Účet 347 – Ostatné dotácie (z iných zdrojov ako ŠR a EÚ).'
            ]
          },
          {
            heading: 'Pravidlo účtovania do výnosov (648)',
            points: [
              'Dotácia na odpisovaný DM -> 346 / 384 a do výnosov (384 / 648) sa rozpúšťa postupne vo výške alikvotnej časti odpisov.',
              'Dotácia na neodpisovaný DHM (pozemky) -> účtuje sa priamo do výnosov 346 / 648!',
              'Dotácia na materiál -> 346 / 384, do výnosov (384 / 648) pri spotrebe materiálu.',
              'Dotácia na úhradu nákladov -> 346 / 384 a 384 / 648 v období vzniku kompenzovaných nákladov (dotácia na minulé náklady alebo okamžitá výpomoc priamo do 648).'
            ]
          }
        ]
      },
      {
        title: 'Prehľad predkontácií dotácií zo ŠR (Slajdy 19, 20, 22)',
        type: 'journal',
        rows: [
          { doc: 'IÚD', text: 'Nárok na dotáciu na odpisovaný DM zo ŠR', md: '346', d: '384' },
          { doc: 'VBÚ', text: 'Pripísanie dotácie zo ŠR na bankový účet', md: '221', d: '346' },
          { doc: 'IÚD', text: 'Zúčtovanie alikvotnej časti 384 (odpisovaný DM) do výnosov', md: '384', d: '648' },
          { doc: 'IÚD', text: 'Nárok na dotáciu na neodpisovaný DHM zo ŠR', md: '346', d: '648' },
          { doc: 'PFA', text: 'Nákup neodpisovaného DHM na faktúru (v prezentácii skrátene ako 42)', md: '042', d: '321' },
          { doc: 'IÚD', text: 'Zaradenie neodpisovaného DHM do používania', md: '03x', d: '042' },
          { doc: 'IÚD', text: 'Nárok na dotáciu na materiál zo ŠR', md: '346', d: '384' },
          { doc: 'IÚD', text: 'Nárok na dotáciu na úhradu nákladov (náklady ešte nevznikli)', md: '346', d: '384' },
          { doc: 'IÚD', text: 'Zúčtovanie dotácie na úhradu nákladov pri vzniku nákladov', md: '384', d: '648' }
        ]
      }
    ],
    exercises: [
      {
        id: 'm2-ex1',
        title: 'Príklad A: Rezerva na nevyčerpané dovolenky – Variant A a B (Slajd 13)',
        description: 'ÚJ ku dňu ÚZ za ÚO 01 vyčíslila rezervu na nevyčerpané dovolenky: mzdy 525,46 € a zákonné SP a ZP zamestnávateľa 184,95 €. V ÚO 02 bola skutočnosť: A) mzdy 548,56 € + odvody 193,09 €; B) mzdy 518,36 € + odvody 182,46 €.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'ÚO 01: Tvorba rezervy na mzdy za nevyčerpané dovolenky', amount: '525.46', md: '521', d: '323', hint: 'Výsledkový prístup: 521 / 323 v sume 525,46 €.' },
          { id: 'r2', doc: 'IÚD', text: 'ÚO 01: Tvorba rezervy na SP a ZP za nevyčerpané dovolenky', amount: '184.95', md: '524', d: '323', hint: 'Odvody zamestnávateľa: 524 / 323 v sume 184,95 €.' },
          { id: 'r3', doc: 'ZVL', text: 'Variant A – použitie rezervy na náhradu mzdy (525,46 €)', amount: '525.46', md: '323', d: '331', hint: 'Rezerva sa použije do výšky vytvorenej sumy 525,46 €.' },
          { id: 'r4', doc: 'ZVL', text: 'Variant A – rozdiel mzdy nad výšku rezervy (548,56 − 525,46)', amount: '23.10', md: '521', d: '331', hint: 'Prekročenie rezervy ide priamo do nákladov: 548,56 − 525,46 = 23,10 €.' },
          { id: 'r5', doc: 'ZVL', text: 'Variant A – použitie rezervy na odvody SP a ZP (184,95 €)', amount: '184.95', md: '323', d: '336', hint: 'Použitie rezervy 184,95 € na 323 / 336.' },
          { id: 'r6', doc: 'ZVL', text: 'Variant A – rozdiel odvodov nad výšku rezervy (193,09 − 184,95)', amount: '8.14', md: '524', d: '336', hint: '193,09 − 184,95 = 8,14 € na 524 / 336.' },
          { id: 'r7', doc: 'ZVL', text: 'Variant B – použitie rezervy na náhradu mzdy (skutočnosť 518,36 €)', amount: '518.36', md: '323', d: '331', hint: 'Keďže skutočnosť je nižšia ako rezerva, použije sa len 518,36 €.' },
          { id: 'r8', doc: 'IÚD', text: 'Variant B – zrušenie nepotrebnej časti rezervy na mzdy (525,46 − 518,36)', amount: '7.10', md: '323', d: '521', hint: 'Nepotrebná časť rezervy 7,10 € sa zruší opačne: 323 / 521.' },
          { id: 'r9', doc: 'ZVL', text: 'Variant B – použitie rezervy na odvody SP a ZP (skutočnosť 182,46 €)', amount: '182.46', md: '323', d: '336', hint: 'Použitie rezervy vo výške skutočných odvodov 182,46 €.' },
          { id: 'r10', doc: 'IÚD', text: 'Variant B – zrušenie nepotrebnej časti rezervy na odvody (184,95 − 182,46)', amount: '2.49', md: '323', d: '524', hint: 'Zrušenie zostatku 184,95 − 182,46 = 2,49 € na 323 / 524.' }
        ]
      },
      {
        id: 'm2-ex2',
        title: 'Príklad B: Rezerva na audit ÚZ a daňové priznanie (PDF Príklad 3)',
        description: 'Platiteľ DPH (sadzba 23 %, ako vyplýva z DPH 460 € pri základe 2 000 € v zadaní). V ÚO 01 tvoril rezervu na overenie ÚZ a výročnej správy 5 000 € a rezervu na daňové priznanie 3 000 €. V ÚO 02 prijal FA za audit 6 000 € bez DPH a FA za DP 2 460 € s DPH (2 000 € + 460 € DPH) a obe uhradil.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'ÚO 01: Tvorba rezervy na overenie ÚZ a výročnej správy', amount: '5000', md: '518', d: '323', hint: 'Služby audítora patria na 518 / 323.' },
          { id: 'r2', doc: 'IÚD', text: 'ÚO 01: Tvorba rezervy na zostavenie daňového priznania', amount: '3000', md: '518', d: '323', hint: 'Daňové poradenstvo patrí na 518 / 323.' },
          { id: 'r3', doc: 'PFA', text: 'ÚO 02: FA za audit – a) použitie rezervy', amount: '5000', md: '323', d: '321', hint: 'Použitie rezervy 5 000 € oproti dodávateľovi 321.' },
          { id: 'r4', doc: 'PFA', text: 'ÚO 02: FA za audit – b) rozdiel do nákladov (6 000 − 5 000)', amount: '1000', md: '518', d: '321', hint: 'Rozdiel nad rezervu ide do nákladov 518 / 321.' },
          { id: 'r5', doc: 'PFA', text: 'ÚO 02: FA za audit – c) DPH 23 % zo 6 000 €', amount: '1380', md: '343', d: '321', hint: '6 000 × 23 % = 1 380 € (343 / 321). Spolu FA = 7 380 €.' },
          { id: 'r6', doc: 'VBÚ', text: 'ÚO 02: Úhrada FA za audit', amount: '7380', md: '321', d: '221', hint: '5 000 + 1 000 + 1 380 = 7 380 €.' },
          { id: 'r7', doc: 'PFA', text: 'ÚO 02: FA za zostavenie DP – a) použitie rezervy', amount: '2000', md: '323', d: '321', hint: 'Cena služby bez DPH je 2 000 € -> použitie rezervy 323 / 321.' },
          { id: 'r8', doc: 'PFA', text: 'ÚO 02: FA za zostavenie DP – b) DPH 23 %', amount: '460', md: '343', d: '321', hint: 'DPH zo zadania je 460 € (343 / 321). Spolu FA = 2 460 €.' },
          { id: 'r9', doc: 'IÚD', text: 'ÚO 02: Zrušenie nepotrebnej časti rezervy na DP (3 000 − 2 000)', amount: '1000', md: '323', d: '518', hint: 'Zostatok rezervy 1 000 € sa zruší opačným zápisom 323 / 518.' },
          { id: 'r10', doc: 'VBÚ', text: 'ÚO 02: Úhrada FA za zostavenie DP', amount: '2460', md: '321', d: '221', hint: 'Úhrada celkovej sumy 2 460 € z bankového účtu.' }
        ]
      },
      {
        id: 'm2-ex3',
        title: 'Príklad C: Rezerva na obstaranie materiálu – nižšia a vyššia FA (PDF Príklady 1 a 2)',
        description: 'V ÚO 01 bol dodaný materiál s dodacím listom (odhad 2 000 € bez DPH), FA neprišla do zostavenia ÚZ. V ÚO 02 prišla FA: Príklad 1 = 1 500 € bez DPH (+ 23 % DPH); Príklad 2 = 2 200 € bez DPH (+ 23 % DPH).',
        rows: [
          { id: 'r1', doc: 'IÚD/PRÍ', text: 'Príklad 1 (ÚO 01): Príjem materiálu na sklad v odhadnutej cene', amount: '2000', md: '112', d: '111', hint: 'Príjem na sklad: 112 / 111 v sume 2 000 €.' },
          { id: 'r2', doc: 'IÚD', text: 'Príklad 1 (ÚO 01): Tvorba rezervy na nevyfakturovanú dodávku materiálu', amount: '2000', md: '111', d: '323', hint: 'Súvahový prístup: 111 / 323 v sume 2 000 €.' },
          { id: 'r3', doc: 'PFA', text: 'Príklad 1 (ÚO 02): Prijatá FA (1 500 €) – použitie rezervy', amount: '1500', md: '323', d: '321', hint: 'Použije sa rezerva vo výške skutočnej ceny bez DPH (1 500 €).' },
          { id: 'r4', doc: 'PFA', text: 'Príklad 1 (ÚO 02): DPH 23 % z 1 500 €', amount: '345', md: '343', d: '321', hint: '1 500 × 23 % = 345 €.' },
          { id: 'r5', doc: 'IÚD/PRÍ', text: 'Príklad 1 (ÚO 02): Zrušenie nepotrebnej časti rezervy (zníženie ocenenia materiálu)', amount: '500', md: '323', d: '112', hint: 'Zostatok rezervy 2 000 − 1 500 = 500 € zníži ocenenie materiálu na sklade (323 / 112).' },
          { id: 'r6', doc: 'VBÚ', text: 'Príklad 1 (ÚO 02): Úhrada faktúry za materiál', amount: '1845', md: '321', d: '221', hint: '1 500 + 345 = 1 845 €.' },
          { id: 'r7', doc: 'PFA', text: 'Príklad 2 (ÚO 02): FA na 2 200 € – a) použitie rezervy', amount: '2000', md: '323', d: '321', hint: 'Použitie rezervy 2 000 €.' },
          { id: 'r8', doc: 'PFA', text: 'Príklad 2 (ÚO 02): b) rozdiel nad rezervu (zvýšenie obstarania)', amount: '200', md: '111', d: '321', hint: '2 200 − 2 000 = 200 € na kalkulačný účet 111 / 321.' },
          { id: 'r9', doc: 'PFA', text: 'Príklad 2 (ÚO 02): c) DPH 23 % z 2 200 €', amount: '506', md: '343', d: '321', hint: '2 200 × 23 % = 506 €.' },
          { id: 'r10', doc: 'IÚD/PRÍ', text: 'Príklad 2 (ÚO 02): Úprava ocenenia materiálu na sklade – zvýšenie', amount: '200', md: '112', d: '111', hint: 'Zvýšenie ocenenia na sklade: 112 / 111 v sume 200 €.' }
        ]
      },
      {
        id: 'm2-ex4',
        title: 'Príklad D: Bezodplatné nadobudnutie stroja od nespoločníka (PDF Príklad 4)',
        description: 'ÚJ A dostala v ÚO 01 od ÚJ B (nie je spoločníkom) bezodplatne stroj v cene 6 000 €. Odpisy v ÚO 01 = 1 500 €, v ÚO 02 = 1 500 €.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'ÚO 01: Obstaranie stroja bezodplatne od nespoločníka', amount: '6000', md: '042', d: '384', hint: 'Odpisovaný DM darovaný od nespoločníka sa účtuje cez výnosy budúcich období: 042 / 384.' },
          { id: 'r2', doc: 'IÚD/PZÚ', text: 'ÚO 01: Zaradenie stroja do používania', amount: '6000', md: '022', d: '042', hint: 'Zaradenie DHM na 022 / 042.' },
          { id: 'r3', doc: 'IÚD', text: 'ÚO 01: Odpis stroja za ÚO 01', amount: '1500', md: '551', d: '082', hint: 'Ročný účtovný odpis 1 500 €.' },
          { id: 'r4', doc: 'IÚD', text: 'ÚO 01: Zúčtovanie výnosov budúcich období do výnosov ÚO 01', amount: '1500', md: '384', d: '648', hint: 'Rozpustenie 384 do výnosov vo výške odpisu: 384 / 648.' },
          { id: 'r5', doc: 'IÚD', text: 'ÚO 02: Odpis stroja za ÚO 02', amount: '1500', md: '551', d: '082', hint: 'Ročný odpis za ÚO 02 = 1 500 €.' },
          { id: 'r6', doc: 'IÚD', text: 'ÚO 02: Zúčtovanie výnosov budúcich období do výnosov ÚO 02', amount: '1500', md: '384', d: '648', hint: 'Alikvotné rozpustenie 384 / 648 = 1 500 €.' }
        ]
      },
      {
        id: 'm2-ex5',
        title: 'Príklad E: Dotácia zo ŠR na stroj so zálohovou platbou (PDF Príklad 5)',
        description: 'Platiteľ DPH (23 % DPH). Zálohová dotácia zo ŠR pripísaná na BÚ = 130 000 €. Náklady na stroj: kúpa 120 000 €, preprava 1 000 €, montáž 5 000 € (+ DPH). Ročný odpis = 25 200 €. Nevyčerpaná dotácia sa vracia.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: '1. Nárok na dotáciu zo ŠR', amount: '130000', md: '346', d: '384', hint: 'Dotácia na odpisovaný DM zo ŠR: 346 / 384.' },
          { id: 'r2', doc: 'VBÚ', text: '2. Príjem dotácie na bankový účet', amount: '130000', md: '221', d: '346', hint: 'Pripísanie zálohovej platby dotácie na BÚ.' },
          { id: 'r3', doc: 'PFA', text: '3a. Prijatá FA za nákup stroja – cena bez DPH', amount: '120000', md: '042', d: '321', hint: 'Obstaranie DHM bez DPH na 042 / 321.' },
          { id: 'r4', doc: 'PFA', text: '3b. DPH 23 % z nákupu stroja', amount: '27600', md: '343', d: '321', hint: '120 000 × 23 % = 27 600 €.' },
          { id: 'r5', doc: 'PFA', text: '4a. Prijatá FA za prepravu stroja – cena bez DPH', amount: '1000', md: '042', d: '321', hint: 'Vedľajšie náklady obstarania patria na 042.' },
          { id: 'r6', doc: 'PFA', text: '5a. Prijatá FA za montáž stroja – cena bez DPH', amount: '5000', md: '042', d: '321', hint: 'Montáž a nastavenie vstupujú do OC na 042.' },
          { id: 'r7', doc: 'PZÚ', text: '6. Uvedenie stroja do používania (120 000 + 1 000 + 5 000)', amount: '126000', md: '022', d: '042', hint: 'Celková OC stroja = 126 000 € (022 / 042).' },
          { id: 'r8', doc: 'IÚD', text: '8. Zaúčtovanie účtovných odpisov (126 000 / 5 rokov)', amount: '25200', md: '551', d: '082', hint: 'Odpisy za ÚO 01 = 25 200 €.' },
          { id: 'r9', doc: 'IÚD', text: '9. Zúčtovanie časti dotácie do výnosov bežného ÚO', amount: '25200', md: '384', d: '648', hint: 'Stroj je 100 % financovaný dotáciou, zúčtujeme 100 % odpisu: 384 / 648.' },
          { id: 'r10', doc: 'IÚD', text: '10. Predpis vratky nevyčerpanej časti dotácie (130 000 − 126 000)', amount: '4000', md: '384', d: '346', hint: 'Nevyčerpaných 4 000 € znižuje 384 a predpisuje sa záväzok vrátenia na D 346.' },
          { id: 'r11', doc: 'VBÚ', text: '11. Vrátenie nevyčerpanej časti dotácie z BÚ', amount: '4000', md: '346', d: '221', hint: 'Úhrada vratky dotácie z bankového účtu.' }
        ]
      }
    ]
  },
  {
    id: 3,
    shortTitle: 'Časové rozlíšenie',
    title: '3. Časové rozlíšenie nákladov a výnosov',
    subtitle: '§ 5 a § 56 Postupov účtovania • Akruálny princíp a účty 381–385',
    objectives: [
      'Pochopiť akruálny princíp a rozdiel medzi užším a širším chápaním časového rozlíšenia.',
      'Vymenovať 3 povinné podmienky na účtovanie ČR a presne rozlíšiť účty 381–385.',
      'Ovládať zákaz časového rozlišovania (§ 56 PÚ) vrátane výnimky pre vopred platené služby.',
      'Porovnať úľavy od časového rozlišovania pre mikro ÚJ verzus malé a veľké ÚJ.'
    ],
    sections: [
      {
        title: 'Podstata a podmienky časového rozlíšenia (§ 5 PÚ)',
        type: 'cards',
        items: [
          {
            heading: 'Akruálny princíp a chápanie ČR',
            points: [
              'ÚJ musí účtovať a vykazovať náklady a výnosy v účtovnom období, s ktorým časovo a vecne súvisia (riešenie časového nesúladu medzi vznikom N/V a výdavkami/príjmami).',
              'V užšom chápaní: vzťah medzi nákladom a výdavkom, výnosom a príjmom (účtová skupina 38).',
              'V širšom chápaní: vedie aj k účtovaniu rezerv, odloženej dane z príjmov, opravných položiek či odhadovaných súm pohľadávok.'
            ]
          },
          {
            heading: '3 nevyhnutné kritériá na zaúčtovanie ČR',
            points: [
              '1. Známy vecný obsah (čo sa časovo rozlišuje).',
              '2. Známa presná suma.',
              '3. Známe účtovné obdobie, ktorého sa prípad týka.',
              'ČR predstavuje interný zúčtovací vzťah.'
            ]
          }
        ]
      },
      {
        title: 'Prehľadová tabuľka účtov ÚS 38 – Časové rozlíšenie N a V',
        type: 'comparison',
        headers: ['Účet', 'Názov', 'Bežné ÚO', 'Nasledujúce ÚO', 'Charakter (A/P) a príklady'],
        rows: [
          ['381', 'Náklady budúcich období', 'Výdavok', 'Náklad', 'Aktívum (pohľadávka) – vopred platené nájomné, vopred platené poistenie'],
          ['382', 'Komplexné náklady budúcich období', 'Výdavok', 'Náklad', 'Aktívum – rôzne druhy nákladov na konkrétny účel patriace do budúceho ÚO (382 / 655)'],
          ['383', 'Výdavky budúcich období', 'Náklad', 'Výdavok', 'Pasívum (záväzok) – nájomné alebo prijaté služby platené pozadu'],
          ['384', 'Výnosy budúcich období', 'Príjem', 'Výnos', 'Pasívum (záväzok) – vopred prijaté nájomné, predplatné, dotácie, dar odpisovaného DM, prebytok odpisovaného DM, emisné kvóty, preložky rozvodných zariadení'],
          ['385', 'Príjmy budúcich období', 'Výnos', 'Príjem', 'Aktívum (pohľadávka) – nájomné prijaté pozadu, služby prijaté pozadu']
        ]
      },
      {
        title: 'Zákaz časového rozlišovania (§ 56 PÚ)',
        type: 'note',
        callout: 'danger',
        text: 'Nesmú sa časovo rozlišovať: náklady na prípravu a zábeh výkonov, náklady spojené s premenou spoločností a zmenou právnej formy, náklady na získanie vlastného imania, školenia, semináre, marketingové a iné štúdie, prieskum trhu, získanie noriem a certifikátov, uvedenie výrobkov na trh, reštrukturalizáciu a reorganizáciu, rozšírenie výroby, reklamu a propagáciu, pokuty, penále, manká a škody. VÝNIMKA: Ak sú tieto náklady spojené so službami, ktoré sú vopred platené (napr. vopred zaplatené nájomné reklamných plôch), musia sa časovo rozlíšiť cez 381!'
      },
      {
        title: 'Porovnanie osobitostí účtovania ČR: Mikro ÚJ vs. Malé a veľké ÚJ',
        type: 'comparison',
        headers: ['Veľkostná skupina', 'Pravidlo výnimky z ČR', 'Posudzované podmienky', 'Povinné výnimky (vždy účtovať)'],
        rows: [
          ['Mikro účtovná jednotka', 'Nie je potrebné účtovať ČR pre nevýznamný a stále sa opakujúci ÚP týkajúci sa N a V medzi dvoma účtovnými obdobiami.', 'Významnosť ÚP, frekvencia výskytu ÚP, časové vymedzenie ÚP.', 'VŽDY musí účtovať ČR prípadu týkajúceho sa dotácií a emisných kvót!'],
          ['Malé a veľké účtovné jednotky', 'ČR nákladov a výnosov účtujú; nie je potrebné iba pri nevýznamnom a stále sa opakujúcom ÚP týkajúcom sa posledného a prvého mesiaca ÚO.', 'Významnosť ÚP, frekvencia výskytu ÚP, časové vymedzenie ÚP.', 'Všetky ostatné prípady (napr. presahujúce 1. a posledný mesiac, dotácie a pod.) musia časovo rozlišovať.']
        ]
      },
      {
        title: 'Riešené predkontácie pre komplexné NBO a scenáre AVI & NAJOM',
        type: 'journal',
        rows: [
          { doc: 'IÚD', text: 'Komplexné NBO: vznik rôznych nákladov podľa druhov', md: '5xx', d: '321, 221, 331, 336...' },
          { doc: 'IÚD', text: 'Komplexné NBO: aktivácia (zúčtovanie na budúce obdobia)', md: '382', d: '655' },
          { doc: 'PFA', text: 'Nájomca (vopred): časť na bežný rok / časť na budúci rok', md: '518 / 381', d: '321' },
          { doc: 'IÚD', text: 'Nájomca (pozadu): náklad bežného obdobia bez faktúry', md: '518', d: '383' },
          { doc: 'VFA', text: 'Prenajímateľ (vopred): tržba bežného roka / budúceho roka', md: '311', d: '602 / 384' },
          { doc: 'IÚD', text: 'Prenajímateľ (pozadu): výnos bežného obdobia bez faktúry', md: '385', d: '602' }
        ]
      }
    ],
    exercises: [
      {
        id: 'm3-ex1',
        title: 'Príklad 1: AVI, s. r. o. – Nájomné platené vopred (účet 381)',
        description: 'Spoločnosť AVI, s. r. o. si prenajala priestory od NAJOM, s. r. o. od 1. 10. 20x1 do 30. 9. 20x2. Ročné nájomné je 240 000 € (20 000 €/mesiac). Faktúra prišla a bola uhradená v roku 20x1.',
        rows: [
          { id: 'r1', doc: 'PFA', text: '20x1: Nájomné pripadajúce na 1. 10. – 31. 12. 20x1 (3 mesiace)', amount: '60000', md: '518', d: '321', hint: '240 000 × 3/12 = 60 000 € do nákladov bežného roka 20x1.' },
          { id: 'r2', doc: 'PFA', text: '20x1: Nájomné pripadajúce na 1. 1. – 30. 9. 20x2 (9 mesiacov)', amount: '180000', md: '381', d: '321', hint: '240 000 × 9/12 = 180 000 € ako náklady budúcich období (381).' },
          { id: 'r3', doc: 'VBÚ', text: '20x1: Úhrada faktúry spoločnosti NAJOM, s. r. o.', amount: '240000', md: '321', d: '221', hint: 'Úhrada celkovej faktúry 240 000 € z BÚ.' },
          { id: 'r4', doc: 'IÚD', text: '20x2: Zúčtovanie nákladov pripadajúcich na 1. 1. – 30. 9. 20x2', amount: '180000', md: '518', d: '381', hint: 'V roku 20x2 sa 180 000 € rozpustí z účtu 381 do nákladov 518.' }
        ]
      },
      {
        id: 'm3-ex2',
        title: 'Príklad 2: AVI, s. r. o. – Nájomné platené pozadu (účet 383)',
        description: 'Spoločnosť AVI, s. r. o. si prenajala priestory od NAJOM, s. r. o. na obdobie 1. 10. 20x1 – 30. 9. 20x2 (ročné nájomné 240 000 €), avšak NAJOM, s. r. o. vystaví faktúru až v januári 20x2.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: '20x1: Zaúčtovanie nájomného za užívané priestory (1. 10. – 31. 12. 20x1)', amount: '60000', md: '518', d: '383', hint: 'Náklad patrí do 20x1, ale výdavok nastane až v 20x2 -> 518 / 383 (60 000 €).' },
          { id: 'r2', doc: 'PFA', text: '20x2: FA od NAJOM – časť pripadajúca na 1. 1. – 30. 9. 20x2', amount: '180000', md: '518', d: '321', hint: '9 mesiacov roku 20x2 ide priamo na 518 / 321 (180 000 €).' },
          { id: 'r3', doc: 'PFA', text: '20x2: FA od NAJOM – zúčtovanie výdavkov budúcich období', amount: '60000', md: '383', d: '321', hint: 'Záväzok z účtu 383 za rok 20x1 (60 000 €) sa zúčtuje oproti dodávateľom 321.' },
          { id: 'r4', doc: 'VBÚ', text: '20x2: Úhrada celej faktúry spoločnosti NAJOM, s. r. o.', amount: '240000', md: '321', d: '221', hint: 'Úhrada celých 240 000 €.' }
        ]
      },
      {
        id: 'm3-ex3',
        title: 'Príklad 3: NAJOM, s. r. o. – Nájomné prijaté vopred (účet 384)',
        description: 'Pohľad prenajímateľa NAJOM, s. r. o. pri fakturácii v roku 20x1 na obdobie 1. 10. 20x1 – 30. 9. 20x2 (240 000 €).',
        rows: [
          { id: 'r1', doc: 'VFA', text: '20x1: VFA – výnosy pripadajúce na 1. 10. – 31. 12. 20x1', amount: '60000', md: '311', d: '602', hint: '3 mesiace roka 20x1 sú výnosom bežného roka (311 / 602).' },
          { id: 'r2', doc: 'VFA', text: '20x1: VFA – výnosy pripadajúce na 1. 1. – 30. 9. 20x2', amount: '180000', md: '311', d: '384', hint: '9 mesiacov roka 20x2 sú výnosy budúcich období (311 / 384).' },
          { id: 'r3', doc: 'VBÚ', text: '20x1: Inkaso faktúry od AVI, s. r. o.', amount: '240000', md: '221', d: '311', hint: 'Príjem 240 000 € na bankový účet.' },
          { id: 'r4', doc: 'IÚD', text: '20x2: Zúčtovanie výnosov pripadajúcich na 1. 1. – 30. 9. 20x2', amount: '180000', md: '384', d: '602', hint: 'Rozpustenie 384 do výnosov roka 20x2 (384 / 602).' }
        ]
      },
      {
        id: 'm3-ex4',
        title: 'Príklad 4: NAJOM, s. r. o. – Nájomné prijaté pozadu (účet 385)',
        description: 'Pohľad prenajímateľa NAJOM, s. r. o. na obdobie 1. 10. 20x1 – 30. 9. 20x2 (ročné nájomné 240 000 €), keď vystaví faktúru až v januári 20x2.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: '20x1: Zaúčtovanie výnosov z prenájmu za 1. 10. – 31. 12. 20x1', amount: '60000', md: '385', d: '602', hint: 'Výnos patrí do 20x1, ale príjem bude až v 20x2 -> 385 / 602 (60 000 €).' },
          { id: 'r2', doc: 'VFA', text: '20x2: VFA – výnosy pripadajúce na 1. 1. – 30. 9. 20x2', amount: '180000', md: '311', d: '602', hint: 'Výnosy roka 20x2 (180 000 €) idú priamo na 311 / 602.' },
          { id: 'r3', doc: 'VFA', text: '20x2: VFA – zúčtovanie príjmov budúcich období z roku 20x1', amount: '60000', md: '311', d: '385', hint: 'Preúčtovanie časovo rozlíšenej pohľadávky z účtu 385 na odberateľov 311.' },
          { id: 'r4', doc: 'VBÚ', text: '20x2: Inkaso faktúry od AVI, s. r. o.', amount: '240000', md: '221', d: '311', hint: 'Inkaso celej sumy 240 000 €.' }
        ]
      }
    ]
  },
  {
    id: 4,
    shortTitle: 'Cenné papiere (DFM/KFM)',
    title: '4. Cenné papiere a podiely (DFM a KFM)',
    subtitle: 'Zákon č. 566/2001 Z. z., § 61 ObZ, § 13 ods. 8 a § 14 PÚ • Účtové skupiny 06 a 25',
    objectives: [
      'Ovládať právnu úpravu, podobu (listinný vs. zaknihovaný) a formu (na meno, na rad, na doručiteľa) cenných papierov.',
      'Rozlíšiť dlhodobý finančný majetok (061–069) a krátkodobý finančný majetok (251–259).',
      'Účtovať obstaranie, dividendy, predaj CP, vlastné akcie (252), vlastné dlhopisy (255) a dlhopisy držané do splatnosti.',
      'Aplikovať oceňovanie ku dňu ÚZ (OC, reálna hodnota, metóda vlastného imania, alikvotný úrokový výnos, pravidlá pre mikro ÚJ).'
    ],
    sections: [
      {
        title: 'Právna úprava, podoba, forma a členenie cenných papierov',
        type: 'cards',
        items: [
          {
            heading: 'Základné pojmy a právne normy',
            points: [
              'CP (§ 2 zákona č. 566/2001 Z. z.): peniazmi oceniteľný zápis v zákonom ustanovenej podobe a forme, s ktorým sú spojené práva.',
              'Podiel (§ 61 Obchodného zákonníka č. 513/1991 Zb.): miera účasti spoločníka na čistom obchodnom imaní spoločnosti. Akcie (a.s., j.s.a.) sa vykazujú ako DFM alebo KFM; podiely (s.r.o., k.s., v.o.s., družstvo) sa vykazujú VŽDY ako DFM!',
              'Prechod CP = zmena majiteľa na základe dedičstva alebo zákona; Prevod CP = na základe zmluvy (odplatný prevod je predaj).'
            ]
          },
          {
            heading: 'Podoba a forma (prevoditeľnosť) CP',
            points: [
              'Podoba: listinný CP vs. zaknihovaný (dematerializovaný) CP. Len podobu zaknihovaného CP môžu mať: akcie na doručiteľa, podielové listy uzavretých podielových fondov, podielové listy otvorených podielových fondov na doručiteľa, dlhopisy na doručiteľa, investičné certifikáty a pokladničné poukážky.',
              'Forma: na meno (au nom – napr. akcie, vkladné knižky), na rad (ordpapier – napr. zmenky), na doručiteľa (au porter – napr. akcie, dlhopisy). Listinné vkladové listy a vkladné knižky môžu mať len formu na meno.',
              'Podľa výnosu: s pevným výnosom (kupónové CP a diskontované CP) a s premenlivým výnosom (dividendy, podiely na zisku).'
            ]
          }
        ]
      },
      {
        title: 'Prehľad účtov DFM (ÚS 06) a KFM (ÚS 25)',
        type: 'comparison',
        headers: ['Účet DFM', 'Názov účtu DFM', 'Účet KFM', 'Názov účtu KFM'],
        rows: [
          ['061', 'Podielové CP a podiely v dcérskej ÚJ', '251', 'Majetkové CP na obchodovanie'],
          ['062', 'Podielové CP a podiely s podielovou účasťou (min. 20 %)', '252', 'Vlastné akcie a vlastné obchodné podiely'],
          ['063', 'Realizovateľné cenné papiere a podiely', '253', 'Dlhové cenné papiere na obchodovanie'],
          ['065', 'Dlhové cenné papiere držané do splatnosti', '255', 'Vlastné dlhopisy'],
          ['066', 'Pôžičky prepojeným ÚJ a ÚJ s podielovou účasťou', '256', 'Dlhové CP so splatnosťou do 1 roka držané do splatnosti'],
          ['067', 'Ostatné pôžičky', '257', 'Ostatné realizovateľné cenné papiere'],
          ['069', 'Ostatný DFM (diela, zbierky, drahé kovy, pozemky)', '259', 'Obstaranie krátkodobého finančného majetku'],
          ['043', 'Obstaranie dlhodobého finančného majetku', '—', '(Pre KFM slúži na obstaranie účet 259)']
        ]
      },
      {
        title: 'Oceňovanie CP pri obstaraní, úbytku a ku dňu ÚZ',
        type: 'comparison',
        headers: ['Druh CP / kategória', 'Prvotné ocenenie', 'Ocenenie k súvahovému dňu', 'Mikro ÚJ (§ 25 ods. 7 ZoÚ, § 14 ods. 19 PÚ)'],
        rows: [
          ['061, 062 (dcérske a podielová účasť)', 'Obstarávacia cena (OC)', 'OC (možná OP 565/096) ALEBO voliteľná metóda vlastného imania (414)', 'Prvotne OC; metódu VI nepoužíva, o zmene RH neúčtuje'],
          ['251 (majetkové CP na obchodovanie)', 'Reálna hodnota (RH) – ak nie je, prvotné ocenenie', 'RH – zmena výsledkovo: 251 / 664 (rast) alebo 564 / 251 (pokles)', 'Prvotne OC; ku dňu ÚZ NEÚČTUJE o zmene RH!'],
          ['253 (dlhové CP na obchodovanie)', 'Reálna hodnota (RH)', 'Kupónové: zmena RH na 253 / 666 alebo 566 / 253. Diskontované: súčasť úrokového výnosu', 'Prvotne OC; ku dňu ÚZ NEÚČTUJE o zmene RH!'],
          ['063, 257 (realizovateľné CP)', 'OC (resp. RH)', 'RH na 414 (063 / 414 alebo 414 / 063); pokles pod OC cez OP 565 / 096', 'Prvotne OC; ku dňu ÚZ NEÚČTUJE o zmene RH!'],
          ['065, 256 (dlhové CP držané do splatnosti)', 'OC', 'Nepreceňujú sa RH! Účtuje sa alikvotný úrokový výnos: 065 / 665 alebo 256 / 666', 'Oceňuje OC + alikvotný úrokový výnos']
        ]
      },
      {
        title: 'Kľúčové predkontácie pre DFM a KFM (Slajdy 4–20)',
        type: 'journal',
        rows: [
          { doc: 'IÚD', text: 'Upísanie akcií (min. 20 % podiel) / nákup CP', md: '043', d: '367 / 379' },
          { doc: 'IÚD', text: 'Zaradenie DFM do majetku / úbytok pri predaji', md: '061–069 / 561', d: '043 / 061–063' },
          { doc: 'IÚD', text: 'Nárok na dividendu z DFM (prepojené 351, menšinové 355)', md: '351, 355', d: '665' },
          { doc: 'IÚD', text: 'Nárok na dividendu z KFM (inkaso 221 / 351, 355)', md: '351, 355', d: '666' },
          { doc: 'IÚD', text: 'Predaj CP: pohľadávka z predaja / úbytok v OC (RH)', md: '378 / 561', d: '661 / 251, 062...' },
          { doc: 'IÚD', text: 'Nákup obrazov/zbierok na uloženie voľných PP a ich predaj', md: '043 -> 069 / 211 / 568', d: '211 -> 043 / 668 / 069' },
          { doc: 'IÚD', text: 'Vlastné akcie: obstaranie -> zaradenie -> zníženie ZI', md: '259 -> 252 -> 419 -> 411', d: '325 -> 259 -> 252 -> 419' },
          { doc: 'IÚD', text: 'Vlastné dlhopisy: emisia -> stiahnutie -> storno nepredaných', md: '375 -> 255 -> 241', d: '241 -> 375 -> 255' },
          { doc: 'IÚD', text: 'Alikvotný úrokový výnos z dlhopisov držaných do splatnosti', md: '065 (256)', d: '665 (666)' }
        ]
      }
    ],
    exercises: [
      {
        id: 'm4-ex1',
        title: 'Príklad A: Metóda vlastného imania a následný predaj (Slajdy 25–29)',
        description: 'ÚJ vlastní 10 000 ks akcií v OC 275 €/ks (spolu 2 750 000 € = 100 % podiel na účte 061). K 31. 12. 01 je VI dcérskej spoločnosti 3 100 000 € (310 €/ks). K 31. 12. 02 klesne VI na 2 000 000 € (200 €/ks). Počas ÚO 03 ÚJ predala 30 % akcií (3 000 ks) za 820 000 €.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'ÚO 01: Zvýšenie hodnoty podielu metódou VI ((310 − 275) × 10 000)', amount: '350000', md: '061', d: '414', hint: 'Nové ocenenie 3 100 000 − pôvodné 2 750 000 = +350 000 € na 061 / 414.' },
          { id: 'r2', doc: 'IÚD', text: 'ÚO 02: Zníženie hodnoty podielu metódou VI ((200 − 310) × 10 000)', amount: '1100000', md: '414', d: '061', hint: '2 000 000 − 3 100 000 = −1 100 000 €. Účet 414 má po tomto zápise zostatok na MD 750 000 €.' },
          { id: 'r3', doc: 'IÚD', text: 'ÚO 03a: Zrušenie alikvotného oceňovacieho rozdielu (30 % zo 750 000 €)', amount: '225000', md: '061', d: '414', hint: 'Pred predajom sa zruší 30 % z kumulovaného oceňovacieho rozdielu 750 000 € (zápis 061 / 414 = 225 000 €).' },
          { id: 'r4', doc: 'IÚD', text: 'ÚO 03b: Predajná cena 3 000 ks akcií', amount: '820000', md: '315', d: '661', hint: 'Tržba z predaja CP (315 / 661, prípadne 378 / 661) = 820 000 €.' },
          { id: 'r5', doc: 'IÚD', text: 'ÚO 03c: Úbytok predaných akcií v pôvodnej OC (3 000 × 275 €)', amount: '825000', md: '561', d: '061', hint: 'Po zrušení oceňovacieho rozdielu je úbytok akcií v OC: 3 000 × 275 = 825 000 € (561 / 061).' },
          { id: 'r6', doc: 'VBÚ', text: 'ÚO 03d: Inkaso za predané akcie na bankový účet', amount: '820000', md: '221', d: '315', hint: 'Inkaso pohľadávky z predaja CP.' }
        ]
      },
      {
        id: 'm4-ex2',
        title: 'Príklad B: Alikvotný úrokový výnos z dlhopisov (Slajd 36)',
        description: 'ÚJ 1. 6. X1 obstarala krátkodobé kupónové dlhopisy držané do splatnosti (do 1 roka) v OC 50 000 €, úrokové sadzba 8 % p.a. Do 31. 12. X1 uplynulo 214 dní. Vypočítajte a zaúčtujte alikvotný úrokový výnos k 31. 12. X1.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: 'Alikvotný úrokový výnos k 31. 12. X1 (50 000 × 8 % / 365 × 214)', amount: '2345.21', md: '256', d: '666', hint: '50 000 × 0,08 / 365 × 214 = 2 345,21 €. Krátkodobé dlhopisy držané do splatnosti sa účtujú 256 / 666.' }
        ]
      },
      {
        id: 'm4-ex3',
        title: 'Príklad C: Vlastné akcie a zníženie ZI – REALITY, a. s. (Zbierka Príklad 6/4)',
        description: 'Neplatiteľ DPH. Základné imanie tvorí 24 ks akcií v menovitej hodnote 1 000 €/ks (spolu 24 000 €). Spoločnosť nakúpila 5 ks vlastných akcií v MH, 3 ks predala v MH a o zvyšné 2 ks znížila základné imanie (správny poplatok 66 €).',
        rows: [
          { id: 'r1', doc: 'IÚD', text: '1. Nákup 5 ks vlastných akcií v menovitej hodnote (5 × 1 000 €)', amount: '5000', md: '259', d: '325', hint: 'Obstaranie KFM sa účtuje cez 259 / 325.' },
          { id: 'r2', doc: 'IÚD', text: '2. Zaradenie vlastných akcií do majetku', amount: '5000', md: '252', d: '259', hint: 'Zaradenie vlastných akcií na účet 252 / 259.' },
          { id: 'r3', doc: 'VBÚ', text: '3. Úhrada za nakúpené vlastné akcie', amount: '5000', md: '325', d: '221', hint: 'Úhrada záväzku z BÚ.' },
          { id: 'r4', doc: 'PPD', text: '4. Predaj 3 ks vlastných akcií v MH v hotovosti (3 × 1 000 €)', amount: '3000', md: '211', d: '661', hint: 'Tržba v hotovosti do pokladnice 211 / 661.' },
          { id: 'r5', doc: 'IÚD', text: '5. Úbytok predaných 3 ks vlastných akcií', amount: '3000', md: '561', d: '252', hint: 'Vyradenie 3 ks vlastných akcií z účtu 252 na 561 / 252.' },
          { id: 'r6', doc: 'IÚD', text: '6. Rozhodnutie o znížení ZI o nepredané 2 ks vlastných akcií', amount: '2000', md: '419', d: '252', hint: 'Dočasné zachytenie zníženia ZI na účte 419 / 252.' },
          { id: 'r7', doc: 'VPD', text: '7. Správny poplatok za zápis zmeny ZI do OR', amount: '66', md: '538', d: '211', hint: 'Správne poplatky patria na účet 538 – Ostatné dane a poplatky.' },
          { id: 'r8', doc: 'IÚD', text: '8. Zápis zníženia ZI do obchodného registra', amount: '2000', md: '411', d: '419', hint: 'Definitívne zníženie základného imania: 411 / 419.' }
        ]
      },
      {
        id: 'm4-ex4',
        title: 'Príklad D: Vlastné dlhopisy – ANITA, s. r. o. (Zbierka Príklad 6/6)',
        description: 'Spoločnosť emitovala krátkodobé dlhopisy za 10 000 €. Polovicu predala (poplatok banke 160 €), nepredanú polovicu stiahla z predaja a neskôr stornovala. Predané dlhopisy predložené po lehote splatnosti vrátane úroku 800 € uhradila z BÚ.',
        rows: [
          { id: 'r1', doc: 'IÚD', text: '1. Emisia krátkodobých dlhopisov', amount: '10000', md: '375', d: '241', hint: 'Pohľadávka z vydaných dlhopisov oproti krátkodobému záväzku 241.' },
          { id: 'r2', doc: 'VBÚ', text: '2a. Predaj polovice emitovaných dlhopisov (inkaso na BÚ)', amount: '5000', md: '221', d: '375', hint: 'Inkaso za polovicu emisie (5 000 €) na 221 / 375.' },
          { id: 'r3', doc: 'VBÚ', text: '2b. Poplatok banke za sprostredkovanie predaja', amount: '160', md: '568', d: '221', hint: 'Finančné poplatky banke: 568 / 221.' },
          { id: 'r4', doc: 'IÚD', text: '3. Stiahnutie nepredanej polovice dlhopisov do majetku', amount: '5000', md: '255', d: '375', hint: 'Zaradenie vlastných nepredaných dlhopisov na 255 / 375.' },
          { id: 'r5', doc: 'IÚD', text: '4b. Predpis úroku z predaných dlhopisov (predloženie na splatenie)', amount: '800', md: '562', d: '241', hint: 'Predpis úrokového nákladu k emitovaným dlhopisom: 562 / 241 (pozn. riadok 4a je len evidencia predloženia dlhopisov v sume 5 000 €).' },
          { id: 'r6', doc: 'IÚD', text: '5. Storno nepredaných vlastných dlhopisov', amount: '5000', md: '241', d: '255', hint: 'Vyradenie nepredaných dlhopisov z evidencie: 241 / 255.' },
          { id: 'r7', doc: 'VBÚ', text: '6. Úhrada za predložené dlhopisy vrátane úroku (5 000 + 800)', amount: '5800', md: '241', d: '221', hint: 'Vyplatenie istiny 5 000 € + úroku 800 € = 5 800 € (241 / 221).' }
        ]
      }
    ]
  }
);
