module.exports = [
  {
    id: 'nat-penguin',
    category: 'nature',
    prompt: 'Name a species of penguin',
    qualifier: 'Living species, by common English name',
    strip: ['penguin'],
    closed: 18,
    answers: `
      Emperor penguin|emperor|Aptenodytes forsteri@Emperor penguin; King penguin|king|Aptenodytes patagonicus@King penguin; Adélie penguin|Adelie penguin|Adélie|Adelie|Adelie@Adélie penguin;
      Chinstrap penguin|chinstrap|bearded penguin|stonecracker penguin|ringed penguin@Chinstrap penguin; Gentoo penguin|gentoo|Pygoscelis papua@Gentoo penguin;
      Little penguin|little blue penguin|blue penguin|fairy penguin@Little penguin; Magellanic penguin|magellanic|Magellan penguin@Magellanic penguin;
      Humboldt penguin|humboldt|Peruvian penguin@Humboldt penguin; African penguin|African|Spheniscus demersus|jackass penguin|black-footed penguin|Cape penguin@African penguin;
      Galápagos penguin|Galapagos penguin|Galápagos|Galapagos@Galápagos penguin; Macaroni penguin|macaroni@Macaroni penguin; Royal penguin|royal@Royal penguin;
      Southern rockhopper penguin|rockhopper|rockhopper penguin|western rockhopper|eastern rockhopper@Southern rockhopper penguin; Northern rockhopper penguin|northern rockhopper|Moseley's rockhopper|Moseleys rockhopper@Northern rockhopper penguin;
      Fiordland penguin|Fiordland|tawaki|Fiordland crested penguin@Fiordland penguin; Snares penguin|Snares|snares crested|Snares Island penguin|Snares crested penguin@Snares penguin;
      Erect-crested penguin|erect crested penguin|erect-crested|erect crested|erect crested@Erect-crested penguin; Yellow-eyed penguin|yellow eyed penguin|yellow-eyed|yellow eyed|hoiho@Yellow-eyed penguin`,
    legendary: ['Snares penguin'],
  },
  {
    id: 'nat-cat-species',
    category: 'nature',
    prompt: 'Name a species of cat',
    qualifier: 'Any member of the cat family, wild or domestic',
    answers: `
      Bengal tiger|royal Bengal tiger|Indian tiger@Bengal tiger; Siberian tiger|Amur tiger@Siberian tiger; Sumatran tiger@Sumatran tiger; Malayan tiger@Malayan tiger; Indochinese tiger@Indochinese tiger; Asiatic lion|Indian lion|Gir lion@Asiatic lion; Indian leopard@Indian leopard; Amur leopard@Amur leopard; Persian leopard|Caucasian leopard@Persian leopard; White tiger@White tiger; Liger@Liger; Florida panther@Florida panther; Iriomote cat@Iriomote cat; Colocolo@Colocolo; Barbary lion@Barbary lion;
      Lion|African lion|Panthera leo; Tiger|Panthera tigris; Leopard|black panther; Jaguar|Panthera onca; Cheetah|Acinonyx jubatus; Snow leopard|snow panther|Panthera uncia|ounce; Clouded leopard|Neofelis nebulosa|mainland clouded leopard; Sunda clouded leopard|Bornean clouded leopard|Neofelis diardi;
      Cougar|puma|mountain lion|panther@Cougar; Eurasian lynx|lynx|Lynx lynx|Siberian lynx|lynx; Canada lynx; Iberian lynx; Bobcat;
      Caracal; Serval; Ocelot; Margay; Oncilla|little spotted cat|tigrina@Oncilla; Jaguarundi; Sand cat|sand dune cat|Felis margarita; Black-footed cat;
      Fishing cat|Prionailurus viverrinus; Flat-headed cat; Rusty-spotted cat|rusty spotted cat|Prionailurus rubiginosus; Leopard cat|Prionailurus bengalensis|Asian leopard cat; Sunda leopard cat; Pallas's cat|Pallas|Otocolobus manul|manul|Pallas cat;
      Marbled cat|Pardofelis marmorata; Asian golden cat|Asiatic golden cat|Temminck's golden cat|Catopuma temminckii; African golden cat; Bay cat|Bornean bay cat; Jungle cat|Felis chaus|swamp cat|reed cat;
      European wildcat|wild cat|Felis silvestris|Scottish wildcat|wildcat; African wildcat; Chinese mountain cat|Chinese desert cat; Geoffroy's cat|Geoffroys cat|Geoffroy cat; Kodkod|guiña;
      Pampas cat; Andean mountain cat|Andean cat; Cat|kitten|tabby|tabby cat|pet cat|Felis catus|moggy|kitty|domestic cat|house cat|housecat`,
    tryhard: ['Ocelot'],
    legendary: ['Rusty-spotted cat'],
    facts: { 'Rusty-spotted cat': "The world's smallest wild cat, found in India and Sri Lanka." },
  },
  {
    id: 'nat-dinosaur',
    category: 'nature',
    prompt: 'Name a dinosaur',
    qualifier: 'A dinosaur genus. Pterosaurs and marine reptiles are not dinosaurs.',
    strip: ['dinosaur'],
    answers: `
      Stegoceras; Gigantoraptor; Citipati; Beipiaosaurus; Sinraptor; Monolophosaurus; Guanlong; Dilong; Zuniceratops; Anchiceratops; Arrhinoceratops; Kosmoceratops; Leptoceratops; Tenontosaurus; Hypsilophodon; Dryosaurus; Camptosaurus; Lufengosaurus; Massospondylus; Supersaurus; Sauroposeidon; Futalognkosaurus; Alamosaurus; Titanosaurus; Rapetosaurus; Jobaria; Cetiosaurus; Shunosaurus; Omeisaurus; Barosaurus; Haplocanthosaurus; Dicraeosaurus; Hypacrosaurus; Tsintaosaurus; Olorotitan; Kritosaurus; Gryposaurus; Charonosaurus; Bambiraptor; Dromaeosaurus; Saurornitholestes; Austroraptor; Achillobator; Anchiornis; Epidexipteryx; Caudipteryx; Sinornithosaurus; Ornitholestes; Coelurus; Liliensternus; Staurikosaurus; Eodromaeus; Torvosaurus; Eustreptospondylus; Acrocanthosaurus; Neovenator; Australovenator; Rugops; Aucasaurus; Rahonavis; Jainosaurus; Indosuchus; Indosaurus; Laevisuchus; Bruhathkayosaurus; Lametasaurus; Tyrannotitan; Wuerhosaurus; Tuojiangosaurus; Dacentrurus; Gastonia@Gastonia (dinosaur); Sauropelta; Polacanthus; Edmontonia; Panoplosaurus; Hylaeosaurus; Talarurus; Pinacosaurus; Saichania; Tarchia; Zuul; Ichthyovenator; Spinophorosaurus;
      Tyrannosaurus|Tyrannosaurus rex|T. rex|Rex|tyrannosaur|Tyranosaurus|Tyranosaurus rex|T rex|T-rex|Tyrannosaurus rex|trex; Triceratops|Triceratop|Trike; Velociraptor|velociraptors|Velocirapter|raptor; Stegosaurus|Stegasaurus|Stegosaur; Brachiosaurus|Brachiosaur|Brachiosaurous; Diplodocus;
      Spinosaurus|Spinosaur|Spinosaurus aegyptiacus; Ankylosaurus|Ankylosaur|Anklyosaurus; Allosaurus|Allosaur; Iguanodon|Iguanadon; Parasaurolophus|Para|Parasaurolophus walkeri; Pachycephalosaurus|Pachy|Pachycephalosaur; Apatosaurus; Brontosaurus;
      Archaeopteryx|Archeopteryx|Archaeopterix; Compsognathus|Compy|Compsognathus longipes|Compsagnathus; Deinonychus; Gallimimus; Giganotosaurus|Giga|Giganotosaur; Carnotaurus|Carnotaur; Dilophosaurus|Dilo|Dilophosaur; Baryonyx;
      Utahraptor|Utah raptor; Therizinosaurus|Therizinosaur|Therezinosaurus; Oviraptor; Protoceratops; Psittacosaurus; Maiasaura; Edmontosaurus; Hadrosaurus;
      Corythosaurus; Lambeosaurus; Styracosaurus; Pachyrhinosaurus; Centrosaurus; Chasmosaurus; Torosaurus; Kentrosaurus;
      Euoplocephalus; Nodosaurus; Argentinosaurus; Patagotitan; Dreadnoughtus; Camarasaurus; Mamenchisaurus; Plateosaurus;
      Coelophysis; Herrerasaurus; Eoraptor; Microraptor; Sinosauropteryx; Troodon; Albertosaurus; Daspletosaurus;
      Gorgosaurus; Tarbosaurus; Yutyrannus; Mapusaurus; Carcharodontosaurus; Ceratosaurus; Cryolophosaurus; Megalosaurus;
      Suchomimus; Ornithomimus; Struthiomimus; Deinocheirus; Muttaburrasaurus; Leaellynasaura; Amargasaurus;
      Nigersaurus; Ouranosaurus; Saltasaurus; Rajasaurus; Isisaurus; Barapasaurus; Pentaceratops; Einiosaurus;
      Huayangosaurus; Scelidosaurus; Heterodontosaurus; Saurolophus; Shantungosaurus; Concavenator; Irritator;
      Majungasaurus; Abelisaurus; Masiakasaurus; Minmi@Minmi (dinosaur)`,
    tryhard: ['Archaeopteryx'],
    legendary: ['Rajasaurus'],
    facts: { Rajasaurus: 'A horned predator whose fossils were found in Gujarat, India; its name means "king lizard".' },
  },
  {
    id: 'nat-dog-breed',
    category: 'nature',
    prompt: 'Name a breed of dog',
    qualifier: 'Breeds with their own English Wikipedia article',
    strip: ['dog', 'hound'],
    sparql: `SELECT ?item ?itemLabel ?alt ?article ?sitelinks WHERE {
      ?item wdt:P31 wd:Q39367 ; wikibase:sitelinks ?sitelinks .
      ?article schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> .
      OPTIONAL { ?item skos:altLabel ?alt FILTER(LANG(?alt) = "en") }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }`,
    tiers: { 'Indian pariah dog': 'honours' },
    extra: 'Indian pariah dog|Indie|Indie dog|Indian native dog|desi dog|pye-dog|pariah dog@Indian pariah dog',
    legendary: ['Mudhol Hound'],
    facts: { 'Mudhol Hound': 'A sighthound from Karnataka, now trained by the Indian Army.' },
  },
];
