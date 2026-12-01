const ELEMENTS = [
  ['Hydrogen', 'H'], ['Helium', 'He'], ['Lithium', 'Li'], ['Beryllium', 'Be'], ['Boron', 'B'], ['Carbon', 'C'], ['Nitrogen', 'N'], ['Oxygen', 'O'],
  ['Fluorine', 'F'], ['Neon', 'Ne'], ['Sodium|natrium', 'Na'], ['Magnesium', 'Mg'], ['Aluminium|Aluminum', 'Al'], ['Silicon', 'Si'], ['Phosphorus', 'P'],
  ['Sulfur|Sulphur', 'S'], ['Chlorine', 'Cl'], ['Argon', 'Ar'], ['Potassium|kalium', 'K'], ['Calcium', 'Ca'], ['Scandium', 'Sc'], ['Titanium', 'Ti'],
  ['Vanadium', 'V'], ['Chromium', 'Cr'], ['Manganese', 'Mn'], ['Iron|ferrum', 'Fe'], ['Cobalt', 'Co'], ['Nickel', 'Ni'], ['Copper|cuprum', 'Cu'], ['Zinc', 'Zn'],
  ['Gallium', 'Ga'], ['Germanium', 'Ge'], ['Arsenic', 'As'], ['Selenium', 'Se'], ['Bromine', 'Br'], ['Krypton', 'Kr'], ['Rubidium', 'Rb'],
  ['Strontium', 'Sr'], ['Yttrium', 'Y'], ['Zirconium', 'Zr'], ['Niobium', 'Nb'], ['Molybdenum', 'Mo'], ['Technetium', 'Tc'], ['Ruthenium', 'Ru'],
  ['Rhodium', 'Rh'], ['Palladium', 'Pd'], ['Silver|argentum', 'Ag'], ['Cadmium', 'Cd'], ['Indium', 'In'], ['Tin|stannum', 'Sn'], ['Antimony|stibium', 'Sb'], ['Tellurium', 'Te'],
  ['Iodine', 'I'], ['Xenon', 'Xe'], ['Caesium|Cesium', 'Cs'], ['Barium', 'Ba'], ['Lanthanum', 'La'], ['Cerium', 'Ce'], ['Praseodymium', 'Pr'],
  ['Neodymium', 'Nd'], ['Promethium', 'Pm'], ['Samarium', 'Sm'], ['Europium', 'Eu'], ['Gadolinium', 'Gd'], ['Terbium', 'Tb'], ['Dysprosium', 'Dy'],
  ['Holmium', 'Ho'], ['Erbium', 'Er'], ['Thulium', 'Tm'], ['Ytterbium', 'Yb'], ['Lutetium', 'Lu'], ['Hafnium', 'Hf'], ['Tantalum', 'Ta'],
  ['Tungsten|Wolfram', 'W'], ['Rhenium', 'Re'], ['Osmium', 'Os'], ['Iridium', 'Ir'], ['Platinum', 'Pt'], ['Gold|aurum', 'Au'], ['Mercury|quicksilver|hydrargyrum@Mercury (element)', 'Hg'],
  ['Thallium', 'Tl'], ['Lead|plumbum', 'Pb'], ['Bismuth', 'Bi'], ['Polonium', 'Po'], ['Astatine', 'At'], ['Radon', 'Rn'], ['Francium', 'Fr'], ['Radium', 'Ra'],
  ['Actinium', 'Ac'], ['Thorium', 'Th'], ['Protactinium', 'Pa'], ['Uranium', 'U'], ['Neptunium', 'Np'], ['Plutonium', 'Pu'], ['Americium', 'Am'],
  ['Curium', 'Cm'], ['Berkelium', 'Bk'], ['Californium', 'Cf'], ['Einsteinium', 'Es'], ['Fermium', 'Fm'], ['Mendelevium', 'Md'], ['Nobelium', 'No'],
  ['Lawrencium', 'Lr'], ['Rutherfordium', 'Rf'], ['Dubnium', 'Db'], ['Seaborgium', 'Sg'], ['Bohrium', 'Bh'], ['Hassium', 'Hs'], ['Meitnerium', 'Mt'],
  ['Darmstadtium', 'Ds'], ['Roentgenium', 'Rg'], ['Copernicium', 'Cn'], ['Nihonium', 'Nh'], ['Flerovium', 'Fl'], ['Moscovium', 'Mc'],
  ['Livermorium', 'Lv'], ['Tennessine', 'Ts'], ['Oganesson', 'Og'],
];
if (ELEMENTS.length !== 118) throw new Error('element table must have 118 rows');

