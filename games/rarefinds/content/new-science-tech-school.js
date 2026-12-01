// Generated question specs; see CONTENT-GUIDE.md.
module.exports = [
  {
    "id": "sci-unit-measure",
    "category": "science",
    "prompt": "Name a unit of measurement",
    "qualifier": "Metric, imperial, scientific or Indian units of length, mass, time, area, energy and more (not SI-only)",
    "strip": [
      "unit"
    ],
    "groups": {
      "textbook": "Metre|meter|m; Kilometre|kilometer|km; Centimetre|centimeter|cm; Millimetre|millimeter|mm; Kilogram|kg|kilo; Gram|gm|g;\n        Litre|liter; Millilitre|milliliter|ml; Second; Minute; Hour; Celsius|degree Celsius|degrees Celsius; Newton; Watt",
      "honours": "Inch|inches; Foot|feet|ft; Yard; Mile; Acre; Hectare; Tonne|ton|metric ton; Quintal; Pound|lb|lbs; Ounce|oz; Gallon; Pint; Quart;\n        Fahrenheit|degree Fahrenheit; Kelvin; Joule; Calorie|cal; Kilocalorie|kcal; Pascal|Pa; Hertz|Hz; Volt; Ampere|amp|amps|ampere; Ohm;\n        Coulomb; Farad; Henry; Tesla; Weber; Siemens; Mole; Candela; Radian; Degree; Decibel|dB; Byte; Bit; Kilobyte|KB; Megabyte|MB; Gigabyte|GB; Terabyte|TB;\n        Horsepower|hp; Kilowatt hour|kWh|electricity unit; Light year|light-year; Parsec; Astronomical unit|AU; Nautical mile; Knot; Bar; Atmosphere|atm;\n        Dozen; Cent; Day; Week; Year; Square metre|square meter|sq m; Cubic metre|cubic meter|cubic centimetre|cc; Kilowatt|kW; Megawatt|MW",
      "rare": "Fathom; Furlong; Chain; Angstrom|ångström|angstrom; Micron|micrometre|micrometer|micron; Nanometre|nanometer|nm; Picometre|picometer; Fermi|femtometre;\n        Carat|karat; Tola; Seer; Maund; Cubit; Span; Hand; Perch|rod|pole; Barrel; Bushel; Grain; Stone; Hundredweight|cwt; Slug; Dyne; Erg; Torr|mmHg;\n        Gauss; Maxwell; Lumen; Lux; Becquerel; Gray; Sievert; Curie; Katal; Steradian; Rankine; Réaumur|Reaumur; BTU|British thermal unit; Therm;\n        Electronvolt|eV; Dalton|atomic mass unit|amu; Guntha; Bigha; Gaj; Kos; Mach; Gigawatt|GW; Petabyte|PB; Nibble; Millibar; Hectopascal|hPa;\n        Lakh; Crore; Score; Gross; Ream; Quire; Peck; Gill",
      "deep": "Hogshead; Rood; League; Link; Poise; Stokes; Oersted; Gilbert; Kayser; Jansky; Rayleigh; Svedberg; Planck length; Yojana; Palm;\n        Smoot; Jiffy; Sol; Rydberg; Bohr radius; Hartree; Shed; Sverdrup; Darcy; Rad; Rem; Roentgen|röntgen; Denier; Tex; Mil; Point; Pica; Cord; Chaldron",
      "legendary": "Barn; Shake"
    },
    "facts": {
      "Barn": "A unit of area (10 to the power -28 square metres) used for nuclear cross-sections, named because it is a \"big target\".",
      "Shake": "Ten nanoseconds, a unit physicists used for the timing of nuclear chain reactions."
    }
  },
  {
    "id": "sci-cell-part",
    "category": "science",
    "prompt": "Name a part of a cell",
    "qualifier": "Organelles and cell structures in plant, animal or bacterial cells",
    "strip": [
      "cell"
    ],
    "groups": {
      "textbook": "Nucleus; Cell membrane|plasma membrane; Cytoplasm; Mitochondria|mitochondrion|mitochondrian|powerhouse; Cell wall; Chloroplast; Vacuole;\n        Ribosome|ribosomes; Endoplasmic reticulum|ER; Golgi apparatus|Golgi body|Golgi complex|Golgi; Lysosome|lysosomes",
      "honours": "Nucleolus; Nuclear membrane|nuclear envelope; Chromosome|chromosomes; Chromatin; DNA; RNA; Centrosome; Centriole|centrioles;\n        Rough endoplasmic reticulum|rough ER|RER; Smooth endoplasmic reticulum|smooth ER|SER; Plastid|plastids; Chromoplast; Leucoplast|leucoplasts;\n        Peroxisome; Cytoskeleton; Flagellum|flagella; Cilia|cilium; Vesicle; Tonoplast; Cristae|crista; Mitochondrial matrix|matrix; Thylakoid; Grana|granum; Stroma;\n        Nuclear pore|nuclear pores; Cell sap; Genes|gene; Protoplasm",
      "rare": "Nucleoplasm; Cytosol; Microtubule|microtubules; Microfilament|microfilaments; Plasmodesmata|plasmodesma; Pili|pilus; Capsule; Nucleoid; Plasmid;\n        Mesosome; Sphaerosome; Intermediate filament|intermediate filaments; Basal body; Middle lamella; Primary cell wall; Secondary cell wall;\n        Glycocalyx; Chromatid|chromatids; Centromere; Telomere; Spindle fibre|spindle fiber|spindle fibres|spindle",
      "deep": "Endosome; Proteasome; Lipid droplet; Extracellular matrix; Lamellae; Inclusion bodies; Aleurone grains; Eyespot; Contractile vacuole;\n        Food vacuole; Storage granules; Sarcoplasmic reticulum; Gap junction|gap junctions; Desmosome|desmosomes; Tight junction|tight junctions; Hemidesmosome",
      "legendary": "Glyoxysome; Kinetochore"
    },
    "facts": {
      "Glyoxysome": "A plant organelle in germinating seeds that turns stored fat into sugar.",
      "Kinetochore": "The protein \"handle\" on a chromosome that spindle fibres grab to pull copies apart during cell division."
    }
  },
  {
    "id": "sci-branch",
    "category": "science",
    "prompt": "Name a branch or field of science",
    "qualifier": "Named scientific fields such as physics, botany or seismology (a field, not a person)",
    "answers": "\n      Physics; Chemistry; Biology; Astronomy; Geology; Botany; Zoology; Ecology; Genetics; Anatomy; Physiology; Microbiology; Biochemistry; Biotechnology;\n      Meteorology; Oceanography; Astrophysics; Cosmology; Psychology; Neuroscience; Immunology; Pharmacology; Toxicology; Paleontology|palaeontology;\n      Seismology; Volcanology; Mineralogy; Petrology; Entomology; Ornithology; Ichthyology; Herpetology; Mycology; Virology; Bacteriology; Embryology; Cytology;\n      Histology; Pathology; Endocrinology; Cardiology; Oncology; Taxonomy@Taxonomy (biology); Evolutionary biology|evolution; Environmental science|environmental studies;\n      Materials science; Thermodynamics; Mechanics; Optics; Electromagnetism; Quantum mechanics|quantum physics; Nuclear physics; Organic chemistry; Inorganic chemistry;\n      Physical chemistry; Analytical chemistry; Electrochemistry; Biophysics; Robotics; Computer science; Agronomy; Horticulture; Forensic science|forensics;\n      Glaciology; Limnology; Speleology; Dendrology; Hydrology; Geophysics; Geochemistry; Genomics; Ethology; Primatology; Pomology",
    "tryhard": [
      "Limnology"
    ],
    "legendary": [
      "Speleology",
      "Pomology"
    ],
    "facts": {
      "Speleology": "The scientific study of caves and other karst features.",
      "Pomology": "The science of fruit growing, from the Latin word for fruit."
    }
  },
  {
    "id": "sci-measuring-instrument",
    "category": "science",
    "prompt": "Name an instrument that measures something",
    "qualifier": "Measuring devices and gauges from the lab, home, weather station or workshop",
    "strip": [
      "meter",
      "gauge"
    ],
    "groups": {
      "textbook": "Thermometer; Ruler|scale; Measuring tape|tape measure|tape; Stopwatch; Weighing scale|weighing machine|balance|weighing balance;\n        Measuring cylinder|graduated cylinder; Ammeter; Voltmeter; Barometer; Speedometer; Clock|watch",
      "honours": "Spring balance; Physical balance|beam balance|common balance; Vernier calipers|vernier caliper|vernier|calipers; Screw gauge|micrometer screw gauge|micrometre screw gauge|micrometer;\n        Odometer; Hygrometer; Anemometer; Rain gauge; Pipette; Burette; Multimeter; Galvanometer; Hydrometer; Lactometer; Sphygmomanometer|BP monitor|blood pressure monitor;\n        Clinical thermometer; Seismograph|seismometer; Altimeter; Protractor; pH meter|pH paper; Oscilloscope; Wattmeter; Ohmmeter; Energy meter|electricity meter|electric meter;\n        Water meter; Fuel gauge|fuel meter; Tachometer|rev counter; Speed gun|radar gun; Pedometer|step counter; Calorimeter; Spectrometer|spectroscope; Sextant; Theodolite;\n        Thermostat; Weighing machine; Compass; Measuring jug|measuring cup|measuring spoon; Beaker",
      "rare": "Pyrometer; Manometer; Photometer; Lux meter|light meter; Geiger counter|Geiger-Muller counter|Geiger Muller counter; Dosimeter; Planimeter; Viscometer; Colorimeter;\n        Spirit level|level; Plumb line|plumb bob; Hypsometer; Sonar; Psychrometer; Wind vane; Dynamometer; Ergometer; Thermocouple; Bolometer; Pitot tube; Flow meter; Chronometer;\n        Gravimeter; Magnetometer; Refractometer; Polarimeter; Spirometer; Pulse oximeter|oximeter; Glucometer|glucose meter|blood glucose meter; Lysimeter; Barograph; Thermograph;\n        Sundial; Ultrasound; Sound level meter|decibel meter; Breathalyser|breathalyzer; Radiometer; Tide gauge; Strain gauge; Pressure gauge|tyre pressure gauge|tire pressure gauge",
      "deep": "Tonometer; Saccharometer; Ebulliometer; Cryometer; Actinometer; Nephelometer; Ceilometer; Heliograph; Pluviometer; Sphygmograph; Kymograph; Torsion balance; Interferometer;\n        Mass spectrometer; Coulometer; Voltameter; Ellipsometer; Pachymeter",
      "legendary": "Kibble balance; Cyanometer"
    },
    "facts": {
      "Kibble balance": "Weighs a mass using electromagnetic force; it is how the kilogram is now defined from the Planck constant.",
      "Cyanometer": "Invented in the 1700s to measure how blue the sky is."
    }
  },
  {
    "id": "sci-hormone-gland",
    "category": "science",
    "prompt": "Name a hormone or an endocrine gland",
    "qualifier": "Human, animal or plant hormones, and glands that make hormones",
    "groups": {
      "textbook": "Insulin; Adrenaline|epinephrine; Thyroxine|T4; Testosterone; Estrogen|oestrogen; Progesterone; Growth hormone|GH|somatotropin|HGH;\n        Pituitary gland|pituitary; Thyroid gland|thyroid; Pancreas; Adrenal gland|adrenal|suprarenal gland",
      "honours": "Glucagon; Noradrenaline|norepinephrine; Triiodothyronine|T3; Calcitonin; Parathyroid hormone|PTH|parathormone; Oxytocin; Vasopressin|ADH|antidiuretic hormone;\n        Cortisol; Aldosterone; Melatonin; FSH|follicle stimulating hormone; LH|luteinising hormone|luteinizing hormone; Prolactin; TSH|thyroid stimulating hormone; ACTH|adrenocorticotropic hormone;\n        Auxin; Gibberellin|gibberellins; Cytokinin|cytokinins; Abscisic acid|ABA; Ethylene|ethene; Parathyroid gland|parathyroid; Pineal gland|pineal; Thymus gland|thymus; Ovary|ovaries;\n        Testis|testes|testicles; Hypothalamus; Serotonin; Dopamine",
      "rare": "Gastrin; Secretin; Cholecystokinin|CCK; Leptin; Ghrelin; Erythropoietin|EPO; Renin; Inhibin; Relaxin; hCG|human chorionic gonadotropin|HCG; Thymosin;\n        Placenta; Insulin-like growth factor|IGF-1; Calcitriol; Angiotensin; Atrial natriuretic peptide|ANP; Somatostatin; Thyrotropin releasing hormone|TRH; Gonadotropin releasing hormone|GnRH;\n        Corticotropin releasing hormone|CRH; Growth hormone releasing hormone|GHRH; Anti-Müllerian hormone|AMH; Androgen|androgens; Estradiol|oestradiol; Estrone; Cortisone; Corticosteroids|corticosteroid; Thyroid hormone;\n        Mineralocorticoids|mineralocorticoid; Glucocorticoids|glucocorticoid; Melanocyte stimulating hormone|MSH; Pheromone|pheromones; Juvenile hormone",
      "deep": "Adiponectin; Amylin; Kisspeptin; Orexin; Neuropeptide Y; Peptide YY; Motilin; Resistin; Brassinosteroids|brassinosteroid; Jasmonic acid|jasmonate; Strigolactone|strigolactones; Salicylic acid; Prostaglandin|prostaglandins;\n        Histamine; Bursicon; Eclosion hormone; Prothoracicotropic hormone",
      "legendary": "Florigen; Ecdysone"
    },
    "facts": {
      "Florigen": "The still-mysterious flowering signal plants send from leaves to buds; it was proposed in the 1930s.",
      "Ecdysone": "The hormone that makes insects moult; it triggers a caterpillar to turn into a pupa."
    }
  },
  {
    "id": "sci-energy",
    "category": "science",
    "prompt": "Name a source or form of energy",
    "qualifier": "Fuels, renewable sources and forms of energy from the school science syllabus",
    "strip": [
      "energy"
    ],
    "groups": {
      "textbook": "Solar energy|solar|sun|sunlight; Wind energy|wind|wind power; Hydroelectric|hydropower|hydro|water energy|hydel|hydroelectric power; Coal; Petroleum|oil|crude oil;\n        Natural gas; Nuclear energy|nuclear|atomic energy|nuclear power; Biogas; Biomass|wood|firewood; Geothermal energy|geothermal; Kinetic energy|kinetic; Potential energy|potential",
      "honours": "Tidal energy|tidal|tidal power; Wave energy|wave|wave power; CNG|compressed natural gas; LPG|liquefied petroleum gas|cooking gas; Diesel; Petrol|gasoline;\n        Hydrogen|hydrogen fuel; Ethanol|bioethanol; Biodiesel; Cow dung|dung cakes|gobar; Charcoal; Kerosene; Peat; Lignite; Anthracite; Bituminous coal; Uranium; Thorium; Fuel cell;\n        Thermal energy|heat energy|heat; Chemical energy|chemical; Electrical energy|electricity|electric energy; Light energy|light; Sound energy|sound; Magnetic energy|magnetic;\n        Elastic potential energy|elastic energy; Gravitational potential energy|gravitational energy; Mechanical energy|mechanical; Nuclear fusion|fusion; Nuclear fission|fission;\n        Radiant energy|radiation; Fossil fuels|fossil fuel; Geothermal power; Solar cell|solar panel|photovoltaic; Windmill; Dam",
      "rare": "Ocean thermal energy|OTEC|ocean thermal energy conversion; Biofuel|biofuels; Syngas|synthesis gas; Coal gas; Water gas; Producer gas; Coke; Coal tar; Marsh gas|methane; Propane; Butane; Jet fuel|aviation fuel|ATF;\n        Furnace oil; Naphtha; Bagasse; Sawdust; Agricultural waste|crop residue|husk; Municipal waste|garbage|waste to energy; Landfill gas; Animal fat; Algae fuel|algal fuel|algae;\n        Hydrogen fusion; Piezoelectric energy|piezoelectricity; Human energy|muscle power|muscular energy; Chemical potential energy;\n        Sound waves; Radio waves; Microwave; Infrared; Wind turbine",
      "deep": "Shale gas; Gas hydrates|methane hydrate; Oil shale; Tar sands|oil sands; Plutonium; Heavy water; Deuterium; Tritium; Dark energy; Rest energy|mass energy;\n        Binding energy|nuclear binding energy; Activation energy; Gibbs free energy|free energy; Lattice energy; Ionisation energy|ionization energy; Thermonuclear energy|thermonuclear",
      "legendary": "Blue energy; Zero-point energy"
    },
    "facts": {
      "Blue energy": "Electricity made where river water meets the sea, from the difference in salt content.",
      "Zero-point energy": "The lowest energy a quantum system can have, even at absolute zero."
    }
  },
  {
    "id": "sci-plant-part",
    "category": "science",
    "prompt": "Name a part of a plant or flower",
    "qualifier": "Parts of roots, stems, leaves, flowers, fruits and seeds",
    "strip": [
      "plant"
    ],
    "groups": {
      "textbook": "Root|roots; Stem; Leaf|leaves; Flower; Fruit; Seed; Petal|petals; Sepal|sepals; Stamen; Pistil|carpel; Stigma; Branch",
      "honours": "Anther; Filament; Style; Ovary; Ovule; Calyx; Corolla; Pollen|pollen grain|pollen grains; Receptacle; Pedicel|flower stalk; Bud; Node; Internode; Petiole|leaf stalk;\n        Leaf blade|lamina; Leaf veins|veins|vein; Midrib; Stomata|stoma|stomatal pore; Guard cells|guard cell; Cuticle; Epidermis; Xylem; Phloem; Cambium; Cortex; Pith;\n        Root hair|root hairs; Root cap; Taproot|tap root; Fibrous roots|fibrous root; Tendril|tendrils; Thorn|thorns|spine; Bark; Trunk; Twig; Cotyledon|cotyledons; Radicle; Plumule;\n        Embryo; Endosperm; Seed coat|testa; Micropyle; Hilum; Pericarp; Epicarp; Mesocarp; Endocarp; Lenticel|lenticels; Rhizome; Tuber; Bulb; Corm; Runner|stolon",
      "rare": "Palisade mesophyll|palisade layer|palisade cells; Spongy mesophyll|spongy layer; Mesophyll; Aerial roots|aerial root; Prop roots|prop root; Pneumatophore|breathing roots;\n        Cone; Spore; Sorus; Frond; Thallus; Bract; Spathe; Spadix; Inflorescence; Capsule; Sucker; Hypocotyl; Epicotyl; Vascular bundle|vascular bundles; Phloem fibres|bast fibres;\n        Sclerenchyma; Collenchyma; Parenchyma; Pith rays|medullary rays; Heartwood; Sapwood; Annual rings|growth rings|tree rings; Cork; Cork cambium; Tuberous root|storage root;\n        Pollen tube; Pollen sac; Embryo sac; Synergids; Antipodal cells; Aril; Cladode|phylloclade; Spur; Scape; Rosette; Stipule|stipules",
      "deep": "Trichome|trichomes|leaf hairs; Bulbil; Offset; Gemma|gemmae; Operculum; Haustorium|haustoria; Velamen; Perianth; Androecium; Gynoecium|gynaecium; Thalamus;\n        Stylopodium; Nectary|nectar gland; Funiculus; Raphe; Chalaza; Integument; Nucellus; Tapetum; Exine; Intine",
      "legendary": "Elaiosome; Hydathode"
    },
    "facts": {
      "Elaiosome": "A fatty bump on some seeds that ants love; they carry the seeds home and so plant them.",
      "Hydathode": "A leaf pore that oozes water droplets at night, the reason grass is wet before dew forms."
    }
  },
  {
    "id": "sci-particle",
    "category": "science",
    "prompt": "Name a subatomic or elementary particle",
    "qualifier": "Real, observed or proposed particles and particle families, including radiation types",
    "answers": "\n      Electron; Proton; Neutron; Photon; Neutrino; Positron|antielectron; Quark; Up quark|u quark; Down quark|d quark; Charm quark|c quark; Strange quark|s quark;\n      Top quark|t quark; Bottom quark|beauty quark|b quark; Gluon; W and Z bosons|W boson|Z boson|W bosons|Z bosons; Higgs boson|Higgs|God particle; Muon; Tau|tau lepton@Tau (particle);\n      Graviton; Pion|pi meson; Kaon; Meson|mesons; Baryon|baryons; Lepton|leptons; Fermion|fermions; Boson|bosons; Hadron|hadrons; Antiproton; Antineutron; Alpha particle|alpha ray|alpha rays|alpha particles;\n      Beta particle|beta ray|beta rays|beta particles; Gamma ray|gamma rays|gamma photon; Axion; Tachyon; Deuteron; Nucleon|nucleons; Pentaquark; Tetraquark; Positronium;\n      Phonon; Anyon; Weakly interacting massive particle|WIMP|WIMPs; Magnetic monopole|monopole; Hyperon; Exciton; Plasmon; Polaron; Skyrmion; Sterile neutrino;\n      Antimatter|antiparticle|antiparticles@Antiparticle;",
    "tryhard": [
      "Skyrmion"
    ],
    "legendary": [
      "Tachyon",
      "Pentaquark"
    ],
    "facts": {
      "Tachyon": "A hypothetical particle that would always travel faster than light; no one has ever observed one.",
      "Pentaquark": "A particle made of five quarks, first seen at CERN in 2015."
    }
  },
  {
    "id": "tech-file-ext",
    "category": "tech",
    "prompt": "Name a file extension",
    "qualifier": "The letters after the dot in a file name, such as .pdf or .mp3 (type it with or without the dot)",
    "groups": {
      "textbook": ".pdf|pdf; .docx|docx|.doc|doc; .txt|txt; .jpg|jpg|.jpeg|jpeg; .png|png; .mp3|mp3; .mp4|mp4; .xlsx|xlsx|.xls|xls; .pptx|pptx|.ppt|ppt; .zip|zip; .exe|exe; .html|html|.htm|htm; .gif|gif",
      "honours": ".csv|csv; .mov|mov; .avi|avi; .wav|wav; .mkv|mkv; .rar|rar; .apk|apk; .py|py; .java|java; .js|js; .css|css; .cpp|cpp; .c; .json|json; .xml|xml; .svg|svg;\n        .bmp|bmp; .tiff|tiff|.tif|tif; .webp|webp; .iso|iso; .dll|dll; .bat|bat; .sql|sql; .psd|psd; .rtf|rtf; .odt|odt; .7z|7z; .tar|tar; .gz|gz; .dmg|dmg; .flac|flac; .aac|aac;\n        .ogg|ogg; .m4a|m4a; .wmv|wmv; .flv|flv; .webm|webm; .3gp|3gp; .heic|heic; .ico|ico; .sh|sh; .php|php; .md|md; .log; .ini|ini; .tmp|tmp; .bak|bak; .msi|msi; .jar|jar;\n        .class|class; .epub|epub; .mobi|mobi; .ai",
      "rare": ".ttf|ttf; .otf|otf; .pkg|pkg; .deb|deb; .rpm|rpm; .vhd|vhd; .vmdk|vmdk; .torrent|torrent; .fla|fla; .blend|blend; .obj|obj; .fbx|fbx; .stl|stl; .dwg|dwg; .dxf|dxf;\n        .ipynb|ipynb; .yaml|yaml|.yml|yml; .toml|toml; .go; .rs; .kt|kt; .swift|swift; .rb; .pl; .lua|lua; .asm|asm; .vbs|vbs; .ps1|ps1; .cmd|cmd; .lnk|lnk; .sys|sys;\n        .srt|srt; .vtt|vtt; .m3u|m3u; .ipa|ipa; .ts; .tsx|tsx; .jsx|jsx; .scss|scss; .cs; .h; .hpp|hpp; .r; .scala|scala; .dart|dart; .pdb|pdb; .cfg|cfg; .conf|conf; .key|keynote",
      "deep": ".xz|xz; .bz2|bz2; .lz; .cab|cab; .pak|pak; .mdb|mdb; .accdb|accdb; .db; .sqlite|sqlite; .bin|bin; .img; .raw|raw; .cr2|cr2; .nef|nef; .dng|dng; .eps|eps; .indd|indd;\n        .pub|pub; .vsd|vsd; .pages|pages; .numbers|numbers; .dat|dat; .rom|rom; .sav|sav; .xps|xps; .odp|odp; .ods|ods; .wma|wma; .mpg|mpg|.mpeg|mpeg; .ogv|ogv; .aiff|aiff;\n        .caf|caf; .ps; .tex|tex; .bib|bib; .chm|chm; .msg|msg; .eml|eml; .vcf|vcf; .ics|ics; .gpx|gpx; .kml|kml; .kmz|kmz",
      "legendary": ".swf|swf; .mid|mid|.midi|midi"
    },
    "facts": {
      ".swf": "Adobe Flash animations; browsers stopped running them at the end of 2020.",
      ".mid": "A MIDI file stores which notes to play, not the sound itself, so it is tiny."
    }
  },
  {
    "id": "tech-indian-app",
    "category": "tech",
    "prompt": "Name an app people commonly use on a phone in India",
    "qualifier": "Apps for chat, payments, food, travel, shopping, learning, streaming and games",
    "strip": [
      "app"
    ],
    "groups": {
      "textbook": "WhatsApp; YouTube; Instagram; Google Maps|Maps; Chrome; Facebook; Snapchat; Gmail; Camera; Calculator; Phone|dialer; Messages|SMS; Gallery|Photos; Settings; Clock; Contacts;\n        PhonePe; Google Pay|GPay; Paytm",
      "honours": "BHIM|BHIM UPI; Swiggy; Zomato; Ola; Uber; Rapido; Amazon; Flipkart; Myntra; Meesho; Hotstar|JioHotstar|Disney+ Hotstar; Netflix; Prime Video|Amazon Prime Video;\n        Spotify; JioSaavn|Saavn; Gaana; Wynk Music|Wynk; Telegram; Signal; Truecaller; Google Drive|Drive; Google Meet|Meet; Zoom; Google Classroom|Classroom; Duolingo; BYJU'S|Byjus|Byju's;\n        Unacademy; Vedantu; Khan Academy; DigiLocker; mAadhaar|Aadhaar; IRCTC|IRCTC Rail Connect; Google Translate|Translate; Notes; Files; Play Store|Google Play|Google Play Store;\n        App Store; Pinterest; LinkedIn; X|Twitter; Reddit; Discord; Roblox; Free Fire; BGMI|PUBG|Battlegrounds Mobile India; Minecraft; Candy Crush|Candy Crush Saga; Subway Surfers;\n        Temple Run; Ludo King; Clash of Clans; Among Us; Brawl Stars; Call of Duty Mobile|COD Mobile; Snapseed; CapCut; Canva; InShot; MX Player; VLC; Shazam; ShareChat; Moj; Josh;\n        Bigbasket|BB; Blinkit; Zepto; Instamart|Swiggy Instamart; BookMyShow|Book My Show; MakeMyTrip; RedBus; Goibibo; CRED; Groww; Zerodha Kite|Kite; Practo; Google Lens|Lens;\n        YouTube Music; Kindle; Audible; Pocket FM; Teams|Microsoft Teams; Skype; Wattpad; Pratilipi; Weather; Compass; Flashlight|torch; Voice recorder|recorder; Calendar|Google Calendar;\n        Alarm|alarm clock; Stopwatch; Downloads; Chess.com|Chess; Lichess; Photomath; Brainly; Socratic; Quizlet; Kahoot|Kahoot!; Google Docs|Docs; Google Sheets|Sheets; Google Slides|Slides;\n        Microsoft Word|Word; Excel; PowerPoint; Instagram Reels|Reels; YouTube Shorts|Shorts; Threads; Quora; Medium; Zomato District|District; Domino's|Dominos; McDonald's|McDonalds; KFC;\n        Starbucks; Dunzo",
      "rare": "SonyLIV|Sony LIV; ZEE5|Zee5; JioCinema; Voot; Hungama; Hoichoi; Aha; Sun NXT; Dream11; MPL; Zupee; Winzo; Cult.fit|Cult fit|Cure.fit; HealthifyMe; Fitbit; Strava; Google Fit;\n        Samsung Health; Mi Fit|Zepp; Mi Home; Xiaomi Home; Bluetooth; Hotspot; NPTEL; SWAYAM; Coursera; Udemy; edX; Skillshare; Scribd; Goodreads; Libby; Gaana Plus; Resso; Audiomack;\n        Cars24; CarDekho; Vahan; mParivahan; FASTag|My FASTag; Fastrack; Jio|MyJio; Airtel|Airtel Thanks; Vi|Vodafone Idea; BSNL; Tata Neu; Paytm Mall; Snapdeal; Nykaa; Lenskart; Tata 1mg|1mg;\n        PharmEasy; Apollo 24/7; Urban Company|UrbanClap; Housing.com; NoBroker; MagicBricks; 99acres; OLX; Quikr; Mobikwik; Freecharge; Amazon Pay; Slice; Jupiter; Fi Money; Niyo; Kuku FM",
      "deep": "UMANG; Aarogya Setu; CoWIN|Co-WIN; Parivahan; DigiYatra|Digi Yatra; Kavach; mPassport Seva|Passport Seva; Jeevan Pramaan; Khatabook; OkCredit; Yulu; Bounce; Vogo; Zoomcar;\n        Kooku; Koo; Hike; Roposo; Trell; Bolo Indya; Mitron; Tiki; Hotshots; Likee; TikTok; Helo",
      "legendary": "DIKSHA; Chingari"
    },
    "facts": {
      "DIKSHA": "The Government of India's free digital learning platform, with e-textbooks for students in many languages.",
      "Chingari": "A short-video app from Bangalore that grew quickly in 2020 and then faded."
    }
  },
  {
    "id": "tech-html-tag",
    "category": "tech",
    "prompt": "Name an HTML tag",
    "qualifier": "Elements from HTML, including old ones from the school syllabus (type with or without the angle brackets)",
    "strip": [
      "tag"
    ],
    "groups": {
      "textbook": "html|<html>; head|<head>; body|<body>; title|<title>; p|<p>|paragraph tag; h1|<h1>|heading tag; a|<a>|anchor tag|anchor; img|<img>|image tag; div|<div>; span|<span>; br|<br>|break tag|line break;\n        ul|<ul>|unordered list; li|<li>|list item; ol|<ol>|ordered list",
      "honours": "table|<table>; tr|<tr>|table row; td|<td>|table data; th|<th>|table header; form|<form>; input|<input>; button|<button>; label|<label>; select|<select>; option|<option>;\n        textarea|<textarea>; hr|<hr>|horizontal rule; b|<b>|bold tag; i|<i>|italic tag; u|<u>|underline tag; strong|<strong>; em|<em>; link|<link>; meta|<meta>; script|<script>; style|<style>;\n        nav|<nav>; header|<header>; footer|<footer>; section|<section>; article|<article>; aside|<aside>; main|<main>; video|<video>; audio|<audio>; canvas|<canvas>; iframe|<iframe>;\n        svg|<svg>; center|<center>; font|<font>; blockquote|<blockquote>; pre|<pre>; code|<code>; sub|<sub>|subscript; sup|<sup>|superscript; small|<small>; mark|<mark>;\n        del|<del>; ins|<ins>; abbr|<abbr>; address|<address>; caption|<caption>; thead|<thead>; tbody|<tbody>; tfoot|<tfoot>; dl|<dl>; dt|<dt>; dd|<dd>; h2|<h2>; h3|<h3>; h4|<h4>; h5|<h5>; h6|<h6>;\n        strike|<strike>; big|<big>; tt|<tt>|teletype; frame|<frame>; frameset|<frameset>; noscript|<noscript>; source|<source>; embed|<embed>; object|<object>; DOCTYPE|<!DOCTYPE html>|doctype",
      "rare": "track|<track>; param|<param>; area|<area>; map|<map>; base|<base>; col|<col>; colgroup|<colgroup>; fieldset|<fieldset>; legend|<legend>; figure|<figure>; figcaption|<figcaption>;\n        details|<details>; summary|<summary>; dialog|<dialog>; datalist|<datalist>; output|<output>; progress|<progress>; meter|<meter>; time|<time>; wbr|<wbr>; template|<template>;\n        slot|<slot>; picture|<picture>; kbd|<kbd>; samp|<samp>; var|<var>; cite|<cite>; q|<q>|quote tag; dfn|<dfn>; ruby|<ruby>; rt|<rt>; rp|<rp>; bdi|<bdi>; bdo|<bdo>; data|<data>;\n        menu|<menu>; optgroup|<optgroup>; applet|<applet>; basefont|<basefont>; dir|<dir>; acronym|<acronym>; s|<s>; noframes|<noframes>; hgroup|<hgroup>; search|<search>; portal|<portal>",
      "deep": "isindex|<isindex>; listing|<listing>; xmp|<xmp>; plaintext|<plaintext>; nobr|<nobr>; spacer|<spacer>; keygen|<keygen>; command|<command>; menuitem|<menuitem>; bgsound|<bgsound>; layer|<layer>; ilayer|<ilayer>",
      "legendary": "marquee|<marquee>; blink|<blink>"
    },
    "facts": {
      "marquee": "Made text scroll across the page; it is obsolete but still works in most browsers.",
      "blink": "Made text flash on and off; it was an old Netscape feature that is now removed."
    }
  },
  {
    "id": "tech-port-cable",
    "category": "tech",
    "prompt": "Name a port, connector or cable used with computers and phones",
    "qualifier": "Connectors and cables for data, display, audio, power and networks",
    "strip": [
      "port",
      "cable",
      "connector"
    ],
    "groups": {
      "textbook": "USB; USB-C|USB Type-C|Type-C|Type C|usb c; Micro USB|micro-USB|microUSB; HDMI; VGA; Ethernet|LAN|LAN cable|RJ45|ethernet cable; Audio jack|3.5 mm jack|headphone jack|aux|AUX|aux cable|3.5mm;\n        Lightning; Power cable|power cord|charging cable|charger cable; SD card slot|SD card|card reader; SIM slot|SIM tray|SIM card slot",
      "honours": "DisplayPort|DP; DVI; Thunderbolt; Mini USB|mini-USB; Mini HDMI; Micro HDMI; microSD|micro SD|microSD slot; USB-A|USB Type-A|Type-A|USB A; USB-B|USB Type-B|Type-B|USB B; FireWire|IEEE 1394;\n        eSATA; SATA|SATA cable; PS/2|PS2; Serial port|COM port|RS-232|RS232|serial; Parallel port|LPT|LPT port|parallel; S-Video|S Video; Composite video|RCA|RCA cable|AV cable|composite;\n        Component video|component cable; Coaxial cable|coax|coaxial|co-axial cable; Optical audio|TOSLINK|optical cable|Toslink; XLR; Telephone jack|RJ11|phone jack; Fibre optic cable|fiber optic cable|optical fibre|optical fiber|fiber optic|fibre optic;\n        Crossover cable; Patch cable|patch cord; Cat5|Cat 5|Cat5e; Cat6|Cat 6; Barrel jack|DC jack|DC power jack; Kensington lock|Kensington slot; M.2|M.2 slot; PCIe|PCI Express|PCI-E;\n        Mini DisplayPort|mini DP; MagSafe; PCI slot|PCI; AGP; ATX power connector|ATX; Molex connector|Molex; 4-pin CPU power|CPU power; Twisted pair cable|twisted pair|UTP cable|UTP; Null modem cable|null modem;\n        USB hub|hub; OTG cable|OTG|USB OTG; Dock connector|30-pin dock connector|30-pin; HDMI cable; VGA cable; USB cable; Charging port; Headphone port",
      "rare": "Pogo pin|pogo pins; DB-9|DB9|D-sub 9; DB-25|DB25; D-sub|DE-9; Micro-B USB|micro-B; USB 3.0|USB3; USB 2.0|USB2; USB4; Thunderbolt 3; Thunderbolt 4; SFP; QSFP; BNC; F connector; N connector; SMA connector|SMA;\n        UART; I2C; SPI; GPIO; Jumper wire|jumper cable|jumper; Breadboard wire; Ribbon cable|IDE cable|PATA|IDE; Floppy cable|floppy connector; ADC cable; ADB; SCSI; Fibre Channel|Fiber Channel; InfiniBand; Lightning to USB;\n        Apple 30-pin; DC adapter|power adapter|adaptor; Type-A to Type-C; Sidebar port; Bluetooth dongle; USB dongle|dongle; Wi-Fi dongle|WiFi dongle; Antenna connector|SMA antenna; Audio line-in|line in|line-in; Line-out|line out; Microphone jack|mic jack|mic port;\n        S/PDIF|SPDIF; MIDI port|MIDI|MIDI cable; Game port|joystick port|gameport; Mini-DIN|mini DIN; Nokia charger pin|Nokia pin; Pop-Port",
      "deep": "DVI-D; DVI-I; DVI-A; HDMI Type-D; Micro-Fit; Mini-Fit; Berg connector; Apple Desktop Bus; Mini-VGA; Micro-DVI; TRS connector|TRS; TRRS|TRRS jack; 6.35 mm jack|quarter-inch jack|1/4 inch jack|1/4 jack; DIN connector|DIN;\n        Neutrik; Speakon; Banana plug|banana connector; Alligator clip|crocodile clip; USB-PD|USB Power Delivery",
      "legendary": "SCART; Centronics"
    },
    "facts": {
      "SCART": "A 21-pin connector that carried video and audio from TVs and VCRs across Europe.",
      "Centronics": "The wide 36-pin parallel connector on old printers, named after the company that designed it."
    }
  },
  {
    "id": "tech-data-structure-algo",
    "category": "tech",
    "prompt": "Name a data structure or algorithm from computer science",
    "qualifier": "Named structures, sorting and searching methods and classic algorithms",
    "answers": "\n      Array|arrays@Array (data structure); Linked list|linked lists|singly linked list|doubly linked list|circular linked list; Stack|stacks@Stack (abstract data type); Queue|queues@Queue (abstract data type);\n      Binary tree|binary trees; Binary search tree|BST; Heap|min heap|max heap@Heap (data structure); Hash table|hash map|hashing|hash; Associative array|dictionary|map@Associative array; Graph|graphs@Graph (abstract data type);\n      Trie|prefix tree; Tree|trees@Tree (abstract data type); Double-ended queue|deque|dequeue; Priority queue; Set|sets@Set (abstract data type); AVL tree; Red–black tree|red-black tree|red black tree;\n      B-tree|B tree|b-tree; Segment tree; Fenwick tree|binary indexed tree|BIT; Disjoint-set data structure|disjoint set|union find|union-find; Bloom filter; Circular buffer|circular queue|ring buffer;\n      String|strings@String (computer science); Bubble sort; Selection sort; Insertion sort; Merge sort|mergesort; Quicksort|quick sort; Heapsort|heap sort; Radix sort; Counting sort; Bucket sort; Shellsort|shell sort;\n      Binary search; Linear search|sequential search; Breadth-first search|BFS|breadth first search; Depth-first search|DFS|depth first search; Dijkstra's algorithm|Dijkstra|Dijkstra's;\n      Bellman–Ford algorithm|Bellman Ford|Bellman-Ford; Floyd–Warshall algorithm|Floyd Warshall|Floyd-Warshall; Kruskal's algorithm|Kruskal|Kruskal's; Prim's algorithm|Prim|Prim's;\n      A* search algorithm|A*|A star|A-star; Dynamic programming|DP; Greedy algorithm|greedy; Backtracking; Recursion@Recursion (computer science); Divide-and-conquer algorithm|divide and conquer;\n      Euclidean algorithm|Euclid's algorithm|GCD algorithm|Euclid's GCD; Sieve of Eratosthenes|sieve; Topological sorting|topological sort; Knapsack problem|knapsack; Tower of Hanoi|towers of Hanoi;\n      Matrix|matrices@Matrix (mathematics); Tim sort|Timsort; Huffman coding|Huffman; Kadane's algorithm|Kadane; Floyd's cycle-finding algorithm|tortoise and hare@Cycle detection; Travelling salesman problem|TSP|traveling salesman problem;\n      PageRank; RSA|RSA algorithm@RSA (cryptosystem); SHA-256|SHA 256@SHA-2",
    "tryhard": [
      "Fenwick tree"
    ],
    "legendary": [
      "Bloom filter",
      "Fenwick tree"
    ],
    "facts": {
      "Bloom filter": "A tiny structure that says \"definitely not here\" or \"probably here\", used by browsers and databases to save time.",
      "Fenwick tree": "Also called a binary indexed tree; it adds up running totals in logarithmic time and is a competitive-coding favourite."
    }
  },
  {
    "id": "tech-dev-tool",
    "category": "tech",
    "prompt": "Name a code editor, IDE or coding platform",
    "qualifier": "Software or websites students use to write, run, share or practise code",
    "groups": {
      "textbook": "VS Code|Visual Studio Code|vscode|visual studio; Notepad; Notepad++|Notepad plus plus; PyCharm; IntelliJ IDEA|IntelliJ; Eclipse; Android Studio; Scratch; GitHub; Google Colab|Colab; IDLE|Python IDLE; Jupyter Notebook|Jupyter",
      "honours": "Visual Studio; NetBeans; Xcode; Sublime Text|Sublime; Atom; Vim|vi; Emacs; Nano; BlueJ; Turbo C++|Turbo C|Turbo C plus plus; Code::Blocks|CodeBlocks|Code Blocks; Dev-C++|Dev C++|DevC++; Arduino IDE|Arduino;\n        Thonny; Spyder; Anaconda; RStudio; Git; GitLab; Bitbucket; Stack Overflow|StackOverflow; Command prompt|cmd|terminal|PowerShell|shell|bash; Replit|Repl.it; CodePen; JSFiddle; Glitch;\n        LeetCode; HackerRank; CodeChef; Codeforces; GeeksforGeeks|GFG; W3Schools; freeCodeCamp; Code.org|Code dot org; Tinkercad|Tinkercad Circuits; MIT App Inventor|App Inventor; Brackets;\n        Online compiler|onlinegdb|OnlineGDB; Programiz; Khan Academy; Codecademy; Kaggle; Hackerearth|HackerEarth; Mimo; SoloLearn|Sololearn; Programming Hub|ProgrammingHub; Pydroid|Pydroid 3",
      "rare": "Docker; Postman; npm; Node.js|Node; XAMPP; WAMP; MySQL Workbench|MySQL; phpMyAdmin; Figma; Unity; Unreal Engine; Godot; Roblox Studio; Gradle; Maven; Webpack; Vite; Cursor; GitHub Copilot|Copilot; ChatGPT; Claude;\n        Gemini; Windsurf; Zed; Fleet; Lazarus; Delphi; Qt Creator|Qt; Geany; Kate; Gedit|gedit; Komodo; TextMate; BBEdit; Light Table; Cloud9; CodeSandbox; StackBlitz; Gitpod; GitHub Codespaces|Codespaces; Vercel; Netlify;\n        Turbo Pascal; QBasic|QuickBASIC; Visual Basic|VB; Borland C++; Dreamweaver; FrontPage; Microsoft Access; Excel VBA; SQL Server Management Studio|SSMS; DBeaver; Postgres|PostgreSQL|pgAdmin; MongoDB Compass|MongoDB;\n        Blockly; Snap!|Snap; Alice; Greenfoot; Processing; p5.js|p5; Lego Mindstorms; micro:bit|Microsoft MakeCode|MakeCode; Trinket; Kodu",
      "deep": "Pico; Joe; Kakoune; Helix; Micro; Lite XL; Nova; Coda; Espresso; Aptana; Komodo Edit; Wing IDE; Ninja-IDE; Eric Python IDE|Eric; DrRacket|Dr Racket; Pharo; Turbo Vision; Visual Age; JBuilder; JDeveloper; Rhide; Quincy",
      "legendary": "Ed (editor)|ed; Squeak"
    },
    "facts": {
      "Ed (editor)": "A 1970s Unix line editor with no on-screen text window; the famous editor names vi and sed come from it.",
      "Squeak": "A free Smalltalk system made by the team that helped create graphical computing; it is used to teach children to program."
    }
  },
  {
    "id": "tech-cyber-term",
    "category": "tech",
    "prompt": "Name a cyber security threat, attack or protection",
    "qualifier": "Threats, scams and protections from computer, internet safety and cyber security lessons",
    "groups": {
      "textbook": "Virus|computer virus; Malware; Phishing; Hacking|hacker|hackers; Spam; Password|strong password; Firewall; Antivirus|anti-virus|anti virus; Trojan|Trojan horse; Worm|computer worm; Ransomware; Spyware",
      "honours": "Cyberbullying|cyber bullying; Identity theft; Spoofing; Keylogger|keystroke logger; Adware; Botnet; DDoS|denial of service|DoS|denial-of-service|distributed denial of service; Encryption|encrypt;\n        Two-factor authentication|2FA|OTP|multi-factor authentication|MFA|two step verification|2-step verification; VPN|virtual private network; Backdoor; Rootkit; Brute force attack|brute force;\n        SQL injection|SQLi; Cross-site scripting|XSS; Man-in-the-middle attack|MITM|man in the middle|man-in-the-middle; Social engineering; Scam|online scam|fraud|online fraud; Vishing; Smishing;\n        Pharming; Zero-day|zero day|zero-day exploit; Patch|security update|software update|update; CAPTCHA|captcha; Biometric|biometrics|fingerprint lock; Digital signature; SSL|HTTPS|TLS|SSL certificate;\n        Hashing|hash; Dark web|darknet; Deepfake|deep fake; Catfishing|catfish; Trolling|troll; Doxxing|doxing; Cyberstalking; Sniffing|packet sniffing|sniffer; Logic bomb; Clickjacking;\n        Cryptojacking; Zombie computer|zombie; Honeypot; Penetration testing|pen testing|ethical hacking|pentesting; Black hat; White hat; Grey hat|gray hat; Script kiddie; Bug bounty;\n        Data breach|data leak; Credential stuffing; Session hijacking; Tailgating; Shoulder surfing; Dumpster diving; Parental controls|parental control; Privacy settings|privacy; Backup|data backup; Sandbox|sandboxing; Incognito mode|private browsing",
      "rare": "Watering hole attack|watering hole; Whaling; Spear phishing; Business email compromise|BEC; SIM swap|SIM swapping; Evil twin|rogue access point|rogue Wi-Fi; Skimming|card skimming; Card cloning;\n        Fake app|fake apps|malicious app; Typosquatting|typo squatting; Cybersquatting; Malvertising; Drive-by download|drive by download; Fileless malware; Wiper; Scareware; Fake antivirus|rogue antivirus;\n        Digital arrest scam|digital arrest; Loan app scam|instant loan app; OTP fraud; KYC fraud|KYC scam; UPI fraud|UPI scam; Lottery scam; Job scam; Romance scam; Tech support scam; Charity scam; Pig butchering;\n        Rainbow table; Salting|salt; Key stretching; Public key encryption|public-key cryptography|asymmetric encryption; Symmetric encryption; Certificate authority|CA; PKI; Zero trust; SIEM; IDS|intrusion detection system;\n        IPS|intrusion prevention system; WAF|web application firewall; DLP|data loss prevention; EDR; Air gap|air-gapped|air gapped; Tor|Onion router; Proxy server|proxy; Secure Boot; TPM; Passkey|passkeys; Password manager",
      "deep": "Stuxnet; WannaCry; NotPetya; Heartbleed; Spectre; Meltdown; Shellshock; Log4Shell|Log4j; Mirai; Conficker; ILOVEYOU|I love you virus|Love Bug; Morris worm; Melissa; Code Red; SQL Slammer|Slammer; Blaster;\n        Zeus|Zeus trojan; Emotet; Petya; CryptoLocker; Pegasus; BlueKeep; EternalBlue; Rowhammer; BadUSB; Cold boot attack; Side-channel attack|side channel attack; Replay attack; Rainbow attack",
      "legendary": "Juice jacking; Evil maid attack"
    },
    "facts": {
      "Juice jacking": "Stealing data or planting malware through a public USB charging point; carry your own charger or a power-only cable.",
      "Evil maid attack": "A trick where someone with brief physical access to an unattended laptop tampers with it, like a hotel cleaner might."
    }
  },
  {
    "id": "tech-streaming",
    "category": "tech",
    "prompt": "Name a video, TV or music streaming service",
    "qualifier": "Services you can stream from in India or worldwide, apps or websites",
    "groups": {
      "textbook": "Netflix; YouTube; Amazon Prime Video|Prime Video|Amazon Prime|Prime; Disney+ Hotstar|Hotstar|JioHotstar|Disney Plus Hotstar; JioCinema|Jio Cinema; Spotify; JioSaavn|Saavn; YouTube Music; Apple Music; SonyLIV|Sony LIV|Sony Liv; ZEE5|Zee5|Zee 5",
      "honours": "Voot; MX Player; Apple TV+|Apple TV|Apple TV Plus; Amazon Music; Gaana; Wynk Music|Wynk; Hungama|Hungama Play|Hungama Music; Audible; Disney+|Disney Plus; HBO Max|Max|HBO; Hulu; Paramount+|Paramount Plus;\n        Peacock; Discovery+|Discovery Plus; Sun NXT|SunNXT; Aha|Aha Video; Hoichoi; Eros Now|ErosNow; ALTBalaji|ALT Balaji|ALTT|Alt Balaji; Lionsgate Play|Lionsgate; MUBI; Crunchyroll; Twitch; Vimeo;\n        Dailymotion; Tubi; Pluto TV|Pluto; Plex; YouTube TV; ShemarooMe|Shemaroo|Shemaroo Me; Tidal; Deezer; SoundCloud; Pandora; Bandcamp; Amazon miniTV|miniTV|Mini TV; Airtel Xstream|Xstream|Airtel Xstream Play;\n        Jio TV|JioTV; Tata Play Binge|Tata Play|Binge; Hotstar Specials; Kuku TV|Kuku FM; Pocket FM; Vi Movies and TV|Vi Movies|Vi TV; DD Free Dish|Free Dish; Doordarshan|DD National|DD; Netflix Kids; YouTube Kids; Disney+ Hotstar Kids",
      "rare": "Zee Music|Zee Music Company; Saregama Carvaan|Carvaan|Saregama; T-Series|T Series; Sony Music; Times Music; Hungama Music; Anghami; Boomplay; Napster; Rdio; Rhapsody; Groove Music|Groove; Zune; Last.fm|Last fm; Mixcloud;\n        Netflix Games; Fire TV|Amazon Fire TV|Fire Stick; Chromecast|Google TV|Android TV; Roku; Sling TV; Fubo|FuboTV; Philo; Crackle; Popcorn Time; Kanopy; Hoopla; Criterion Channel; Shudder; Curiosity Stream|CuriosityStream; Dekkoo;\n        Viu; WeTV; iQIYI|iQiyi; Youku; Bilibili; Niconico; Naver TV; KOCOWA; Rakuten Viki|Viki; Rakuten TV; Stan; Binge; Foxtel Now|Kayo; Britbox; Acorn TV; iPlayer|BBC iPlayer; ITVX|ITV Hub; All 4|Channel 4;\n        Hotstar Quix|Quix; Nick Plus|Nick+; Cartoon Network app|Cartoon Network; Sony YAY|YAY; Voot Kids; Chorki; Addatimes|Addatimes; Klikk; Planet Marathi|Planet Marathi OTT; Namma Flix|NammaFlix|Namma Flix OTT; Ullu; Mx Takatak; ShortTV",
      "deep": "Vessel; Veoh; Justin.tv|Justin tv; Ustream; Periscope; Vine; Vevo; Hotstar Premium; NetEase Music|NetEase Cloud Music; QQ Music; Kugou; Melon; Genie; Joox; KKBOX|Kkbox; Resso; Jiosaavn Pro; Smule; Audiomack",
      "legendary": "Quibi; Joost"
    },
    "facts": {
      "Quibi": "A phone-only short-video service launched in 2020 with huge funding and shut down within months.",
      "Joost": "An early internet-TV service from the founders of Skype and Kazaa; it closed around 2012."
    }
  },
  {
    "id": "tech-gadget",
    "category": "tech",
    "prompt": "Name an electronic gadget or device",
    "qualifier": "Personal and household electronics (not kitchen or laundry appliances)",
    "groups": {
      "textbook": "Mobile phone|smartphone|phone|cell phone|cellphone|mobile; Laptop; Television|TV; Computer|desktop|PC|desktop computer; Tablet|iPad; Camera; Headphones|earphones; Smartwatch|smart watch|watch;\n        Speaker; Calculator; Radio; Remote control|remote",
      "honours": "Earbuds|AirPods|TWS|wireless earbuds; Bluetooth speaker; Power bank|powerbank; Charger; Router|WiFi router|Wi-Fi router|modem; Printer; Scanner; Projector; Smart TV; Set-top box|DTH|set top box|cable box;\n        Digital camera|DSLR|mirrorless; GoPro|action camera; Drone; E-reader|Kindle|ebook reader; Fitness band|fitness tracker|Mi Band|Fitbit; VR headset|Oculus|VR|virtual reality headset; Gaming console|PlayStation|Xbox|console|PS5|Nintendo Switch;\n        Game controller|joystick|gamepad|controller; Pen drive|USB drive|flash drive|thumb drive|USB stick; Hard disk|hard drive|HDD|external hard disk; SSD; Memory card|SD card; Webcam|web camera; Microphone|mic;\n        Keyboard; Mouse; Monitor; Stabiliser|voltage stabilizer|stabilizer; UPS|inverter; Walkie-talkie|walkie talkie; Digital watch; Smart speaker|Alexa|Echo|Amazon Echo|Google Nest|Nest; MP3 player|iPod; DVD player; CD player;\n        Landline phone|telephone|landline|phone; Fax machine|fax; CCTV camera|security camera|CCTV; Smart bulb|smart light; Smart plug; Stylus; Graphics tablet|drawing tablet|pen tablet; 3D printer; Soundbar;\n        Home theatre|home theater|home theatre system; Karaoke machine|karaoke; Torch|flashlight|LED torch; Digital clock|alarm clock; Table fan|USB fan|neck fan; Electric toothbrush|trimmer|shaver|electric shaver; Hair dryer|hairdryer; Selfie stick|tripod",
      "rare": "Walkman; Cassette player|tape recorder|cassette recorder|tape deck; Gramophone|record player|turntable; VCR|video cassette recorder|VHS player; Floppy disk drive|floppy drive; Camcorder|handycam; Polaroid camera|instant camera;\n        Dictaphone|voice recorder; PDA|personal digital assistant; Palmtop; Ham radio|amateur radio; Transistor radio|transistor; Two-way radio; GPS device|GPS|satnav|sat nav; Dash cam|dashcam;\n        Smart glasses; Hearing aid; Digital pen|smart pen; Smart ring; Thermal printer; Label printer; Barcode scanner; Card reader; Smart lock|digital lock; Video doorbell|doorbell|smart doorbell; Baby monitor; Smart display;\n        Streaming stick|Fire Stick|Chromecast; Media player; Network switch|switch; Repeater|range extender; Mobile hotspot|MiFi|dongle|Wi-Fi hotspot; Wi-Fi dongle; Bluetooth tracker|AirTag|Tile; Digital photo frame; Metal detector; Laser pointer|presenter|clicker;\n        Glucometer|blood glucose meter; Pulse oximeter|oximeter; Digital thermometer|IR thermometer|infrared thermometer; BP monitor|blood pressure monitor|sphygmomanometer; Smart scale|body weighing scale|weighing machine",
      "deep": "Teletext decoder; Telegraph key; Telex; Teleprinter|teletype; Pocket TV; Game Boy|Gameboy; Digital pet|virtual pet; Brick Game|brick game|Tetris console; Pocket calculator|scientific calculator; Optical drive|CD-ROM drive|CD drive; Zip drive; Jaz drive; Laserdisc player|LaserDisc; MiniDisc player|MiniDisc; Betamax; Reel to reel|reel-to-reel recorder",
      "legendary": "Tamagotchi; Pager"
    },
    "facts": {
      "Tamagotchi": "A 1990s egg-shaped digital pet that beeped when it needed feeding and could \"die\" if ignored.",
      "Pager": "A pocket beeper that showed a phone number or short message; it was common before mobile phones."
    }
  },
  {
    "id": "school-exam-india",
    "category": "school",
    "prompt": "Name an entrance exam, Olympiad or national exam in India",
    "qualifier": "Named exams that Indian students take or talk about, school to career",
    "groups": {
      "textbook": "JEE|JEE Main|JEE Advanced|IIT JEE; NEET|NEET UG; Board exams|board exam|boards|Class 10 boards|Class 12 boards; Olympiad|Science Olympiad|Maths Olympiad; NTSE; CUET|CUET UG; CLAT; KVPY; NDA|NDA exam;\n        UPSC|Civil Services Exam|IAS exam|civil services; GATE; CAT|IIM CAT",
      "honours": "NATA; NID DAT|NID entrance|NID; UCEED; BITSAT; VITEEE; SRMJEEE; COMEDK|COMEDK UGET; Karnataka CET|KCET|K-CET|CET; MHT CET; WBJEE; TS EAMCET|EAMCET|EAMCET; KEAM; CA Foundation|CA exam|CA; NEET PG; SAT; ACT;\n        IELTS; TOEFL; GRE; GMAT; AP exam|AP exams|Advanced Placement; SSLC|Class 10 SSLC; PUC|II PUC|2nd PUC; HSC; ISC|ICSE|ICSE exam; IMO|International Mathematical Olympiad; NSO|National Science Olympiad|SOF NSO;\n        INMO|Indian National Mathematical Olympiad; RMO|Regional Mathematical Olympiad; PRMO|Pre-Regional Mathematical Olympiad; IOQM; NSEP; NSEC; NSEB; NSEA; INAO; IEO|International English Olympiad;\n        IGKO|GK Olympiad; ICSO|Cyber Olympiad; JSTSE|Junior Science Talent Search; ASSET; Spell Bee|Spelling Bee; Silverzone; IIT JAM|JAM; NIFT|NIFT entrance;\n        AIIMS entrance|AIIMS exam; JIPMER; AFMC; Delhi University entrance|DUET; JNUEE|JNU entrance; Common Law Admission Test|CLAT UG; AILET; SLAT; LSAT India|LSAT; XAT; MAT; CMAT; SNAP; NMAT;\n        GPAT; NEET MDS; CSIR NET|UGC NET|NET; SSC CGL|SSC; SSC CHSL; IBPS PO|IBPS; SBI PO|SBI Clerk; RRB NTPC|RRB|Railway exam; CDS|CDS exam; AFCAT; CAPF|CAPF exam; TET|CTET|Teacher Eligibility Test",
      "rare": "NSTSE; ICAS; UCMAS; Abacus exam; Kangaroo|Math Kangaroo|Maths Kangaroo; IOI|International Olympiad in Informatics|Informatics Olympiad; IOAA|Astronomy Olympiad; IPhO|Physics Olympiad; IChO|Chemistry Olympiad;\n        IBO|Biology Olympiad; EGMO; APMO; Putnam; INChO; INPhO; INBO; IJSO|Junior Science Olympiad; IMC; KVPY SA; INSPIRE|INSPIRE Scholarship; NMMS|NMMSS; PSSM; National Merit Scholarship;\n        Cambridge IGCSE; Cambridge A Level|A Levels|A-Levels; IB Diploma|IB; Pearson Edexcel; Trinity exams|Trinity College London; ABRSM; Kishore Vaigyanik Protsahan Yojana|KVPY exam",
      "deep": "NSEJS; NSEAJ; ISEC; IAPT; Indian Olympiad Qualifier in Mathematics; UGC NET JRF|JRF; TIFR GS|TIFR; JEST; BARC OCES|BARC; NPTEL exam; GATE Biotechnology|BT; JEE Advanced AAT|AAT; DAT|Design Aptitude Test; NID",
      "legendary": "Homi Bhabha Exam; IPMAT"
    },
    "facts": {
      "Homi Bhabha Exam": "A science exam for Class 6 and 9 students, run by a Mumbai centre named after the father of India's nuclear programme.",
      "IPMAT": "The entrance test for the five-year integrated management programmes at IIM Indore and Rohtak."
    }
  },
  {
    "id": "school-education-body",
    "category": "school",
    "prompt": "Name an education board, council or regulator in India",
    "qualifier": "National and state boards and bodies that run, regulate or support schooling and higher education",
    "groups": {
      "textbook": "CBSE|Central Board of Secondary Education; ICSE|CISCE|Council for the Indian School Certificate Examinations; NCERT; State board|state boards; UGC|University Grants Commission; NIOS|National Institute of Open Schooling;\n        Karnataka State Board|KSEEB|Karnataka SSLC board; Maharashtra State Board; Tamil Nadu State Board; International Baccalaureate|IB; Cambridge|IGCSE|CAIE|Cambridge International",
      "honours": "ISC; SCERT; NCTE; AICTE; NTA|National Testing Agency; NAAC; NBA; NMC|National Medical Commission|MCI|Medical Council of India; Bar Council of India|BCI; ICAR; CSIR; DST;\n        Kerala State Board; Telangana State Board; Andhra Pradesh State Board; West Bengal Board|WBBSE|WBCHSE; UP Board|UPMSP; Bihar School Examination Board|BSEB|Bihar Board; Gujarat Board|GSEB; Rajasthan Board|RBSE;\n        Punjab School Education Board|PSEB; Haryana Board|HBSE; MP Board|MPBSE; Assam Board|SEBA|AHSEC; Odisha Board|BSE Odisha|CHSE Odisha; Jharkhand Board|JAC; Karnataka PU Board|PU Board|Department of Pre-University Education;\n        Cambridge Assessment International Education; Pearson Edexcel|Edexcel; College Board; ETS; Kendriya Vidyalaya Sangathan|KVS; Navodaya Vidyalaya Samiti|NVS|Jawahar Navodaya Vidyalaya; DIKSHA; SWAYAM; NPTEL;\n        Ministry of Education|MoE|Education Ministry|MHRD; National Education Policy|NEP|NEP 2020; Samagra Shiksha|Sarva Shiksha Abhiyan|SSA; PM SHRI; National Institute of Open Schooling; IGNOU; Delhi Board|DBSE;\n        Directorate of Education|DoE; District Institute of Education and Training|DIET; Council of Architecture; Pharmacy Council of India|PCI; Dental Council of India|DCI; Indian Nursing Council|INC;\n        ICAI|Institute of Chartered Accountants of India; ICSI; ICMAI|CMA; Rehabilitation Council of India|RCI; Veterinary Council of India|VCI; National Council for Teacher Education",
      "rare": "NCERT's PAB|PAB; NIEPA; NCPCR; CBSE Centre of Excellence; Central Board of Secondary Education Delhi; Maharashtra HSC Board|Pune Board|Mumbai Board; Goa Board|GBSHSE; Manipur Board|BSEM; Meghalaya Board|MBOSE;\n        Mizoram Board|MBSE; Nagaland Board|NBSE; Tripura Board|TBSE; Sikkim Board; Arunachal Board; J&K Board|JKBOSE; Himachal Pradesh Board|HPBOSE; Uttarakhand Board|UBSE; Chhattisgarh Board|CGBSE;\n        Cambridge Primary|Cambridge Lower Secondary; Montessori; Waldorf; CISCE Council; Rashtriya Madhyamik Shiksha Abhiyan|RMSA; Rashtriya Uchchatar Shiksha Abhiyan|RUSA; NIRF|National Institutional Ranking Framework;\n        DigiLocker Academic Bank of Credits|ABC|Academic Bank of Credits; NAD|National Academic Depository; NETF; NCVET|National Council for Vocational Education and Training; NSDC|National Skill Development Corporation; Skill India",
      "deep": "NABET; NCERT Regional Institutes|RIE; Central Institute of Indian Languages|CIIL; CIET|Central Institute of Educational Technology; CBSE Sahodaya; CBSE Regional Office; Indian Certificate of Secondary Education",
      "legendary": "PARAKH; Sahodaya Schools Complex"
    },
    "facts": {
      "PARAKH": "A national body set up under NEP 2020 to set assessment standards, replacing the idea of a single exam for all boards.",
      "Sahodaya Schools Complex": "A CBSE cluster of nearby schools that share resources and run joint events and common exams."
    }
  },
  {
    "id": "school-number-type",
    "category": "school",
    "prompt": "Name a type of number",
    "qualifier": "Number families and special numbers from school and olympiad maths (not individual numbers like 7)",
    "answers": "\n      Natural number|natural numbers|whole number|whole numbers|counting number|counting numbers@Natural number; Integer|integers; Rational number|rational numbers; Irrational number|irrational numbers;\n      Real number|real numbers; Imaginary number|imaginary numbers; Complex number|complex numbers; Prime number|prime|primes|prime numbers; Composite number|composite|composite numbers;\n      Even number|odd number|even|odd|even numbers|odd numbers|even and odd numbers@Parity (mathematics); Perfect number|perfect numbers; Square number|square numbers|perfect square|perfect squares;\n      Cube number|cube numbers|perfect cube|perfect cubes@Cube (algebra); Triangular number|triangular numbers; Fibonacci number|fibonacci numbers|Fibonacci sequence@Fibonacci sequence;\n      Palindromic number|palindrome number|palindrome numbers; Positive number|negative number|positive numbers|negative numbers|positive|negative@Sign (mathematics); Decimal|decimal number|decimals@Decimal;\n      Fraction|fractions|proper fraction|improper fraction|mixed fraction|mixed number@Fraction; Cardinal number|cardinal numbers@Cardinal numeral; Ordinal number|ordinal numbers@Ordinal numeral;\n      Roman numerals|Roman numeral|Roman numbers|roman number@Roman numerals; Binary number|binary|binary numbers|base 2@Binary number; Octal|octal number|base 8@Octal; Hexadecimal|hex|hexadecimal number|base 16@Hexadecimal;\n      Twin prime|twin primes@Twin prime; Mersenne prime|Mersenne primes; Amicable numbers|amicable number|amicable pair; Narcissistic number|Armstrong number|Armstrong numbers|narcissistic numbers;\n      Coprime integers|co-prime numbers|coprime numbers|co-primes|coprime|relatively prime; Transcendental number|transcendental numbers; Algebraic number|algebraic numbers; Kaprekar number|Kaprekar numbers;\n      Harshad number|Niven number|harshad numbers; Happy number|happy numbers; Automorphic number|automorphic numbers; Abundant number|abundant numbers; Deficient number|deficient numbers;\n      Pentagonal number|pentagonal numbers; Catalan number|catalan numbers; Googol; Googolplex; Lucky number|lucky numbers@Lucky number; Ramanujan number|taxicab number|1729|Hardy-Ramanujan number@1729 (number); Tetrahedral number|tetrahedral numbers; Hexagonal number|hexagonal numbers;\n      Highly composite number|highly composite numbers; Smith number|Smith numbers; Sophie Germain prime|Sophie Germain primes; Fermat number|Fermat numbers; Carmichael number|Carmichael numbers; Pythagorean triple|Pythagorean triples|Pythagorean triplet@Pythagorean triple;\n      Perfect power|perfect powers; Repunit|repunits; Quaternion|quaternions; Surreal number|surreal numbers; Hyperreal number|hyperreal numbers; P-adic number|p-adic numbers; Dual number|dual numbers;",
    "tryhard": [
      "Smith number"
    ],
    "legendary": [
      "Ramanujan number",
      "Googolplex"
    ],
    "facts": {
      "Ramanujan number": "1729, the smallest number that is the sum of two cubes in two ways; Ramanujan spotted this instantly in a hospital visit from Hardy.",
      "Googolplex": "Ten raised to the power of a googol; it cannot be written out because there is not enough room in the universe."
    }
  },
  {
    "id": "school-math-symbol",
    "category": "school",
    "prompt": "Name a mathematical symbol or sign",
    "qualifier": "Symbols used in school and early college maths and science, including Greek letters (type the name)",
    "groups": {
      "textbook": "Plus|addition|plus sign; Minus|subtraction|minus sign; Multiplication|times|multiplication sign|cross; Division|divided by|division sign; Equals|equal to|equal sign|equals sign; Percent|percentage|per cent; Pi;\n        Square root|root|radical; Infinity; Less than; Greater than; Degree|degree sign|degree symbol",
      "honours": "Not equal to|not equal|not equals|unequal; Less than or equal to|less than or equal; Greater than or equal to|greater than or equal; Approximately equal|approximately equal to|almost equal|approx; Therefore|therefore sign;\n        Because|since sign; Summation|sigma notation|sum; Integral|integration sign|integration; Delta|triangle; Theta; Alpha; Beta; Gamma; Lambda; Mu|micro; Phi; Omega; Epsilon; Sigma; Rho; Tau; Parallel|parallel lines;\n        Perpendicular|perpendicular sign; Angle|angle sign; Congruent|congruent to|congruence sign; Similar|similar to|similarity sign|tilde; Proportional to|proportional|varies as|directly proportional; Factorial|exclamation mark;\n        Brackets|parentheses|round brackets|parenthesis; Square brackets; Curly brackets|braces|curly braces; Modulus|absolute value|mod|absolute value bars; Ratio|colon; Decimal point|decimal|full stop; Subset; Union; Intersection;\n        Element of|belongs to|member of; Empty set|null set|phi set; Universal set; Implies|implication; If and only if|iff|double implication; Exists|there exists|existential; For all|universal quantifier;\n        Prime|prime sign|dash; Natural logarithm|ln; Logarithm|log; Euler's number|e; Imaginary unit|iota|i; Plus-minus|plus or minus|plus minus|plus-or-minus; Dot|dot product|multiplication dot; Vector arrow|arrow|vector;\n        Partial derivative|partial|del; Nabla|del operator|gradient; Limit|lim; Aleph|aleph null|aleph naught; Fraction bar|vinculum|division bar|fraction line; Colon|ratio sign; Superscript|power|exponent|index; Subscript;\n        Natural numbers|N; Integers|Z; Rational numbers|Q; Real numbers|R; Complex numbers|C",
      "rare": "Cube root; Nth root; Product|pi notation|product notation; Contour integral|closed integral; Double integral; Triple integral; Differential|d; Derivative|dy by dx|dy/dx; Prime derivative|f dash|f prime;\n        Tilde; Hat|cap|caret; Bar|overline|vinculum bar; Dagger; Asterisk|star|multiplication star; Hash|number sign|pound sign|sharp; Ampersand; At sign; Pilcrow; Section sign; Interrobang; Bullet; Ellipsis|three dots|dots;\n        Varies inversely|inversely proportional; Much less than; Much greater than; Equivalent to|identically equal|identity; Corresponds to; Defined as|colon equals|assignment; Is isomorphic to|isomorphic|isomorphism sign;\n        Direct sum; Tensor product; Cross product|vector product; Dot product|scalar product; Cardinality|cardinal; Power set; Complement|set complement|A prime; Set difference; Symmetric difference;\n        Not|negation|logical not; And|conjunction|logical and; Or|disjunction|logical or; XOR|exclusive or; NAND; NOR; Tautology|top; Contradiction|bottom|falsum; Turnstile|proves; Entails|models",
      "deep": "Vinculum; Solidus|slash|forward slash|oblique; Radix point; Sexagesimal sign; Mark of omission|omission; Tally mark|tally|tally marks; Digamma; Koppa; Sampi; Stigma; Coptic; Wp|Weierstrass p; Hbar|h-bar|reduced Planck constant|h bar; Planck constant|h; Boltzmann constant|k; Speed of light|c",
      "legendary": "Obelus; Lemniscate"
    },
    "facts": {
      "Obelus": "The proper name of the division sign, a line with a dot above and below.",
      "Lemniscate": "The sideways figure eight used as the infinity sign; it was introduced by the mathematician John Wallis in 1655."
    }
  },
  {
    "id": "school-degree-course",
    "category": "school",
    "prompt": "Name a degree or course you can study after Class 12",
    "qualifier": "Undergraduate and diploma courses in India, such as B.Tech, MBBS or BCom (type the full name or short form)",
    "groups": {
      "textbook": "B.Tech|BTech|BE|B.E.|Bachelor of Technology|Bachelor of Engineering|engineering; MBBS|medicine; BCom|B.Com|Bachelor of Commerce; BSc|B.Sc|Bachelor of Science; BA|B.A.|Bachelor of Arts; BBA|Bachelor of Business Administration;\n        BCA|Bachelor of Computer Applications; LLB|law|BA LLB|Bachelor of Laws; B.Arch|BArch|architecture|Bachelor of Architecture; BDS|Bachelor of Dental Surgery|dentistry; B.Pharm|BPharm|Bachelor of Pharmacy|pharmacy",
      "honours": "BAMS|Ayurveda; BHMS|Homeopathy; BUMS; BVSc|BVSc & AH|veterinary science; B.Sc Nursing|BSc Nursing|nursing; BPT|physiotherapy|Bachelor of Physiotherapy; BFA|Bachelor of Fine Arts|fine arts; B.Des|BDes|design|Bachelor of Design;\n        BHM|hotel management|Bachelor of Hotel Management; BEd|B.Ed|Bachelor of Education; BJMC|BA Journalism|journalism|mass communication; BMS|Bachelor of Management Studies; BBM; BFM; BMM; BSW|social work;\n        CA|chartered accountancy|chartered accountant; CS|company secretary; CMA|cost accountant; CFA; ACCA; B.Sc Agriculture|BSc Agriculture|agriculture; B.Sc Physics|physics; B.Sc Chemistry|chemistry; B.Sc Maths|B.Sc Mathematics|mathematics;\n        B.Sc Biotechnology|biotechnology|BSc Biotech; B.Sc Computer Science|BSc CS|computer science; B.Sc Statistics|statistics; B.Sc Economics|economics; BA Economics; BA English|English literature; BA History|history; BA Political Science|political science;\n        BA Psychology|BSc Psychology|psychology; BA Sociology|sociology; BA Geography; B.Sc Forensic Science|forensic science; B.Sc Data Science|data science; B.Tech Computer Science|CSE|computer science engineering; B.Tech AI|AI and ML|artificial intelligence;\n        B.Tech Mechanical|mechanical engineering; B.Tech Civil|civil engineering; B.Tech Electrical|electrical engineering; B.Tech Electronics|ECE|electronics and communication; Integrated MBA|IPM; Integrated BTech MTech; Dual degree; BBA LLB; BPlan; BHMCT;\n        Diploma|diploma in engineering|polytechnic; ITI; Pilot training|commercial pilot licence|CPL; NDA|National Defence Academy; Merchant Navy|BSc Nautical Science; Animation|animation course|multimedia; Aviation course|aviation; Event management; Fashion design|NIFT; Interior design",
      "rare": "BOT|Bachelor of Occupational Therapy|occupational therapy; B.Sc MLT|medical lab technology|MLT; BASLP|speech and hearing|audiology; B.Optom|optometry; BPA|performing arts|Bachelor of Performing Arts; B.Mus|music|BMus; B.Voc|vocational degree; B.Lib|library science|BLISc;\n        BTTM|tourism|Travel and tourism; B.Sc Hospitality; B.Sc Environmental Science|environmental science; B.Sc Geology|geology; B.Sc Zoology|zoology; B.Sc Botany|botany; B.Sc Microbiology|microbiology; B.Sc Electronics|electronics;\n        B.Sc Home Science|home science|BSc Home Science; B.Sc Fashion; Bachelor of Planning|urban planning|town planning; B.Sc Aviation; B.Sc Forestry|forestry; B.Tech Aerospace|aerospace engineering; B.Tech Chemical|chemical engineering;\n        B.Tech Biotechnology; B.Tech Biomedical|biomedical engineering; B.Tech Marine|marine engineering; B.Tech Agricultural|agricultural engineering; B.Tech Mining|mining engineering; B.Tech Textile|textile engineering; B.Tech Robotics|robotics;\n        Liberal arts|liberal arts degree; Ashoka|Young India Fellowship|YIF; Foundation course; Gap year|gap year programme; Distance learning|IGNOU degree|open university; Certificate course|certificate; MOOC|online courses|NPTEL course",
      "deep": "B.Sc Cognitive Science|cognitive science; B.Sc Neuroscience; B.Sc Astronomy|astronomy; B.Sc Geoinformatics|GIS; B.Sc Mathematics and Computing; B.Sc Oceanography; B.Sc Seri Culture|Sericulture|sericulture; B.Sc Fisheries|fisheries science;\n        B.Sc Dairy Technology|dairy technology; B.Tech Ceramic; B.Tech Metallurgy|metallurgical engineering; B.Tech Leather Technology|leather technology; B.Tech Printing|printing technology; B.Tech Naval Architecture|naval architecture;\n        B.Tech Nanotechnology|nanotechnology; B.Sc Archaeology|archaeology; B.Sc Anthropology|anthropology; B.Sc Gemmology|gemology|gemmology",
      "legendary": "Sericulture; Naval architecture"
    },
    "facts": {
      "Sericulture": "The science of rearing silkworms for silk; India is the second-largest silk producer and Karnataka is a leading state.",
      "Naval architecture": "The engineering of ships and boats; Indian students study it at IIT Madras and IIT Kharagpur."
    }
  },
  {
    "id": "school-office-feature",
    "category": "school",
    "prompt": "Name a feature or tool in MS Word, Excel or PowerPoint",
    "qualifier": "Menu items, buttons, formulas and tools from computer class",
    "groups": {
      "textbook": "Bold|bold button; Italic|italics; Underline; Font size|font; Copy; Paste; Cut; Undo; Redo; Save; Save as; Print; Find and replace|find|replace; Spell check|spelling and grammar|spelling check;\n        Table|insert table; Bullets|bullet points|bulleted list; Numbering|numbered list; Slide; Formula; Cell",
      "honours": "Page break; Header; Footer; Page number|page numbers; Margins|margin; Orientation|portrait|landscape; Mail merge; Word count; Track changes; Comments|comment|new comment; Hyperlink|link; Insert picture|picture|image;\n        Shapes|shape; SmartArt|smart art; Chart|graph; WordArt|word art; Text box|textbox; Drop cap; Format painter|painter; Columns|column; Line spacing; Align left|alignment|left align; Align right|right align; Center|centre|centre align|align center;\n        Justify|justified; Indent|increase indent; Zoom; Ruler; Styles|style|heading styles; Row|rows; Sheet|worksheet|spreadsheet tab; Function|functions; SUM|sum function|autosum|AutoSum; AVERAGE|average function; MAX; MIN; COUNT;\n        IF|if function|IF statement; VLOOKUP|v lookup|lookup; Autofill|fill handle|auto fill|drag to fill; Sort|sort ascending|sort descending; Filter|autofilter|auto filter; Pivot table|PivotTable; Conditional formatting;\n        Merge and centre|merge and center|merge cells|merge; Freeze panes|freeze row; Slide show|slideshow; Transition|transitions; Animation|animations; Slide master; Layout|slide layout; Theme|themes; Presenter view;\n        Speaker notes|notes; Slide sorter|slide sorter view; Design ideas|designer; New slide; Format cells; Wrap text; Borders|border; Shading|fill color|cell colour|fill colour; Highlight|text highlight color|highlighter; Font color|font colour;\n        Page layout; Print preview; Watermark; Page border|page borders; Table of contents|TOC; Footnote|footnotes; Endnote; Citation|references|citations; Bibliography; Thesaurus; Translate; Read aloud; Dictate; Editor; Home tab|Home;\n        Insert tab|Insert; View tab|View; Review tab|Review; References tab; Design tab|Design; Layout tab; Ribbon; Quick Access Toolbar|quick access; Status bar; Scroll bar; Title bar; Name box; Formula bar; Active cell",
      "rare": "Subscript; Superscript; Strikethrough; Change case|capitalize|capitalise|uppercase|lowercase; Clear formatting; Paragraph spacing; Section break; Text wrapping|wrap text around picture; Crop|crop picture; Picture styles; Remove background;\n        Screenshot|screen clipping; Equation|equations; Symbol|special character; Date and time; Object|insert object; Bookmark; Cross-reference; Compare documents|compare; Restrict editing; Protect document|password protect;\n        Macro|macros|record macro; Developer tab; Navigation pane; Split window|split; Arrange all; Side by side; Outline view|outline; Draft view; Web layout; Read mode; Focus mode; Immersive reader; Document map;\n        COUNTIF|countif; SUMIF|sumif; CONCATENATE|concat; LEFT|RIGHT|MID; TODAY|NOW; ROUND; ABS; SQRT; PRODUCT; POWER; MOD; RANK; LARGE|SMALL; INDEX|MATCH; HLOOKUP; XLOOKUP; NOW function; Data validation; What-if analysis|goal seek; Scenario manager;\n        Remove duplicates; Text to columns; Named range|name manager; Absolute reference|relative reference|cell reference; Sparklines|sparkline; Slicer; Timeline; Subtotal; Group|ungroup; Hide|unhide; Protect sheet;\n        Custom animation|animation pane; Morph; Zoom link|summary zoom; Hyperlink action|action button; Rehearse timings|rehearse; Record slideshow; Hide slide; Section|sections; Handout master; Notes master; Photo album; Screen recording",
      "deep": "Compatibility mode; AutoRecover|autosave; Version history; Track Changes balloons; Building blocks|quick parts; Content control; Field codes|fields; Index entry; Table of figures; Caption; Mailings tab; Envelopes; Labels;\n        Solver; Analysis ToolPak|data analysis; Power Query; Power Pivot; Get Data; Array formula|CSE formula; Dynamic array|spill; LET; LAMBDA; Watch window; Evaluate formula; Trace precedents; Trace dependents; Circular reference",
      "legendary": "Document inspector; Flash fill"
    },
    "facts": {
      "Document inspector": "A Word tool that finds hidden personal data and comments in a file before you share it.",
      "Flash fill": "An Excel feature that spots a pattern in your typing, like splitting first and last names, and fills the rest for you."
    }
  },
  {
    "id": "school-assessment-type",
    "category": "school",
    "prompt": "Name a type of test, exam or assessment at school",
    "qualifier": "Ways teachers test and grade students, from daily quizzes to board exams",
    "groups": {
      "textbook": "Unit test|unit tests; Half-yearly exam|half yearly|half-yearly|half yearly exam|midterm|mid-term|mid term exam; Annual exam|final exam|annual exams|finals|final; Pop quiz|surprise test|surprise quiz; Practical exam|practicals|practical|lab exam;\n        Viva|viva voce|viva exam; Oral test|oral exam|oral|oral examination; Project|project work; Assignment; Dictation; Spelling test|spelling bee; Mock test|mock exam|mocks|mock",
      "honours": "Pre-board|pre board|pre-board exam|prelims|prelim|preliminary exam; Open book test|open book exam|open-book exam; MCQ test|multiple choice test|objective test|multiple choice; Essay|essay writing|essay test; Quiz; Presentation; Slip test;\n        Class test|classroom test; Weekly test; Monthly test|monthly exam; Quarterly exam|quarterly|term exam|term test|term 1|term 2; Entrance test|entrance exam|admission test; Aptitude test; Reading test|reading assessment;\n        Recitation|poem recitation; Show and tell; Group discussion|GD; Debate; Lab record|record book; Portfolio; Worksheet|worksheets; Flash test|flash quiz; Mental maths|oral maths|mental math|mental arithmetic;\n        Tables test|multiplication tables test|tables|times tables|table test; Listening test|listening assessment|listening; Speaking test|spoken English test|speaking assessment|speaking; Typing test; Online test|online exam|online quiz;\n        Compartment exam|supplementary exam|supply exam|supplementary|compartment|re-exam|reexam; Retest|re-test|reassessment; Board exams|board exam|boards; Final practicals|board practicals; Peer assessment|peer review; Self-assessment|self assessment;\n        Diagnostic test|diagnostic assessment; Baseline test|baseline assessment; Formative assessment|formative; Summative assessment|summative; Continuous assessment|CCE|continuous and comprehensive evaluation|internal assessment|internals;\n        Internal exam|internal test; External exam|external; Olympiad|school olympiad; Scholarship test|scholarship exam; Sports test|fitness test|physical fitness test|PFT; Beep test|bleep test|yo-yo test|Yo-Yo test;\n        Art exam|drawing exam|drawing test; Music exam|singing test; Trinity exam|Trinity grade exam|grade exam; Coding test|programming test|coding assessment; Lab test|science practical; Map work|map test|map pointing; Case study|case-based assessment",
      "rare": "Take-home test|take home exam|take-home exam; Dictation test; Recap test|revision test|revision exam; Cycle test|cycle tests|cycle exam; Periodic test|periodic assessment|PT|PA|periodic tests; Pen and paper test|written test|written exam;\n        Group project|group assignment|group work; Seminar|seminar presentation; Field trip report|excursion report; Science fair|science exhibition|exhibition; Model making|working model; Chart making|chart work; Poster making|poster; Scrapbook|scrap book;\n        Reading comprehension|comprehension test|comprehension; Grammar test|grammar quiz; Vocabulary test|vocabulary quiz|word test; Story writing|creative writing; Letter writing|letter; Handwriting test|handwriting competition;\n        Spelling dictation|word dictation; Memory test|memorisation test|memory recitation|memory work; Role play|role-play assessment; Hands-on assessment|activity assessment; Experiment write-up|experiment record; Concept map|mind map; Rubric assessment|rubric;\n        True or false test|true false test; Matching test; Sentence completion test",
      "deep": "Standardised test|standardized test; Criterion-referenced test; Norm-referenced test; Adaptive test|adaptive assessment; Dynamic assessment; Authentic assessment; Performance task|performance assessment; Bell ringer|warm-up quiz|warm up quiz;\n        Think-pair-share; KWL chart|KWL; Thumbs up check|thumbs up; Cold calling|cold call; Graphic organiser|graphic organizer; Learning log|journal|reflective journal; Observation checklist|observation|checklist; Anecdotal record|anecdotal records",
      "legendary": "Cloze test; Exit ticket"
    },
    "facts": {
      "Cloze test": "A reading test with words removed from a passage; the name comes from \"closure\", the mind's urge to complete patterns.",
      "Exit ticket": "A one-question check teachers collect as students leave, to see what they understood."
    }
  },
  {
    "id": "school-math-theorem",
    "category": "school",
    "prompt": "Name a theorem, formula or rule from school mathematics",
    "qualifier": "Named results from algebra, geometry, trigonometry, probability and calculus lessons",
    "groups": {
      "textbook": "Pythagoras theorem|Pythagorean theorem|Pythagoras' theorem|Pythagoras; Quadratic formula|quadratic equation formula|Sridharacharya formula|Shridharacharya formula|Sridhara formula; Basic proportionality theorem|BPT|Thales theorem|Thales' theorem;\n        Heron's formula|Hero's formula|Herons formula; Euclid's division lemma|division lemma|Euclid's division algorithm; Fundamental theorem of arithmetic|unique factorisation theorem|unique factorization; Binomial theorem|binomial expansion;\n        Remainder theorem; Factor theorem; Midpoint theorem|mid-point theorem|midpoint formula|mid point theorem",
      "honours": "Distance formula; Section formula; Angle sum property|angle sum property of a triangle|sum of angles of a triangle; Sine rule|law of sines|sine formula; Cosine rule|law of cosines|cosine formula; Area of a triangle|area formula;\n        Apollonius's theorem|Apollonius theorem; Ptolemy's theorem|Ptolemy theorem; Ceva's theorem|Ceva theorem; Menelaus's theorem|Menelaus theorem; Fermat's last theorem|FLT; Euler's formula|Euler formula; De Moivre's theorem|De Moivre theorem|De Moivre's formula;\n        Bayes' theorem|Bayes theorem|Bayes's theorem|Bayes rule; Central limit theorem; Fundamental theorem of calculus; Rolle's theorem|Rolle theorem; Mean value theorem|Lagrange's mean value theorem|LMVT; Pick's theorem; Distributive law|distributive property;\n        Laws of exponents|laws of indices|exponent rules|index laws|law of indices; Pigeonhole principle|pigeonhole; Euler's theorem; Fermat's little theorem|little Fermat; Wilson's theorem; Goldbach conjecture|Goldbach's conjecture;\n        Pascal's triangle|Pascal triangle; Brahmagupta's formula|Brahmagupta formula; BODMAS|PEMDAS|BEDMAS|order of operations; Associative property|associative law; Commutative property|commutative law; Identity property|identity law;\n        Chain rule; Product rule; Quotient rule; Power rule; L'Hôpital's rule|L'Hopital's rule|L'Hospital's rule|LHopital's rule; Integration by parts|ILATE|LIATE; Trigonometric identities|trigonometric identity|trig identities|sin squared plus cos squared;\n        Compound angle formulae|compound angle formulas|sin(A+B); Double angle formula|double angle formulae; Half angle formula; Sum of an AP|sum of AP|AP sum formula|sum of arithmetic progression; Sum of a GP|sum of GP|GP sum formula|sum of geometric progression;\n        nth term of AP|nth term formula; Combination formula|nCr|combinations; Permutation formula|nPr|permutations; Probability formula|classical probability|probability; Mean median mode|mean; Variance formula|variance|standard deviation formula|standard deviation;\n        Slope formula|slope of a line|gradient formula|gradient; Equation of a line|slope-intercept form|y = mx + c|point-slope form; Equation of a circle|circle equation; Area of a circle|area of circle|pi r squared|πr²; Circumference formula|circumference|2 pi r;\n        Volume of a sphere|volume of sphere|4/3 pi r cubed; Volume of a cone|volume of cone; Volume of a cylinder|volume of cylinder; Surface area of a cube|surface area of cube; Euler's polyhedron formula|Euler's formula for polyhedra|V - E + F = 2|V-E+F=2",
      "rare": "Lami's theorem; Stewart's theorem; Brahmagupta's theorem; Varignon's theorem; Napoleon's theorem; Morley's theorem; Viviani's theorem; Thales' circle theorem|angle in a semicircle|angle in a semi-circle; Alternate segment theorem|alternate segment;\n        Tangent-secant theorem|tangent secant theorem|power of a point; Intersecting chords theorem|intersecting chord theorem; Angle bisector theorem; Steiner–Lehmus theorem|Steiner-Lehmus theorem; Nine-point circle|nine point circle; Euler line;\n        Pappus's theorem|Pappus theorem; Desargues's theorem|Desargues theorem; Brianchon's theorem; Pascal's theorem; Cayley–Hamilton theorem|Cayley-Hamilton theorem|Cayley Hamilton theorem; Cramer's rule|Cramers rule; Gauss elimination|Gaussian elimination|Gauss-Jordan method;\n        Descartes' rule of signs|Descartes rule of signs; Vieta's formulas|Vieta's formulae|Vieta's formula|Viete's formulas|sum and product of roots; Rational root theorem|rational zero theorem; Intermediate value theorem|IVT;\n        Squeeze theorem|sandwich theorem|sandwich rule; Taylor series|Taylor's theorem|Taylor expansion; Maclaurin series|Maclaurin expansion|Maclaurin's theorem; Fourier series; Green's theorem; Stokes' theorem|Stokes theorem; Gauss's divergence theorem|divergence theorem;\n        Law of large numbers; Chebyshev's inequality|Chebyshev inequality|Chebychev's inequality; AM-GM inequality|AM GM inequality|AM-GM|AM GM|arithmetic mean geometric mean inequality|AM ≥ GM; Cauchy–Schwarz inequality|Cauchy-Schwarz inequality|Cauchy Schwarz inequality|Cauchy-Schwarz;\n        Triangle inequality|triangle inequality theorem; Jensen's inequality; Holder's inequality|Hölder's inequality; Minkowski inequality; Bernoulli's inequality|Bernoulli inequality; Pythagorean triples|Pythagorean triplets|Pythagorean triple|Pythagorean triplet",
      "deep": "Ramsey theory|Ramsey's theorem; Four colour theorem|four color theorem|4 colour theorem; Poincaré conjecture|Poincare conjecture; Riemann hypothesis; Collatz conjecture|3n+1 problem|3n + 1; Twin prime conjecture; Fermat's two-square theorem|sum of two squares theorem;\n        Lagrange's four-square theorem|four square theorem|Lagrange's four square theorem; Chinese remainder theorem|CRT; Fundamental theorem of algebra; Brouwer fixed-point theorem|Brouwer fixed point theorem; Banach fixed-point theorem|Banach fixed point theorem;\n        Gödel's incompleteness theorems|Godel's incompleteness theorems|incompleteness theorem; Noether's theorem; Banach–Tarski paradox|Banach-Tarski paradox|Banach Tarski paradox; Monty Hall problem|Monty Hall",
      "legendary": "Hairy ball theorem; Ham sandwich theorem"
    },
    "facts": {
      "Hairy ball theorem": "You cannot comb the hair on a ball flat without a cowlick, so at least one point on Earth always has zero horizontal wind.",
      "Ham sandwich theorem": "Any three solid objects, like bread, ham and cheese, can be cut exactly in half by a single straight slice."
    }
  }
];
