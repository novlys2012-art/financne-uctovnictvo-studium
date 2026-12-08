window.FU_DATA = window.FU_DATA || {};

window.FU_DATA.flashcards = [
  // Modul 1: Opravné položky
  { id: 'fc-1-1', moduleId: 1, category: 'ucet', front: '09x (napr. 092, 096)', back: 'Opravné položky k dlhodobému majetku (korekčný / pasívny charakter na aktívnej strane)', hint: 'Tvorba na 553 (DHM/DNM) alebo 565 (DFM).' },
  { id: 'fc-1-2', moduleId: 1, category: 'ucet', front: '19x (191–196)', back: 'Opravné položky k zásobám', hint: '191 Materiál, 192–195 Vlastná výroba (61x), 196 Tovar (505).' },
  { id: 'fc-1-3', moduleId: 1, category: 'ucet', front: '391', back: 'Opravná položka k pohľadávkam', hint: 'Tvorba 547 / 391, pri odpise pohľadávky 391 / 311.' },
  { id: 'fc-1-4', moduleId: 1, category: 'ucet', front: '553', back: 'Tvorba a zúčtovanie opravných položiek k dlhodobému majetku', hint: 'Nákladový účet pre OP k DNM a DHM (553 / 091, 092).' },
  { id: 'fc-1-5', moduleId: 1, category: 'definicia', front: 'Čistá realizačná hodnota (ČRH)', back: 'Odhadovaná predajná cena zásob znížená o odhadované náklady na dokončenie a odhadované náklady na uskutočnenie predaja.', hint: 'OP k zásobám = Účtovná hodnota − ČRH.' },
  { id: 'fc-1-6', moduleId: 1, category: 'definicia', front: 'ZDP daňové limity OP k pohľadávkam', back: '> 360 dní: 20 %, > 720 dní: 50 %, > 1 080 dní: 100 %', hint: 'Platí pre nepremlčané pohľadávky po splatnosti zahrnuté do zdaniteľných príjmov.' },
  { id: 'fc-1-7', moduleId: 1, category: 'definicia', front: 'Zákaz tvorby OP podľa PÚ', back: 'Účty 211, 213, 221 (peniaze a banky) a účty 353, 381, 382, 385.', hint: 'K časovému rozlíšeniu a peniazom sa OP nikdy netvoria.' },
  { id: 'fc-1-8', moduleId: 1, category: 'definicia', front: 'Tichá rezerva pri DHM/DNM', back: 'Vzniká vtedy, keď je účtovná hodnota majetku nižšia než jeho predajná cena mínus náklady na predaj alebo PBEÚ.', hint: 'Neúčtuje sa (imparitný princíp), len sa uvádza v poznámkach k ÚZ.' },

  // Modul 2: Rezervy a dotácie
  { id: 'fc-2-1', moduleId: 2, category: 'ucet', front: '323', back: 'Krátkodobé rezervy (účtová trieda 3, Pasíva)', hint: 'Nevyfakturované dodávky s neistou sumou, dovolenky, bonusy/rabaty.' },
  { id: 'fc-2-2', moduleId: 2, category: 'ucet', front: '451', back: 'Rezervy zákonné (dlhodobé, Pasíva)', hint: 'Napr. na uzatváranie a rekultiváciu skládok alebo lesnú pestovnú činnosť.' },
  { id: 'fc-2-3', moduleId: 2, category: 'ucet', front: '459', back: 'Ostatné rezervy (dlhodobé, Pasíva)', hint: 'Napr. dlhodobé rezervy na súdne spory, opravy alebo likvidáciu majetku.' },
  { id: 'fc-2-4', moduleId: 2, category: 'ucet', front: '346 / 347', back: '346 Dotácie zo štátneho rozpočtu (a EÚ) | 347 Ostatné dotácie', hint: 'Pohľadávka/záväzok voči poskytovateľovi dotácie.' },
  { id: 'fc-2-5', moduleId: 2, category: 'definicia', front: 'Súvahový vs. výsledkový prístup pri rezervách', back: 'Súvahový: tvorba na majetok (042 / 323), neovplyvňuje VH. Výsledkový: tvorba na náklady (5xx / 323) alebo na zníženie výnosov (60x / 323).', hint: 'Pri výsledkovom prístupe ovplyvňuje VH okamžite pri tvorbe.' },
  { id: 'fc-2-6', moduleId: 2, category: 'definicia', front: 'Rezervy na bonusy, rabaty a skontá', back: 'Tvoria sa na ťarchu výnosov: 601, 602, 604 / 323. Použitie pri dobropise: 323 / 311 (neinkasovaná) alebo 323 / 325 (inkasovaná).', hint: 'Neúčtujú sa do nákladov 5xx, ale znižujú tržby.' },
  { id: 'fc-2-7', moduleId: 2, category: 'definicia', front: 'Dotácia na odpisovaný vs. neodpisovaný DM', back: 'Odpisovaný DM: 346 / 384 a rozpúšťanie 384 / 648 súbežne s odpismi. Neodpisovaný DHM (pozemok): priamo 346 / 648.', hint: 'Pri vratke nevyčerpanej dotácie: 384 / 346 a 346 / 221.' },
  { id: 'fc-2-8', moduleId: 2, category: 'definicia', front: 'Inventarizácia rezerv (§ 29 ZoÚ)', back: 'Rezervy majú vždy pasívny zostatok a inventarizujú sa dokladovou inventúrou.', hint: 'Posudzuje sa opodstatnenosť dôvodu a odhadovaná výška záväzku.' },

  // Modul 3: Časové rozlíšenie
  { id: 'fc-3-1', moduleId: 3, category: 'ucet', front: '381', back: 'Náklady budúcich období (Aktíva)', hint: 'Výdavok v bežnom ÚO, náklad v budúcich ÚO (napr. poistenie, nájomné vopred).' },
  { id: 'fc-3-2', moduleId: 3, category: 'ucet', front: '382', back: 'Komplexné náklady budúcich období (Aktíva)', hint: 'Tvorba 382 / 655, rozpúšťanie 555 / 382.' },
  { id: 'fc-3-3', moduleId: 3, category: 'ucet', front: '383', back: 'Výdavky budúcich období (Pasíva)', hint: 'Náklad v bežnom ÚO, výdavok v budúcich ÚO (napr. nájomné platené pozadu: 518 / 383).' },
  { id: 'fc-3-4', moduleId: 3, category: 'ucet', front: '384', back: 'Výnosy budúcich období (Pasíva)', hint: 'Príjem v bežnom ÚO, výnos v budúcich ÚO (+ dotácie na odpisovaný DM, prebytok DM, emisné kvóty).' },
  { id: 'fc-3-5', moduleId: 3, category: 'ucet', front: '385', back: 'Príjmy budúcich období (Aktíva)', hint: 'Výnos v bežnom ÚO, príjem v budúcich ÚO (napr. 385 / 602).' },
  { id: 'fc-3-6', moduleId: 3, category: 'definicia', front: '3 podmienky časového rozlíšenia (§ 5 PÚ)', back: '1. Známy vecný obsah, 2. Známa suma, 3. Známe účtovné obdobie, ktorého sa prípad týka.', hint: 'Bez splnenia všetkých 3 podmienok nemožno použiť účty 381–385.' },
  { id: 'fc-3-7', moduleId: 3, category: 'definicia', front: 'Zákaz časového rozlišovania (§ 56 PÚ)', back: 'Založenie/zmena formy, školenia, štúdie, prieskum trhu, certifikáty, reklama, pokuty, manká a škody.', hint: 'Výnimka: vopred platené služby ako nájom reklamnej plochy -> 381.' },
  { id: 'fc-3-8', moduleId: 3, category: 'definicia', front: 'Výnimky pre mikro vs. malé a veľké ÚJ', back: 'Mikro ÚJ nemusí ČR nevýznamný a opakujúci sa prípad medzi 2 ÚO (okrem dotácií a emisných kvót); malé/veľké ÚJ len za posledný a prvý mesiac ÚO.', hint: 'Akruálny princíp je základ, zákon povoľuje zjednodušenie nevýznamných položiek.' },

  // Modul 4: Cenné papiere a podiely
  { id: 'fc-4-1', moduleId: 4, category: 'ucet', front: '061 / 062 / 063', back: '061 Podiely v prepojených ÚJ (>50 %) | 062 Podielová účasť (20–50 %) | 063 Realizovateľné CP (<20 %)', hint: 'Dlhodobý finančný majetok (DFM).' },
  { id: 'fc-4-2', moduleId: 4, category: 'ucet', front: '065 / 256', back: 'Dlhové cenné papiere držané do splatnosti (065 dlhodobé, 256 so splatnosťou do 1 roka)', hint: 'Alikvotný úrokový výnos sa účtuje 065 / 665 alebo 256 / 666.' },
  { id: 'fc-4-3', moduleId: 4, category: 'ucet', front: '251 / 253', back: '251 Majetkové CP na obchodovanie | 253 Dlhové CP na obchodovanie', hint: 'Precenenie na reálnu hodnotu výsledkovo: 251 cez 564/664, 253 cez 566/666.' },
  { id: 'fc-4-4', moduleId: 4, category: 'ucet', front: '252 / 255', back: '252 Vlastné akcie a vlastné obchodné podiely | 255 Vlastné dlhopisy', hint: 'Zánik vlastných akcií znížením ZI: 419 / 252 a 411 / 419.' },
  { id: 'fc-4-5', moduleId: 4, category: 'ucet', front: '351 vs. 355 (Dividendy)', back: '351: nárok na dividendu v prepojenej ÚJ / s podielovou účasťou. 355: menšinové podiely a KFM.', hint: 'Výnosový účet: 665 (DFM) alebo 666 (KFM).' },
  { id: 'fc-4-6', moduleId: 4, category: 'definicia', front: 'Povinne zaknihované cenné papiere', back: 'Akcie na doručiteľa, podielové listy uzavretých PF a otvorených PF na doručiteľa, dlhopisy na doručiteľa, investičné certifikáty, pokladničné poukážky.', hint: 'Podoba CP: listinný vs. zaknihovaný (CDCP).' },
  { id: 'fc-4-7', moduleId: 4, category: 'definicia', front: 'Metóda vlastného imania (MVI)', back: 'Voliteľná pre podiely na 061 a 062 (musí sa použiť pre všetky). Zmena ocenenia cez 414; ak podiel na VI <= 0, ocení sa nulou.', hint: 'Základné pravidlo oceňovania podielov s podstatným/rozhodujúcim vplyvom.' },
  { id: 'fc-4-8', moduleId: 4, category: 'definicia', front: 'Osobitosti oceňovania CP u mikro ÚJ', back: 'Mikro ÚJ (§ 25 ods. 7 ZoÚ, § 14 ods. 19 PÚ) ocení CP prvotne obstarávacou cenou a k súvahovému dňu neúčtuje o zmene reálnej hodnoty.', hint: 'Uplatňuje sa zjednodušený režim bez preceňovania na RH.' },

  // Modul 5: Finančný prenájom
  { id: 'fc-5-1', moduleId: 5, category: 'ucet', front: '374', back: 'Pohľadávky z nájmu (u prenajímateľa)', hint: 'Odovzdanie majetku: 374 / 641 (istina) a 374 / 343 (DPH), úroky: 374 / 662.' },
  { id: 'fc-5-2', moduleId: 5, category: 'ucet', front: '474', back: 'Záväzky z nájmu (u nájomcu)', hint: 'Prevzatie: 042 / 474 (istina) a 343 / 474 (DPH), úroky: 562 / 474, splátka: 474 / 221.' },
  { id: 'fc-5-3', moduleId: 5, category: 'ucet', front: '562 vs. 662', back: '562 Úroky (náklad u nájomcu) | 662 Úroky (výnos u prenajímateľa)', hint: 'Predpis úrokov v každej lízingovej splátke.' },
  { id: 'fc-5-4', moduleId: 5, category: 'definicia', front: 'Podmienky finančného prenájmu (ZDP § 2)', back: 'Prechod vlastníctva na nájomcu bez zbytočného odkladu po skončení zmluvy a doba nájmu najmenej 60 % doby odpisovania podľa ZDP.', hint: 'Účtovne je upravený v § 30a ods. 1 PÚ.' },
  { id: 'fc-5-5', moduleId: 5, category: 'definicia', front: 'Vývoj istiny a úroku pri rovnomerných splátkach', back: 'Výška splátky je rovnaká, ale v čase podiel úroku klesá a splátka istiny narastá.', hint: 'Istina u prenajímateľa (374) sa rovná istine u nájomcu (474).' },
  { id: 'fc-5-6', moduleId: 5, category: 'definicia', front: 'Vedľajšie náklady obstarania u nájomcu', back: 'Poplatok za uzavretie zmluvy, preprava či montáž vstupujú u nájomcu na účet 042 pred zaradením 022 / 042.', hint: 'Nájomca majetok účtovne odpisuje (551 / 08x).' },
  { id: 'fc-5-7', moduleId: 5, category: 'definicia', front: 'Predčasné ukončenie finančného prenájmu', back: 'Nájomca: ZC 551 / 08x, vyradenie 08x / 02x, vysporiadanie 474, (548) / 325. Prenajímateľ: majetok / 325 a 325 (315) / 374, (648).', hint: 'Vyrovnanie prebieha cez účty 315 a 325.' },

  // Modul 6: Moderné platobné prostriedky
  { id: 'fc-6-1', moduleId: 6, category: 'ucet', front: '231 (pri kreditnej karte)', back: 'Krátkodobé bankové úvery – používa sa pri platbe kreditnou kartou (501, 343 / 231).', hint: 'Splátka úveru banke: 261 / 221 a 231 / 261.' },
  { id: 'fc-6-2', moduleId: 6, category: 'ucet', front: '315 (PayPal a platby kartou)', back: 'Ostatné pohľadávky – tržby kartou (315 / 604, 343) a účet PayPal (nie je BÚ 221).', hint: 'Pripísanie na bankový účet sa účtuje 221 / 315.' },
  { id: 'fc-6-3', moduleId: 6, category: 'ucet', front: '546 a 646 (Faktoring)', back: '546 Odpis pohľadávky / vyradenie postúpenej pohľadávky (546 / 311) | 646 Výnos z postúpenej pohľadávky (315 / 646).', hint: 'Faktor zvyčajne vyplatí 80–90 % hodnoty vopred (221 / 315).' },
  { id: 'fc-6-4', moduleId: 6, category: 'ucet', front: '351 / 361 vs. 315 / 325 (Cash pooling)', back: 'V skupine: účastník 351, správca 361. V sieti (neprepojené ÚJ): účastník 315, správca 325.', hint: 'Rozlišuj účtovanie v skupine vs. v sieti.' },
  { id: 'fc-6-5', moduleId: 6, category: 'definicia', front: 'Debetná vs. kreditná platobná karta', back: 'Debetná karta: viazaná na BÚ (cez 335 / 221). Kreditná karta: čerpanie úveru z banky (cez 231).', hint: 'Debetná čerpá vlastné peniaze, kreditná peniaze banky.' },
  { id: 'fc-6-6', moduleId: 6, category: 'definicia', front: 'Reálny vs. fiktívny cash pooling', back: 'Reálny: fyzické prevody zostatkov na hlavný účet. Fiktívny: virtuálne započítanie úrokov bez fyzického presunu peňazí.', hint: 'Tuzemský (v jednej mene/krajine) vs. medzinárodný (viacero krajín/mien).' },
  { id: 'fc-6-7', moduleId: 6, category: 'definicia', front: 'Predaj cez PayPal – postup účtovania', back: 'Pripísanie 315 / 324 -> tržba 324 / 604, 343 -> poplatok 518 / 315 -> prevod na BÚ 221 / 315 (+ výdaj tovaru 504 / 132).', hint: 'Poplatok PayPalu znižuje pohľadávku na účte 315.' },

  // Modul 7: Poľnohospodárska produkcia a družstvo
  { id: 'fc-7-1', moduleId: 7, category: 'ucet', front: '418 a 422', back: 'Nedeliteľný fond družstva (418 tvorený pri vzniku / z vkladov; 422 dopĺňaný z čistého zisku).', hint: 'Min. 10 % ZI pri vzniku, dopĺňať min. 10 % čistého zisku do 50 % ZI.' },
  { id: 'fc-7-2', moduleId: 7, category: 'ucet', front: '025', back: 'Pestovateľské celky trvalých porastov (DHM)', hint: 'Sady, vinohrady, chmeľnice s dobou plodnosti > 3 roky po dosiahnutí plodnosti.' },
  { id: 'fc-7-3', moduleId: 7, category: 'ucet', front: '026', back: 'Základné stádo a ťažné zvieratá (DHM)', hint: 'Dospelé chovné a ťažné zvieratá po dosiahnutí zrelosti – odpisujú sa.' },
  { id: 'fc-7-4', moduleId: 7, category: 'ucet', front: '123 a 124', back: '123 Výrobky (rastlinná výroba na sklade) | 124 Zvieratá (mladé, vo výkrme, hydina, včely)', hint: 'Účtová trieda 1 – Zásoby.' },
  { id: 'fc-7-5', moduleId: 7, category: 'ucet', front: '031 vs. 069 vs. 133 (Pozemky)', back: '031: pozemky ako DHM | 069: pozemky ako investícia DFM | 133: nehnuteľnosť na predaj (tovar).', hint: 'Záleží od účelu obstarania pozemku.' },
  { id: 'fc-7-6', moduleId: 7, category: 'definicia', front: 'Základné parametre vzniku družstva (§ 221–260 ObZ)', back: 'Min. 5 FO alebo 2 PO; ZI (411) min. 1 250 € (pred zápisom do OR splatiť min. 1/2). Vznik: zápisom do OR.', hint: '5 typov družstiev: výrobné, poľnohospodárske, bytové, spotrebné, iné.' },
  { id: 'fc-7-7', moduleId: 7, category: 'definicia', front: 'Malé družstvo (< 50 členov)', back: 'Stanovy môžu zveriť pôsobnosť predstavenstva a kontrolnej komisie členskej schôdzi; štatutárnym orgánom je predseda.', hint: 'Zjednodušená riadiaca štruktúra.' },

  // Modul 8: Účtovná uzávierka a závierka
  { id: 'fc-8-1', moduleId: 8, category: 'ucet', front: '119 a 139', back: '119 Materiál na ceste | 139 Tovar na ceste (vynulovanie kalkulačných účtov 111 / 131 k 31. 12.)', hint: 'Zápis: 119 / 111 a 139 / 131 (§ 43 ods. 7 PÚ).' },
  { id: 'fc-8-2', moduleId: 8, category: 'ucet', front: '326 a 476', back: 'Nevyfakturované dodávky (326 krátkodobé, 476 dlhodobé)', hint: 'Ak prišla dodávka do 31. 12., ale faktúra do závierky neprišla.' },
  { id: 'fc-8-3', moduleId: 8, category: 'ucet', front: '591 / 341', back: 'Splatná daň z príjmov (náklad 591 / záväzok voči správcovi dane 341)', hint: 'Vychádza zo základu dane = účtovný VH + pripočítateľné − odpočítateľné položky.' },
  { id: 'fc-8-4', moduleId: 8, category: 'ucet', front: '592 a 481 (Odložená daň)', back: 'ODZ (zdaniteľný dočasný rozdiel): 592 / 481. ODP (odpočítateľný dočasný rozdiel): 481 / 592.', hint: '§ 10 PÚ; účtuje sa len z dočasných rozdielov (nie z trvalých ako 513).' },
  { id: 'fc-8-5', moduleId: 8, category: 'ucet', front: '335 vs. 211 (Schodok vs. prebytok)', back: 'Schodok pokladnice: 335 / 211 (predpis zamestnancovi). Prebytok pokladnice: 211 / 668.', hint: 'Rovnaký princíp platí aj pre ceniny (213).' },
  { id: 'fc-8-6', moduleId: 8, category: 'definicia', front: 'Účty bez kurzových rozdielov k 31. 12.', back: 'Preddavky (314, 324, 475) a zúčtovanie so zamestnancami (335).', hint: 'Nepreceňujú sa koncoročným kurzom ECB/NBS.' },
  { id: 'fc-8-7', moduleId: 8, category: 'definicia', front: 'Kontrola formálnej správnosti účtovníctva', back: '1. Predvaha, 2. Denníková skúška (Σ denníka = Σ MD = Σ D), 3. Kontrolná súpiska AÚ, 4. Kolacionovanie (✓).', hint: 'Povinná prípravná fáza pred zostavením 710 a 702.' },
  { id: 'fc-8-8', moduleId: 8, category: 'definicia', front: 'Manko a prebytok odpisovaného DM', back: 'Manko v ZC: 549 / 07x, 08x (+ vyradenie 07x, 08x / 01x, 02x). Prebytok: 01x, 02x / 384 (a 384 / 648 s odpismi).', hint: 'Prebytok odpisovaného DM nejde hneď do 648, ale cez 384.' },

  // Modul 9: AGROFARMA, s. r. o. (2026)
  { id: 'fc-9-1', moduleId: 9, category: 'ucet', front: '701', back: 'Začiatočný účet súvahový (otvorenie aktív na D 701 a pasív na MD 701)', hint: 'V AGROFARMA má bilančný súčet 150 000 €.' },
  { id: 'fc-9-2', moduleId: 9, category: 'ucet', front: '710', back: 'Účet ziskov a strát (uzavretie nákladov MD 710 / 5xx a výnosov 6xx / D 710)', hint: 'V AGROFARMA: náklady 25 454 €, výnosy 16 600 €, strata 8 854 €.' },
  { id: 'fc-9-3', moduleId: 9, category: 'ucet', front: '702', back: 'Konečný účet súvahový (uzavretie aktív MD 702 a pasív s oprávkami D 702)', hint: 'V AGROFARMA: obrat 180 196 €, prevod straty 702 / 710 (8 854 €).' },
  { id: 'fc-9-4', moduleId: 9, category: 'definicia', front: 'Súvaha netto vs. KÚS 702 v AGROFARMA', back: 'KÚS 702 = 180 196 €. Po presune straty 8 854 € do vlastného imania (brutto aktíva 171 342 €) a odpočte oprávok 082 (24 550 €) a OP 391 (4 000 €) je netto súvaha = 142 792 €.', hint: 'Strata znižuje vlastné imanie, oprávky a OP znižujú aktíva v stĺpci Korekcia.' },
  { id: 'fc-9-5', moduleId: 9, category: 'definicia', front: 'Kľúčové sadzby a metóda v AGROFARMA (2026)', back: 'DPH 23 % a priebežné účtovanie zásob spôsobom A.', hint: 'Materiál cez 111 -> 112 -> 501.' },
  { id: 'fc-9-6', moduleId: 9, category: 'ucet', front: '521 / 331 a 524 / 336', back: '521 / 331 Hrubé mzdy zamestnancov | 524 / 336 Zákonné sociálne a zdravotné poistenie zamestnávateľa.', hint: 'V AGROFARMA: odvody zamestnancov 13,4 % (331 / 336 = 268 €), odvody zamestnávateľa 35,2 % (524 / 336 = 704 €).' }
];
