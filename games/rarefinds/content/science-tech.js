module.exports = [
  // ───────────────────────────── SCIENCE ─────────────────────────────
  {
    id: 'sci-constellation',
    category: 'science',
    prompt: 'Name a constellation',
    qualifier: 'Any of the 88 modern IAU constellations, by English or Latin name',
    strip: ['constellation'],
    closed: 88,
    answers: `
      Andromeda@Andromeda (constellation); Antlia|Air Pump|the Air Pump; Apus|Bird of Paradise|the Bird of Paradise; Aquarius|Kumbha|Water Bearer|the Water Bearer|Water Carrier@Aquarius (constellation); Aquila|Eagle|the Eagle@Aquila (constellation); Ara|Altar|the Altar@Ara (constellation);
      Aries|Mesha|the Ram|Ram@Aries (constellation); Auriga|Charioteer|the Charioteer; Boötes|Herdsman|Ploughman|Bootes|the Herdsman@Boötes; Caelum|Chisel|the Chisel; Camelopardalis|Giraffe|the Giraffe@Camelopardalis; Cancer|Karka|Karkata|Crab@Cancer (constellation)|the Crab;
      Canes Venatici|the Hunting Dogs|Hunting Dogs|hunting dogs; Canis Major|Great Dog|Big Dog|Canis Majoris|the Great Dog@Canis Major; Canis Minor|Little Dog|Small Dog|the Little Dog@Canis Minor; Capricornus|Makara|Sea Goat|the Sea Goat|Goat|Capricorn@Capricornus;
      Carina|Keel|the Keel@Carina (constellation); Cassiopeia|the Queen|Queen|W constellation@Cassiopeia (constellation); Centaurus|Centaur|the Centaur@Centaurus; Cepheus|the King|King@Cepheus (constellation); Cetus|Whale|Sea Monster|the Sea Monster|the Whale@Cetus (constellation);
      Chamaeleon|Chameleon|the Chameleon; Circinus|Compasses|the Compasses|Drawing Compass; Columba|Dove|the Dove@Columba (constellation); Coma Berenices|Berenice's Hair|Berenices Hair|Hair of Berenice; Corona Australis|Southern Crown|the Southern Crown; Corona Borealis|Northern Crown|the Northern Crown; Corvus|Crow|Raven@Corvus (constellation)|the Crow;
      Crater|Cup|the Cup@Crater (constellation); Crux|Southern Cross|the Southern Cross|Trishanku|Southern Cross@Crux; Cygnus|Swan|Northern Cross|the Swan@Cygnus (constellation); Delphinus|Dolphin|the Dolphin@Delphinus;
      Dorado|Dolphinfish|Swordfish; Draco|Dragon@Draco (constellation)|the Dragon; Equuleus|Little Horse|Foal|Colt|the Little Horse; Eridanus|the River|River Eridanus@Eridanus (constellation); Fornax|Furnace|the Furnace; Gemini|Mithuna|Twins|Castor and Pollux@Gemini (constellation)|the Twins;
      Grus|Crane|the Crane@Grus (constellation); Hercules|Heracles@Hercules (constellation); Horologium|Clock|the Clock|Pendulum Clock@Horologium (constellation); Hydra|Water Snake|the Water Snake|Sea Serpent@Hydra (constellation); Hydrus|Lesser Water Snake|Male Water Snake;
      Indus|Indian|the Indian@Indus (constellation); Lacerta|Lizard|the Lizard; Leo|Simha|Lion@Leo (constellation)|the Lion; Leo Minor|Little Lion|the Little Lion|Lesser Lion; Lepus|Hare@Lepus (constellation)|the Hare; Libra|Tula|Scales|the Scales|Balance@Libra (constellation);
      Lupus|Wolf|the Wolf@Lupus (constellation); Lynx|the Lynx@Lynx (constellation); Lyra|Lyre|Harp|the Harp|the Lyre@Lyra; Mensa|Table Mountain|the Table Mountain@Mensa (constellation); Microscopium|Microscope|the Microscope; Monoceros|Unicorn|the Unicorn;
      Musca|Fly|the Fly; Norma|Level|Carpenter's Square|Set Square@Norma (constellation); Octans|Octant|the Octant; Ophiuchus|Serpent Bearer|Snake Bearer|Snake Charmer|the Serpent Bearer; Orion|Mriga|Mrigashira|Hunter|Orion the Hunter@Orion (constellation)|the Hunter; Pavo|Peacock@Pavo (constellation)|the Peacock;
      Pegasus|Winged Horse|Great Square|the Winged Horse|Great Square of Pegasus@Pegasus (constellation); Perseus|Hero|the Hero@Perseus (constellation); Phoenix|the Phoenix|Firebird@Phoenix (constellation); Pictor|Painter|Easel|Painter's Easel|the Painter's Easel; Pisces|Meena|Fishes|the Fishes|Fish@Pisces (constellation)|the Fish;
      Piscis Austrinus|Southern Fish|the Southern Fish|Austral Fish; Puppis|Stern|the Stern; Pyxis|Mariner's Compass|Compass Box|Ship's Compass@Pyxis (constellation); Reticulum|Reticle|Net|the Reticle; Sagitta|Arrow|the Arrow; Sagittarius|Dhanu|Archer|Teapot@Sagittarius (constellation)|the Archer; Scorpius|Vrishchika|Scorpion|the Scorpion|Scorpio constellation|Scorpio@Scorpius;
      Sculptor|the Sculptor@Sculptor (constellation); Scutum|Shield|the Shield@Scutum (constellation); Serpens|Serpent|the Serpent|Snake; Sextans|Sextant|the Sextant; Taurus|Vrishabha|Bull|the Bull@Taurus (constellation)|the Bull; Telescopium|Telescope|the Telescope;
      Triangulum|Triangle|the Triangle; Triangulum Australe|Southern Triangle|the Southern Triangle; Tucana|Toucan|the Toucan; Ursa Major|Great Bear|Plough|The Plough|Saptarshi|Sapta Rishi|Big Dipper|Ursa Majoris|Seven Sages|the Great Bear|Big Dipper|Saptarishi@Ursa Major; Ursa Minor|Little Bear|Lesser Bear|Little Dipper|Dhruva Matsya|the Little Bear|Little Dipper@Ursa Minor;
      Vela|Sails|the Sails@Vela (constellation); Virgo|Kanya|Maiden|Virgin@Virgo (constellation)|the Maiden; Volans|Flying Fish|the Flying Fish; Vulpecula|Fox|Little Fox|the Little Fox`,
    tryhard: ['Ophiuchus'],
    legendary: ['Antlia', 'Mensa'],
    facts: {
      Antlia: 'The "air pump" constellation, one of the many faint ones named after scientific instruments in the 1750s.',
      Mensa: 'The only constellation named after a landform: Table Mountain in South Africa.',
    },
  },
  {
    id: 'sci-organ',
    category: 'science',
    prompt: 'Name an organ of the human body',
    qualifier: 'Internal or external organs by their usual name; bones and muscles do not count',
    strip: ['organ'],
    answers: `
      Heart@Heart; Brain@Human brain; Lungs|lung@Lung; Liver; Kidney|kidneys@Kidney; Stomach|tummy|belly; Skin|epidermis; Intestine|guts|bowels|intestines|bowel|gut@Gastrointestinal tract;
      Small intestine|small bowel; Large intestine|large bowel|big intestine|colon@Large intestine; Pancreas; Spleen; Gallbladder|gall-bladder|gall bladder; Bladder|urinary bladder@Urinary bladder;
      Eye|eyeball|eyeballs|eyes@Human eye; Ear|auricle|pinna|ears@Ear; Nose|nostrils@Human nose; Tongue; Esophagus|food tube|swallowing tube|oesophagus|food pipe|gullet@Esophagus; Trachea|wind pipe|airway|windpipe;
      Larynx|sound box|voicebox|voice box; Pharynx|throat@Pharynx; Thyroid|thyroid gland@Thyroid; Pituitary gland|master gland|hypophysis|master gland|hypophysis|pituitary@Pituitary gland; Adrenal gland|adrenal glands|adrenals@Adrenal gland;
      Thymus; Appendix|vermiform appendix@Appendix (anatomy); Rectum; Duodenum; Jejunum; Ileum; Cecum|caecum;
      Uterus|womb; Ovary|ovaries@Ovary; Fallopian tube|fallopian tubes|uterine tube@Fallopian tube; Prostate|prostate gland@Prostate; Testis|testicle|testes@Testicle;
      Spinal cord; Diaphragm@Thoracic diaphragm; Tonsils|tonsil@Tonsil; Hypothalamus; Pineal gland|pineal@Pineal gland;
      Parathyroid gland|parathyroid@Parathyroid gland; Salivary gland|salivary glands@Salivary gland; Mammary gland|breast@Mammary gland; Cochlea|inner ear;
      Retina; Cornea; Lymph node|lymph nodes@Lymph node; Bone marrow@Bone marrow; Urethra; Ureter; Aorta; Cerebellum|little brain; Cerebrum|forebrain|cerebral cortex;
      Pleura@Pulmonary pleurae; Peritoneum; Mesentery; Placenta; Hair|nails@Hair;
      Brainstem|brain stem@Brainstem; Medulla oblongata|medulla@Medulla oblongata; Thalamus@Thalamus; Hippocampus@Hippocampus; Amygdala@Amygdala; Tooth|teeth@Tooth; Epiglottis@Epiglottis; Bronchus|bronchi|bronchial tubes@Bronchus; Eardrum|tympanic membrane|tympanum@Eardrum; Anus@Anus; Iris@Iris (anatomy); Pupil@Pupil; Lens|eye lens@Lens (vertebrate anatomy); Optic nerve@Optic nerve; Blood vessels|blood vessel|artery|vein@Blood vessel; Corpus callosum@Corpus callosum; Sweat gland|sweat glands@Sweat gland; Tear gland|lacrimal gland|tear glands@Lacrimal gland; Heart valve|heart valves@Heart valve`,
    tryhard: ['Mesentery'],
    legendary: ['Mesentery'],
    facts: { Mesentery: 'Reclassified as a distinct organ in 2016, though doctors had described it for centuries.' },
  },
  {
    id: 'sci-muscle',
    category: 'science',
    prompt: 'Name a muscle in the human body',
    qualifier: 'Named skeletal, smooth or cardiac muscles; groups like "abs" or "glutes" count',
    strip: ['muscle', 'muscles'],
    answers: `
      Biceps|bicep|biceps muscle|biceps brachii@Biceps; Triceps|tricep|triceps muscle|triceps brachii@Triceps; Deltoid|deltoids|shoulder muscle|delts@Deltoid muscle; Pectoralis major|pectoral|chest muscle|chest muscles|chest|pecs|pectorals|pectoral muscles@Pectoralis major;
      Trapezius|trap|trapezius muscle|traps@Trapezius; Latissimus dorsi|latissimus|lat|back muscle|latissimus dorsi muscle|lats@Latissimus dorsi muscle; Rectus abdominis|six pack|abdominal muscles|abdominal|abs|abdominals|six-pack@Rectus abdominis muscle; Obliques|oblique|internal oblique|external obliques|external oblique@Abdominal external oblique muscle;
      Gluteus maximus|gluteus|glute|gluteal muscle|butt muscles|glutes|butt muscle@Gluteus maximus; Gluteus medius@Gluteus medius muscle; Quadriceps|quad|quadricep|thigh muscle|front thigh muscle|quads|quadriceps femoris@Quadriceps femoris muscle;
      Hamstrings|back of thigh|hammy|hamstring@Hamstring; Gastrocnemius|calf|calf muscles|calfs|calf muscle|calves@Gastrocnemius muscle; Soleus|soleus muscle@Soleus muscle; Tibialis anterior|shin muscle@Tibialis anterior muscle;
      Sartorius|tailor's muscle|tailors muscle@Sartorius muscle; Gracilis@Gracilis muscle; Adductor magnus|adductors|adductor@Adductor magnus muscle; Iliopsoas|hip flexors|hip flexor|iliacus|psoas@Iliopsoas; Piriformis@Piriformis muscle;
      Rhomboids|rhomboid major|rhomboid minor|rhomboid@Rhomboid muscles; Infraspinatus@Infraspinatus muscle; Supraspinatus@Supraspinatus muscle; Teres major@Teres major muscle;
      Subscapularis@Subscapularis muscle; Serratus anterior@Serratus anterior muscle; Brachialis@Brachialis muscle; Brachioradialis@Brachioradialis muscle;
      Masseter|jaw muscle|chewing muscle@Masseter muscle; Temporalis|temple muscle@Temporalis muscle; Orbicularis oculi|eye muscle|eyelid muscle@Orbicularis oculi muscle; Orbicularis oris|lip muscle|kissing muscle@Orbicularis oris muscle;
      Sternocleidomastoid|neck flexor|SCM muscle|SCM@Sternocleidomastoid muscle; Platysma|neck muscle@Platysma; Diaphragm|breathing muscle@Thoracic diaphragm; Intercostal muscles|rib muscles|rib cage muscles|intercostals@Intercostal muscle;
      Erector spinae|spinal erectors|back extensors@Erector spinae muscles; Transversus abdominis@Transverse abdominal muscle; Rectus femoris@Rectus femoris muscle; Vastus lateralis@Vastus lateralis muscle;
      Biceps femoris@Biceps femoris muscle; Popliteus@Popliteus muscle; Plantaris@Plantaris muscle; Cardiac muscle|heart muscles|myocardium|heart muscle@Cardiac muscle;
      Smooth muscle|involuntary muscle|visceral muscle@Smooth muscle; Skeletal muscle|voluntary muscle|striated muscle@Skeletal muscle; Zygomaticus major|smile muscle@Zygomaticus major muscle; Buccinator@Buccinator muscle; Frontalis|forehead muscle|occipitofrontalis@Occipitofrontalis muscle;
      Stapedius@Stapedius muscle; Levator scapulae@Levator scapulae muscle; Pronator teres|forearm pronator@Pronator teres muscle; Flexor carpi radialis@Flexor carpi radialis muscle;
      Tensor fasciae latae@Tensor fasciae latae muscle; Pectineus@Pectineus muscle;
      Gluteus minimus@Gluteus minimus; Adductor longus@Adductor longus muscle; Vastus medialis@Vastus medialis; Vastus intermedius@Vastus intermedius muscle; Teres minor@Teres minor muscle; Pectoralis minor@Pectoralis minor; Quadratus lumborum@Quadratus lumborum muscle; Multifidus@Multifidus muscle; Rotator cuff@Rotator cuff; Extensor digitorum@Extensor digitorum muscle; Palmaris longus@Palmaris longus muscle; Tibialis posterior@Tibialis posterior muscle; Fibularis longus|peroneus longus@Fibularis longus; Mentalis@Mentalis; Risorius@Risorius; Digastric muscle|digastric@Digastric muscle; Abductor pollicis longus@Abductor pollicis longus muscle; Flexor digitorum superficialis@Flexor digitorum superficialis muscle; Psoas major@Psoas major muscle; Rectus capitis@Rectus capitis posterior major muscle`,
    legendary: ['Stapedius'],
    facts: { Stapedius: 'The smallest skeletal muscle in the body, only about 1 mm long, deep inside the middle ear.' },
  },
  {
    id: 'sci-vitamin-mineral',
    category: 'science',
    prompt: 'Name a vitamin or a mineral that the body needs',
    qualifier: 'The 13 vitamins (by letter or chemical name) and the dietary minerals',
    strip: ['vitamin'],
    missingTier: 'deep',
    answers: `
      Vitamin A|retinoid|vitamin A1|carotenoid|retinol@Vitamin A; Vitamin B1|vitamin B-1|aneurin|thiamine|thiamin@Thiamine; Vitamin B2|vitamin B-2|lactoflavin|riboflavin@Riboflavin; Vitamin B3|vitamin PP|nicotinamide|niacinamide|niacin|nicotinic acid@Niacin;
      Vitamin B5|vitamin B-5|pantothenate|pantothenic acid@Pantothenic acid; Vitamin B6|pyridoxal|pyridoxamine|pyridoxine@Vitamin B6; Vitamin B7|vitamin B-7|biotin|vitamin H@Biotin; Vitamin B9|folic acid vitamin|vitamin M|vitamin B-9|folate|folic acid@Folate;
      Vitamin B12|B12|vitamin B-12|methylcobalamin|hydroxocobalamin|cobalamin|cyanocobalamin@Vitamin B12; Vitamin C|ascorbate|vitamin C acid|vit C|ascorbic acid@Vitamin C; Vitamin D|vitamin D3|vitamin D2|ergocalciferol|sunshine vitamin|sunlight vitamin|calciferol|cholecalciferol@Vitamin D; Vitamin E|tocopherols|alpha-tocopherol|tocotrienol|tocopherol@Vitamin E;
      Vitamin K|menaquinone|phytonadione|vitamin K1|vitamin K2|phylloquinone@Vitamin K; Calcium|Ca; Iron|Fe; Magnesium|Mg; Zinc|Zn; Potassium|K; Sodium|Na|salt; Phosphorus|P|phosphate; Iodine|I|iodine mineral|iodide@Iodine; Selenium|Se; Copper|Cu; Manganese|Mn;
      Chromium|Cr; Molybdenum|Mo; Fluoride|F|fluorine@Fluoride; Chloride|chlorine@Chloride; Sulfur|sulphur@Sulfur; Cobalt|Co; Vitamin B complex|B complex@Vitamin B; Choline|vitamin B4@Choline;
      Boron@Boron; Nickel@Nickel; Silicon@Silicon; Vanadium@Vanadium`,
    tryhard: ['Molybdenum'],
    legendary: ['Molybdenum'],
    facts: { Molybdenum: 'Needed only in tiny traces, yet enzymes that process sulphur in your cells depend on it.' },
  },
  {
    id: 'sci-si-unit',
    category: 'science',
    prompt: 'Name an SI unit',
    qualifier: 'The 7 base units and the 22 named derived units of the metric SI system, by unit name',
    closed: 29,
    answers: `
      Metre|m|metres|meters|meter@Metre; Kilogram|kilo|kilograms|kilogramme|kg@Kilogram; Second|seconds|secs|sec@Second; Ampere|amperes|amps|A|amp|amps@Ampere; Kelvin|K|kelvins@Kelvin; Mole|mol|moles@Mole (unit); Candela|candelas|cd@Candela;
      Radian|rad|radians@Radian; Steradian|sr|steradians@Steradian; Hertz|cycles per second|cps|Hz@Hertz; Newton|newtons|N@Newton (unit); Pascal|pascals|Pa@Pascal (unit); Joule|joules|J@Joule; Watt|watts|W@Watt;
      Coulomb|coulombs|C@Coulomb; Volt|volts|V@Volt; Farad|farads|F@Farad; Ohm|Ω|ohms@Ohm (unit); Siemens|mho@Siemens (unit); Weber|Wb|webers@Weber (unit); Tesla|teslas@Tesla (unit);
      Henry|henries|henrys@Henry (unit); Degree Celsius|degrees Celsius|degree centigrade|centigrade|degrees centigrade|Celsius@Celsius; Lumen|lm|lumens@Lumen (unit); Lux|lx|luxes@Lux (unit); Becquerel|becquerels|Bq@Becquerel; Gray|Gy|grays@Gray (unit); Sievert|sieverts|Sv@Sievert; Katal|kat|katals@Katal`,
    tryhard: ['Katal'],
    legendary: ['Katal'],
    facts: { Katal: 'The unit of catalytic activity, adopted in 1999, and it almost nobody has heard of.' },
  },
  {
    id: 'sci-star',
    category: 'science',
    prompt: 'Name a star (other than the Sun)',
    qualifier: 'Individually named stars, by proper name or catalogue designation',
    strip: ['star'],
    answers: `
      Sirius|Dog Star|Alpha Canis Majoris|Sirius A|Lubdhaka|Sothis; Canopus|Alpha Carinae|Agastya|Suhail; Arcturus|Alpha Boötis|Alpha Bootis|Swati|Svati; Vega|Alpha Lyrae|Abhijit@Vega; Capella|Alpha Aurigae|Brahma Hridaya; Rigel|Beta Orionis; Procyon|Alpha Canis Minoris; Betelgeuse|Alpha Orionis|Betelgeux|Ardra; Achernar|Alpha Eridani; Altair|Alpha Aquilae|Shravana; Aldebaran|Alpha Tauri|Rohini; Antares|Alpha Scorpii|Jyeshtha; Spica|Alpha Virginis|Chitra; Pollux|Beta Geminorum|Pollux (star)@Pollux (star);
      Fomalhaut|Alpha Piscis Austrini; Deneb|Alpha Cygni; Regulus|Alpha Leonis|Magha; Polaris|Alpha Ursae Minoris|Pole Star Polaris|North Star|Pole Star|Dhruva@Polaris; Alpha Centauri|Alpha Cen|Toliman|Rigil Kent|Rigil Kentaurus@Alpha Centauri; Proxima Centauri|Alpha Centauri C|Alpha Cen C|Proxima@Proxima Centauri;
      Barnard's Star|Barnard Star|Barnards Star@Barnard's Star; Mizar|Zeta Ursae Majoris|Vasistha|Vasishtha@Mizar; Alcor|Arundhati|80 Ursae Majoris@Alcor (star); Algol|Beta Persei|Demon Star; Bellatrix|Gamma Orionis|Amazon Star; Castor|Alpha Geminorum@Castor (star); Mira|Omicron Ceti|Wonderful Star@Mira; Thuban|Alpha Draconis; Alnilam|Epsilon Orionis; Alnitak|Zeta Orionis; Mintaka|Delta Orionis;
      Saiph|Kappa Orionis; Dubhe|Alpha Ursae Majoris|Kratu; Merak|Beta Ursae Majoris|Pulaha@Merak (star); Alioth|Epsilon Ursae Majoris|Angiras; Alkaid|Eta Ursae Majoris|Marichi; Sadr|Gamma Cygni@Gamma Cygni; Tau Ceti|Tau Ceti star; Wolf 359|CN Leonis; Hadar|Beta Centauri|Agena@Beta Centauri; Acrux|Alpha Crucis; Mimosa@Beta Crucis; Shaula|Lambda Scorpii; Alphard|Alpha Hydrae; Rasalhague|Alpha Ophiuchi;
      Denebola|Beta Leonis; Enif; Markab@Alpha Pegasi; Scheat; Algenib; Alpheratz; Mirach; Almach; Hamal; Menkar; Kochab|Beta Ursae Minoris; Eltanin|Gamma Draconis|Etamin@Gamma Draconis; Gacrux; Elnath|Beta Tauri; Alhena|Gamma Geminorum;
      Mirfak; Albireo|Beta Cygni; Sheliak; Eta Carinae|Eta Car; VY Canis Majoris|VY CMa; UY Scuti|UY Sct; 61 Cygni; Epsilon Eridani; Ross 128; TRAPPIST-1|TRAPPIST 1|Trappist1|Trappist-1@TRAPPIST-1;
      Lalande 21185; Luyten's Star; Tabby's Star|KIC 8462852|Boyajian's Star@KIC 8462852; Stephenson 2-18; R136a1; Zubenelgenubi;
      Zubeneschamali; Alderamin; Alfirk; Diphda; Ankaa; Schedar; Caph; Ruchbah; Segin@Epsilon Cassiopeiae; Navi@Gamma Cassiopeiae; Unukalhai; Vindemiatrix; Porrima@Gamma Virginis; Cor Caroli;
      Gienah@Gamma Corvi; Algorab; Kraz@Beta Corvi; Sabik; Nunki; Kaus Australis; Ascella; Rukbat;
      Adhara@Epsilon Canis Majoris; Wezen@Delta Canis Majoris; Alnair@Alpha Gruis; Avior@Epsilon Carinae; Miaplacidus@Beta Carinae; Menkent@Theta Centauri; Alphecca|Gemma@Alpha Coronae Borealis; Algieba@Gamma Leonis; Zosma@Delta Leonis; Mebsuta@Epsilon Geminorum; Mirzam@Beta Canis Majoris; Tarazed@Gamma Aquilae; Sadalsuud@Beta Aquarii; Sadalmelik@Alpha Aquarii; Sargas@Theta Scorpii; Gliese 581@Gliese 581; Gliese 436@Gliese 436; Kepler-452@Kepler-452`,
    tryhard: ['Tau Ceti'],
    legendary: ['Tabby\'s Star'],
    facts: { "Tabby's Star": 'Its brightness dips in odd, irregular ways, which led to wild guesses about alien megastructures.' },
  },
  {
    id: 'sci-gas',
    category: 'science',
    prompt: 'Name a gas',
    qualifier: 'Substances that are gases at ordinary room temperature, elements or compounds',
    missingTier: 'deep',
    answers: `
      Oxygen|O2|dioxygen; Nitrogen|N2|dinitrogen; Hydrogen|H2|dihydrogen; Carbon dioxide|carbonic acid gas|carbon di oxide|CO2; Methane; Helium|He; Neon|Ne; Argon|Ar; Ozone|trioxygen|O3; Ammonia|NH3; Chlorine|Cl2|chlorine gas; Nitrous oxide|dental gas|laughing gas|N2O@Nitrous oxide;
      Carbon monoxide|carbon mono oxide|CO@Carbon monoxide; Sulfur dioxide|sulphur di oxide|sulphur dioxide|SO2@Sulfur dioxide; Hydrogen sulfide|hydrogen sulphide|H2S@Hydrogen sulfide; Radon|Rn; Krypton|Kr; Xenon|Xe;
      Propane|C3H8; Butane|C4H10; Acetylene|C2H2|welding gas|ethyne@Acetylene; Ethylene|C2H4|ethene@Ethylene; Natural gas; LPG|cylinder gas|gas cylinder|LP gas|cooking gas cylinder|liquefied petroleum gas|cooking gas@Liquefied petroleum gas; Fluorine|F2;
      Hydrogen chloride|HCl@Hydrogen chloride; Nitric oxide|NO@Nitric oxide; Nitrogen dioxide|NO2@Nitrogen dioxide; Phosgene; Formaldehyde; Ethane; Water vapour|H2O vapour|vapour|vapor|steam|water vapor@Water vapor;
      Chlorine dioxide; Sulfur hexafluoride|SF6; Freon|R-12|refrigerant gas|Freon-12|CFC|chlorofluorocarbon@Chlorofluorocarbon; Biogas|gobar gas@Biogas; Hydrogen cyanide|HCN; Phosphine; Silane; Arsine; Diborane;
      Tear gas|CS gas@CS gas; Mustard gas|sulphur mustard|yperite@Sulfur mustard; Marsh gas; Syngas|synthesis gas@Syngas; Producer gas; Coal gas; Methyl isocyanate|MIC@Methyl isocyanate; Ethylene oxide;
      Carbonyl sulfide; Vinyl chloride; Isobutane; Dimethyl ether|DME@Dimethyl ether;
      Compressed natural gas|CNG@Compressed natural gas; Liquefied natural gas|LNG@Liquefied natural gas; Air@Atmosphere of Earth; Chloromethane|methyl chloride@Chloromethane; Hydrogen fluoride@Hydrogen fluoride; Nitrogen oxides|NOx|oxides of nitrogen@NOx; Helium-3|He-3@Helium-3`,
    tryhard: ['Xenon'],
    legendary: ['Methyl isocyanate'],
    facts: { 'Methyl isocyanate': 'The gas leaked in the 1984 Bhopal disaster, one of the world\'s worst industrial accidents.' },
  },
  {
    id: 'sci-acid',
    category: 'science',
    prompt: 'Name an acid',
    qualifier: 'Acids by name, with or without the word "acid"; formulas such as HCl also work',
    strip: ['acid'],
    answers: `
      Hydrochloric acid|hydrogen chloride acid|spirit of salt|HCl|muriatic acid|hydrochloric@Hydrochloric acid; Sulfuric acid|H2SO4 acid|battery acid|vitriol|sulphuric acid|H2SO4|oil of vitriol@Sulfuric acid; Nitric acid|spirit of nitre|HNO3 acid|HNO3|aqua fortis@Nitric acid;
      Acetic acid|vinegar|CH3COOH|ethanoic|ethanoic acid|vinegar acid@Acetic acid; Citric acid|lemon acid|citric@Citric acid; Lactic acid|milk acid@Lactic acid; Formic acid|ant acid|HCOOH|methanoic|methanoic acid@Formic acid; Carbonic acid|H2CO3@Carbonic acid;
      Phosphoric acid|H3PO4|orthophosphoric acid@Phosphoric acid; Oxalic acid|ethanedioic acid|H2C2O4@Oxalic acid; Tartaric acid@Tartaric acid; Malic acid|apple acid|malic@Malic acid; Ascorbic acid|vitamin C acid|L-ascorbic acid@Vitamin C; Benzoic acid@Benzoic acid;
      Boric acid|H3BO3|orthoboric acid|boracic acid@Boric acid; Hydrofluoric acid|HF@Hydrofluoric acid; Hydrobromic acid|HBr@Hydrobromic acid; Hydroiodic acid|HI@Hydroiodic acid; Perchloric acid@Perchloric acid;
      Folic acid@Folate; Uric acid@Uric acid; Salicylic acid@Salicylic acid; Stearic acid@Stearic acid; Oleic acid@Oleic acid; Palmitic acid@Palmitic acid; Linoleic acid@Linoleic acid;
      Butyric acid|butanoic acid@Butyric acid; Propionic acid|propanoic acid@Propionic acid; Amino acid|amino acids|aminoacid|amino acids@Amino acid; Nucleic acid|nucleic acids|deoxyribonucleic acid|ribonucleic acid|DNA|RNA@Nucleic acid; Fatty acid@Fatty acid;
      Hydrocyanic acid|prussic acid@Hydrogen cyanide; Chloric acid@Chloric acid; Sulfurous acid@Sulfurous acid; Nitrous acid@Nitrous acid; Hypochlorous acid@Hypochlorous acid;
      Acetylsalicylic acid|aspirin@Aspirin; Gallic acid@Gallic acid; Tannic acid|tannin@Tannic acid; Glutamic acid@Glutamic acid; Aspartic acid@Aspartic acid; Humic acid@Humic substances;
      Chromic acid@Chromic acid; Fluoroantimonic acid@Fluoroantimonic acid; Carborane acid@Carborane acid; Triflic acid|trifluoromethanesulfonic acid@Triflic acid; Gibberellic acid@Gibberellic acid;
      Abscisic acid@Abscisic acid; Hyaluronic acid|hyaluronan@Hyaluronic acid; Glycolic acid@Glycolic acid; Sorbic acid@Sorbic acid; Succinic acid@Succinic acid; Fumaric acid@Fumaric acid;
      Pyruvic acid@Pyruvic acid; Adipic acid@Adipic acid; Maleic acid@Maleic acid; Picric acid|trinitrophenol@Picric acid; Lauric acid|dodecanoic acid@Lauric acid; Arachidonic acid@Arachidonic acid; Silicic acid@Silicic acid; Carbolic acid|phenol@Phenol; Aqua regia@Aqua regia; Myristic acid@Myristic acid; Phthalic acid@Phthalic acid; Acrylic acid@Acrylic acid; Phosphorous acid@Phosphorous acid; Chlorous acid@Chlorous acid; Selenic acid@Selenic acid; Caproic acid|hexanoic acid@Caproic acid`,
    tryhard: ['Fluoroantimonic acid'],
    legendary: ['Fluoroantimonic acid'],
    facts: { 'Fluoroantimonic acid': 'The strongest known superacid, around a quintillion times stronger than sulphuric acid, yet it can be stored in Teflon.' },
  },
  {
    id: 'sci-alloy',
    category: 'science',
    prompt: 'Name an alloy',
    qualifier: 'Metal mixtures, by their usual name (steel and brass count; pure metals do not)',
    strip: ['alloy'],
    answers: `
      Steel|mild steel|iron-carbon alloy; Brass|pital|yellow metal; Bronze|copper-tin alloy; Stainless steel|SS|inox|stainless; Solder|soldering alloy|tin-lead solder|lead solder; Pewter|tin alloy; Amalgam|mercury alloy@Amalgam (chemistry); Duralumin|duraluminium|dural; Nichrome|nicrome|nickel-chromium|nickel chromium|heating wire alloy; Electrum|white gold electrum; Invar|Invar steel|nickel-iron alloy; Gunmetal|red brass|gun metal; Cast iron|grey iron|gray iron; Wrought iron|malleable iron;
      Sterling silver|925 silver|silver 925; Constantan|eureka|copper-nickel alloy; Monel|monel metal; Inconel; Nitinol|memory metal|shape memory alloy|NiTi; Alnico|alni; Magnalium|magnalium alloy; Cupronickel|cupro nickel|copper nickel|cupro-nickel@Cupronickel; Hastelloy|hastelloy alloy; Wood's metal|woods metal@Wood's metal; Zamak|zamac|zinc alloy;
      Damascus steel|Damascus|pattern welded steel@Damascus steel; Wootz steel|wootz|Indian steel|ukku|urukku|wootz@Wootz steel; Britannia metal|britannia alloy; Nickel silver|German silver|argentan|alpaca|German silver@Nickel silver; Billon@Billon (alloy); Tombac|tombak; Rose gold|pink gold|red gold@Rose gold;
      White gold@White gold; Bell metal|kansa|kansya|bharan|bell bronze|bellmetal; Pot metal; Mu-metal|mumetal|mu metal alloy|mu metal@Mu-metal; Permalloy; Kovar; Stellite; Babbitt metal|babbit@Babbitt (alloy); Admiralty brass@Admiralty brass;
      Panchaloha|panchadhatu|pancha loha|five-metal alloy|five metal alloy|panchdhatu|five metals@Panchaloha; Bidri|bidriware@Bidriware; Carbon steel|high carbon steel|low carbon steel@Carbon steel; Tool steel|high speed steel|HSS@Tool steel; Spring steel@Spring steel; 
      Galinstan; Field's metal@Field's metal; Rose's metal@Rose's metal; Sheffield plate@Sheffield plate; Shibuichi; Orichalcum@Orichalcum; Pinchbeck@Pinchbeck (alloy);
      Terne@Terne; Dowmetal|magnesium alloy@Magnesium alloy; Titanium alloy@Titanium alloy; Aluminium alloy|aluminum alloy@Aluminium alloy; Y alloy; Vitallium@Vitallium;
      Pig iron@Pig iron; Mischmetal|misch metal|mish metal@Mischmetal; Spiegeleisen@Spiegeleisen; Ferrosilicon@Ferrosilicon; Ferromanganese@Ferromanganese; Ferrochrome|ferrochromium@Ferrochrome; Manganin@Manganin; Alumel@Alumel; Chromel@Chromel; Elinvar@Elinvar; Cobalt-chrome|cobalt chrome|cobalt-chromium@Cobalt-chrome; Zircaloy@Zirconium alloys; Type metal|printing metal@Type metal; Speculum metal@Speculum metal; Tumbaga@Tumbaga; Arsenical bronze@Arsenical bronze; Phosphor bronze@Phosphor bronze; Aluminium bronze|aluminum bronze@Aluminium bronze; Muntz metal@Muntz metal; Gilding metal@Gilding metal; Hadfield steel|Mangalloy@Mangalloy; Maraging steel@Maraging steel; Weathering steel|Corten steel|Cor-Ten@Weathering steel; Crucible steel@Crucible steel`,
    tryhard: ['Galinstan'],
    legendary: ['Panchaloha', 'Wootz steel'],
    facts: {
      Panchaloha: 'A five-metal alloy of copper, brass, lead, silver and gold used for temple idols in South India.',
      'Wootz steel': 'Crucible steel first made in southern India over 2,000 years ago; it later became the Damascus sword steel.',
    },
  },
  {
    id: 'sci-cloud',
    category: 'science',
    prompt: 'Name a type of cloud',
    qualifier: 'Named cloud types, including the 10 main genera and well-known special clouds',
    strip: ['cloud', 'clouds'],
    answers: `
      Cumulus|cumulus clouds|puffy clouds|cotton wool clouds|fair weather clouds@Cumulus cloud; Cirrus|wispy clouds|cirrus clouds|feathery clouds|high thin clouds@Cirrus cloud; Stratus|layer cloud|low grey clouds|stratus clouds|sheet cloud@Stratus cloud; Nimbus|nimbus clouds|rain clouds|rain cloud@Nimbus cloud; Cumulonimbus|storm cloud|storm clouds|Cb|thunder cloud|thunder clouds|thundercloud|thunderhead@Cumulonimbus cloud; Nimbostratus|rain bearing clouds|nimbostratus clouds@Nimbostratus cloud;
      Altocumulus|AC cloud|altocumulus clouds|sheep back clouds@Altocumulus cloud; Altostratus|altostratus clouds|AS cloud@Altostratus cloud; Cirrocumulus|cirrocumulus clouds|mackerel clouds|mackerel sky@Cirrocumulus cloud; Cirrostratus|cirrostratus clouds|halo cloud@Cirrostratus cloud; Stratocumulus|stratocumulus clouds@Stratocumulus cloud;
      Mammatus|mammatus clouds|mamma clouds|udder clouds|mammatocumulus|mammatus clouds@Mammatus cloud; Lenticular|UFO cloud|lens cloud|lenticular cloud|lenticularis cloud|lenticular clouds|lenticularis@Lenticular cloud; Noctilucent|night shining clouds|NLC|noctilucent cloud|noctilucent clouds|night-shining@Noctilucent cloud;
      Nacreous|mother-of-pearl|polar stratospheric cloud@Polar stratospheric cloud; Shelf cloud|arcus|arcus cloud@Arcus cloud; Roll cloud|rolling cloud|tube cloud@Roll cloud; Wall cloud@Wall cloud;
      Funnel cloud@Funnel cloud; Asperitas|undulatus asperatus@Asperitas (cloud); Pileus@Pileus (meteorology); Contrail|condensation trail|vapour trail|jet trail|airplane trail|aircraft trail|vapour trail|vapor trail@Contrail; Pyrocumulus|fire cloud@Pyrocumulus cloud;
      Cumulus humilis|fair weather cumulus@Cumulus humilis cloud; Cumulus congestus|towering cumulus@Cumulus congestus cloud; Anvil cloud|incus@Cumulonimbus incus; Cap cloud@Cap cloud;
      Morning Glory cloud|morning glory|morning glory@Morning Glory cloud; Fog|ground cloud@Fog; Mist@Mist; Fractus|scud@Fractus cloud; Mare's tails|mares tails|cirrus uncinus@Cirrus uncinus cloud;
      Kelvin-Helmholtz clouds|billow clouds|Kelvin Helmholtz@Kelvin–Helmholtz instability; Hole punch cloud|fallstreak hole@Fallstreak hole; Virga|rain streaks@Virga; Cloud street@Cloud street;
      Stratus fractus; Altocumulus castellanus; Haboob@Haboob`,
    legendary: ['Asperitas'],
    facts: { Asperitas: 'Added to the International Cloud Atlas in 2017, the first new cloud type in over 60 years.' },
  },
  {
    id: 'sci-weather',
    category: 'science',
    prompt: 'Name a weather event or phenomenon',
    qualifier: 'Weather events and atmospheric phenomena people can see or feel',
    strip: ['storm'],
    answers: `
      Rain|rainfall|showers|rain shower|raining|drizzle rain|heavy rain@Rain; Snow|snowfall|snowing|snowflakes@Snow; Hail|hailstorm|hailstones|hail storm@Hail; Sleet|wintry mix@Ice pellets; Fog|foggy|dense fog@Fog; Mist|misty@Mist; Thunder|thunderclap|thunder clap|thundering@Thunder; Lightning|lightning strike|thunderbolt|lightning bolt|bijli@Lightning; Tornado|twister|whirlwind tornado@Tornado; Hurricane|tropical storm|super cyclone|cyclonic storm|tropical depression|severe cyclonic storm|cyclone|typhoon@Tropical cyclone;
      Monsoon|monsoon rains|southwest monsoon|south-west monsoon|northeast monsoon|north-east monsoon|rainy season|retreating monsoon@Monsoon; Drought@Drought; Flood|flash flood|flooding|floods|flash floods@Flood; Blizzard|snowstorm|snow storm@Blizzard; Heat wave|heatwave|heat waves|extreme heat|heatwave@Heat wave; Cold wave|cold snap|cold spell|cold waves|cold wave conditions@Cold wave; Dust storm|sandstorm|sand storm|dust storms|sandstorm@Dust storm; Haze|hazy sky@Haze; Frost|ground frost|hard frost@Frost; Dew|morning dew|dewdrops|dew drops@Dew;
      Rainbow|rainbows@Rainbow; Aurora|Aurora Borealis|northern lights|polar lights|aurora australis|northern lights|southern lights|aurora borealis@Aurora; Waterspout@Waterspout; Thunderstorm|thunder storm|electrical storm|thunder and lightning|lightning storm|storm@Thunderstorm; Cloudburst|cloud burst|torrential rain|sudden heavy rain@Cloudburst; Squall|wind squall@Squall;
      El Niño|El Nino@El Niño–Southern Oscillation; La Niña|La Nina@La Niña; Western Disturbance|western disturbances@Western Disturbance; Loo|hot wind@Loo (wind);
      Ball lightning@Ball lightning; Sun dog|sundog|parhelion@Sun dog; Halo@Halo (optical phenomenon); Graupel@Graupel; Freezing rain@Freezing rain; Dust devil|whirlwind@Dust devil; Derecho@Derecho;
      Smog|smoke fog@Smog; Fire whirl|fire tornado@Fire whirl; Storm surge@Storm surge; St. Elmo's fire|Saint Elmo's fire@St. Elmo's fire; Sprite|red sprite@Sprite (lightning); Heat lightning@Heat lightning;
      Drizzle|light rain@Drizzle; Gale|strong wind|high winds@Gale; Sea breeze@Sea breeze; Whiteout|white out@Whiteout (weather); Black ice@Black ice; Rime@Rime ice; Hoar frost@Hoar frost; Mirage|desert mirage@Mirage;
      Fata Morgana@Fata Morgana (mirage); Rain shadow@Rain shadow; Chinook|foehn|Föhn wind@Foehn wind; Mistral@Mistral (wind); Sirocco@Sirocco; Bora@Bora (wind); Haboob@Haboob;
      Jet stream@Jet stream; Polar vortex@Polar vortex; Atmospheric river@Atmospheric river; Moonbow|lunar rainbow@Moonbow; Green flash@Green flash; Gustnado@Gustnado; Microburst@Microburst;
      Brinicle|ice finger of death@Brinicle; Thundersnow@Thundersnow; Heat island|urban heat island effect|urban heat island@Urban heat island;
      Wind@Wind; Cold front@Cold front; Warm front@Warm front; Anticyclone|high pressure|high-pressure area@High-pressure area; Low-pressure area|low pressure|depression|low pressure area@Low-pressure area; Ice storm@Ice storm; Humidity@Humidity; Wind chill@Wind chill; Temperature inversion|inversion@Inversion (meteorology); Cloud cover|overcast@Cloud cover; Gust|wind gust@Wind gust`,
    tryhard: ['Gustnado'],
    legendary: ['Gustnado', 'Brinicle'],
    facts: {
      Gustnado: 'A short-lived whirl of wind at the edge of a storm, not a true tornado because it is not connected to the cloud.',
      Brinicle: 'An icicle of super-cold brine that grows underwater and freezes whatever it touches on the seabed.',
    },
  },
  {
    id: 'sci-gemstone',
    category: 'science',
    prompt: 'Name a gemstone',
    qualifier: 'Gemstones and jewellery stones, including birthstones and organic gems like pearl',
    strip: ['stone'],
    answers: `
      Diamond|heera|hira|vajra|brilliant|diamonds; Ruby|manik|manikya|padmaraga|rubies|red corundum; Sapphire|neelam|nilam|blue sapphire|yellow sapphire|pukhraj sapphire|sapphires; Emerald|panna|pachai|pachcha|marakata|emeralds; Amethyst|jamunia|katela|amethysts; Topaz|pukhraj|pushparaga; Opal|dudhiya patthar|opals; Pearl|moti|mukta|motiyaa|pearls; Garnet|garnets; Turquoise|firoza|feroza; Aquamarine|aqua|aquamarine beryl@Aquamarine (gem); Peridot|zabarjad|olivine gem; Citrine|sunela|citrine quartz; Jade|jadeite jade|green jade; Onyx|sulemani; Agate|akik|agates; Lapis lazuli|lajward|lajvard|lapis;
      Moonstone|chandrakant|chandrakanta@Moonstone (gemstone); Tourmaline|tourmalines; Zircon|jargon; Tanzanite; Alexandrite; Jasper|jaspers; Carnelian|cornelian; Amber|kaharuba|resin gem; Obsidian|volcanic glass; Spinel|spinels; Beryl; Malachite; Bloodstone|heliotrope|heliotrope@Heliotrope (mineral);
      Morganite; Kunzite; Iolite; Sunstone; Tiger's eye|tigers eye|tiger eye|tigers eye@Tiger's eye; Rose quartz|pink quartz@Rose quartz; Hessonite|gomed|gomedh|gomedaka|hessonite garnet|gomed|gomedh@Hessonite; Chrysoberyl; Cat's eye|lehsunia|vaidurya|chrysoberyl cat's eye|cats eye|lehsunia@Chatoyancy; Larimar;
      Labradorite; Tsavorite; Rhodonite; Sodalite; Fluorite|fluorspar; Coral|moonga|praval|red coral|coral gem|red coral|moonga@Red coral; Quartz|rock crystal|sphatika|crystal quartz@Quartz; Smoky quartz|smoky topaz@Smoky quartz; Bixbite|red beryl@Red beryl;
      Heliodor|golden beryl@Heliodor; Goshenite@Goshenite; Chalcedony@Chalcedony; Chrysoprase@Chrysoprase; Sardonyx@Sardonyx; Hematite|haematite@Hematite; Jet|jet stone@Jet (lignite); Ammolite@Ammolite;
      Painite@Painite; Jadeite@Jadeite; Nephrite@Nephrite; Rhodochrosite@Rhodochrosite; Kyanite@Kyanite; Andalusite@Andalusite; Apatite@Apatite; Prehnite@Prehnite; Charoite@Charoite;
      Demantoid@Andradite; Rubellite@Elbaite; Padparadscha@Padparadscha; Black opal; Fire opal; Star sapphire|star ruby@Asterism (gemology); Cubic zirconia|CZ@Cubic zirconia; Moissanite|synthetic moissanite@Moissanite; Blue John@Blue John (mineral);
      Amazonite@Amazonite; Aventurine@Aventurine; Ametrine@Ametrine; Pyrope@Pyrope; Almandine@Almandine; Spessartine@Spessartine; Benitoite@Benitoite; Taaffeite@Taaffeite; Diopside@Diopside; Danburite@Danburite; Titanite|sphene@Titanite; Howlite@Howlite; Sugilite@Sugilite; Synthetic diamond|lab-grown diamond|lab grown diamond@Synthetic diamond; Navratna|Navaratna|nine gems@Navaratna; Rhodolite@Rhodolite; Grossular@Grossular; Zultanite|diaspore gem@Diaspore`,
    tryhard: ['Painite'],
    legendary: ['Painite'],
    facts: { Painite: 'Once the rarest gem on Earth: only a few crystals were known until the 2000s.' },
  },
  {
    id: 'sci-rock',
    category: 'science',
    prompt: 'Name a type of rock',
    qualifier: 'Named igneous, sedimentary or metamorphic rocks (single minerals like quartz do not count)',
    strip: ['rock'],
    answers: `
      Granite; Basalt|traprock; Marble|marble stone; Limestone|lime stone; Sandstone|sand stone; Slate|roofing slate; Shale; Gneiss; Schist|mica schist; Quartzite; Obsidian|volcanic glass; Pumice|pumice stone; Chalk; Coal|black gold|bituminous; Conglomerate|puddingstone|pudding stone@Conglomerate (geology); Dolomite|dolostone@Dolostone;
      Gabbro; Diorite; Andesite; Rhyolite; Tuff; Breccia|breccias; Flint|flint stone; Peridotite; Granodiorite; Syenite; Laterite|murram; Khondalite; Charnockite; Dunite; Kimberlite|blue ground; Anthracite|stone coal; Travertine;
      Siltstone; Mudstone; Claystone; Phyllite; Hornfels; Serpentinite; Soapstone|soap stone|steatite@Soapstone; Greywacke|graywacke@Greywacke; Arkose; Chert; Scoria; Pegmatite; Eclogite;
      Migmatite; Amphibolite; Komatiite; Tillite; Loess@Loess; Lignite|brown coal|soft coal|brown coal@Lignite; Bituminous coal@Bituminous coal; Oil shale@Oil shale; Evaporite@Evaporite; Coquina; Oolite|oolitic limestone@Oolite;
      Diabase|dolerite@Diabase; Trachyte; Dacite; Tephrite; Porphyry@Porphyry (geology); Basanite; Anorthosite; Norite; Pyroxenite; Monzonite; Tonalite; Mylonite; Skarn;
      Banded iron formation|BIF@Banded iron formation; Rock salt|halite rock@Halite; Bauxite@Bauxite; Ironstone@Ironstone;
      Granulite@Granulite; Marl@Marl; Diatomite|diatomaceous earth@Diatomaceous earth; Ignimbrite@Ignimbrite; Blueschist@Blueschist; Greenschist@Greenschist; Tufa@Tufa; Carbonatite@Carbonatite; Phonolite@Phonolite`,
    tryhard: ['Charnockite'],
    legendary: ['Charnockite', 'Khondalite'],
    facts: {
      Charnockite: 'Named after Job Charnock, the founder of Kolkata, because his gravestone is carved from it.',
      Khondalite: 'A metamorphic rock named after the Khond people of Odisha; it is common in the Eastern Ghats.',
    },
  },
  {
    id: 'sci-mineral',
    category: 'science',
    prompt: 'Name a mineral',
    qualifier: 'Natural minerals and ores by their usual names (rocks like granite do not count)',
    strip: ['mineral'],
    answers: `
      Quartz|silica|silicon dioxide|SiO2|rock crystal; Feldspar|feldspars|felspar; Mica|abrak|abhrak|isinglass|muscovite mica; Calcite|calc spar|Iceland spar; Gypsum|selenite|alabaster; Talc|talcum|talc powder|french chalk; Fluorite|fluorspar|fluor spar; Apatite; Orthoclase; Corundum|emery; Topaz; Diamond; Pyrite|iron pyrite|iron pyrites|fool's gold|fools gold; Galena|lead ore|lead sulphide|lead sulfide|PbS; Hematite|haematite|red iron ore|iron ore hematite; Magnetite|lodestone|magnetic iron ore|loadstone; Bauxite|aluminium ore|aluminum ore|ore of aluminium;
      Halite|common salt|sodium chloride|NaCl|rock salt@Halite; Graphite|plumbago|black lead; Cinnabar|vermilion|mercury ore|hingul|hingula|mercuric sulphide; Malachite|green copper ore; Azurite|blue copper ore; Olivine|chrysolite; Garnet; Hornblende; Augite; Biotite; Muscovite; Dolomite|magnesium limestone@Dolomite (mineral); Siderite|iron spar; Sphalerite|zinc ore|zinc sulphide|zinc sulfide|ZnS|zinc blende@Sphalerite;
      Chalcopyrite|copper ore|CuFeS2|copper pyrite@Chalcopyrite; Cassiterite|tin ore|tinstone|tinstone@Cassiterite; Barite|baryte@Baryte; Beryl; Kyanite; Zircon|zirconium silicate; Rutile|titanium dioxide ore; Ilmenite|titanium ore|titanium iron ore; Monazite|thorium ore|monazite sand; Cuprite|ruby copper; Limonite|brown iron ore|yellow ochre; Magnesite|magnesium carbonate|MgCO3; Serpentine|serpentine group@Serpentine group;
      Asbestos|white asbestos; Kaolinite|kaolin|kaolin|china clay@Kaolinite; Bornite|peacock ore|peacock copper; Stibnite|antimony ore|antimonite@Stibnite; Wolframite|tungsten ore; Uraninite|uranium ore|pitchblende|pitchblende@Uraninite; Realgar; Orpiment; Borax|tincal|sodium borate; Chromite|chromium ore|chrome ore; Molybdenite; Vermiculite|expanded vermiculite;
      Zeolite|zeolites@Zeolite; Tourmaline; Epidote; Pyroxene|pyroxenes; Amphibole|amphiboles; Plagioclase; Albite; Anorthite; Spinel; Sulfur|sulphur@Sulfur; Native copper; Gold|native gold@Native gold; Silver|native silver@Native silver;
      Platinum|native platinum@Native platinum; Bismuthinite; Pentlandite; Scheelite; Fluorapatite; Wollastonite; Sillimanite; Staurolite; Andalusite; Lepidolite; Spodumene|lithium ore; Carnallite|potassium magnesium chloride; Sylvite;
      Trona|natron sodium carbonate; Anhydrite|anhydrous gypsum; Celestine|celestite@Celestine (mineral); Smithsonite; Cerussite; Anglesite; Goethite; Gibbsite; Diaspore; Illite; Montmorillonite; Chlorite@Chlorite group; Brucite;
      Lazurite; Beryllonite; Thorianite; Bastnäsite|bastnasite@Bastnäsite; Cryolite|Greenland spar; Columbite; Tantalite; Pyrolusite|manganese ore|manganese dioxide ore; Rhodochrosite; Sodalite; Perovskite|calcium titanate@Perovskite;
      Aragonite@Aragonite; Marcasite@Marcasite; Tremolite@Tremolite; Turquoise@Turquoise; Enstatite@Enstatite; Forsterite@Forsterite; Nepheline@Nepheline; Pyrrhotite@Pyrrhotite; Rhodonite@Rhodonite; Wulfenite@Wulfenite; Vanadinite@Vanadinite; Zincite@Zincite; Xenotime@Xenotime; Alunite@Alunite; Chrysotile@Chrysotile; Covellite@Covellite; Cobaltite@Cobaltite; Opal@Opal; Glauconite@Glauconite; Millerite@Millerite; Chrysocolla@Chrysocolla; Apophyllite@Apophyllite; Anatase@Anatase; Hemimorphite@Hemimorphite; Ulexite|TV rock@Ulexite`,
    tryhard: ['Perovskite'],
    legendary: ['Perovskite', 'Monazite'],
    facts: {
      Perovskite: 'Its crystal structure is thought to be the most common in Earth\'s deep mantle, and also powers a new kind of solar cell.',
      Monazite: 'Kerala\'s beach sands are rich in monazite, a source of thorium and rare earth elements.',
    },
  },
  {
    id: 'sci-isro-mission',
    category: 'science',
    prompt: 'Name an ISRO mission, satellite or launch vehicle',
    qualifier: 'Indian Space Research Organisation missions, satellites and rockets, including planned ones',
    answers: `
      Chandrayaan-1|Chandrayan-1|Chandrayan 1|Chandrayaan I|Chandrayaan 1@Chandrayaan-1; Chandrayaan-2|Chandrayan-2|Chandrayan 2|Chandrayaan II|Chandrayaan 2@Chandrayaan-2; Chandrayaan-3|Chandrayan-3|Chandrayan 3|Chandrayaan III|Vikram lander|Chandrayaan 3@Chandrayaan-3; Mangalyaan|Mars Orbiter|MOM mission|Mangalyan|India Mars mission|Mars Orbiter Mission|MOM@Mars Orbiter Mission;
      Aditya-L1|Aditya L 1|solar mission|Aditya L1|Aditya@Aditya-L1; Gaganyaan|Gagan Yaan|Gagan-yaan@Gaganyaan; AstroSat|Astro Sat|Astrosat satellite|Astrosat@AstroSat; Aryabhata|Aryabhatta@Aryabhata (satellite); Bhaskara@Bhaskara (satellite); Rohini@Rohini (satellite);
      APPLE|Ariane Passenger Payload Experiment@Ariane Passenger Payload Experiment; INSAT|Indian National Satellite System@Indian National Satellite System; GSAT@GSAT;
      IRS|Indian Remote Sensing@Indian Remote Sensing; Cartosat@Cartosat; Oceansat@Oceansat; RISAT|Radar Imaging Satellite@RISAT; EDUSAT@GSAT-3;
      Kalpana-1|Kalpana 1@Kalpana-1; NavIC|Navic|Indian GPS|Navigation with Indian Constellation|IRNSS@Indian Regional Navigation Satellite System; PSLV|PSLV rocket|PSLV-C|Polar Satellite Launch Vehicle@Polar Satellite Launch Vehicle;
      GSLV|GSLV Mk II|GSLV Mk 2|GSLV rocket|Geosynchronous Satellite Launch Vehicle@Geosynchronous Satellite Launch Vehicle; LVM3|Bahubali rocket|Baahubali rocket|LVM-3|LVM 3|GSLV Mk III|GSLV Mark III@LVM3; SLV|SLV-3|Satellite Launch Vehicle@Satellite Launch Vehicle;
      ASLV|Augmented Satellite Launch Vehicle@Augmented Satellite Launch Vehicle; SSLV|SSLV rocket|Small Satellite Launch Vehicle@Small Satellite Launch Vehicle; RLV-TD|Reusable Launch Vehicle@RLV Technology Demonstration Programme;
      Pragyan|Pragyan Rover|Pragyan rover@Pragyan (rover); SROSS@Stretched Rohini Satellite Series; Megha-Tropiques@Megha-Tropiques; SARAL@SARAL;
      Youthsat; Bhuvan@Bhuvan; SpaDeX|Space Docking Experiment SpaDeX|Space Docking Experiment@SpaDeX; XPoSat|XPoSAT|XPOSAT|X-ray Polarimeter|X-ray Polarimeter Satellite@XPoSat; NISAR|NASA ISRO SAR|NASA-ISRO Synthetic Aperture Radar@NASA-ISRO Synthetic Aperture Radar;
      Shukrayaan|Shukrayaan-1|Venus mission|Venus Orbiter Mission@Venus Orbiter Mission; Mangalyaan 2|Mars Lander Mission@Mars Orbiter Mission 2; Chandrayaan-4@Chandrayaan-4; Cartosat-2; Oceansat-2; Insat-1@INSAT-1A; Insat-3D@INSAT-3D;
      Gsat-6A@GSAT-6A; Hylas; IRNSS-1A; PSLV-C37|PSLV C37; Saraswati satellite|GSAT-29@GSAT-29; Technology Experiment Satellite|TES; Sriharikota@Satish Dhawan Space Centre; Cryogenic engine|CE-20@CE-20; Vikas engine|Vikas@Vikas (rocket engine);
      Vyommitra@Vyommitra; EMISAT@EMISAT; SCATSAT-1|Scatsat@ScatSat-1; GSAT-7|Rukmini@GSAT-7; GSAT-11@GSAT-11; INSAT-3DR@INSAT-3DR; Bharatiya Antariksh Station|BAS|Indian space station@Bharatiya Antariksh Station; Cartosat-3@Cartosat-3`,
    tryhard: ['SpaDeX'],
    legendary: ['APPLE'],
    facts: { APPLE: 'India\'s first experimental communication satellite (1981), carried to orbit on a bullock cart on its way to the launch pad, a famous photo.' },
  },
  {
    id: 'sci-indian-scientist',
    category: 'science',
    prompt: 'Name an Indian scientist',
    qualifier: 'Scientists, mathematicians and engineers born in India or of Indian origin (not politicians or pure inventors)',
    answers: `
      C. V. Raman|Sir C. V. Raman|Sir CV Raman|Venkata Raman|C V Raman|CV Raman|Chandrasekhara Venkata Raman|Raman@C. V. Raman; A. P. J. Abdul Kalam|APJ|Missile Man of India|Missile Man|People's President|Avul Pakir Jainulabdeen Abdul Kalam|Dr Kalam|APJ Abdul Kalam|Abdul Kalam|Kalam@A. P. J. Abdul Kalam; Homi J. Bhabha|Homi Jehangir Bhabha|HJ Bhabha|Homi J Bhabha|Homi Bhabha|Bhabha@Homi J. Bhabha;
      Vikram Sarabhai|Vikram Ambalal Sarabhai|Dr Vikram Sarabhai|Sarabhai@Vikram Sarabhai; Satyendra Nath Bose|Satyendranath Bose|S. N. Bose|S N Bose|S. N. Bose|SN Bose|Bose@Satyendra Nath Bose; Jagadish Chandra Bose|J. C. Bose|Jagadish Bose|J C Bose|Sir J. C. Bose|Jagdish Chandra Bose|Jagdish Bose|J. C. Bose|JC Bose@Jagadish Chandra Bose;
      Srinivasa Ramanujan|Srinivasa Ramanujam|S. Ramanujan|Ramanujam|Ramanujan@Srinivasa Ramanujan; Subrahmanyan Chandrasekhar|S. Chandrasekhar|Chandra|Subramanyan Chandrasekhar|Subramanian Chandrasekhar|Chandrasekhar|S. Chandrasekhar@Subrahmanyan Chandrasekhar; Meghnad Saha|M. N. Saha|M. N. Saha@Meghnad Saha;
      Aryabhata|Aryabhatta|Aryabhat|Arya Bhatta@Aryabhata; Brahmagupta|Brahma Gupta@Brahmagupta; Bhaskara II|Bhaskaracharya II|Bhaskara Acharya|Bhaskar II|Bhaskaracharya|Bhaskara@Bhāskara II; Varahamihira|Varahmihira|Varah Mihira|Varaha Mihira@Varāhamihira; Sushruta|Susruta|Sushrut|Susruta@Sushruta; Charaka|Charak@Charaka;
      Kalpana Chawla|Chawla|Kalpana@Kalpana Chawla; Sunita Williams|Suni Williams|Sunita L. Williams@Sunita Williams; Venkatraman Ramakrishnan|Venki|Venkatraman|Venki Ramakrishnan|Venki Ramakrishnan|Ramakrishnan@Venkatraman Ramakrishnan;
      Har Gobind Khorana|Hargobind Khorana|H. G. Khorana|Har Govind Khorana|Khorana@Har Gobind Khorana; M. S. Swaminathan|Monkombu Sambasivan Swaminathan|MS Swaminathan|Swaminathan@M. S. Swaminathan; Verghese Kurien|Milkman of India|Father of White Revolution|V. Kurien|Kurien@Verghese Kurien;
      Raja Ramanna|R. Ramanna@Raja Ramanna; Anil Kakodkar|Dr Kakodkar|Kakodkar@Anil Kakodkar; K. Sivan|Kailasavadivoo Sivan|Dr Sivan|Sivan@K. Sivan; S. Somanath|Sreedhara Panicker Somanath|Dr Somanath|Somanath@S. Somanath; G. Madhavan Nair|Madhavan Nair@G. Madhavan Nair;
      K. Radhakrishnan|Koppillil Radhakrishnan@K. Radhakrishnan; U. R. Rao|Udupi Ramachandra Rao|Satellite Man of India|UR Rao@U. R. Rao; Satish Dhawan|Dhawan@Satish Dhawan; Vainu Bappu@Vainu Bappu; Jayant Narlikar|Jayant Vishnu Narlikar|J. V. Narlikar|Narlikar@Jayant Narlikar;
      Birbal Sahni@Birbal Sahni; Shanti Swaroop Bhatnagar|S. S. Bhatnagar|SS Bhatnagar|Bhatnagar|Shanti Swarup Bhatnagar|S. S. Bhatnagar@Shanti Swaroop Bhatnagar; Prasanta Chandra Mahalanobis|P. C. Mahalanobis|PC Mahalanobis|Mahalanobis|P. C. Mahalanobis|Mahalanobis@Prasanta Chandra Mahalanobis;
      Salim Ali|Salim Moizuddin Abdul Ali|Birdman of India@Salim Ali; Asima Chatterjee@Asima Chatterjee; Anandibai Joshi|Anandi Joshi|Anandi Gopal|Anandibai Joshee|Anandi Gopal Joshi@Anandi Gopal Joshi; Janaki Ammal|E K Janaki Ammal|Edavaleth Kakkat Janaki Ammal|E. K. Janaki Ammal@Janaki Ammal;
      Tessy Thomas|Missile Woman of India@Tessy Thomas; Ritu Karidhal|Rocket Woman of India|Ritu Karidhal Srivastava|Ritu Karidhal Srivastava@Ritu Karidhal; Nambi Narayanan|S. Nambi Narayanan|Nambi Narayan@Nambi Narayanan; Mylswamy Annadurai|Moon Man of India|M. Annadurai|Mayilsamy Annadurai|Annadurai@Mylswamy Annadurai;
      Gagandeep Kang@Gagandeep Kang; Ashoke Sen@Ashoke Sen; Manjul Bhargava@Manjul Bhargava; Narinder Singh Kapany|Father of Fiber Optics|N. S. Kapany|Narinder Kapany|Kapany@Narinder Singh Kapany; Yellapragada Subbarow|Yellapragada Subba Rao|Y. Subbarow|Y. Subba Rao|Subbarow@Yellapragada Subbarow;
      Raj Reddy@Raj Reddy; Kamal Ranadive@Kamal Ranadive; Obaid Siddiqi@Obaid Siddiqi; C. R. Rao|Calyampudi Radhakrishna Rao|C. Radhakrishna Rao|C R Rao|C. R. Rao@Calyampudi Radhakrishna Rao; Harish-Chandra|Harish Chandra Mehrotra|Harishchandra|Harish Chandra@Harish-Chandra;
      D. D. Kosambi|Damodar Dharmananda Kosambi|Damodar Kosambi|Kosambi@Damodar Dharmananda Kosambi; Yash Pal|Yashpal|Professor Yash Pal|Prof Yash Pal@Yash Pal; Bibha Chowdhuri|Bibha Chaudhuri|Bibha Choudhuri@Bibha Chowdhuri; Sir M. Visvesvaraya|Mokshagundam Visvesvaraya|M. Visvesvaraya|Visvesvaraya|Sir MV|Sir Visvesvaraya|Visveswaraya|Sir M Visvesvaraya|Visvesvaraya|M. Visvesvaraya@Mokshagundam Visvesvaraya;
      Raghunath Mashelkar|R. A. Mashelkar|Mashelkar@Raghunath Mashelkar; K. Kasturirangan|Kasturirangan|Krishnaswamy Kasturirangan@Krishnaswamy Kasturirangan; K. S. Krishnan|Kariamanikkam Srinivasa Krishnan@K. S. Krishnan; G. N. Ramachandran|Gopalasamudram Narayanan Ramachandran@G. N. Ramachandran; Anna Mani@Anna Mani; Kamala Sohonie@Kamala Sohonie; Rajeshwari Chatterjee@Rajeshwari Chatterjee; Narendra Karmarkar@Narendra Karmarkar; Subhash Khot@Subhash Khot; Manindra Agrawal@Manindra Agrawal; Thanu Padmanabhan|T. Padmanabhan@Thanu Padmanabhan; Abhay Ashtekar@Abhay Ashtekar; M. G. K. Menon|MGK Menon@M. G. K. Menon; Rakesh Sharma@Rakesh Sharma; Vijay P. Bhatkar|Vijay Bhatkar@Vijay P. Bhatkar; Prafulla Chandra Ray|P. C. Ray|Acharya P. C. Ray@Prafulla Chandra Ray; Ashutosh Mukherjee|Ashutosh Mukhopadhyay@Ashutosh Mukherjee`,
    legendary: ['Bibha Chowdhuri', 'Kamal Ranadive'],
    facts: {
      'Bibha Chowdhuri': 'A pioneering woman physicist who studied cosmic rays; a star was named for her after her work was rediscovered.',
      'Kamal Ranadive': 'A cell biologist who researched cancer and leprosy and helped create the Indian Women Scientists\' Association.',
    },
  },
  {
    id: 'sci-lab-equipment',
    category: 'science',
    prompt: 'Name a piece of laboratory equipment',
    qualifier: 'Apparatus found in a school or college science lab',
    strip: ['lab', 'laboratory'],
    groups: {
      textbook: 'Beaker|glass beaker|beakers; Test tube|boiling test tube|test-tube|test tubes; Bunsen burner|gas burner|burner|burner; Microscope|compound microscope|light microscope|optical microscope; Conical flask|conical flasks|Erlenmeyer|titration flask|Erlenmeyer flask|flask; Measuring cylinder|measuring jar|graduated jar|cylinder|graduated cylinder; Thermometer|mercury thermometer|lab thermometer; Pipette|pipet|graduated pipette; Burette|buret; Tripod stand|iron tripod|tripod table',
      honours: 'Petri dish|petri|petri plates|culture dish|Petri|petri plate; Funnel|glass funnel|filtering funnel|filter funnel; Retort stand|iron stand|burette stand|clamp and stand|stand and clamp|clamp stand|ring stand; Wire gauze|asbestos gauze|gauze|gauze mat; Spatula|lab spoon|chemical spoon; Tongs|crucible tongs|beaker tongs|test tube holder; Round-bottom flask|RBF|round bottomed flask|round bottom flask|round bottom flask; Volumetric flask|standard flask|graduated flask|measuring flask; Dropper|glass dropper|dropping bottle|eye dropper|dropping pipette; Glass rod|glass stirrer|stirring rod; Test tube rack|test tube stand|test-tube stand|test tube stand; Safety goggles|goggles|safety glasses|lab goggles|goggles; Lab coat|white coat|apron|laboratory coat|apron; Balance|weighing balance|electronic balance|physical balance|analytical balance|weighing machine|weighing scale|weighing balance|scale; Magnifying glass|hand lens|magnifier|reading glass|hand lens; Watch glass|clock glass; Evaporating dish|china dish|evaporating basin|china dish; Crucible|porcelain crucible|silica crucible; Filter paper|Whatman paper|Whatman filter paper; Litmus paper|litmus|blue litmus|red litmus|litmus strip|litmus; Stopwatch; Voltmeter; Ammeter; Galvanometer; Prism; Lens; Magnet|bar magnet; Delivery tube|bent tube|glass delivery tube; Spirit lamp|alcohol lamp|alcohol burner; Iron stand with clamp|clamp|boss and clamp; Gloves|lab gloves|nitrile gloves|latex gloves; Fire extinguisher; First aid kit|first-aid box; Wash bottle|squeeze bottle; Reagent bottle|reagent bottles; Specimen jar|specimen bottle; Forceps|tweezers; Scalpel|lab knife; Dissecting scissors|scissors; Dissecting needle|probe|needle; Dissecting tray|dissection tray; Concave mirror; Plane mirror; Convex lens; Concave lens; Dry cell|battery|cell; Connecting wires|wires|lead wires; Switch|plug key|key; Bulb|lamp; Metre rule|meter rule|metre scale|ruler; Cork|rubber cork|rubber stopper|bung; Rubber tubing|rubber tube; Thistle funnel; Dropping funnel',
      rare: 'Condenser|Liebig condenser|water condenser|reflux condenser|Liebig condenser; Centrifuge|centrifuge machine; Fume hood|fume cupboard|fume chamber|fume cupboard; Autoclave|pressure steriliser|steriliser; Desiccator|vacuum desiccator; Separating funnel|separatory funnel|sep funnel|separatory funnel; Distillation flask; Kipp\'s apparatus|Kipps apparatus; Spectrometer|spectroscope|mass spectrometer; pH meter; Hot plate|heating plate|electric hot plate; Magnetic stirrer; Water bath|heating bath; Mortar and pestle|mortar|pestle|pestle and mortar|pestle and mortar; Pipette filler|pipette bulb; Boiling tube; Gas jar|gas collecting jar|collecting jar; Beehive shelf|beehive|bee hive shelf|beehive; Tripod; Clay triangle|pipe-clay triangle; Cathode ray tube; Vernier calipers|vernier|vernier caliper|vernier scale|callipers|vernier caliper; Screw gauge|micrometer|micrometre|screw gauge micrometer|micrometer screw|micrometer screw gauge; Spring balance|spring scale; Wheatstone bridge|metre bridge; Rheostat|variable resistor|sliding rheostat; Resistance box|resistor box|rheostat box; Tuning fork; Sonometer|sonometer wire; Ripple tank; Dissection kit|dissecting set|dissection set|dissecting kit|dissecting kit; Slide|microscope slide|glass slide|glass slide|cover slip; Haemocytometer|hemocytometer; Ph indicator|universal indicator; Heating mantle; Incubator; Hot air oven|oven; Stirrer; Eyewash station|eye wash|eyewash; Fire blanket; Safety shower; Ticker timer|ticker tape timer; Trolley|dynamics trolley; Inclined plane|ramp; Pulley|pulley block; Slotted weights|weights|slotted masses; Glass tubing|glass tube; Capillary tube|capillary; Potentiometer; Plumb line|plumb bob; Ammeter and voltmeter; Dissecting microscope|stereo microscope',
      deep: 'Schlenk line; Soxhlet extractor; Rotary evaporator|rotavap; Glovebox|glove box; Cuvette|cuvettes; Spectrophotometer; Thiele tube; Dewar flask|Dewar|vacuum flask|Dewar; Buchner funnel|Büchner funnel; Buchner flask; Kjeldahl flask; Hydrometer; Colorimeter; Polarimeter; Van de Graaff generator; Geiger counter|Geiger-Muller counter|Geiger counter tube|Geiger-Müller counter; Oscilloscope|CRO|cathode ray oscilloscope; Cloud chamber; Gel electrophoresis|electrophoresis tank; PCR machine|thermal cycler; Vortex mixer; Micropipette; Sphygmomanometer; Clinostat',
      legendary: 'Kymograph',
    },
    facts: { Kymograph: 'A rotating drum with a pen that traced muscle contractions and heartbeats onto smoked paper in 19th-century labs.' },
  },

  // ───────────────────────────── TECH ─────────────────────────────
  {
    id: 'tech-company',
    category: 'tech',
    prompt: 'Name a technology company',
    qualifier: 'Well-known hardware, software, internet or electronics companies worldwide',
    strip: ['inc', 'corporation', 'corp', 'company'],
    answers: `
      Google|Alphabet|Alphabet Inc|Google LLC@Google; Apple|Apple Computer|Apple Computers|Apple Inc@Apple Inc.; Microsoft|MS|MSFT|Micro soft@Microsoft; Amazon|Amazon.com@Amazon (company); Meta|Facebook|FB|Meta Platforms|Facebook Inc|Facebook Inc|Meta Platforms@Meta Platforms; Tesla|Tesla Motors|Tesla Inc@Tesla, Inc.;
      Nvidia|Nvidia Corporation|Nvidea|NVIDIA@Nvidia; Intel|Intel Corporation@Intel; IBM|Big Blue|International Business Machines Corporation|International Business Machines@IBM; Oracle|Oracle Corp@Oracle Corporation; Adobe|Adobe Systems@Adobe Inc.; Samsung|Samsung Group|Samsung Electronics@Samsung Electronics;
      Sony|Sony Corporation@Sony; Netflix@Netflix; Uber@Uber; Airbnb@Airbnb; Salesforce@Salesforce; Cisco|Cisco Systems@Cisco; Qualcomm@Qualcomm; AMD|Advanced Micro Devices Inc|Advanced Micro Devices@Advanced Micro Devices; OpenAI|Open AI@OpenAI;
      Anthropic@Anthropic; Dell|Dell Technologies|Dell Inc@Dell; HP|Hewlett Packard|Hewlett-Packard Company|Hewlett-Packard@HP Inc.; Zoom@Zoom Communications; Spotify@Spotify; Twitter|X|X Corp|X Twitter|X Corp@Twitter; Snap|Snapchat|Snap Inc|Snapchat@Snap Inc.; Pinterest@Pinterest;
      PayPal|Pay Pal@PayPal; Stripe@Stripe, Inc.; SpaceX@SpaceX; ByteDance|TikTok|Tik Tok|Bytedance Ltd@ByteDance; Tencent@Tencent; Alibaba|Alibaba Group|AliExpress|Alibaba.com@Alibaba Group; Baidu@Baidu; Huawei@Huawei; Xiaomi@Xiaomi; Infosys|Infy|Infosys Limited@Infosys;
      TCS|Tata Consultancy|TCS Tata|Tata Consultancy Services@Tata Consultancy Services; Wipro|Wipro Limited@Wipro; HCLTech|HCL|HCL Technologies|HCL Tech|HCL@HCLTech; Flipkart|Flipkart Internet@Flipkart; Zomato|Eternal|Eternal Limited@Zomato; Swiggy@Swiggy; Paytm|One97|One97 Communications|Pay tm@Paytm; Zoho|Zoho Corp|Zoho Corporation@Zoho Corporation;
      Freshworks|Freshdesk@Freshworks; Dropbox@Dropbox; Slack@Slack (software); Palantir@Palantir Technologies; Broadcom@Broadcom Inc.; Texas Instruments@Texas Instruments; Micron@Micron Technology;
      TSMC|Taiwan Semiconductor Manufacturing Company|Taiwan Semiconductor|Taiwan Semiconductor@TSMC; ASML@ASML Holding; Arm|Acorn|ARM Holdings@Arm Holdings; Lenovo@Lenovo; Asus|ASUS@Asus; Acer@Acer Inc.; LG|LG Electronics|Lucky Goldstar|Life's Good|LG Electronics@LG Electronics;
      Panasonic@Panasonic; Toshiba@Toshiba; Nokia@Nokia; Ericsson@Ericsson; Motorola@Motorola; Atari|Atari Inc@Atari; Nintendo|Nintendo Co@Nintendo; Epic Games|Epic@Epic Games; Roblox|Roblox Corporation@Roblox Corporation; Unity|Unity Technologies@Unity Technologies;
      GitHub|Git Hub@GitHub; Reddit@Reddit; Yahoo@Yahoo!; Mozilla|Mozilla Foundation@Mozilla; Cloudflare@Cloudflare; Snowflake@Snowflake Inc.; Shopify@Shopify; Atlassian@Atlassian; Workday@Workday, Inc.;
      ServiceNow@ServiceNow; VMware@VMware; Red Hat@Red Hat; Rivian@Rivian; Waymo@Waymo; Zerodha@Zerodha; Ola|Ola Cabs@Ola Cabs; Raspberry Pi Foundation|Raspberry Pi|Raspberry Pi@Raspberry Pi Foundation;
      Tech Mahindra|TechM@Tech Mahindra; LTIMindtree|LTI Mindtree|L&T Infotech|Mindtree@LTIMindtree; Cognizant@Cognizant; Accenture@Accenture; Capgemini@Capgemini; PhonePe|Phone Pe@PhonePe; Myntra@Myntra; Meesho@Meesho; Dream11@Dream11; Unacademy@Unacademy; PhysicsWallah|Physics Wallah|PW@Physics Wallah; Jio Platforms|Jio|Reliance Jio@Jio Platforms; Bharti Airtel|Airtel@Bharti Airtel; Foxconn|Hon Hai@Foxconn; MediaTek|Media Tek@MediaTek; Garmin@Garmin; DJI@DJI; GoPro@GoPro; Logitech@Logitech; Canon|Canon Inc@Canon Inc.; SAP|SAP SE@SAP; Intuit@Intuit; Autodesk@Autodesk; Databricks@Databricks; Lyft@Lyft; DoorDash@DoorDash; eBay|Ebay@EBay; Rakuten@Rakuten; Yandex@Yandex; Seagate|Seagate Technology@Seagate Technology; Western Digital|WD@Western Digital; BYJU'S|Byjus|Byju's|Think and Learn@Byju's; Ola Electric|Ola Electric Mobility@Ola Electric; OYO|Oyo Rooms@Oyo Rooms; Nykaa@Nykaa`,
    legendary: ['Atari'],
    facts: { Atari: 'Founded in 1972, it made Pong, then popularised video games at home; its name comes from a Go term.' },
  },
  {
    id: 'tech-smartphone-brand',
    category: 'tech',
    prompt: 'Name a smartphone or mobile phone brand',
    qualifier: 'Brands that sell or sold phones, worldwide, including past brands',
    answers: `
      Apple|Apple iPhone|Apple Inc|iPhone@IPhone; Samsung|Samsung Galaxy|Samsung Mobile|Samsung mobiles|Galaxy@Samsung Galaxy; Xiaomi|MI phones|Mi mobile|Xiaomi India|Mi@Xiaomi; Oppo|OPPO Mobile|OPPO@Oppo; Vivo|Vivo Mobile|vivo mobiles|vivo@Vivo (technology company); Realme|Real me|realme mobile|realme@Realme; OnePlus|One Plus|1+|OnePlus India|One Plus@OnePlus;
      Google Pixel|Google phone|Pixel phone|Pixel@Google Pixel; Motorola|Moto G|Moto|Motorola Mobility|Moto@Motorola Mobility; Nokia|HMD Nokia|Nokia mobile@Nokia; Huawei@Huawei; Honor|Huawei Honor|Honor mobile@Honor (brand); Sony|Sony Mobile|Xperia@Sony Xperia; LG@LG Electronics; Lava|Lava Mobiles|Lava International@Lava International;
      Micromax|Micromax Mobile|Micromax mobiles@Micromax Informatics; Karbonn|Karbonn Mobiles@Karbonn Mobiles; Itel@Itel Mobile; Tecno|Tecno Mobile|Techno@Tecno Mobile; Infinix|Infinix Mobile@Infinix Mobile; iQOO|IQOO@IQOO; Nothing|Nothing Phone|Nothing Technology@Nothing (company);
      Asus|ROG Phone@Asus ROG Phone; HTC@HTC; BlackBerry|Blackberry|RIM|Research In Motion@BlackBerry; Lenovo@Lenovo; Redmi|Redmi phones|Redmi Note@Redmi; Gionee@Gionee; Panasonic@Panasonic; Sharp|Aquos@Sharp Aquos; Fairphone@Fairphone;
      Meizu@Meizu; ZTE@ZTE; Alcatel@Alcatel Mobile; Ulefone; Intex@Intex Technologies; Coolpad@Coolpad; TCL@TCL Technology; Sony Ericsson@Sony Ericsson; Palm@Palm, Inc.;
      Blu|BLU@Blu Products; Oukitel; Cat|Caterpillar phone@Cat phone; Vertu@Vertu; Yu|YU Televentures@YU Televentures; Jio|JioPhone@JioPhone;
      Obi Worldphone|Obi@Obi Worldphone; Videocon@Videocon; Celkon@Celkon; Wiko@Wiko; Essential@Essential Products; Razer@Razer Phone; Kyocera@Kyocera; Siemens@Siemens Mobile;
      HMD|HMD Global@HMD Global; Nubia|ZTE Nubia|RedMagic@Nubia Technology; Hisense@Hisense`,
    tryhard: ['Vertu'],
    legendary: ['Vertu'],
    facts: {
      Vertu: 'A British luxury phone brand, once founded by Nokia, with handsets that cost as much as a car.',
    },
  },
  {
    id: 'tech-car-brand',
    category: 'tech',
    prompt: 'Name a car brand',
    qualifier: 'Car and SUV manufacturers or marques, worldwide, past or present',
    strip: ['motors', 'cars', 'motor'],
    answers: `
      Toyota|Toyota Motor|Toyota Motors|Toyota Kirloskar; Honda|Honda Cars|Honda Motor; Ford|Ford Motor Company@Ford Motor Company; Maruti Suzuki|Maruti Udyog|MSIL|Maruti@Maruti Suzuki; Tata Motors|Tata|TML|Tata Cars|Tata@Tata Motors; Mahindra|M&M|Mahindra and Mahindra|Mahindra Auto|Mahindra & Mahindra@Mahindra & Mahindra; Hyundai|Hyundai Motors|Hyundai India@Hyundai Motor Company;
      Kia|Kia Motors|Kia India@Kia; Volkswagen|VW|Volks wagen|VW@Volkswagen; BMW|Bayerische Motoren Werke|Beemer|Bimmer@BMW; Mercedes-Benz|Mercedes Benz|Benz|Daimler-Benz|Mercedes AMG|AMG|Mercedes|Merc@Mercedes-Benz; Audi|Audi AG@Audi; Porsche|Porsche AG@Porsche; Ferrari|Scuderia Ferrari@Ferrari; Lamborghini|Lambo@Lamborghini; Tesla@Tesla, Inc.; Nissan|Nissan Motor@Nissan;
      Renault|Renault Group@Renault; Skoda|Škoda|Skoda Auto|Škoda@Škoda Auto; MG|Morris Garages|MG Motor India|Morris Garage|MG Motor@MG Motor; Jeep@Jeep; Chevrolet|Chevy|Chevrolet India|Chevy@Chevrolet; Volvo|Volvo Cars@Volvo Cars; Land Rover|Range Rover|Range Rover@Land Rover; Jaguar|Jag|Jaguar Land Rover@Jaguar Cars; Mini|Mini Cooper|MINI@Mini (marque);
      Bentley@Bentley; Rolls-Royce|Rolls Royce|Rolls|Roller|Rolls Royce@Rolls-Royce Motor Cars; Aston Martin|Aston@Aston Martin; McLaren|McLaren Automotive@McLaren Automotive; Bugatti@Bugatti; Maserati@Maserati; Alfa Romeo|Alfa@Alfa Romeo;
      Fiat@Fiat Automobiles; Peugeot@Peugeot; Citroën|Citroen@Citroën; Opel@Opel; Lexus|Toyota Lexus@Lexus; Subaru@Subaru; Mazda@Mazda; Mitsubishi|Mitsubishi Motors@Mitsubishi Motors; Suzuki|Suzuki Motor|Suzuki Motors@Suzuki; Isuzu@Isuzu;
      Datsun|Nissan Datsun@Datsun; BYD|Build Your Dreams|BYD Auto@BYD Company; Lotus@Lotus Cars; Koenigsegg@Koenigsegg; Pagani@Pagani (company); Dodge|Dodge Brothers@Dodge; Cadillac|Caddy@Cadillac; Buick@Buick; Lincoln@Lincoln Motor Company;
      Chrysler@Chrysler; Ram|Ram Trucks@Ram Trucks; GMC@GMC (automobile); Rivian@Rivian; Lucid@Lucid Motors; Polestar@Polestar; Genesis@Genesis Motor; Acura@Acura; Infiniti@Infiniti;
      Force Motors|Force|Force@Force Motors; Hindustan Motors|Hindustan|HM|Ambassador|HM Ambassador|Hindustan Motors Limited|Hindustan|Ambassador@Hindustan Motors; Premier|Premier Automobiles|Premier Padmini|PAL|Premier Automobiles@Premier Automobiles Limited; Ashok Leyland@Ashok Leyland;
      Daewoo@Daewoo; Saab@Saab Automobile; Seat|SEAT|SEAT@SEAT; Cupra@Cupra (marque); Dacia@Dacia; Lancia@Lancia; Smart|Smart Fortwo@Smart (automobile); Tata Nano@Tata Nano; Vauxhall|Vauxhall Motors@Vauxhall Motors; Holden|Holden Australia@Holden;
      Pontiac@Pontiac (automobile); Oldsmobile@Oldsmobile; Plymouth@Plymouth (automobile); Hummer@Hummer; DeLorean@DeLorean Motor Company; Maybach@Maybach; Zeekr@Zeekr; Ola Electric@Ola Electric;
      VinFast@VinFast; Chery@Chery; Geely@Geely; Great Wall|Great Wall Motor|GWM@Great Wall Motor; XPeng|Xpeng@XPeng; Li Auto|Li Xiang@Li Auto; Perodua@Perodua; Lada|AvtoVAZ|Zhiguli@Lada; Trabant@Trabant; Mercury@Mercury (automobile); Saturn@Saturn Corporation; Scion@Scion (automobile); AMC|American Motors|American Motors Corporation@American Motors Corporation; Studebaker@Studebaker; Packard@Packard; Austin@Austin Motor Company; Morris@Morris Motors; Rover@Rover Company; Triumph|Triumph Cars@Triumph Motor Company; TVR@TVR; Morgan|Morgan Motor Company@Morgan Motor Company; Caterham|Caterham Cars@Caterham Cars; Spyker@Spyker Cars; Rimac@Rimac Automobili; SsangYong|Ssangyong|KG Mobility@KG Mobility`,
    tryhard: ['Koenigsegg'],
    legendary: ['Premier'],
    facts: {
      Premier: 'Made the Premier Padmini, the black-and-yellow Mumbai taxi, from a licensed Fiat design.',
    },
  },
  {
    id: 'tech-car-model-india',
    category: 'tech',
    prompt: 'Name a car model sold in India',
    qualifier: 'Passenger car or SUV models sold in India now or in the past, by model name',
    answers: `
      Swift|Maruti Swift|Swift hatchback|Swift Sport@Maruti Suzuki Swift; Alto|Maruti Alto|Alto 800|Alto K10|Alto K 10|Maruti Alto@Maruti Suzuki Alto; WagonR|Wagon R|Maruti WagonR|Wagonr|Wagon R@Maruti Suzuki Wagon R; Baleno|Maruti Baleno@Suzuki Baleno (2015); Dzire|Swift Dzire|Maruti Dzire|Swift Desire|Desire|Swift Dzire@Maruti Suzuki Dzire;
      Brezza|Vitara Brezza|Maruti Brezza|Vitara Brezza@Maruti Suzuki Brezza; Ertiga|Maruti Ertiga@Suzuki Ertiga; Celerio|Maruti Celerio@Maruti Suzuki Celerio; Ciaz|Maruti Ciaz@Maruti Suzuki Ciaz; Grand Vitara|Vitara|Maruti Grand Vitara@Suzuki Vitara; Fronx|Maruti Fronx|Fronx SUV@Maruti Suzuki Fronx;
      Jimny|Maruti Jimny@Suzuki Jimny; Maruti 800@Maruti 800; Omni|Maruti Omni@Maruti Suzuki Omni; Gypsy|Maruti Gypsy|Suzuki Gypsy@Maruti Suzuki Gypsy; Zen|Maruti Zen@Maruti Suzuki Zen; Esteem@Maruti Suzuki Esteem; S-Presso|Spresso|S Presso|Maruti S-Presso|S Presso@Maruti Suzuki S-Presso;
      Nexon|Tata Nexon|Nexon EV@Tata Nexon; Harrier|Tata Harrier@Tata Harrier; Safari|Tata Safari@Tata Safari; Punch|Tata Punch@Tata Punch; Tiago|Tata Tiago@Tata Tiago; Tigor|Tata Tigor@Tata Tigor; Altroz|Tata Altroz|Altroz Racer@Tata Altroz; Nano|Tata Nano@Tata Nano; Indica|Tata Indica|Indica Vista@Tata Indica;
      Sumo|Tata Sumo|Sumo Victa|Sumo Gold@Tata Sumo; Indigo|Tata Indigo|Indigo CS|Indigo Marina@Tata Indigo; Sierra|Tata Sierra@Tata Sierra; Curvv@Tata Curvv; Thar|Mahindra Thar|Thar Roxx@Mahindra Thar; Scorpio|Mahindra Scorpio|Scorpio N|Scorpio-N|Scorpio Classic@Mahindra Scorpio; XUV700|XUV 700|Mahindra XUV700@Mahindra XUV700; Bolero|Mahindra Bolero|Bolero Neo@Mahindra Bolero;
      XUV300|XUV 300|XUV 3XO|XUV3XO|3XO@Mahindra XUV300; Marazzo|Mahindra Marazzo@Mahindra Marazzo; KUV100|KUV 100|KUV100 NXT@Mahindra KUV100; Xylo|Mahindra Xylo@Mahindra Xylo; TUV300|TUV 300|TUV300 Plus@Mahindra TUV300; Verito|Mahindra Verito|Logan Verito@Mahindra Verito; Logan@Mahindra Logan; Creta|Hyundai Creta|Creta N Line@Hyundai Creta;
      i20|Elite i20|Hyundai i20|i 20@Hyundai i20; Venue|Hyundai Venue@Hyundai Venue; Verna|Hyundai Verna|Fluidic Verna@Hyundai Verna; Santro|Santro Xing|Hyundai Santro@Hyundai Santro; Grand i10|Grand i10 Nios|Nios|Hyundai Grand i10|i10 Nios|Hyundai i10|i10@Hyundai Grand i10; Alcazar|Hyundai Alcazar@Hyundai Alcazar; Aura|Hyundai Aura@Hyundai Aura; Tucson|Hyundai Tucson@Hyundai Tucson;
      Innova|Innova Crysta|Toyota Innova|Innova Hycross|Hycross|Crysta|Innova Crysta@Toyota Innova; Fortuner|Toyota Fortuner|Fortuner Legender|Legender@Toyota Fortuner; Camry|Toyota Camry@Toyota Camry; Etios|Toyota Etios|Etios Liva|Liva|Etios Cross@Toyota Etios; Glanza|Toyota Glanza@Toyota Glanza; Hyryder|Urban Cruiser Hyryder|Toyota Hyryder|Urban Cruiser|Urban Cruiser Hyryder@Toyota Urban Cruiser Hyryder; City|Honda City@Honda City;
      Amaze|Honda Amaze@Honda Amaze; Civic|Honda Civic@Honda Civic; Jazz|Honda Jazz@Honda Fit; WR-V|WRV|Honda WR-V@Honda WR-V; Elevate|Honda Elevate@Honda Elevate; Accord|Honda Accord@Honda Accord; Seltos|Kia Seltos@Kia Seltos; Sonet|Kia Sonet@Kia Sonet; Carens|Kia Carens@Kia Carens;
      Kwid|Renault Kwid@Renault Kwid; Triber|Renault Triber@Renault Triber; Duster|Renault Duster@Renault Duster; Kiger|Renault Kiger@Renault Kiger; Kushaq|Skoda Kushaq@Škoda Kushaq; Slavia|Skoda Slavia@Škoda Slavia; Octavia|Skoda Octavia@Škoda Octavia; Superb|Skoda Superb@Škoda Superb; Rapid|Skoda Rapid@Škoda Rapid;
      Hector|MG Hector@MG Hector; Windsor|MG Windsor|Windsor EV@MG Windsor; Astor|MG Astor@MG Astor; Gloster|MG Gloster@MG Gloster; ZS EV|MG ZS EV|ZS@MG ZS EV; Ambassador|Hindustan Ambassador|HM Ambassador|Amby|Ambassador car@Hindustan Ambassador; Padmini|Premier Padmini|Fiat Padmini|Fiat 1100 Delight@Premier Padmini; Contessa|Hindustan Contessa@Hindustan Contessa; Fiat 1100@Fiat 1100;
      Taigun|Volkswagen Taigun@Volkswagen Taigun; Polo|Volkswagen Polo|VW Polo@Volkswagen Polo; Virtus|Volkswagen Virtus@Volkswagen Virtus; Magnite|Nissan Magnite@Nissan Magnite; Kicks|Nissan Kicks@Nissan Kicks; Sunny|Nissan Sunny@Nissan Sunny; Micra|Nissan Micra@Nissan Micra;
      Ecosport|EcoSport|Ford Ecosport|Eco Sport@Ford EcoSport; Endeavour|Ford Endeavour@Ford Endeavour; Figo|Ford Figo@Ford Figo; Aspire|Ford Aspire@Ford Aspire; Fiesta|Ford Fiesta@Ford Fiesta; Beat|Chevrolet Beat@Chevrolet Beat; Spark|Chevrolet Spark@Chevrolet Spark; Tavera|Chevrolet Tavera@Chevrolet Tavera; Gurkha|Force Gurkha@Force Gurkha;
      Trax|Force Trax@Force Trax; Matiz@Daewoo Matiz; Cielo@Daewoo Cielo; Qualis|Toyota Qualis@Toyota Qualis; Lancer|Mitsubishi Lancer@Mitsubishi Lancer; Pajero|Mitsubishi Pajero@Mitsubishi Pajero; Aria@Tata Aria;
      Eeco|Maruti Eeco@Suzuki Eeco; Ignis@Suzuki Ignis; Ritz@Suzuki Splash; Bolt@Tata Bolt; Zest@Tata Zest; Hexa@Tata Hexa; NuvoSport|Quanto@Mahindra NuvoSport; Alturas G4|Alturas@SsangYong Rexton; e2o|Reva e2o@Mahindra e2o; Accent@Hyundai Accent; Elantra@Hyundai Elantra; Sonata@Hyundai Sonata; Eon@Hyundai Eon; Xcent@Hyundai Xcent; Kona|Kona Electric@Hyundai Kona; Ioniq 5@Hyundai Ioniq 5; Exter@Hyundai Exter; Getz@Hyundai Getz; Corolla|Corolla Altis@Toyota Corolla; Land Cruiser@Toyota Land Cruiser; Prius@Toyota Prius; Alphard|Vellfire@Toyota Alphard; Hilux@Toyota Hilux; Brio@Honda Brio; Mobilio@Honda Mobilio; BR-V|BRV@Honda BR-V; CR-V|CRV@Honda CR-V; EV6@Kia EV6; Carnival@Kia Carnival; Fabia@Škoda Fabia; Yeti@Škoda Yeti; Kodiaq@Škoda Kodiaq; Kylaq@Škoda Kylaq; Vento@Volkswagen Polo Mk5; Jetta@Volkswagen Jetta; Tiguan@Volkswagen Tiguan; Passat@Volkswagen Passat; Beetle@Volkswagen Beetle; Terrano@Nissan Terrano; X-Trail@Nissan X-Trail; GT-R@Nissan GT-R; Ikon@Ford Ikon; Mondeo@Ford Mondeo; Mustang@Ford Mustang; Optra@Chevrolet Optra; Aveo@Chevrolet Aveo; Cruze@Chevrolet Cruze; Captiva@Chevrolet Captiva; Palio@Fiat Palio; Linea@Fiat Linea; Punto@Fiat Punto; Uno@Fiat Uno; Astra@Opel Astra; Corsa@Opel Corsa; Outlander@Mitsubishi Outlander; Comet EV|Comet@Wuling Air EV; Captur@Renault Captur`,
    legendary: ['Contessa', 'Gypsy'],
    facts: {
      Contessa: 'A 1980s Hindustan Motors saloon, loosely based on the British Vauxhall Victor; the "Indian Muscle Car".',
      Gypsy: 'A rugged Maruti 4x4 used by the Indian Army and police for decades, built until 2018.',
    },
  },
  {
    id: 'tech-social-media',
    category: 'tech',
    prompt: 'Name a social media or messaging app',
    qualifier: 'Social networks, messaging and sharing platforms, past or present',
    answers: `
      Facebook|FB|Fb|Face book|Facebook Lite|Meta Facebook|FB@Facebook; Instagram|Insta|IG|Instagram Reels|Instagram Stories|Insta|IG@Instagram; WhatsApp|Whats App|WA|Whatsapp Business|WhatsApp Messenger|Whatsapp|Whats app@WhatsApp; YouTube|You Tube|YT|Youtube Shorts|YouTube Shorts|Youtube@YouTube; Twitter|X|X (Twitter)|Tweet|Twitter X|X@Twitter; Snapchat|Snap|SC|Snap chat|Snap@Snapchat; TikTok|Tik Tok|TT|TikTok India|Tik Tok@TikTok;
      LinkedIn|Linked In|Linkedin@LinkedIn; Pinterest|Pin interest@Pinterest; Reddit@Reddit; Tumblr|Tumbler@Tumblr; Telegram|TG|Telegram Messenger@Telegram (software); Discord|Discord app@Discord; Twitch|Twitch TV|Twitch.tv@Twitch (service); Threads|Meta Threads|Instagram Threads@Threads (social network); Bluesky|Blue Sky|Bluesky Social@Bluesky;
      Mastodon@Mastodon (social network); Quora|Quora app@Quora; Koo|Koo app@Koo (social network); ShareChat|Share Chat|Sharechat@ShareChat; Moj|Moj app@Moj (app); Josh@Josh (app); Vine|Vine app@Vine (service); Orkut|Orkut Google@Orkut; MySpace|My Space|Myspace|Myspace@Myspace;
      Google+|Google Plus|G+|Google Plus@Google+; Flickr@Flickr; Skype@Skype; Signal|Signal Messenger|Signal app@Signal (software); WeChat|We Chat|Weixin@WeChat; Weibo|Sina Weibo@Sina Weibo; Line|LINE|Line messenger@Line (software); Viber|Viber app@Viber; Clubhouse@Clubhouse (app);
      BeReal@BeReal; Medium@Medium (website); Goodreads@Goodreads; Behance@Behance; Hike|Hike messenger|Hike Sticker Chat|Hike Messenger@Hike Messenger; Vimeo@Vimeo; Truth Social@Truth Social; Gab@Gab (social network);
      Parler@Parler; VK|VKontakte@VK (service); Kik@Kik Messenger; Roposo@Roposo; Trell@Trell; Friendster@Friendster; Bebo@Bebo; Path@Path (social network);
      Periscope@Periscope (app); Musical.ly|Musically@Musical.ly; Houseparty@Houseparty; Yik Yak@Yik Yak; Ask.fm|Ask FM@Ask.fm; Foursquare@Foursquare City Guide; Meetup@Meetup; Nextdoor@Nextdoor;
      Messenger|Facebook Messenger|FB Messenger|Facebook Messenger@Facebook Messenger; Kakao Talk|KakaoTalk@KakaoTalk; Zalo@Zalo; Imo|imo@Imo (software); Threema@Threema; Element|Riot@Element (software); Lemon8@Lemon8; Rumble@Rumble (company); Substack@Substack;
      Likee@Likee; Kuaishou|Kwai@Kuaishou; Douyin@Douyin; Bigo Live|BIGO LIVE@Bigo Live; MeWe@Mewe (social media); Wattpad@Wattpad; Xiaohongshu|RedNote|Little Red Book@RedNote; ICQ@ICQ; AIM|AOL Instant Messenger@AIM (software); Windows Live Messenger|MSN Messenger@MSN Messenger; Yahoo Messenger|Yahoo! Messenger@Yahoo Messenger; BlackBerry Messenger|BBM@BBM (software); LiveJournal@LiveJournal; Digg@Digg; StumbleUpon@StumbleUpon; Gettr|GETTR@Gettr`,
    legendary: ['Orkut', 'Friendster'],
    facts: {
      Orkut: 'Google\'s social network (2004 to 2014) was huge in India and Brazil, named after its Turkish creator Orkut Büyükkökten.',
      Friendster: 'An early social network from 2002 that had millions of users before Facebook overtook it.',
    },
  },
  {
    id: 'tech-browser',
    category: 'tech',
    prompt: 'Name a web browser',
    qualifier: 'Web browsers for computers or phones, past or present',
    strip: ['browser'],
    answers: `
      Chrome|Google Chrome|Chrome browser|Chrome Browser|Google Chrome@Google Chrome; Firefox|Mozilla|Mozilla Firefox|Fire fox|Firefox Browser|Mozilla Firefox@Firefox; Safari|Safari browser|Apple Safari@Safari (web browser); Edge|MS Edge|Microsoft Edge|Edge browser|Edge Chromium|Chromium Edge|Microsoft Edge@Microsoft Edge; Opera|Opera browser|Opera Browser@Opera (web browser); Brave|Brave Browser|Brave browser@Brave (web browser);
      Internet Explorer|Explorer|Microsoft Explorer|Internet Explorer browser|IE@Internet Explorer; Netscape Navigator|Netscape|Netscape Communicator|Netscape@Netscape Navigator; Vivaldi|Vivaldi browser@Vivaldi (web browser); Tor Browser|Tor|The Onion Router|Tor onion browser|Tor@Tor (network); Samsung Internet|Samsung browser|Samsung Browser|Samsung Internet browser@Samsung Internet;
      UC Browser|UC|UCWeb|UC Web|UC@UC Browser; DuckDuckGo|DDG|DuckDuckGo browser|Duck Duck Go@DuckDuckGo; Arc|Arc browser|The Browser Company Arc@Arc (web browser); Mosaic|NCSA Mosaic@Mosaic (web browser); Maxthon|Maxthon browser@Maxthon; Konqueror@Konqueror; Lynx@Lynx (web browser); SeaMonkey@SeaMonkey;
      Waterfox@Waterfox; Midori@Midori (web browser); Pale Moon@Pale Moon; Chromium|Chromium browser@Chromium (web browser); Opera Mini|Opera mini@Opera Mini; Puffin@Puffin Browser; Yandex Browser|Yandex|Yandex@Yandex Browser;
      Epic|Epic Privacy Browser@Epic (web browser); Dolphin@Dolphin Browser; K-Meleon@K-Meleon; Flock@Flock (web browser); Camino@Camino (web browser); Cốc Cốc|Coc Coc|Coc Coc@Cốc Cốc; Torch@Torch (web browser);
      Comodo Dragon@Comodo Dragon; Galeon@Galeon; Epiphany|Epiphany browser|GNOME Web@GNOME Web; Falkon@Falkon; Ecosia@Ecosia;
      Whale|Naver Whale|Naver Whale@Naver Whale; QQ Browser|QQ@QQ Browser; Sleipnir@Sleipnir (web browser); Rockmelt@RockMelt; Lunascape@Lunascape;
      OmniWeb@OmniWeb; Cyberdog@Cyberdog; Opera GX@Opera GX; Firefox Focus@Firefox Focus; Librewolf|LibreWolf@LibreWolf; Mullvad Browser@Mullvad Browser;
      WorldWideWeb|World Wide Web browser|Nexus@WorldWideWeb; NetSurf@NetSurf; Dillo@Dillo; Microsoft Edge Legacy|Edge Legacy|Spartan|Project Spartan@Microsoft Edge Legacy; JioSphere|Jio Sphere@JioSphere`,
    legendary: ['Epic', 'Mosaic'],
    facts: {
      Epic: 'A privacy-focused browser built in Bangalore by Hidden Reflex, released in 2010 and based on Chromium.',
      Mosaic: 'The 1993 browser that put images inline with text and helped make the web popular; Netscape grew out of its team.',
    },
  },
  {
    id: 'tech-operating-system',
    category: 'tech',
    prompt: 'Name an operating system or Linux distribution',
    qualifier: 'Operating systems for computers, phones and devices, plus well-known Linux distros',
    strip: ['os'],
    answers: `
      Windows|Win|MS Windows|Microsoft windows|Windows OS|Microsoft Windows@Microsoft Windows; macOS|Mac OS X|Mac|Mac OS|OSX|Apple macOS|MacOS X|Mac OS|OS X|Mac OS X@MacOS; Linux|GNU/Linux|GNU Linux|Linux OS|Linux kernel@Linux; Android|Android OS|Google Android|Android phone OS@Android (operating system); iOS|iPhone OS|Apple iOS|iPhone operating system@IOS; Ubuntu|Ubuntu Linux|Ubuntu OS|Ubuntu Desktop@Ubuntu; Chrome OS|ChromeOS|Chromebook OS|Google Chrome OS|Chrome operating system|ChromeOS@ChromeOS;
      Unix|UNIX|Unix OS@Unix; MS-DOS|DOS|Microsoft DOS|MS DOS|PC DOS|DOS|MSDOS@MS-DOS; Fedora|Fedora Linux|Fedora OS@Fedora Linux; Debian|Debian GNU/Linux|Debian Linux@Debian; Red Hat Enterprise Linux|RHEL|Red Hat Linux|Red Hat|RedHat|RHEL@Red Hat Enterprise Linux; Linux Mint|Mint|Mint Linux|Mint@Linux Mint; Kali Linux|Kali|BackTrack|Kali@Kali Linux;
      Arch Linux|Arch|Arch OS|Arch@Arch Linux; CentOS|Cent OS@CentOS; FreeBSD|Free BSD@FreeBSD; OpenBSD@OpenBSD; NetBSD@NetBSD; Solaris@Solaris (operating system); HarmonyOS|Harmony OS|Huawei HarmonyOS|Harmony|Harmony OS@HarmonyOS; watchOS@WatchOS; tvOS@TvOS;
      iPadOS|iPad OS|iPad operating system@IPadOS; Symbian|Symbian OS|Nokia Symbian|S60@Symbian; BlackBerry OS@BlackBerry OS; Windows Phone@Windows Phone; webOS|WebOS|LG webOS|Palm webOS|WebOS@WebOS; Tizen|Samsung Tizen@Tizen; Fire OS|FireOS@Fire OS; KaiOS|Kai OS|Kai@KaiOS;
      BOSS Linux|BOSS|Bharat Operating System Solutions|C-DAC BOSS|BOSS|Bharat Operating System Solutions@Bharat Operating System Solutions; Haiku@Haiku (operating system); ReactOS@ReactOS; Plan 9|Plan 9 from Bell Labs@Plan 9 from Bell Labs;
      TempleOS@TempleOS; Windows XP|XP|Win XP|WinXP|Windows eXPerience@Windows XP; Windows 7|Win 7|Win7|Windows Seven@Windows 7; Windows 95|Win 95|Win95|Chicago@Windows 95; Windows 98|Win 98|Win98|Windows 98 SE@Windows 98; Windows 10|Win 10|Win10|Windows Ten@Windows 10; Windows 11|Win 11|Win11|Windows Eleven@Windows 11; Windows Vista|Vista|Win Vista|Longhorn@Windows Vista;
      Windows 8|Win 8|Win8|Windows 8.1|Windows Eight@Windows 8; Windows ME|Windows Me|WinME|Windows Millennium|Millennium Edition|Windows Millennium Edition@Windows Me; Windows NT|WinNT|NT|Windows NT 4.0@Windows NT; OpenSUSE|SUSE@OpenSUSE; Gentoo@Gentoo Linux; Slackware@Slackware; Raspberry Pi OS|Raspbian|Raspbian@Raspberry Pi OS;
      Pop!_OS|Pop OS@Pop!_OS; Zorin OS@Zorin OS; Elementary OS@Elementary OS; Manjaro@Manjaro; CP/M|CPM@CP/M; OS/2@OS/2; BeOS@BeOS; AmigaOS@AmigaOS; Palm OS@Palm OS; OpenVMS|VMS@OpenVMS; z/OS@Z/OS;
      MINIX@Minix; Qubes OS@Qubes OS; Tails@Tails (operating system); Android TV@Android TV; Wear OS@Wear OS; Fuchsia|Google Fuchsia|Fuchsia OS@Fuchsia (operating system); Maemo@Maemo; MeeGo@MeeGo; Sailfish OS@Sailfish OS;
      Ubuntu Touch@Ubuntu Touch; Lineage OS|LineageOS|CyanogenMod|Cyanogen|LineageOS@LineageOS; GrapheneOS@GrapheneOS; Chrome OS Flex; MorphOS@MorphOS; RISC OS@RISC OS; Mac OS 9|Classic Mac OS@Classic Mac OS; Xenix@Xenix; Multics@Multics;
      Android Go@Android Go; Nothing OS|NothingOS@Nothing OS; HyperOS|Hyper OS|Xiaomi HyperOS@HyperOS; MIUI|Xiaomi MIUI|Mi UI@MIUI; OxygenOS|Oxygen OS|OnePlus OxygenOS@OxygenOS; ColorOS|Color OS|Oppo ColorOS@ColorOS; One UI|OneUI|Samsung One UI|Samsung UI|TouchWiz|OneUI@One UI;
      Windows 2000|Win 2000|Windows 2K@Windows 2000; Windows 3.1|Windows 3.x|Win 3.1@Windows 3.1; Windows RT@Windows RT; HP-UX|HPUX@HP-UX; AIX|IBM AIX@IBM AIX; IRIX|SGI IRIX@IRIX; Xubuntu@Xubuntu; Lubuntu@Lubuntu; Kubuntu@Kubuntu; Puppy Linux|Puppy@Puppy Linux; Alpine Linux|Alpine@Alpine Linux; NixOS|Nix OS@NixOS; MX Linux@MX Linux; Deepin|Deepin Linux|Deepin OS@Deepin; Rocky Linux|Rocky@Rocky Linux; AlmaLinux|Alma Linux@AlmaLinux; Knoppix@Knoppix; Mandriva Linux|Mandriva|Mandrake Linux@Mandriva Linux; Mageia@Mageia; PCLinuxOS@PCLinuxOS; Bada|Samsung Bada@Bada (operating system); Windows CE|WinCE@Windows CE; FreeRTOS@FreeRTOS; VxWorks@VxWorks; QNX@QNX; OpenHarmony@OpenHarmony; Funtouch OS|FuntouchOS|Funtouch@Funtouch OS; EMUI@EMUI; BharOS|Bharos@BharOS; Maya OS|Maya@Maya (operating system); macOS Sonoma|Sonoma@MacOS Sonoma; macOS Big Sur|Big Sur@MacOS Big Sur; macOS Catalina|Catalina@MacOS Catalina; macOS Mojave|Mojave@MacOS Mojave; macOS Sequoia|Sequoia@MacOS Sequoia; macOS Ventura|Ventura@MacOS Ventura; macOS Monterey|Monterey@MacOS Monterey; Mac OS X Snow Leopard|Snow Leopard@Mac OS X Snow Leopard; Mac OS X Lion|OS X Lion@OS X Lion; Android Oreo|Oreo@Android Oreo; Android Marshmallow|Marshmallow@Android Marshmallow; Android Lollipop|Lollipop@Android Lollipop; Android Kitkat|KitKat|Android KitKat@Android KitKat; Android Pie|Pie@Android Pie; Android Nougat|Nougat@Android Nougat; Android Jelly Bean|Jelly Bean@Android Jelly Bean; Android Cupcake|Cupcake@Android Cupcake; Android Gingerbread|Gingerbread@Android Gingerbread; Android Ice Cream Sandwich|Ice Cream Sandwich@Android Ice Cream Sandwich; Android Donut|Donut@Android Donut; Android Eclair|Eclair@Android Eclair; Android Froyo|Froyo@Android Froyo; Android Honeycomb|Honeycomb@Android Honeycomb`,
    legendary: ['Multics', 'BOSS Linux'],
    facts: {
      Multics: 'The 1960s time-sharing system that inspired Unix; its name was shortened to "Unix" as a pun on it.',
      'BOSS Linux': 'Bharat Operating System Solutions, a Debian-based Linux made by India\'s C-DAC for government use.',
    },
  },
  {
    id: 'tech-computer-part',
    category: 'tech',
    prompt: 'Name a part or component of a computer',
    qualifier: 'Hardware inside or attached to a desktop or laptop computer',
    answers: `
      Motherboard|mainboard|mobo|system board|logic board|main board|MB@Motherboard; CPU|microprocessor|processor chip|central processor|brain of the computer|processor|central processing unit@Central processing unit; GPU|graphics card|video card|graphic card|graphics chip|VGA card|GFX card|graphics card|graphics processing unit|video card@Graphics processing unit;
      RAM|main memory|primary memory|memory stick|RAM stick|random access memory|memory|random access memory@Random-access memory; Hard disk|hard drive|HDD|hard disc|harddisk|hard disk drive|HD|hard drive|HDD|hard disk drive@Hard disk drive; SSD|solid state disk|solid-state disk|flash drive SSD|solid state drive|solid-state drive@Solid-state drive;
      Power supply|PSU|SMPS|power supply unit|power unit|PSU|SMPS@Power supply unit (computer); Heat sink|heatsink|CPU cooler|cooler|heatsink@Heat sink; Cabinet|case|CPU cabinet|computer cabinet|PC case|computer case|tower case|computer case|tower|chassis@Computer case; Monitor|screen|display|VDU|visual display unit|LCD|LED monitor|CRT|screen|display@Computer monitor;
      Keyboard|keys|keyboard device@Computer keyboard; Mouse|optical mouse|computer mouse|wireless mouse@Computer mouse; Webcam|web camera|web cam|camera@Webcam; Speakers|speaker|computer speaker|computer speakers@Computer speakers; Microphone|mic|mike|mic@Microphone; Printer|inkjet printer|laser printer|dot matrix printer@Computer printer;
      Scanner|image scanner|flatbed scanner|document scanner@Image scanner; Optical drive|CD drive|DVD drive|CD-ROM drive|DVD-ROM|CD writer|DVD writer|disc drive|Blu-ray drive|CD drive|DVD drive|CD-ROM@Optical disc drive; Floppy drive|floppy|floppy disk drive|FDD|floppy disk|floppy disk drive@Floppy disk drive; Sound card|audio card|audio chip|soundcard@Sound card;
      Network card|NIC|LAN card|network adapter|network interface card|ethernet card|NIC|LAN card|network interface card@Network interface controller; Modem|broadband modem@Modem; Router|wifi router|WiFi router|wireless router@Router (computing); BIOS|basic input output system|UEFI|UEFI firmware|firmware@BIOS; Chipset@Chipset; Cache|CPU cache|L1 cache|L2 cache|L3 cache|cache memory|CPU cache@CPU cache;
      ROM|read only memory|read-only memory|firmware ROM|read-only memory@Read-only memory; Touchpad|trackpad|track pad|touch pad|trackpad@Touchpad; Joystick|game controller|gamepad|game pad|controller@Joystick; Graphics tablet|drawing tablet|digitizer|pen tablet|digital pad|drawing tablet@Graphics tablet; Thermal paste|thermal compound|thermal grease|CPU paste|thermal compound@Thermal paste;
      CMOS battery|BIOS battery|coin cell battery|CR2032|motherboard battery|clock battery@Nonvolatile BIOS memory; SATA|SATA cable@Serial ATA; PCI Express|PCIe|PCI-E|PCI Express slot|PCIe slot|PCI slot|PCIe@PCI Express; NVMe@NVM Express; Expansion card|expansion slot|add-on card|PCI card@Expansion card; USB port|USB|USB-A|USB-C|Type-C|Type C|USB@USB;
      HDMI port|HDMI|HDMI@HDMI; Cooling fan|CPU fan|case fan|fan|cooler fan|exhaust fan|fan|CPU fan@Computer fan; Liquid cooler|water cooling|AIO cooler|AIO|liquid cooling|water cooling@Computer cooling; Heat pipe@Heat pipe; Capacitor|capacitors|condenser|cap@Capacitor; Transistor@Transistor;
      Integrated circuit|IC|chip|microchip|silicon chip|chip|microchip@Integrated circuit; Bus|data bus|address bus|system bus@Bus (computing); Ethernet port|LAN port|RJ45|RJ45 port|Ethernet|Ethernet@Ethernet; Wi-Fi card|wifi adapter|WiFi card|wireless card|wireless adapter|WLAN card|wifi adapter@Wireless network interface controller;
      Bluetooth adapter@Bluetooth; Memory card|SD card|microSD|micro SD|SD|SD card@Secure Digital; Pen drive|USB flash drive|flash drive|thumb drive|USB drive|USB stick|jump drive|memory stick drive|USB flash drive|flash drive@USB flash drive; Docking station@Docking station; Kensington lock@Kensington Security Slot;
      TPM|Trusted Platform Module@Trusted Platform Module; ALU|arithmetic logic unit|arithmetic and logic unit|Arithmetic logic unit@Arithmetic logic unit; Control unit|CU@Control unit; Register|CPU register|registers|processor register|CPU register@Processor register; Clock|system clock|CPU clock|clock speed|system clock@Clock rate;
      Northbridge@Northbridge (computing); Southbridge@Southbridge (computing); Jumper@Jumper (computing); DIMM|DIMM slot|RAM slot|memory slot|memory module@DIMM; Socket|CPU socket|processor socket|LGA socket|AM4 socket|CPU socket@CPU socket; VGA port|VGA|VGA connector|D-sub|VGA cable|VGA@Video Graphics Array; DisplayPort|Display Port|DP port@DisplayPort;
      UPS|uninterruptible power supply|inverter@Uninterruptible power supply; Network switch|switch|LAN switch@Network switch; Projector|video projector|LCD projector@Video projector; Light pen@Light pen; Trackball|track ball@Trackball; Barcode reader|barcode scanner|bar code reader@Barcode reader; Plotter@Plotter; Headphones|headset|earphones|earbuds@Headphones; Touchscreen|touch screen@Touchscreen; VRAM|video memory|video RAM@Video random-access memory; Flash memory|flash storage@Flash memory; Resistor@Resistor; Diode@Diode; Crystal oscillator|clock crystal@Crystal oscillator; Card reader|memory card reader@Memory card reader; Zip drive@Zip drive; Tape drive|magnetic tape drive@Tape drive; Stylus|digital pen@Stylus; Hub|USB hub|network hub@Ethernet hub`,
    legendary: ['TPM', 'Northbridge'],
    facts: {
      TPM: 'A tiny security chip that stores encryption keys; Windows 11 made it a requirement for installation.',
      Northbridge: 'An old motherboard chip linking the CPU, RAM and graphics; its job is now built into the processor itself.',
    },
  },
  {
    id: 'tech-keyboard-key',
    category: 'tech',
    prompt: 'Name a special key on a computer keyboard',
    qualifier: 'Non-letter keys such as Enter, Shift, F-keys, arrows and modifier keys (letters and digits are not counted)',
    strip: ['key'],
    answers: `
      Enter|Return key|enter key|⏎|carriage return|Return|enter key@Enter key; Shift|Shift key|left shift|right shift@Shift key; Control|Ctrl key|Ctrl|CTRL|Control key|Ctrl@Control key; Alt|Alt key|Alternate key|Alt left|Left Alt|Alternate@Alt key; Escape|Esc key|ESC|Escape key|Esc@Escape key; Tab|Tab key@Tab key; Caps Lock|Caps|CapsLock|Cap lock|Caps Lock key|CapsLock@Caps Lock; Backspace|Back space|BkSp|BS|Backspace key@Backspace;
      Delete|Del|Delete key|DEL|Del@Delete key; Space bar|Space key|Spacebar|Space|spacebar key|Spacebar|Space@Space bar; Windows|Windows key|Win key|Start key|Windows logo key|Win|Windows button|Windows key|Win key@Windows key; Function|function keys|F keys|F-keys|F1 to F12|F1-F12|F1|F2|F3|F4|F5|F6|F7|F8|F9|F10|F11|F12|F13|function keys|F1|F2|F5|F12@Function key; Num Lock|NumLock|Number Lock|Numlock key|NumLock@Num Lock;
      Scroll Lock|ScrLk|ScrLock|Scroll Lock key|ScrLk@Scroll Lock; Print Screen|PrtScn|PrtSc|PrintScreen|Prt Sc|Print Scr|PrtScr|PrntScrn|PrtScn key|PrtScn|PrtSc|PrintScreen@Print Screen; Pause|Pause Break|Pause/Break|Break|Pause Break|Break@Pause/Break key; Insert|Ins|Insert key|Ins@Insert key; Home|Home key@Home key; End|End key@End key;
      Page Up|Page Down|PgUp|PgDn|PageUp|PageDown|Pg Up|Pg Dn|Page up key|Page down key|Page Down|PgUp|PgDn@Page Up and Page Down keys; Arrow keys|arrows|cursor keys|arrow|up arrow|down arrow|left arrow|right arrow|direction keys|navigation keys|arrows|cursor keys@Arrow keys; Menu key|context menu key|application key|App key|Menu|context menu key|application key@Menu key; Command|Cmd|⌘|Command key|Apple key|Cmd@Command key;
      Option|Opt|Option key@Option key; Fn|Fn key|Function modifier|Function key modifier|Function modifier@Fn key; SysRq|System Request@Magic SysRq key; AltGr|Alt Gr@AltGr key; Compose key|Compose@Compose key; Super key|Super@Super key (keyboard button);
      Meta key|Meta@Meta key; Numeric keypad|numpad|keypad|number pad|numeric key pad|Num pad|numpad|keypad@Numeric keypad; Dead key@Dead key;
      Tilde key|backtick key|grave accent key@Backtick; Hash key|pound key@Number sign; 
      Backslash key|Backslash@Backslash; Forward slash key|slash@Slash (punctuation);
      Hyphen key|minus key|dash key@Hyphen-minus; Comma key@Comma; Period key|full stop key|dot key@Full stop; Semicolon key@Semicolon; Apostrophe key|quote key@Apostrophe; Equals key|equal sign key@Equals sign; Square brackets|bracket keys|brackets@Bracket; Asterisk key|star key@Asterisk`,
    tryhard: ['SysRq'],
    legendary: ['SysRq', 'Compose key'],
    facts: {
      SysRq: 'The "System Request" key, still on some keyboards from the IBM days; on Linux it can safely reboot a frozen machine.',
      'Compose key': 'Press it, then two characters to type accents, like Compose then e then \' for the letter é.',
    },
  },
  {
    id: 'tech-google-product',
    category: 'tech',
    prompt: 'Name a Google product or service',
    qualifier: 'Products and services made by Google, past or present',
    strip: ['google'],
    answers: `
      Search|Google Search|Google|Google search engine|Google.com|Googling|Google Search@Google Search; Gmail|Google Mail|G Mail|Gmail app|Googlemail|Google Mail@Gmail; Maps|Google Maps|G Maps|Google map|Google Maps@Google Maps; YouTube|You Tube|Youtube|YT@YouTube; Chrome|Google Chrome|Chrome browser|Google Chrome@Google Chrome; Android|Android OS|Google Android@Android (operating system);
      Drive|Google Drive|G Drive|GDrive|Google Drive@Google Drive; Docs|Google Docs|G Docs|GDocs|Google Docs@Google Docs; Sheets|Google Sheets|G Sheets|GSheets|Google Sheets@Google Sheets; Slides|Google Slides|G Slides|GSlides|Google Slides@Google Slides; Photos|Google Photos|G Photos|Google Photos@Google Photos;
      Translate|Google Translate|G Translate|Google Translate@Google Translate; Calendar|Google Calendar|G Calendar|GCal|Google Calendar@Google Calendar; Meet|Google Meet|G Meet|Hangouts Meet|Google Meet@Google Meet; Pay|Google Pay|GPay|G Pay|Tez|Android Pay|Google Tez|Google Pay|GPay@Google Pay (payment method); Play Store|Google Play|Play Store app|Playstore|Google Play Store|Android Market|Play|Google Play|Play@Google Play;
      Assistant|Google Assistant|OK Google|Hey Google|Google Assistant@Google Assistant; Gemini|Google Gemini|Bard|Google Bard|Bard@Gemini (chatbot); Chromecast|Chrome cast|Google Chromecast@Chromecast; Pixel|Google Pixel|Pixel phone|Pixel phones@Google Pixel; Nest|Google Nest|Nest Hub|Nest thermostat|Google Nest@Google Nest; Fitbit@Fitbit; Earth|Google Earth|Google Earth Pro|Google Earth@Google Earth;
      Classroom|Google Classroom|G Classroom|GClassroom|Google Classroom@Google Classroom; Forms|Google Forms|G Forms|GForms|Google Forms@Google Forms; Keep|Google Keep|Google Keep Notes|Keep Notes|Google Keep@Google Keep; Lens|Google Lens|Google Lens@Google Lens; Duo|Google Duo|Google Duo@Google Duo; Hangouts|Google Hangouts|Hangout|Google Hangouts@Google Hangouts;
      Allo|Google Allo@Google Allo; Google+|Google Plus@Google+; Google Wave|Wave@Apache Wave; Glass|Google Glass|Google Glass@Google Glass; Stadia|Google Stadia@Google Stadia; Waymo|Waymo self-driving car@Waymo;
      Android TV@Android TV; Wear OS@Wear OS; Firebase|Google Firebase@Firebase; Colab|Google Colab|Colaboratory|Google Colaboratory|Jupyter Colab|Google Colab@Google Colab; Scholar|Google Scholar|Google Scholar@Google Scholar; Books|Google Books|Google Book Search|Google Books@Google Books; News|Google News|Google News@Google News;
      Flights|Google Flights|Google Flights@Google Flights; Podcasts|Google Podcasts@Google Podcasts; Tasks|Google Tasks@Google Tasks; Trends|Google Trends|Google Trends@Google Trends;
      Analytics|Google Analytics|Google Analytics@Google Analytics; Ads|Google Ads|AdWords|Google AdWords|Google Ads@Google Ads; AdSense@AdSense; Blogger|Blogspot|Blog Spot|Blogger.com@Blogger (service); Picasa|Picasa Web Albums@Picasa; Orkut@Orkut; Chromebook|Chrome book|Chromebooks@Chromebook; Cloud|Google Cloud|GCP|Google Cloud Platform|Google Cloud Storage|Google Cloud@Google Cloud Platform;
      Pixel Watch@Google Pixel Watch; Pixel Buds@Pixel Buds; Android Auto@Android Auto; Google Fi|Project Fi@Google Fi; Gboard@Gboard; Chrome Remote Desktop@Chrome Remote Desktop;
      Street View|Google Street View|StreetView|Google Street View@Google Street View; Sky|Google Sky@Google Sky; Moon|Google Moon@Google Moon; Reader|Google Reader@Google Reader; Buzz|Google Buzz@Google Buzz; Talk|Google Talk@Google Talk;
      Voice|Google Voice@Google Voice; Chat|Google Chat@Google Chat; Arts & Culture|Google Arts & Culture@Google Arts & Culture; Sites|Google Sites@Google Sites; Groups|Google Groups@Google Groups;
      Domains|Google Domains@Google Domains; Wallet|Google Wallet|Android Pay wallet|Google Wallet@Google Wallet; TensorFlow|Tensor Flow|TF@TensorFlow; Go|Golang|Go language|Go programming language@Go (programming language); Kotlin|Kotlin language@Kotlin; Flutter|Flutter framework@Flutter (software); Dart|Dart language@Dart (programming language);
      DeepMind|Google DeepMind|Deep Mind@Google DeepMind; AlphaGo|Alpha Go@AlphaGo; Waze|Waze app@Waze; Nexus|Nexus phones|Google Nexus|Nexus 5|Nexus 7|Nexus phones@Google Nexus; Daydream@Google Daydream; Cardboard@Google Cardboard; Jamboard@Jamboard; Inbox|Inbox by Gmail@Inbox by Gmail; Google Answers@Google Answers;
      NotebookLM|Notebook LM@Gemini Notebook; Android Studio@Android Studio; Google Workspace|G Suite|GSuite|Workspace|Google Apps@Google Workspace; Kubernetes|K8s@Kubernetes; Material Design|Material You@Material Design; Angular|AngularJS@Angular (web framework); Google One|Google One storage@Google One; BigQuery@BigQuery; YouTube Music|YT Music@YouTube Music; YouTube Kids@YouTube Kids; YouTube TV@YouTube TV; YouTube Shorts|Shorts@YouTube Shorts; Authenticator|Google Authenticator@Google Authenticator; Doodle|Google Doodle|Doodles@Google Doodle; Google Fiber|Fiber@Google Fiber; Loon|Project Loon@Loon LLC; Brain|Google Brain@Google Brain; Finance|Google Finance@Google Finance; Shopping|Google Shopping@Google Shopping; Fit|Google Fit@Google Fit; Play Music|Google Play Music@Google Play Music; Search Console|Google Search Console|Webmaster Tools@Google Search Console; Google Fonts|Fonts@Google Fonts`,
    legendary: ['Google Wave', 'Inbox'],
    facts: {
      'Google Wave': 'A 2009 real-time collaboration tool that confused almost everyone and was shut down within two years.',
      Inbox: 'An experimental email app from 2014 that sorted mail into bundles; it was closed in 2019 after features moved to Gmail.',
    },
  },
  {
    id: 'tech-apple-product',
    category: 'tech',
    prompt: 'Name an Apple product, service or software',
    qualifier: 'Hardware, services and apps made by Apple Inc., past or present',
    strip: ['apple'],
    answers: `
      iPhone|i Phone|Apple iPhone|iPhones@IPhone; iPad|i Pad|Apple iPad|iPads|iPad Pro|iPad Air|iPad mini@IPad; Mac|Macintosh|Mac computer|Macs|Apple Mac|Macintosh@Mac (computer); MacBook|Macbook|Mac book|MacBooks@MacBook; MacBook Air|Macbook Air|MBA@MacBook Air; MacBook Pro|Macbook Pro|MBP@MacBook Pro; iMac|i Mac|iMac Pro@IMac; Mac Mini|Mac mini|Mac mini@Mac Mini; Mac Pro@Mac Pro; Mac Studio@Mac Studio;
      Apple Watch|iWatch|Apple Watch Ultra|Watch|Watch@Apple Watch; AirPods|Air pods|Airpods|Air Pods@AirPods; Apple TV|Apple TV box|Apple TV 4K@Apple TV (device); HomePod|Home Pod|HomePod mini@HomePod; iPod|i Pod|iPods@IPod; iPod Nano@IPod Nano; iPod Shuffle@IPod Shuffle; iPod Touch@IPod Touch; AirTag|Air Tag|AirTags@AirTag; Vision Pro|Apple Vision Pro|Vision|Apple Vision Pro@Apple Vision Pro;
      Apple Pencil|Pencil@Apple Pencil; Magic Mouse@Magic Mouse; Siri|Hey Siri|Apple Siri@Siri; iTunes|i Tunes|iTunes Store@ITunes; iCloud|i Cloud|Apple iCloud@ICloud; App Store|Appstore|Apple App Store|Apple Store app@App Store (Apple); Safari@Safari (web browser); FaceTime|Face Time|Facetime@FaceTime;
      iMessage|i Message|Messages|Apple Messages@IMessage; Apple Pay|ApplePay|Apple Wallet pay@Apple Pay; Apple Music|Apple music|Beats Music@Apple Music; Apple Maps|Maps|Apple Map@Apple Maps; Apple Arcade|Arcade@Apple Arcade; Newton|Apple Newton|MessagePad|Apple Newton|MessagePad@Newton (platform); Apple I@Apple I; Apple II@Apple II;
      Lisa|Apple Lisa|Apple Lisa@Apple Lisa; iBook@IBook; PowerBook@PowerBook; eMac@EMac; Apple Card@Apple Card; Fitness+|Apple Fitness+@Apple Fitness+; Final Cut Pro|Final Cut|FCP@Final Cut Pro; Logic Pro|Logic@Logic Pro;
      GarageBand|Garage Band@GarageBand; Pages|Apple Pages@Pages (word processor); Keynote|Apple Keynote@Keynote (presentation software); Numbers|Apple Numbers@Numbers (spreadsheet); Xcode|X Code@Xcode; Swift|Swift language|Swift programming language@Swift (programming language); AirDrop@AirDrop;
      Time Machine|Apple Time Machine@Time Machine (macOS); Spotlight|Spotlight search@Spotlight (Apple); Mac OS|macOS|OS X|Mac OS X|macOS@MacOS; iOS@IOS; iPadOS@IPadOS; watchOS@WatchOS; tvOS@TvOS; visionOS@VisionOS; Apple Silicon|M1|M2|M3|M4|M5|M1 chip|M2 chip|Apple M1|Apple M2|A-series chips|A17|A18|M1|M2@Apple silicon;
      Apple Pippin|Pippin@Apple Pippin; Apple Podcasts|Podcasts@Apple Podcasts; Apple News@Apple News; Apple Books|iBooks@Apple Books; Apple Wallet|Wallet@Apple Wallet; Apple TV+|Apple TV Plus@Apple TV+;
      Apple Intelligence@Apple Intelligence; Apple Store@Apple Store; AppleCare@AppleCare; AirPlay@AirPlay; AirPort|AirPort Express@AirPort; Lightning|Lightning connector|Lightning port|Lightning cable|Lightning connector@Lightning (connector);
      MagSafe|Mag Safe@MagSafe; Thunderbolt|Thunderbolt port@Thunderbolt (interface); Find My|Find My iPhone|Find My Mac|Find My app|Find my device|Find My iPhone@Find My; Face ID|FaceID@Face ID; Touch ID|TouchID@Touch ID; Retina display|Retina|Retina screen|Retina HD|Retina@Retina display;
      QuickTime@QuickTime; HyperCard@HyperCard; ClarisWorks@ClarisWorks; Aperture@Aperture (software); iWork@IWork; iLife@ILife; iPhoto@IPhoto; iMovie@IMovie; Apple III@Apple III; Power Mac@Power Mac; Xserve@Xserve;
      Magic Trackpad@Magic Trackpad; AirPods Pro@AirPods Pro; AirPods Max@AirPods Max; Finder@Finder (software); AppleScript@AppleScript; Objective-C|Objective C@Objective-C; Metal@Metal (API); ARKit@ARKit; HomeKit@Apple Home; CarPlay|Car Play@CarPlay; Apple One@Apple One; iPod Classic@IPod Classic; iPod Mini@IPod Mini; Notes|Apple Notes@Notes (Apple); Apple Studio Display|Studio Display@Apple Studio Display (2022–present); Pro Display XDR@Pro Display XDR`,
    legendary: ['Apple Pippin', 'HyperCard'],
    facts: {
      'Apple Pippin': 'A 1996 games console built on Mac technology that flopped; it cost far more than rivals like the PlayStation.',
      HyperCard: 'A 1987 tool for linking "cards" with clickable buttons, which inspired early ideas behind the web.',
    },
  },
  {
    id: 'tech-microsoft-product',
    category: 'tech',
    prompt: 'Name a Microsoft product or service',
    qualifier: 'Software, hardware and services from Microsoft, past or present',
    strip: ['microsoft'],
    answers: `
      Windows|Win|MS Windows|Microsoft windows|Microsoft Windows@Microsoft Windows; Office|MS Office|Microsoft 365|Office 365|M365|Office suite|Microsoft Office Suite|Microsoft Office@Microsoft Office; Word|MS Word|Microsoft Word|Winword|Word processor|Microsoft Word@Microsoft Word; Excel|MS Excel|Microsoft Excel|Spreadsheet Excel|Microsoft Excel@Microsoft Excel; PowerPoint|PPT|MS PowerPoint|Power Point|Microsoft PowerPoint|MS Powerpoint|Microsoft PowerPoint@Microsoft PowerPoint;
      Outlook|MS Outlook|Microsoft Outlook|Outlook Express|Microsoft Outlook@Microsoft Outlook; OneNote|One Note|MS OneNote|Microsoft OneNote@Microsoft OneNote; OneDrive|One Drive|SkyDrive|Sky Drive|Microsoft OneDrive@OneDrive; Teams|MS Teams|Microsoft Teams|Teams app|Microsoft Teams@Microsoft Teams; Edge|MS Edge|Microsoft Edge|Edge browser|Microsoft Edge@Microsoft Edge;
      Bing|Bing Search|Microsoft Bing|Bing search engine|Bing AI|Bing Chat@Microsoft Bing; Xbox|X-Box|Xbox console|Xbox 360|Xbox One|Xbox Series X|Xbox Series S|Original Xbox@Xbox; Surface|Microsoft Surface|Surface Pro|Surface Laptop|Surface Book|Microsoft Surface@Microsoft Surface; Azure|Microsoft Azure|Azure cloud|Microsoft Azure@Microsoft Azure; Visual Studio|VS|MS Visual Studio|Visual Studio IDE@Visual Studio; VS Code|VSCode|VS-Code|Visual Studio Code|Visual Studio Code@Visual Studio Code;
      GitHub|Git Hub@GitHub; LinkedIn|Linked In@LinkedIn; Skype@Skype; Paint|MS Paint|Microsoft Paint|Paint app|MSPaint|MS Paint|Microsoft Paint@Microsoft Paint; Notepad|Microsoft Notepad|Notepad app|Notepad.exe@Microsoft Notepad; Access|MS Access|Microsoft Access|Microsoft Access@Microsoft Access; Publisher|MS Publisher|Microsoft Publisher|Microsoft Publisher@Microsoft Publisher;
      Copilot|Microsoft Copilot|MS Copilot|Windows Copilot|Bing Copilot|Microsoft Copilot@Microsoft Copilot; Minecraft|Mojang Minecraft@Minecraft; Internet Explorer|IE|Internet explorer|Explorer|IE@Internet Explorer; Cortana|Microsoft Cortana@Cortana (virtual assistant); Zune@Zune; Kinect@Kinect; HoloLens@Microsoft HoloLens; MSN@MSN;
      Hotmail|Outlook.com|Windows Live Hotmail|MSN Hotmail|Outlook.com@Outlook.com; Windows Phone|WP@Windows Phone; Clippy|Office Assistant|Clippit|Mr Clippy|Office Assistant@Office Assistant; Windows Media Player|WMP|Media Player@Windows Media Player; Visio|Microsoft Visio@Microsoft Visio;
      Project|MS Project|Microsoft Project|Microsoft Project@Microsoft Project; SharePoint@SharePoint; Dynamics 365|Dynamics|Microsoft Dynamics|Dynamics CRM|Dynamics@Microsoft Dynamics 365; PowerShell|Power Shell|Windows PowerShell@PowerShell; .NET|dotnet|DotNet|dot net|.NET Framework|dotnet@.NET; TypeScript|Type Script|TS@TypeScript;
      Power BI|PowerBI|Microsoft Power BI@Microsoft Power BI; Flight Simulator|MSFS|Microsoft Flight Simulator|Flight Sim|Microsoft Flight Simulator@Microsoft Flight Simulator; Solitaire|Microsoft Solitaire|Windows Solitaire|Klondike|Microsoft Solitaire@Microsoft Solitaire; Minesweeper|Microsoft Minesweeper|Windows Minesweeper@Microsoft Minesweeper;
      Encarta|Microsoft Encarta|Microsoft Encarta@Encarta; Windows Defender|Microsoft Defender|Defender|Windows Security|Microsoft Defender@Microsoft Defender Antivirus; Whiteboard|Microsoft Whiteboard|Microsoft Whiteboard@Microsoft Whiteboard; MS-DOS|DOS|Microsoft DOS|MS DOS|DOS@MS-DOS;
      Windows Server|Windows Server OS@Windows Server; SQL Server|MS SQL Server|Microsoft SQL Server|MSSQL|Microsoft SQL Server@Microsoft SQL Server; Exchange|Exchange Server|Microsoft Exchange|Exchange Server@Microsoft Exchange Server; Halo|Halo game|Halo Infinite@Halo (franchise); Forza|Forza Horizon|Forza Motorsport@Forza; Age of Empires|AoE|Age of Empires game@Age of Empires;
      Xbox Game Pass|Game Pass|Xbox GamePass|Game Pass@Xbox Game Pass; Xbox Live@Xbox network; Windows Live@Windows Live; Live Messenger|Windows Live Messenger|MSN Messenger@Windows Live Messenger; Silverlight|Microsoft Silverlight@Microsoft Silverlight; Bob|Microsoft Bob|Microsoft Bob@Microsoft Bob;
      Windows Mobile@Windows Mobile; Lumia|Nokia Lumia|Microsoft Lumia@Microsoft Lumia; Band|Microsoft Band@Microsoft Band; Sway|Microsoft Sway@Microsoft Sway; Planner|Microsoft Planner@Microsoft Planner; To Do|Microsoft To Do@Microsoft To Do;
      Forms|Microsoft Forms@Microsoft Forms; Stream|Microsoft Stream@Microsoft Stream; Loop|Microsoft Loop@Microsoft Loop; Authenticator|Microsoft Authenticator@Microsoft Authenticator;
      Math Solver|Microsoft Math Solver@Microsoft Math Solver; Start menu|Start Menu@Start menu; Fluent|Fluent Design@Fluent Design System; Mojang|Mojang Studios@Mojang Studios; Bethesda|Bethesda Softworks@Bethesda Softworks; Activision|Activision Blizzard@Activision Blizzard;
      Windows Terminal@Windows Terminal; WSL|Windows Subsystem for Linux@Windows Subsystem for Linux; Command Prompt|cmd|CMD|Command line@Command Prompt (Windows); File Explorer|Windows Explorer|Explorer.exe@File Explorer; Calculator|Windows Calculator@Windows Calculator; WordPad|Word Pad@WordPad; Microsoft Store|Windows Store|MS Store@Microsoft Store; Gears of War@Gears of War; Visual Basic|VB|VB6@Visual Basic (classic); C#|C Sharp|CSharp@C Sharp (programming language); Hyper-V|HyperV@Hyper-V; Yammer@Viva Engage; Mixer@Mixer (service); Windows Media Center|Media Center@Windows Media Center; IIS|Internet Information Services@Internet Information Services; Active Directory|AD@Active Directory; Microsoft Translator|Translator@Microsoft Translator; FrontPage|Microsoft FrontPage@Microsoft FrontPage; Works|Microsoft Works@Microsoft Works; Windows Movie Maker|Movie Maker@Windows Movie Maker; Clipchamp@Microsoft Clipchamp`,
    legendary: ['Bob', 'Zune'],
    facts: {
      Bob: 'A 1995 "friendly" interface with a cartoon house and talking dog helpers; it flopped within a year.',
      Zune: 'Microsoft\'s music player, launched in 2006 to rival the iPod; it was discontinued in 2012.',
    },
  },
  {
    id: 'tech-ai-chatbot',
    category: 'tech',
    prompt: 'Name an AI assistant, chatbot or AI model',
    qualifier: 'Chatbots, voice assistants and well-known AI models or image generators, past or present',
    strip: ['ai'],
    answers: `
      ChatGPT|Chat GPT|Chat-GPT|OpenAI ChatGPT|GPT|Chat GPT@ChatGPT; Gemini|Google Gemini|Bard|Google Bard|Gemini AI|Google Gemini|Bard@Gemini (chatbot); Claude|Anthropic Claude|Claude AI|Claude Sonnet|Claude Opus@Claude (language model); Copilot|Microsoft Copilot|Bing Chat|Bing AI|Windows Copilot|Microsoft Copilot@Microsoft Copilot; Siri|Hey Siri|Apple Siri@Siri; Alexa|Amazon Alexa|Echo|Amazon Echo|Amazon Alexa@Amazon Alexa;
      Google Assistant|Hey Google|OK Google|Assistant|Hey Google@Google Assistant; Cortana|Microsoft Cortana@Cortana (virtual assistant); Bixby|Samsung Bixby@Bixby (software); Grok|xAI Grok|Grok AI@Grok (chatbot); DeepSeek|Deep Seek|DeepSeek AI|DeepSeek R1@DeepSeek; Perplexity|Perplexity AI|Perplexity.ai|Perplexity AI@Perplexity AI; Llama|LLaMA|Meta AI|Meta Llama|Llama 2|Llama 3|LLaMA|Meta AI@Llama (language model);
      Mistral|Le Chat|Mistral AI|Le Chat|Mistral AI@Mistral AI; Ernie Bot|ERNIE|Wenxin Yiyan@Ernie Bot; Qwen|Tongyi Qianwen@Qwen; Kimi|Moonshot Kimi@Kimi (chatbot); Character.AI|Character AI@Character.ai; Replika@Replika;
      DALL-E|DALL·E|Dall-E|DALLE|Dall E|DALL-E 2|DALL-E 3|DALL·E|Dall-E|dalle@DALL-E; Midjourney|Mid journey|MJ@Midjourney; Stable Diffusion|StableDiffusion|Stability AI@Stable Diffusion; Sora|OpenAI Sora@Sora (text-to-video model); ELIZA|Eliza|Eliza@ELIZA;
      Watson|IBM Watson|IBM Watson@Watson (computer); Tay|Microsoft Tay@Tay (chatbot); Cleverbot@Cleverbot; Jarvis|J.A.R.V.I.S.@J.A.R.V.I.S.; GPT-4|GPT4|GPT 4|GPT-4 Turbo|GPT 4@GPT-4; GPT-3|GPT 3@GPT-3;
      GPT-2|GPT 2@GPT-2; BERT@BERT (language model); AlphaGo|Alpha Go@AlphaGo; AlphaFold|Alpha Fold@AlphaFold; Deep Blue|IBM Deep Blue@Deep Blue (chess computer); Firefly|Adobe Firefly|Adobe Firefly@Adobe Firefly; 
      Suno@Suno AI; Whisper|OpenAI Whisper|OpenAI Whisper@Whisper (speech recognition system); Codex|OpenAI Codex|OpenAI Codex@OpenAI Codex; Github Copilot|GitHub Copilot@GitHub Copilot;
      Alice|Yandex Alice@Alice (virtual assistant); Hound|SoundHound@SoundHound; SmarterChild@SmarterChild; A.L.I.C.E.@Artificial Linguistic Internet Computer Entity;
      Parry|PARRY@PARRY; Gemma@Gemma (language model); Flux|FLUX.1@Flux (text-to-image model);
      Imagen@Imagen (text-to-image model); Veo@Veo (text-to-video model); Gato@Gato (DeepMind); PaLM@PaLM; LaMDA@LaMDA;
      GPT-4o|GPT 4o|GPT-4 omni@GPT-4o; GPT-5|GPT 5@GPT-5; OpenAI o1|o1|o1 model@OpenAI o1; Doubao|ByteDance Doubao@Doubao; BLOOM|BigScience BLOOM@BLOOM (language model); Udio@Udio; ElevenLabs|Eleven Labs@ElevenLabs; Tabnine@Tabnine`,
    tryhard: ['ELIZA'],
    legendary: ['ELIZA'],
    facts: {
      ELIZA: 'A 1960s program at MIT that mimicked a therapist; people grew attached to it even though it was only matching patterns.',
    },
  },
  {
    id: 'tech-robot',
    category: 'tech',
    prompt: 'Name a famous robot',
    qualifier: 'Real or fictional robots, rovers and androids that people recognise by name',
    answers: `
      ASIMO|Honda ASIMO|Asimo robot|Asimo@ASIMO; Sophia|Sophia the robot|Sophia robot@Sophia (robot); Roomba|iRobot Roomba|robot vacuum|robot vacuum cleaner@Roomba; Atlas|Boston Dynamics Atlas|Atlas robot|Boston Dynamics Atlas@Atlas (robot); Spot|Boston Dynamics Spot|robot dog|Spot robot dog|Spot the robot dog|Boston Dynamics Spot@Spot (robot); Optimus|Tesla Bot|Tesla Optimus|Tesla Optimus robot|Tesla Bot@Optimus (robot);
      Optimus Prime@Optimus Prime; R2-D2|R2D2|R2 D2|Artoo|Artoo-Detoo|R2D2|R2 D2@R2-D2; C-3PO|C3PO|C 3PO|Threepio|See-Threepio|C3PO|C 3PO@C-3PO; WALL-E|Wall-E|Wall E|WALL·E|WallE|Wall-E|WALL·E@WALL-E; Robby the Robot|Robby|Robbie the Robot|Robby@Robby the Robot; Terminator|T-800|T800|The Terminator|T-800@T-800; Baymax|Big Hero 6 Baymax@Baymax;
      Marvin the Paranoid Android|Marvin|Marvin the Robot|Marvin@Marvin the Paranoid Android; Data|Lt. Cmdr. Data|Commander Data|Lieutenant Commander Data|Mr Data|Lt. Cmdr. Data@Data (Star Trek); HAL 9000|HAL|Hal|HAL9000|HAL@HAL 9000; K-9|K9|K9@K-9 (Doctor Who); Johnny 5|Number 5|Short Circuit|Johnny Five|Number Five|Number 5|Short Circuit@Johnny 5;
      Bender|Bender Rodriguez|Bender Rodriguez@Bender (Futurama); Gort@Gort (The Day the Earth Stood Still); Astro Boy|Atom|Tetsuwan Atomu|Mighty Atom|Atom@Astro Boy; Doraemon|Doraemon robot cat@Doraemon; Chitti|Chitti the Robot|Chitti Robot|Enthiran|Robot Chitti|Chitti 2.0|Chitti robot|Chitti the Robot@Chitti (Enthiran);
      Iron Giant|The Iron Giant|The Iron Giant@The Iron Giant; Ultron|Age of Ultron@Ultron; Vision@Vision (Marvel Comics); Tachikoma@Tachikoma; Curiosity|Curiosity rover|Mars Curiosity|Mars Science Laboratory|Curiosity rover@Curiosity (rover); Perseverance|Perseverance rover|Percy|Mars Perseverance|Mars 2020|Perseverance rover@Perseverance (rover);
      Opportunity|Opportunity rover|Oppy|Oppy rover|Opportunity rover@Opportunity (rover); Spirit|Spirit rover|Spirit rover@Spirit (rover); Sojourner|Sojourner rover|Mars Pathfinder rover|Sojourner rover@Sojourner (rover); Pragyan|Pragyan rover|Chandrayaan-3 rover|Pragyan rover@Pragyan (rover);
      Shakey|Shakey the robot|Shakey the robot@Shakey the robot; Unimate@Unimate; Pepper|SoftBank Pepper|Pepper robot|SoftBank Pepper@Pepper (robot); NAO|Nao|NAO robot|Nao@Nao (robot); AIBO|Aibo|Sony Aibo|Aibo robot dog|Aibo@AIBO; Kismet@Kismet (robot); Da Vinci|da Vinci Surgical System|Da Vinci robot|da Vinci surgical robot|da Vinci Surgical System@Da Vinci Surgical System; Daksh|DRDO Daksh|Daksh robot|DRDO Daksh@DRDO Daksh; Valkyrie|NASA Valkyrie|NASA Valkyrie@Valkyrie (robot); Robonaut@Robonaut; Canadarm@Canadarm;
      BigDog@BigDog; Digit|Agility Digit|Agility Digit@Digit (robot); Ameca@Ameca (robot); Figure 01|Figure AI|Figure 02|Figure@Figure AI; Cozmo@Cozmo;
      Furby|Furby toy@Furby; Dalek|Daleks|Doctor Who Dalek@Dalek; Cyberman@Cyberman; Cylon|Cylons|Battlestar Cylon@Cylon (Battlestar Galactica); Replicant@Replicant; Megatron@Megatron; Bumblebee@Bumblebee (Transformers);
      Mazinger Z|Mazinger@Mazinger Z; Gundam|RX-78-2|RX-78|Mobile Suit Gundam|RX-78-2@RX-78-2 Gundam; EVE|Eve|EVE robot|Eve@EVE (WALL-E); Metal Gear|Metal Gear Rex@Metal Gear; Maria|Maschinenmensch|False Maria@Maschinenmensch;
      Zhurong|Zhurong rover@Zhurong (rover); Yutu|Yutu-2|Jade Rabbit@Yutu (rover); Lunokhod|Lunokhod 1@Lunokhod 1; Ingenuity|Mars helicopter|Ingenuity helicopter@Ingenuity (helicopter); BB-8|BB8@BB-8; RoboCop|Robocop|Robo Cop@RoboCop; T-1000|T1000@T-1000; Dextre|Special Purpose Dexterous Manipulator@Dextre; Elektro@Elektro; Vyommitra|Vyomamitra@Vyommitra; Kirobo|Kirobo robot@Kirobo; HitchBOT|hitchBOT@HitchBOT; Mega Man|Megaman|Rockman@Mega Man (character)`,
    tryhard: ['Shakey'],
    legendary: ['Shakey', 'Chitti'],
    facts: {
      Shakey: 'Built at Stanford in the late 1960s, the first mobile robot that could reason about its own actions; it wobbled when it moved.',
      Chitti: 'The humanoid robot from the Tamil films Enthiran (2010) and 2.0, played by Rajinikanth.',
    },
  },
  {
    id: 'tech-rocket-launcher',
    category: 'tech',
    prompt: 'Name a rocket or launch vehicle',
    qualifier: 'Orbital launchers and famous rockets from any country, past or present',
    strip: ['rocket'],
    answers: `
      Saturn V|Saturn 5|Apollo rocket|Moon rocket|Saturn 5@Saturn V; Falcon 9|F9|Falcon9|Falcon Nine|SpaceX Falcon 9@Falcon 9; Falcon Heavy|FH|Falcon heavy|SpaceX Falcon Heavy@Falcon Heavy; Starship|Super Heavy|Starship Super Heavy|Starship rocket|SpaceX Starship@SpaceX Starship; Space Shuttle|Shuttle|STS|NASA Space Shuttle|Shuttle Columbia|Shuttle Challenger|Shuttle Discovery|Shuttle Atlantis|Shuttle Endeavour@Space Shuttle; Soyuz|Soyuz rocket|Soyuz-2|Soyuz FG|Soyuz-U|Soyuz rocket@Soyuz (rocket family);
      Proton|Proton rocket|Proton-M|UR-500@Proton (rocket family); Ariane 5|Ariane V|Ariane5|Ariane V@Ariane 5; Ariane 6|Ariane VI|Ariane6@Ariane 6; Atlas V|Atlas 5|AtlasV|Atlas 5@Atlas V; Delta IV|Delta 4@Delta IV; Titan|Titan III|Titan 4|Titan II@Titan (rocket family); Vostok@Vostok (rocket family);
      Long March|Chang Zheng|CZ|Long March rocket|Long March 2F|Chang Zheng@Long March (rocket family); Electron|Rocket Lab Electron|Electron rocket|Rocket Lab Electron@Electron (rocket); New Shepard|Blue Origin New Shepard@New Shepard; New Glenn|Blue Origin New Glenn@New Glenn; Vulcan Centaur|Vulcan|ULA Vulcan|Vulcan@Vulcan Centaur;
      SLS|Space Launch System|NASA SLS|Space Launch System@Space Launch System; Energia@Energia (rocket); N1@N1 (rocket); V-2|V2|V 2|V2 rocket|Vergeltungswaffe 2|A4 rocket|Aggregat 4|V2@V-2 rocket; Redstone@Redstone (rocket); Vanguard@Vanguard (rocket); H-II|H2A|H-IIA|H-IIB|H2B|H2A@H-IIA; H3@H3 (rocket);
      Vega@Vega (rocket); Zenit@Zenit (rocket family); Angara@Angara (rocket family); Delta II@Delta II; PSLV|PSLV-C|PSLV rocket|Workhorse of ISRO|Polar Satellite Launch Vehicle@Polar Satellite Launch Vehicle;
      GSLV|GSLV Mk II|GSLV Mk 2|GSLV rocket|Geosynchronous Satellite Launch Vehicle@Geosynchronous Satellite Launch Vehicle; LVM3|Baahubali rocket|LVM-3|LVM 3|GSLV Mark III|GSLV Mk III|Bahubali rocket@LVM3; SSLV|SSLV rocket|SSLV-D1|SSLV-D2|Small Satellite Launch Vehicle@Small Satellite Launch Vehicle;
      SLV|SLV-3|SLV3|Satellite Launch Vehicle@Satellite Launch Vehicle; ASLV|ASLV rocket@Augmented Satellite Launch Vehicle; Vikram-S|Vikram S|Skyroot Vikram-S|Vikram S@Vikram-S; Agnibaan|Agnibaan SOrTeD|Agnikul|Agnibaan SOrTeD@Agnikul Cosmos; Vikram-1|Vikram 1|Skyroot Vikram-1|Vikram 1@Vikram-1;
      Ariane 1@Ariane 1; Ariane 4@Ariane 4; Sputnik rocket|R-7@R-7 Semyorka; Jupiter-C@Juno I; Juno II@Juno II; Titan IV@Titan IV; Atlas|Atlas rocket|Atlas rocket@Atlas (rocket family); Thor|Thor rocket|Thor-Delta@Thor (rocket family);
      Scout@Scout (rocket family); Pegasus@Pegasus (rocket); Minotaur@Minotaur (rocket family); Antares@Antares (rocket); Black Arrow@Black Arrow; Blue Streak@Blue Streak (missile);
      Diamant@Diamant; Epsilon@Epsilon (rocket); Kuaizhou@Kuaizhou; Zhuque-2@Zhuque-2; LauncherOne@LauncherOne; Firefly Alpha@Firefly Alpha; Neutron@Rocket Lab Neutron; Terran 1@Terran 1;
      Falcon 1@Falcon 1; Ares I@Ares I; Ares V@Ares V; Saturn I@Saturn I; Saturn IB@Saturn IB; Mercury-Redstone@Mercury-Redstone Launch Vehicle; Gemini-Titan@Titan II GLV;
      Delta IV Heavy|Delta 4 Heavy@Delta IV Heavy; Rokot@Rokot; Dnepr|Dnepr rocket@Dnepr (rocket); Molniya|Molniya rocket@Molniya (rocket); Voskhod|Voskhod rocket@Voskhod (rocket); Europa|Europa rocket@Europa (rocket); Long March 5@Long March 5; Ceres-1@Ceres-1; Unha@Unha; Nuri|KSLV-II@Nuri (rocket); Naro-1|KSLV-I@Naro-1; M-V|Mu-5@M-V; Terran R@Terran R`,
    legendary: ['Black Arrow', 'Blue Streak'],
    facts: {
      'Black Arrow': 'Britain\'s only home-built satellite launcher; it put the Prospero satellite in orbit in 1971, then was cancelled.',
      'Blue Streak': 'A British missile that was later reused as the first stage of the European Europa rocket.',
    },
  },
  {
    id: 'tech-satellite',
    category: 'tech',
    prompt: 'Name an artificial satellite or space telescope',
    qualifier: 'Named satellites, constellations and space telescopes in orbit, past or present',
    answers: `
      Sputnik 1|Sputnik I|Sputnik-1|Sputnik 1 satellite|Sputnik satellite|Sputnik@Sputnik 1; Explorer 1|Explorer I|Explorer-1@Explorer 1; Aryabhata|Aryabhatta@Aryabhata (satellite); Bhaskara@Bhaskara (satellite); Rohini@Rohini (satellite); APPLE|Ariane Passenger Payload Experiment@Ariane Passenger Payload Experiment;
      INSAT|Indian National Satellite System@Indian National Satellite System; GSAT@GSAT; IRS|Indian Remote Sensing@Indian Remote Sensing; Cartosat@Cartosat; Oceansat@Oceansat;
      RISAT@RISAT; EDUSAT@GSAT-3; Kalpana-1|Kalpana 1|Kalpana-1 satellite|Kalpana 1|Metsat@Kalpana-1; Astrosat|Astro Sat|AstroSat observatory|AstroSat@AstroSat; NavIC|Navic|IRNSS|Indian GPS|IRNSS@Indian Regional Navigation Satellite System; Hubble Space Telescope|HST|Hubble Telescope|Hubble space telescope|Hubble telescope|Hubble@Hubble Space Telescope;
      James Webb Space Telescope|JWST|James Webb Telescope|Webb Telescope|NGST|James Webb|Webb|Next Generation Space Telescope|James Webb|JWST|Webb@James Webb Space Telescope; Chandra X-ray Observatory|Chandra|Chandra Telescope|Chandra X-ray Telescope|AXAF|Chandra@Chandra X-ray Observatory; Kepler|Kepler Space Telescope|Kepler telescope|Kepler mission|Kepler Space Telescope@Kepler space telescope;
      Spitzer Space Telescope|SIRTF|Spitzer telescope|Spitzer@Spitzer Space Telescope; TESS|Transiting Exoplanet Survey Satellite|Transiting Exoplanet Survey Satellite@Transiting Exoplanet Survey Satellite; Gaia|Gaia spacecraft|Gaia mission@Gaia (spacecraft); Landsat|Landsat satellite|Landsat program@Landsat program; GPS|Global Positioning System|NAVSTAR|NAVSTAR GPS|GPS satellites|Global Positioning System@Global Positioning System;
      GLONASS|Glonass|GLONASS satellites@GLONASS; Galileo|Galileo navigation|Galileo GNSS|Galileo satellite navigation@Galileo (satellite navigation); BeiDou|Beidou|Beidou satellite|COMPASS|Beidou@BeiDou; Telstar|Telstar 1|Telstar satellite@Telstar; Starlink|SpaceX Starlink|Starlink satellites@Starlink; Iridium|Iridium satellites@Iridium satellite constellation;
      TIROS-1|Tiros 1|TIROS@TIROS-1; Envisat|ENVISAT|Envisat satellite@Envisat; Terra|EOS Terra|Terra satellite|EOS AM-1|EOS Terra@Terra (satellite); Aqua|EOS Aqua|Aqua satellite|EOS PM-1@Aqua (satellite); Compton Gamma Ray Observatory|CGRO|Compton Observatory|Compton|Compton@Compton Gamma Ray Observatory; Fermi|Fermi Gamma-ray Space Telescope@Fermi Gamma-ray Space Telescope;
      Planck|Planck spacecraft|Planck telescope|Planck Space Observatory@Planck (spacecraft); Herschel|Herschel telescope|Herschel Space Telescope|Herschel Space Observatory@Herschel Space Observatory; WMAP|Wilkinson Microwave Anisotropy Probe|WMAP satellite@Wilkinson Microwave Anisotropy Probe; COBE|Cosmic Background Explorer@Cosmic Background Explorer;
      Hipparcos|Hipparcos satellite@Hipparcos; Euclid|Euclid space telescope|Euclid telescope|Euclid spacecraft@Euclid (spacecraft); XMM-Newton|XMM Newton|XMM|X-ray Multi-Mirror Mission|XMM Newton@XMM-Newton; Swift|Neil Gehrels Swift Observatory|Swift observatory|Swift Gamma-Ray Burst Mission|Swift satellite@Swift Gamma-Ray Burst Mission; Skylab|Skylab station|Skylab space station@Skylab; Mir|Mir space station|Mir station@Mir; International Space Station|ISS|Space Station|the ISS|I.S.S.|ISS@International Space Station;
      Tiangong|Tiangong space station|Chinese space station|Tiangong-1|Tiangong-2@Tiangong space station; Vanguard 1|Vanguard I|Vanguard satellite|Vanguard@Vanguard 1; Syncom|Syncom 3|Syncom 2|Syncom 1|Syncom 3@Syncom; Early Bird|Intelsat I|Early Bird satellite|Intelsat I@Intelsat I; Intelsat@Intelsat; Inmarsat@Inmarsat; Eutelsat@Eutelsat;
      Sentinel|Sentinel satellite|Copernicus|Sentinel-1|Sentinel-2@Copernicus Programme; Meteosat|Meteosat satellite|Meteosat series@Meteosat; GOES|GOES satellite|Geostationary Operational Environmental Satellite@Geostationary Operational Environmental Satellite; Oneweb|OneWeb@OneWeb;
      Kuiper|Project Kuiper@Project Kuiper; XPoSat@XPoSat; Wide-field Infrared Survey Explorer|WISE|NEOWISE|WISE@Wide-field Infrared Survey Explorer; Nancy Grace Roman Space Telescope|Roman|Roman Space Telescope|Nancy Roman Telescope|WFIRST|Roman@Nancy Grace Roman Space Telescope;
      CHEOPS|Cheops@CHEOPS; LISA Pathfinder|LISA|LISA Pathfinder satellite|LISA@LISA Pathfinder; Pixxel|Firefly Pixxel@Pixxel; Oscar 1|OSCAR 1@OSCAR 1;
      INSAT-3DR@INSAT-3DR; GSAT-7|Rukmini@GSAT-7; GSAT-11@GSAT-11; EMISAT@EMISAT; SCATSAT-1|Scatsat@ScatSat-1; Cartosat-3@Cartosat-3; Echo 1|Echo I@Project Echo; Relay 1@Relay program; Sputnik 2|Laika satellite@Sputnik 2; Alouette 1@Alouette 1; Ariel 1@Ariel 1; Dong Fang Hong 1|Dong Fang Hong I|DFH-1@Dong Fang Hong 1; CoRoT|COROT@CoRoT; NuSTAR@NuSTAR; IRAS|Infrared Astronomical Satellite@IRAS; Einstein Observatory|HEAO-2@Einstein Observatory; Uhuru@Uhuru (satellite); ROSAT@ROSAT; Hinode|Solar-B@Hinode (satellite); SOHO|Solar and Heliospheric Observatory@Solar and Heliospheric Observatory; Solar Dynamics Observatory|SDO@Solar Dynamics Observatory; GRACE|Gravity Recovery and Climate Experiment@GRACE and GRACE-FO; CryoSat@CryoSat; Aura@Aura (satellite); TOPEX/Poseidon|TOPEX Poseidon@TOPEX/Poseidon; Fengyun|FY satellite@Fengyun; Arabsat@Arab Satellite Communications Organization; Thuraya@Thuraya; Globalstar@Globalstar; Orbcomm@Orbcomm; IKONOS@Ikonos; Pleiades|Pléiades@Pléiades (satellite); SPOT|SPOT satellite@SPOT (satellite); Radarsat|RADARSAT@RADARSAT; XRISM@X-Ray Imaging and Spectroscopy Mission; INTEGRAL@INTEGRAL; GALEX|Galaxy Evolution Explorer@GALEX; Infrared Space Observatory|ISO@Infrared Space Observatory; International Ultraviolet Explorer|IUE@International Ultraviolet Explorer; Hitomi|ASTRO-H@Hitomi (satellite)`,
    tryhard: ['Hipparcos'],
    legendary: ['Hipparcos', 'Syncom'],
    facts: {
      Hipparcos: 'Launched in 1989, it measured the positions of over 100,000 stars with extraordinary accuracy; the word "parallax" lies behind its name.',
      Syncom: 'The 1963 Syncom 2 and 3 were the first geosynchronous satellites, and relayed live TV from the 1964 Tokyo Olympics.',
    },
  },
];