// Element symbols are accepted as aliases (so "Fe" scores as iron).
const withSymbol = ([name, sym]) => {
  const [main, title] = name.split('@');
  return `${main}|${sym}${title ? '@' + title : ''}`;
};

module.exports = [
  {
    id: 'sci-element',
    category: 'science',
    prompt: 'Name a chemical element',
    qualifier: 'Any of the 118 named elements; symbols work too',
    answers: ELEMENTS.map(withSymbol).join(';'),
    closed: 118,
    strip: ['element'],
    tryhard: ['Molybdenum'],
    legendary: ['Technetium'],
    facts: {
      Technetium: 'The first element to be made artificially (1937); every isotope of it is radioactive.',
      Molybdenum: 'Its name comes from the Greek word for lead, because its ore was mistaken for lead.',
    },
  },
  {
    id: 'sci-element-one-letter',
    category: 'science',
    prompt: 'Name a chemical element whose symbol is a single letter',
    qualifier: 'For example, O for oxygen',
    answers: ELEMENTS.filter(([, s]) => s.length === 1).map(withSymbol).join(';'),
    closed: 14,
    strip: ['element'],
    legendary: ['Yttrium'],
    facts: { Yttrium: 'Named after Ytterby, a Swedish village that also gave its name to ytterbium, terbium and erbium.' },
  },
  {
    id: 'sci-bone',
    category: 'science',
    prompt: 'Name a bone in the human body',
    qualifier: 'Anatomical or common names; groups like "rib" or "vertebra" count',
    strip: ['bone'],
    answers: `
      Femur|thighbone|upper leg bone|thigh|thigh bone; Tibia|shin|tibia bone|shin bone|shinbone; Fibula|calf bone|fibula bone; Patella|kneecap bone|knee bone|kneecap|knee cap; Humerus|upper arm bone|arm bone|funny bone; Radius|forearm bone|radius bone@Radius (bone); Ulna|ulna bone;
      Clavicle|collar|collarbones|collarbone|collar bone; Scapula|shoulder bone|scapulae|shoulder blade; Sternum|breast bone|chest bone|breastbone|breast bone; Rib|rib bone|true ribs|false ribs|floating ribs|ribs|rib cage; Vertebra|vertebral column|vertebral bone|spinal bone|vertebral bones|vertebrae|spine|backbone|spinal column;
      Sacrum|sacral bone; Coccyx|coccygeal bone|tail|tailbone|tail bone; Hip bone|hip|pelvic girdle|os coxae|pelvis|pelvic bone|coxal bone|innominate bone; Ilium@Ilium (bone); Ischium; Pubis|pubic bone@Pubis (bone);
      Mandible|lower jaw bone|jaw bones|jawbone|jaw bone|lower jaw|jaw; Maxilla|maxillary bone|upper jaw bone|upper jaw; Frontal bone; Parietal bone; Temporal bone; Occipital bone;
      Sphenoid bone; Ethmoid bone; Nasal bone; Lacrimal bone; Zygomatic bone|zygomatic|zygoma|malar bone|malar|cheekbone|cheek bone; Palatine bone; Vomer;
      Inferior nasal concha|turbinate; Hyoid bone|hyoid|hyoid; Malleus|hammer bone|malleus bone|hammer; Incus|anvil bone|incus bone|anvil; Stapes|stirrup bone|stapes bone|stirrup;
      Atlas@Atlas (anatomy); Axis@Axis (anatomy); Scaphoid bone|navicular bone of the wrist|scaphoid; Lunate bone|lunate; Triquetral bone|triquetrum;
      Pisiform bone|pisiform; Trapezium@Trapezium (bone); Trapezoid bone|trapezoid; Capitate bone|capitate; Hamate bone|hamate;
      Metacarpal|hand bones|palm bones|metacarpals bones|metacarpals@Metacarpal bones; Carpal|hand wrist bones|carpals|carpal bones|wrist bones@Carpal bones; Tarsal|tarsals|tarsal bones@Tarsus (skeleton); Phalanx|finger bone|toe bone|finger bones|toe bones|phalanges bones|phalanges@Phalanx bone; Talus|ankle|ankle bones|ankle bone|astragalus@Talus bone; Calcaneus|calcaneum|heel|heel bone;
      Navicular bone|foot navicular|navicular; Cuboid bone|cuboid; Cuneiform bone|cuneiform|cuneiforms@Cuneiform bones; Metatarsal|metatarsals@Metatarsal bones;
      Sesamoid bone|sesamoid; Skull|skull bone|cranial bones|skullcap|cranium;
      Cervical vertebrae|cervical vertebra|neck bones|neck vertebrae|cervical spine@Cervical vertebrae; Thoracic vertebrae|thoracic vertebra|thoracic spine|dorsal vertebrae@Thoracic vertebrae; Lumbar vertebrae|lumbar vertebra|lumbar spine|lower back bones@Lumbar vertebrae; Ossicles|ear bones|auditory ossicles|middle ear bones|ear ossicles@Ossicles; Xiphoid process|xiphisternum|xiphoid@Xiphoid process; Manubrium@Manubrium`,
    tryhard: ['Stapes'],
    legendary: ['Hyoid bone'],
    facts: {
      'Hyoid bone': 'The only bone in the body that does not touch any other bone.',
      Stapes: 'The smallest bone in the human body, about 3 mm long.',
    },
  },
  {
    id: 'sci-moon',
    category: 'science',
    prompt: 'Name a moon in the Solar System',
    qualifier: 'Named natural satellites of planets and dwarf planets',
    strip: ['moon'],
    display: {},
    answers: `
      Moon|Earth's moon|Earths moon|our moon|Chandrama|Chand|the Moon of Earth|the Moon|Luna@Moon; Phobos@Phobos (moon); Deimos@Deimos (moon);
      Io@Io (moon); Europa@Europa (moon); Ganymede@Ganymede (moon); Callisto@Callisto (moon); Amalthea@Amalthea (moon);
      Himalia@Himalia (moon); Elara@Elara (moon); Pasiphae@Pasiphae (moon); Sinope@Sinope (moon); Lysithea@Lysithea (moon);
      Carme@Carme (moon); Ananke@Ananke (moon); Leda@Leda (moon); Thebe@Thebe (moon); Adrastea@Adrastea (moon); Metis@Metis (moon);
      Mimas@Mimas (moon); Enceladus; Tethys@Tethys (moon); Dione@Dione (moon); Rhea@Rhea (moon); Titan@Titan (moon);
      Hyperion@Hyperion (moon); Iapetus@Iapetus (moon); Phoebe@Phoebe (moon); Janus@Janus (moon); Epimetheus@Epimetheus (moon);
      Helene@Helene (moon); Telesto@Telesto (moon); Calypso@Calypso (moon); Atlas@Atlas (moon); Prometheus@Prometheus (moon);
      Pandora@Pandora (moon); Pan@Pan (moon); Daphnis@Daphnis (moon); Ymir@Ymir (moon); Paaliaq; Tarvos@Tarvos (moon);
      Ijiraq@Ijiraq (moon); Kiviuq@Kiviuq (moon); Mundilfari@Mundilfari (moon); Albiorix@Albiorix (moon); Skathi@Skathi (moon);
      Siarnaq@Siarnaq (moon); Methone@Methone (moon); Pallene@Pallene (moon); Polydeuces@Polydeuces (moon); Anthe@Anthe (moon);
      Miranda@Miranda (moon); Ariel@Ariel (moon); Umbriel; Titania@Titania (moon); Oberon@Oberon (moon); Puck@Puck (moon);
      Cordelia@Cordelia (moon); Ophelia@Ophelia (moon); Bianca@Bianca (moon); Cressida@Cressida (moon); Desdemona@Desdemona (moon);
      Juliet@Juliet (moon); Portia@Portia (moon); Rosalind@Rosalind (moon); Belinda@Belinda (moon); Perdita@Perdita (moon);
      Mab@Mab (moon); Cupid@Cupid (moon); Caliban@Caliban (moon); Sycorax@Sycorax (moon); Prospero@Prospero (moon);
      Setebos@Setebos (moon); Stephano@Stephano (moon); Trinculo@Trinculo (moon); Francisco@Francisco (moon); Margaret@Margaret (moon);
      Ferdinand@Ferdinand (moon); Triton@Triton (moon); Nereid@Nereid (moon); Naiad@Naiad (moon); Thalassa@Thalassa (moon);
      Despina@Despina (moon); Galatea@Galatea (moon); Larissa@Larissa (moon); Proteus@Proteus (moon); Halimede@Halimede (moon);
      Psamathe@Psamathe (moon); Sao@Sao (moon); Laomedeia; Neso@Neso (moon); Hippocamp@Hippocamp (moon);
      Charon@Charon (moon); Nix@Nix (moon); Hydra@Hydra (moon); Kerberos@Kerberos (moon); Styx@Styx (moon);
      Dysnomia@Dysnomia (moon); Hiiaka|Hi'iaka@Hiʻiaka (moon); Namaka@Namaka (moon)`,
    legendary: ['Hyperion'],
    facts: { Hyperion: "Saturn's sponge-like moon; it tumbles chaotically instead of spinning steadily." },
    missingTier: 'deep',
  },
];
