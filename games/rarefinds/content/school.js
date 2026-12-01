module.exports = [
  {
    id: 'school-subject',
    category: 'school',
    prompt: 'Name a subject taught at school',
    qualifier: 'Subjects in Indian or international school curricula',
    groups: {
      textbook: 'Mathematics|maths|math; English; Science; Physics; Chemistry; Biology; History; Geography; Social studies|social science|SST; Social; Computers',
      honours: `Computer science|CS|computing|computers; Economics; Hindi; Kannada; French; Art|fine art|arts; Music;
        Physical education|PE|PT|sports|games; Business studies|business; Commerce; Accountancy|accounting|accounts; Psychology; Sociology;
        Political science|civics|politics; Environmental studies|EVS; Sanskrit; Spanish; German; Drama|theatre|theater; General science|physical science|life science|natural science; Computer applications; Informatics practices|IP|informatics; Craft|art and craft|craft work|drawing|painting; Work education|SUPW|socially useful productive work; Handwriting|cursive|writing; Phonics|spelling|reading; Grammar|English grammar; Rhymes|rhymes and stories; Second language|third language|regional language; Engineering graphics|technical drawing; Applied mathematics|applied maths|basic maths|standard maths; Health education|health and hygiene|health and physical education; Vocal music|singing|instrumental music; Botany; Zoology; Environmental science|environmental education|nature study; Digital literacy|computer literacy; Artificial intelligence|AI; Data science; Legal studies; Moral education|ethics; Marathi; Bengali; Gujarati; Punjabi; Odia; Arabic; Russian; Korean; Italian; Portuguese; Biotechnology; Geology; Mental maths|mental math|reasoning|aptitude; Vedic maths|abacus; Current affairs`,
      rare: `Global perspectives; Information technology|IT|ICT; Statistics; Literature|English literature;
        Moral science|value education|values; General knowledge|GK; Design and technology|DT|design; Media studies; Philosophy;
        Tamil; Telugu; Malayalam; Urdu; Japanese; Mandarin|Chinese; Robotics; Coding|programming; Home science|home economics;
        Environmental management; Life skills; Yoga; Dance; Library; Personal, social and health education|PSHE; Hobby class|activity class; Reading hour|library period|library class; Counselling|career guidance; Elective|optional subject; Foreign language|world languages; Applied science|applied sciences; Creative writing|writing skills; Spoken English|communication skills|conversation; Mechanics; Typing|typewriting|shorthand; Fashion studies|fashion design; Hospitality; Character education|life orientation|values and ethics; Gardening`,
      deep: `Latin; Classics; Law; Astronomy; Marine science; Travel and tourism; Thinking skills; Entrepreneurship; Agriculture;
        Food and nutrition; Anthropology; Archaeology; Electronics; Textiles; Woodwork; Pottery|ceramics;
        Sign language; Debate; Journalism; Greek; Hebrew; Pali|Prakrit; Persian|Farsi; Sinhala; Swedish; Dutch; Taxation; Biochemistry; Genetics; Forensic science|forensics; Astrophysics; Geopolitics; Navigation|seamanship; Carpentry|metalwork|metal work; Cookery|cooking; Sewing|tailoring|needlework|embroidery; Calligraphy`,
      legendary: 'Further mathematics|further maths',
    },
  },
  {
    id: 'school-bag',
    category: 'school',
    prompt: 'Name something you might find in a school bag',
    qualifier: 'Things students actually carry to school',
    groups: {
      textbook: 'Pen; Pencil; Eraser|rubber; Ruler|scale; Notebook|exercise book|copy; Sharpener|pencil sharpener; Water bottle|bottle; Lunch box|tiffin|tiffin box|lunch; Textbook|book|books',
      honours: `Highlighter; Calculator; Geometry box|compass box|maths set; Compass; Protractor; Glue stick|glue; Scissors; Sketch pens|felt-tip pens|felt tips|markers;
        Crayons; Colour pencils|colored pencils|coloured pencils; Stapler; Sticky notes|post-it notes|post-its; Correction tape|whitener|correction fluid|Tipp-Ex|white-out;
        Pencil case|pencil pouch|pouch|pencil box; School diary|diary|planner|almanac; File|folder; Laptop; Tablet|iPad; ID card|identity card; Earphones|headphones|earbuds;
        Tissues|napkin|handkerchief; Hand sanitiser|hand sanitizer|sanitiser|sanitizer; Snacks|snack; Phone|mobile phone|cell phone; Water flask|steel bottle|sipper|thermos; Lunch bag|tiffin bag; Snack box|tiffin carrier|dabba; Fruit|apple|banana|fruits; Atlas|map book; Workbook|workbooks|worksheets; Homework|assignment; Drawing book|sketch book|sketchbook|drawing copy|art book; Fevicol|gum; Cello tape|cellotape; Marker|markers|sketch pen; Rough notebook|rough copy|rough book; Practical file|record book|lab manual|journal; Dictionary|pocket dictionary; Fee receipt|fee card; Money|pocket money|cash|rupees; Water|drinking water; Poncho|rain cover; Jacket|sweater|cap|hat; Medicine|medicines|tablets; Face mask|mask; Comb; Mirror; Extra uniform|spare uniform|change of clothes|clothes; Novel|storybook|story book|comic|comics`,
      rare: `Set square; Divider|dividers; Mechanical pencil|pencil lead|leads; Pen refill|refill|refills; Graph paper; Flashcards|index cards|cue cards;
        Paper clips; Binder clips; Fountain pen; Ink cartridge|ink; Umbrella; Raincoat; Sports kit|PE kit|sports shoes; Sunscreen; Lip balm|chapstick;
        Bus pass; Wallet; Keys; Charger|power bank; Pen drive|USB drive|flash drive; Tape|sellotape|cellotape|scotch tape; Stickers; Hairbrush|comb;
        Library book; Lab coat; Swimming costume|swimsuit|goggles; Musical instrument|recorder|flute; Deodorant; Cards|playing cards|board game; Cricket ball|cricket bat|football|shuttlecock|badminton racquet|ball; Skipping rope|skipping; Swimming towel|towel|swim cap; Costume|dance costume|fancy dress; Project|project file|chart paper|craft material|art material; Paint|watercolours|watercolors|paint brush|paint box|brush|palette; Clay|plasticine|play dough|modelling clay; Magnet|magnifying glass; Plastic cover|book covers|brown paper|brown paper cover; Name labels|labels|name slips|name stickers; Bookmark|bookmarks; Circular|circulars|notice|permission letter; Keychain|key ring|keyring; Perfume|body spray; Notepad|memo pad|jotter; Pen stand|pen holder; Chalk|whiteboard marker; Torch|flashlight; Speaker|bluetooth speaker; Watch|wrist watch|smartwatch; Gloves|muffler|scarf; Science kit|lab kit|tinkering kit`,
      deep: `Stencil; Rubber bands; Hair ties|scrunchie|hair clips; Inhaler; Reading glasses|glasses|spectacles; Locker key; Library card; Origami paper;
        Chess set; Rubik's cube; Coins|change; Mouth freshener|mints|chewing gum; Report card; Permission slip; Spare socks; Bandage|band-aid|plaster; Slate|slate and chalk; Abacus; Carrom coins|striker|carrom; Marbles|goli|kancha|gilli; Trading cards|pokemon cards|Beyblade|sticker album|panini album|sticker book; Fidget spinner|fidget toy|stress ball; Yo-yo|spinning top|bambaram; Tamarind|imli|candy|toffee|chocolate; Steel tiffin|insulated bag; Ear plugs|earplugs; Lab apron|apron|white coat; Binoculars; Drawing board; Drafter|mini drafter|T-square; Clipboard|exam pad|exam board; Pencil cap|pen cap|pencil extender; Spoon|fork|cutlery|napkin|plate; Chappals|extra shoes|shoe polish|shoe brush`,
      legendary: 'French curve',
    },
    facts: { 'French curve': 'A curved drawing template used to trace smooth curves in technical drawing.' },
  },
];
