// Categoriile listei. Cuvintele sunt fără diacritice; * la final = orice terminație.
// Primul cuvânt recunoscut din produs decide („suc de mere” = băuturi, nu fructe);
// la aceeași poziție câștigă expresia mai lungă („lapte de corp” = îngrijire, nu lactate).
export const CATS = [
  { id: 'fructe', name: 'Fructe', emoji: '🍎', w: 'fruct, fructe, mar, mere, para, pere, banan*, portocal*, mandarin*, clementin*, lamai*, lime, limeta, grepf*, grapefruit, pomelo, kiwi, strugur*, capsun*, zmeura, afin*, mure, coacaz*, cires*, visin*, pruna, prune, piersic*, nectarin*, cais*, pepene*, pepeni, ananas, mango, avocado, rodi*, smochin*, curmal*, papaya, gutui, gutuie, merisor*, kaki, physalis, fructe de padure' },
  { id: 'legume', name: 'Legume și verdeață', emoji: '🥦', w: 'legum*, rosie, rosii, castravet*, cartof*, ceapa, cepe, usturoi, morcov*, ardei, vinete, vanata, dovlec*, zucchini, varza, conopid*, broccoli, brocoli, spanac, salat*, rucola, valeriana, ridich*, sfecla, telina, pastarnac, patrunjel*, marar*, leustean, busuioc, menta, coriandru, praz, ciuperc*, champignon, mazare, fasole verde, porumb*, sparanghel, ghimbir, gulie, gulii, loboda, stevie, urzici, verdeat*, kale, andive, germeni, iceberg, chili' },
  { id: 'brutarie', name: 'Brutărie', emoji: '🥖', w: 'paine*, paini, franzel*, bagheta, baghete, chifl*, covrig*, corn, cornuri, croissant*, lipie, lipii, tortilla*, toast, cozonac*, pateu, pateuri, placint*, merdenea*, strudel*, foccacia, focaccia, ciabatta, pita, gogos*, briosa, briose, pasca, colaci, colac, blat*, foietaj*, aluat*, foi de placinta, pesmet, crutoane, graham*' },
  { id: 'lactate', name: 'Lactate și ouă', emoji: '🥛', w: 'lactate, lapte, iaurt*, branz*, cascaval*, telemea, smantan*, unt, margarina, kefir, chefir, sana, lapte batut, ou, oua, mozzarella, mozarella, parmezan*, feta, ricotta, mascarpone, cottage, urda, cas, burduf, gorgonzola, camembert, brie, halloumi, cheddar, gouda, philadelphia, almette, crema de branza, frisca, activia, danone, zuzu, napolact, skyr, budinca' },
  { id: 'carne', name: 'Carne, pește și mezeluri', emoji: '🥩', w: 'carne, pui, piept, pulp*, aripi*, aripioar*, ficat*, porc, vita, vitel, miel, curcan, rata, gaina, cotlet*, ceafa, muschi*, costit*, coaste, mici, mititei, burger*, snitel*, friptur*, salam, sunca, prosciutto, bacon, carnat*, carnaciori, crenvurst*, parizer, mezel*, kaizer, pastrama, slanina, jambon, chorizo, sorici, toba, leber, caltabos*, peste, somon*, ton, macrou*, pastrav*, dorada, cod, hering, sardin*, crap, salau, creveti, crevet*, calamar*, midii, icre, fructe de mare, file, fileu, slaninuta' },
  { id: 'congelate', name: 'Congelate', emoji: '🧊', w: 'inghetat*, congelat*, pizza, gheata, cuburi de gheata, fish fingers' },
  { id: 'camara', name: 'Cămară și condimente', emoji: '🫙', w: 'faina, malai, zahar, sare, piper, orez, paste, pasta, spaghet*, penne, macaroane, taitei, fidea, noodles, ulei*, otet*, bulion, conserv*, fasole, linte, naut, gris, ovaz, fulgi*, cereale, musli, muesli, granola, miere, gem*, dulceata, dulceturi, magiun, nutella, unt de arahide, tahini, sos*, ketchup, mustar*, maioneza, pesto, condiment*, boia, oregano, cimbru, scortisoar*, vanilie, esent*, drojdie, praf de copt, bicarbonat*, amidon, gelatina, stafide, masline, maslin*, muratur*, castraveti murati, zacusca, pate, humus, hummus, supa, borsul, bors, vegeta, delikat, susan, chia, quinoa, bulgur, cuscus, tofu, soia, curry, turmeric, chimen, dafin, seminte de in, cacao, tarhon, passata, porumb boabe, porumb conserva, ton conserva, ton in ulei, conserva*, indulcitor, stevia, nuca de cocos' },
  { id: 'dulciuri', name: 'Dulciuri și gustări', emoji: '🍫', w: 'dulciuri, ciocolat*, bomboan*, biscuit*, napolitan*, prajitur*, tort, torturi, jeleu*, acadea*, acadele, guma, croissant cu ciocolata, chips*, chipsuri, snack*, popcorn, floricele, pufulet*, sticksuri, stiksuri, saratele, alune, arahide, migdale, caju, fistic, nuci, nuca, seminte, baton*, eugenia, halva, turta dulce, rahat, milka, kinder, oreo, lindt, crackers, cracker, covrigei, grisine, rondele de orez, rondele, marshmallow*, bezele, fursecuri' },
  { id: 'bauturi', name: 'Apă, sucuri, cafea', emoji: '🥤', w: 'apa, suc, sucuri, limonad*, cola, coca*, pepsi, fanta, sprite, schweppes, tonic, apa tonica, bautur*, racoritoare, ice tea, ceai*, cafea, cafele, nes, ness, nescafe, espresso, capsule cafea, capsule de cafea, energizant*, red bull, borsec, dorna, aqua carpatica, nectar, sirop, socata, bere fara alcool, bere 0*, vin fara alcool, must, smoothie, lapte de migdale, lapte de ovaz, lapte de soia, lapte de cocos, lapte de orez, bautura de ovaz' },
  { id: 'alcool', name: 'Alcool', emoji: '🍷', w: 'alcool, bere, beri, vin, vinuri, vinul, prosecco, sampani*, whisky, whiskey, vodca, vodka, gin, rom, tequila, lichior*, coniac, cognac, brandy, palinca, tuica, rachiu, visinata, afinata, aperol, campari, martini, vermut, cidru, jagermeister, baileys, spritz, bautura alcoolica, bauturi alcoolice, heineken, ursus, timisoreana, ciuc, tuborg, stella, corona, peroni, bergenbier, silva' },
  { id: 'curatenie', name: 'Curățenie și casă', emoji: '🧽', w: 'curatenie, detergent*, balsam de rufe, balsam rufe, inalbitor, clor, domestos, vanish, ariel, persil, lenor, fairy, pur, solutie*, dezinfectant*, degresant*, anticalcar, burete, bureti, laveta, lavete, prosop de hartie, prosoape de hartie, prosoape hartie, role bucatarie, rola bucatarie, saci*, pungi*, folie*, hartie de copt, hartie copt, tablete masina, tablete de vase, tablete vase, capsule rufe, capsule de rufe, capsule vase, capsule de vase, sare masina, sare de vase, manusi, mop, matur*, bec, becuri, baterii, baterie, lumanar*, chibrituri, bricheta, odorizant*, servetele de masa, servetele masa, pahare*, farfurii*, scobitori, spray*, wc*, ajax, cif, alcool sanitar, otet de curatat, tigai*, betisoare parfumate' },
  { id: 'ingrijire', name: 'Îngrijire și farmacie', emoji: '🧴', w: 'sampon*, balsam, sapun*, gel, gel de dus, pasta de dinti, periuta*, periute, ata dentara, apa de gura, apa micelara, apa termala, deodorant*, antiperspirant, parfum*, crema, creme, crema de maini, crema de fata, lotiune*, lapte de corp, lapte demachiant, ulei de corp, sare de baie, spuma*, aparat de ras, lame, lama de ras, hartie igienica, servetele, servetele umede, dischete*, vata, betisoare, betisoare de urechi, absorbant*, tampoane, masca de par, masca de fata, vopsea de par, fixativ, ruj, rimel, demachiant*, nurofen, paracetamol, vitamin*, plastur*, medicament*, pastile, magneziu, probiotic*, ser fiziologic, protectie solara' },
  { id: 'copil', name: 'Copil', emoji: '🧸', w: 'scutec*, pampers, chilotei, lapte praf, piure*, biberon*, suzet*, jucari*, tetina, aptamil, hipp, plastilina, carioci, servetele bebe, sampon copii, sampon bebe, pasta de dinti copii, pufuleti bebe' },
  { id: 'animale', name: 'Animale', emoji: '🐾', w: 'mancare caine, mancare pisica, mancare pisici, mancare caini, mancare de caine, mancare de pisica, mancare pentru caine, mancare pentru pisica, hrana*, nisip*, litiera, recompens*, whiskas, pedigree, purina, felix, royal canin, conserve pisica, conserve caine, zgarda, lesa, pitu, oase, plicuri pisica, plicuri caine' },
  { id: 'altele', name: 'Altele', emoji: '🛒', w: '' }
];

const clean = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const RULES = CATS.flatMap((c) => c.w.split(',').map((w) => w.trim()).filter(Boolean).map((w) => {
  const pre = w.endsWith('*');
  const parts = (pre ? w.slice(0, -1) : w).split(' ');
  // cuvintele întregi au prioritate față de cele cu * („vinete” rămâne legumă, nu vin)
  return { cat: c.id, parts, pre, score: parts.length * 1000 + (pre ? 0 : 500) + parts.join('').length };
}));

export function guessCat(name) {
  const words = clean(name).split(' ');
  for (let i = 0; i < words.length; i++) {
    let best = null;
    for (const r of RULES) {
      const ok = r.parts.every((p, j) => {
        const w = words[i + j];
        return w !== undefined && (r.pre && j === r.parts.length - 1 ? w.startsWith(p) : w === p);
      });
      if (ok && (!best || r.score > best.score)) best = r;
    }
    if (best) return best.cat;
  }
  return 'altele';
}
