module.exports = [
  {
    id: 'food-pasta',
    category: 'food',
    prompt: 'Name a type of pasta',
    qualifier: 'Pasta shapes or styles, by their usual name',
    strip: ['pasta'],
    missingTier: 'honours',
    answers: `
      Spaghetti|spaghettoni; Penne|penne rigate|penne lisce|Mostaccioli; Fusilli|rotini@Fusilli; Farfalle|bow tie|bowtie|bow-tie pasta; Macaroni|elbow macaroni|elbows|maccheroni; Lasagna|lasagna sheets|lasagne sheets|lasagne; Ravioli|raviolo; Tortellini|tortellino;
      Linguine; Fettuccine|fettucine|fettuccini; Rigatoni; Tagliatelle; Pappardelle; Orzo|risoni; Conchiglie|shells|pasta shells;
      Gnocchi|potato gnocchi; Cannelloni; Manicotti; Ziti; Bucatini|perciatelli; Vermicelli|semiya|shavige|seviyan|sevai|Fideo|fideos; Capellini|cappellini|angel hair|angel hair pasta;
      Orecchiette; Cavatappi; Ditalini; Tortelloni; Agnolotti; Cappelletti; Paccheri; Strozzapreti; Trofie; Gemelli@Gemelli (pasta);
      Radiatori; Campanelle; Casarecce; Cavatelli; Garganelli; Anelli; Stelline; Acini di pepe; Fregola|fregula;
      Malloreddus|gnocchetti sardi|sardinian gnocchi; Pici; Bigoli; Tagliolini; Mafalde|mafaldine|reginette@Mafaldine; Lumache; Calamarata; Tubetti;
      Ruote|wagon wheels|rotelle; Pastina; Corzetti; Busiate; Scialatielli; Sedanini; Spätzle|spaetzle|spatzle; Pizzoccheri; Culurgiones|culurzones; Maltagliati; Passatelli; Trenette; Tonnarelli; Lorighittas;
        Mezzelune; Tortelli; Pansotti; Cappellacci|cappellacci di zucca; Capunti; Lagane; Fusilli bucati; Fettuccelle; Chitarra|spaghetti alla chitarra@Spaghetti alla chitarra; Tripoline`,
    legendary: ['Corzetti'],
    facts: { Corzetti: 'Flat Ligurian pasta coins, traditionally pressed with a carved wooden stamp.' },
  },
  {
    id: 'food-cheese',
    category: 'food',
    prompt: 'Name a type of cheese',
    qualifier: 'Named cheeses or cheese styles',
    strip: ['cheese'],
    missingTier: 'honours',
    answers: `
      Cheddar|mature cheddar|cheddar cheese@Cheddar cheese; Mozzarella|mozzarella di bufala|buffalo mozzarella|bocconcini; Parmesan|parmigiano|parmesan cheese|grana|Parmigiano Reggiano|Parmigiano-Reggiano@Parmigiano Reggiano; Brie|brie cheese;
      Camembert|camembert cheese; Gouda|Gouda cheese@Gouda cheese; Feta|feta cheese; Emmental|Emmentaler|Swiss cheese|Swiss@Emmental cheese; Gruyère|Gruyere@Gruyère cheese;
      Roquefort; Gorgonzola; Stilton|Stilton cheese@Stilton cheese; Ricotta|ricotta cheese; Mascarpone; Halloumi|grilling cheese|haloumi|squeaky cheese; Paneer|panir|Indian cottage cheese|cottage cheese (Indian)@Paneer;
      Cottage cheese|cottage; Cream cheese|philadelphia|cream cheese spread; Monterey Jack; Colby|Colby cheese@Colby cheese; Provolone; Pecorino Romano|pecorino;
      Manchego; Edam|Edam cheese@Edam cheese; Havarti; Burrata; Taleggio|Taleggio cheese@Taleggio cheese; Fontina; Asiago|Asiago cheese@Asiago cheese;
      Comté|Comte@Comté cheese; Raclette; Reblochon; Munster|Muenster@Munster cheese; Limburger; Wensleydale|Wensleydale cheese@Wensleydale cheese;
      Red Leicester; Double Gloucester; Lancashire cheese|Lancashire; Cheshire cheese|Cheshire; Caerphilly|Caerphilly cheese@Caerphilly cheese;
      Jarlsberg|Jarlsberg cheese@Jarlsberg cheese; Leerdammer; Port Salut|Port-Salut; Boursin|Boursin cheese@Boursin cheese; Stinking Bishop|Stinking Bishop cheese@Stinking Bishop;
      Époisses|Epoisses|Époisses de Bourgogne@Époisses de Bourgogne; Pont-l'Évêque|Pont l'Eveque@Pont-l'Évêque cheese; Brillat-Savarin|Brillat-Savarin cheese@Brillat-Savarin cheese; Mimolette;
      Cantal|Cantal cheese@Cantal cheese; Beaufort|Beaufort cheese@Beaufort cheese; Queso fresco; Cotija|Cotija cheese@Cotija cheese; Oaxaca cheese|quesillo;
      Chhena|chhana|chenna; Bandel cheese|Bandel; Kalari|kalari cheese|kalari cheese|maish krej@Kalari (cheese); Graviera; Kefalotyri; Kasseri;
      Brunost|brown cheese|mysost|gjetost; Casu marzu|casu martzu; American cheese|processed cheese|cheese slices; Velveeta; Blue cheese|bleu cheese|blue vein cheese; Goat cheese|goat milk cheese|chèvre|chevre|goat's cheese|goats cheese;
      Tête de Moine|Tete de Moine; Gamonedo|Gamonedo cheese@Gamonedo cheese; Danish blue|Danablu; Cambozola; Appenzeller|Appenzeller cheese@Appenzeller cheese; Tilsit|Tilsiter|Tilsit cheese@Tilsit cheese; Sbrinz; Grana Padano; Scamorza|scamorza affumicata; Caciocavallo; Stracchino|crescenza; Quark@Quark (dairy product);
      Labneh|labaneh|labna; Akkawi cheese|Akkawi; Nabulsi cheese|Nabulsi; Bryndza; Oscypek; Pepper Jack|pepper jack cheese@Pepper jack; String cheese@String cheese; Brick cheese|Brick@Brick cheese; Neufchâtel|Neufchatel|Neufchâtel cheese@Neufchâtel cheese;
      Morbier|Morbier cheese@Morbier cheese; Maroilles|Maroilles cheese@Maroilles cheese; Livarot|Livarot cheese@Livarot cheese; Chaource|Chaource cheese@Chaource cheese; Fourme d'Ambert; Saint-Nectaire|St Nectaire@Saint-Nectaire cheese;
      Ossau-Iraty|Ossau Iraty; Cabrales|Cabrales cheese@Cabrales cheese; Idiazabal|Idiazabal cheese@Idiazábal cheese; Mahón|Mahon|Mahón cheese@Mahón cheese; Zamorano;
      Cashel Blue; Dubliner|Dubliner cheese@Dubliner cheese; Cornish Yarg|Yarg; Shropshire Blue; Lincolnshire Poacher|Lincolnshire Poacher cheese@Lincolnshire Poacher cheese; Derby cheese|Derby|Sage Derby@Derby cheese; Dunlop|Dunlop cheese@Dunlop cheese;
      Queso blanco; Queso Chihuahua|Chihuahua cheese|Menonita cheese@Chihuahua cheese; Panela|queso panela@Panela cheese; Requeijão|Requeijao; Dolcelatte|Dolce Latte; Ricotta salata; Pecorino Sardo; Montasio; Castelmagno@Castelmagno cheese; Robiola; Gorgonzola Dolce;
      Chhurpi|churpi|yak cheese|Himalayan cheese@Chhurpi; Kashkaval|Kashkaval cheese@Kashkaval; Sirene|Bulgarian white cheese|Sirene cheese@Sirene; Liptauer; Tvorog|tvarog;
      Vacherin Mont d'Or|Vacherin@Vacherin Mont d'Or; Cheese spread|cheese triangles|Laughing Cow@The Laughing Cow; Amul cheese; Cheese curds|curds@Cheese curd`,
    tryhard: ['Casu marzu'],
    legendary: ['Bandel cheese'],
    tiers: { 'Queso fresco': 'rare' },
    facts: {
      'Casu marzu': 'A Sardinian sheep cheese that is deliberately infested with live insect larvae.',
      'Bandel cheese': 'A smoked cheese from Bandel in West Bengal, first made by Portuguese settlers in the 1600s.',
    },
  },
  {
    id: 'food-fruit',
    category: 'food',
    prompt: 'Name a fruit',
    qualifier: 'Fruits as people eat them (tomato and avocado count; vegetables like cucumber do not)',
    missingTier: 'honours',
    answers: `
      Apple|seb|apples; Banana|kela|bananas|bale hannu|vazhapazham; Orange|santra|narangi|oranges|kittale@Orange (fruit); Mango|aam|mangoes|mangos|mavinahannu|maambazham; Grape|angoor|draksha|grapes|dhrakshi; Strawberry|strawberries; Pineapple|ananas|anarasa; Watermelon|tarbooz|kallangadi|kalingar|thervoozhi; Papaya|papita|parangi|pappali|payapa|pawpaw; Guava|amrud|peru|perala|sebe hannu|koyya; Pomegranate|dalimbe|dalim|mathalam|dadimba|anar;
      Cherry|cherries; Peach|aadu|peaches|nectarine; Pear|nashpati|pears; Plum|aloo bukhara|aloobukhara|plums; Apricot|khubani|jardalu|apricots; Kiwi|kiwifruit|kiwi fruit@Kiwifruit; Lemon|nimbu|nimbe|lemons|elumichai; Lime@Lime (fruit); Grapefruit; Coconut|nariyal|thengai|tenginakayi|kobbari|coconuts; Lychee|lychees|litchis|leechi|litchi|lichi;
      Jackfruit|kathal|halasu|chakka|panasa|phanas|panasapandu; Custard apple|sitaphal|sugar apple|sweetsop@Sugar apple; Sapodilla|chikoo|chiku|sapota; Jamun|java plum|black plum@Syzygium cumini;
      Dragon fruit|pitaya|pitahaya@Pitaya; Passion fruit|passionfruit@Passion fruit; Fig|figs|athi hannu|athipazham|anjeer@Common fig; Date|dates@Date palm; Blueberry;
      Raspberry; Blackberry; Cranberry; Gooseberry; Amla|Indian gooseberry@Phyllanthus emblica; Mulberry|shahtoot|toot|hipnerale|mulberries; Avocado|butter fruit|alligator pear|avocados; Tomato|tomatoes;
      Cantaloupe|rockmelon|Muskmelon|kharbuja; Honeydew|honeydew melon@Honeydew (melon); Tangerine; Mandarin|mandarin orange@Mandarin orange;
      Clementine; Kumquat; Persimmon|japani phal|kaki; Quince; Starfruit|carambola|star fruit@Carambola; Durian; Rambutan; Mangosteen|purple mangosteen@Purple mangosteen;
      Longan; Loquat; Olive; Elderberry|elder@Sambucus; Boysenberry; Lingonberry; Cloudberry; Blackcurrant|black currant;
      Redcurrant|red currant; Huckleberry; Açaí|acai|acai berry@Açaí palm; Goji berry|goji|wolfberry@Goji; Ackee; Breadfruit; Soursop|graviola;
      Cherimoya; Feijoa; Tamarind|imli; Bael|wood apple|bel@Aegle marmelos; Kokum@Garcinia indica; Jujube|ber|Indian jujube@Jujube;
      Phalsa|falsa@Grewia asiatica; Karonda|Carissa carandas@Carissa carandas; Bilimbi@Averrhoa bilimbi; Salak|snake fruit; Noni|Morinda citrifolia@Morinda citrifolia;
      Miracle fruit|miracle berry@Synsepalum dulcificum; Yuzu; Pomelo; Bergamot orange|bergamot; Citron; Plantain|raw banana|nendran|nendrapazham|raw plantain|cooking banana@Cooking banana;
      Blood orange; Ugli fruit|ugli@Ugli fruit; Langsat|lanzones@Lansium parasiticum; Santol@Sandoricum koetjape; Marula@Sclerocarya birrea; Baobab|monkey bread@Adansonia;
      Kiwano|horned melon|horned cucumber@Cucumis metuliferus; Cape gooseberry|physalis|golden berry|rasbhari@Physalis peruviana;
      Medlar|Mespilus germanica@Mespilus germanica; Damson; Greengage; Mirabelle|mirabelle plum@Mirabelle plum; Sloe|blackthorn@Prunus spinosa;
      Rose apple|jambu|wax apple@Syzygium jambos; Wood apple (elephant apple)|elephant apple|kaitha@Limonia acidissima; Sweet lime|mosambi|mausambi|musambi@Citrus limetta; Ice apple|tadgola|nungu@Borassus flabellifer; Water apple|jamrul|jamrool|chomphu@Syzygium aqueum; Star apple|kainito@Chrysophyllum cainito; Mamey sapote|mamey@Pouteria sapota; Black sapote|chocolate pudding fruit@Diospyros nigra; Jabuticaba;
      Ambarella|june plum|hog plum|amra|kaadu mavu|vilayati amra@Spondias dulcis; Tamarillo|tree tomato@Tamarillo; Cashew apple|cashew fruit@Cashew apple; Asian pear|nashi pear|apple pear|nashi@Pyrus pyrifolia; Acerola|Barbados cherry@Barbados cherry;
      Loganberry; Tayberry; Bilberry; Whitecurrant|white currant|white currants; Tomatillo; Pepino|pepino melon@Pepino; Prickly pear|cactus fruit|tuna fruit@Opuntia ficus-indica; Atemoya; Pluot|plumcot|pluots;
      Chalta|chalta fruit@Dillenia indica; Lakoocha|badhal|monkey jack|dahu@Artocarpus lakoocha; Mamoncillo|genip|quenepa|Spanish lime@Melicoccus bijugatus; Pulasan; Cempedak|chempedak@Artocarpus integer;
      Egg fruit|canistel@Pouteria campechiana; Rowan|rowanberry|mountain ash berry@Sorbus aucuparia; Sea buckthorn|seabuckthorn|leh berry@Sea buckthorn; Honeyberry|haskap; Galia melon|Galia; Charentais melon|Charentais; Snake melon|kakri|tar kakri;
      Raw mango|kacchi keri|kaccha aam|kairi|mavinakayi; Sweet orange|malta|sathgudi@Sweet orange; Pawpaw|American papaw@Asimina triloba; Ramphal|bullock's heart|bullocks heart@Annona reticulata; Monstera|ceriman|Swiss cheese plant fruit@Monstera deliciosa;
      Lucuma|lúcuma@Pouteria lucuma; Pitanga|Surinam cherry|Brazilian cherry@Eugenia uniflora; Ugni|Chilean guava@Ugni molinae; Jaboticaba berry|Brazilian grape tree`,
    tryhard: ['Tomato'],
    legendary: ['Phalsa'],
    // Editorial corrections where 60-day page views spiked or undercount everyday fruit.
    tiers: { Mango: 'textbook', Grape: 'textbook', Strawberry: 'textbook', Watermelon: 'textbook', Quince: 'rare', Fig: 'honours', Pomelo: 'rare', Breadfruit: 'rare', Soursop: 'rare', Loquat: 'rare' },
    facts: {
      Tomato: 'Botanically a berry, but cooked and taxed as a vegetable (a US court said so in 1893).',
      Phalsa: 'A small purple summer berry from India, often made into a sweet-sour sherbet.',
    },
  },
  {
    id: 'food-indian-sweet',
    category: 'food',
    prompt: 'Name an Indian sweet or dessert',
    qualifier: 'Traditional mithai and desserts from anywhere in India',
    missingTier: 'honours',
    answers: `
      Gulab jamun|gulaab jamun|jamoon|gulabjamun; Rasgulla|rasgulle|rasagulla|rasagolla|roshogolla|rasagola|rosogolla|rossogolla|roshogolla@Rasgulla; Jalebi|jelebi|zulbia|jilebi|jilapi; Ladoo|laddu|laddoo|ladu|besan ladoo|besan laddu@Laddu;
      Barfi|barfee|burfee|katli|barphi|burfi; Kaju katli|kaju barfi|kaju katri; Ras malai|rasmalai; Sandesh|sondesh|shondesh@Sandesh (confectionery); Mysore pak|mysore paak|mysorepak|mysurpa; Peda|penda|doodh peda|pedha; Halwa|halua|halva|halva@Halva;
      Gajar ka halwa|gajar halwa|carrot halwa; Kheer|chawal ki kheer|rice kheer|rice pudding|paramannam|payesh|payasam|payasa|kheeri@Kheer; Kulfi|malai kulfi; Shrikhand|srikhand; Modak|ukdiche modak|modakam|kudumu; Soan papdi|soan papri|sohan papdi|son papdi|patisa;
      Motichoor ladoo|motichoor laddu@Motichoor laddu; Cham cham|chomchom; Mishti doi|mishti dahi|mitha doi; Malpua|malpuwa|malpoa|maalpua; Ghevar|ghewar|ghebar; Imarti|jangiri|jaangiri;
      Balushahi|badusha; Petha|pethe|agra petha; Kalakand|milk cake; Rabri|rabadi|rabdi; Phirni|phirini|firni; Basundi|basundhi; Puran poli|puranpoli|oliga|polee|bhakshalu|holige|obbattu|bobbatlu@Puran poli; Unniyappam;
      Adhirasam|anarsa|ariselu@Anarsa; Double ka meetha|double ka mitha|shahi tukda|shahi tukra; Qubani ka meetha; Sheer khurma|sheer korma; Chikki|peanut chikki|groundnut chikki|kadalai mittai|kadalemittai; Gajak|gajjak|gazak; Rewari|rewri|revdi; Sohan halwa;
      Dharwad peda; Chiroti; Kesari bath|kesari baath|kesaribath|kesari bhath|kesari|rava kesari|sheera|sooji halwa@Kesari bat; Shakarpara|shankarpali; Kozhukattai|kozhukkattai;
      Pootharekulu|putharekulu; Khaja; Falooda|faluda; Lassi; Mohanthal; Sutar feni|feni (sweet)|pheni@Feni (dessert); Bebinca|bibik;
      Dodol; Patishapta; Lyangcha|langcha; Pantua; Sitabhog; Parwal ki mithai; Gujiya|gujhia|ghughra|kajjikayalu|kajjikaya|karjikayalu|karanji|gujia; Thekua|khajuria|thekua sweet; Malai chop; Elaneer payasam;
      Ada pradhaman|ada payasam; Mawa cake; Kulfi falooda; Boondi|boondi ladoo|boondi laddu|bundi|sweet boondi; Sweet pongal|sakkarai pongal|chakkara pongali|chakkarai pongal@Pongal (dish); Palkova|paalkova|palgova; Besan barfi|besan burfi; Coconut barfi|nariyal barfi|coconut burfi|kobbari mithai; Coconut ladoo|nariyal ladoo|coconut laddu|kobbari unde; Rava ladoo|rava laddu|rava unde|sooji ladoo; Til ladoo|til laddu|tilgul|ellu unde|tilkut|tilgul ladoo;
      Dry fruit ladoo|dry fruit laddu|dink ladoo|dinkache ladoo|gond ladoo|gond ke ladoo|panjiri; Atta ladoo|atta laddu|churma ladoo|churma; Pinni|punjabi pinni; Ledikeni|lady kenny|ledikini; Rasabali|rasabali odisha; Chhena poda|chenna poda|chena poda; Chhena jhili|chena jhili;
      Nolen gur sandesh|nolen gurer sandesh; Narkel naru|narkel naddu|nadu; Pitha|pithe|Bengali pitha|puli pitha|patishapta pitha; Sukhdi|gol papdi|gur papdi|golpapdi; Doodhi halwa|lauki halwa|dudhi halwa|bottle gourd halwa;
      Moong dal halwa|moong halwa|mung dal halwa; Beetroot halwa|chukandar halwa; Badam halwa|almond halwa; Atta halwa|kada prasad|wheat halwa|godhi halwa|godhumai halwa; Karachi halwa|Bombay halwa|corn flour halwa; Aamras|mango pulp dessert; Mango kulfi;
      Hayagreeva|hayagriva|hayagreeva maddi|kadale bele hayagreeva; Kardantu|karadantu|gokak karadantu|dink karadantu; Belgaum kunda|kunda@Kunda (food); Madgane|madgane dessert|madgane payasa|kadle bele madgane; Shavige payasa|semiya payasam|vermicelli kheer|seviyan|seviyan kheer|sheer khorma;
      Palada payasam|palada pradhaman|palada; Paal payasam|paal kheer|milk payasam; Kadala payasam|chana dal payasam|kadle bele payasa|kadalaparippu pradhaman; Pazham pori|banana fritters kerala; Achappam|rose cookies|rose cooky|achu murukku sweet; Kinnathappam|kinnathappam; Kozhikodan halwa|Kozhikode halwa|black halwa|Calicut halwa;
      Sunnundalu|minapa sunnundalu|urad ladoo|ulundu laddu; Gavvalu|gavvalu sweet|shells sweet; Boorelu|poornalu|burelu|bhakshalu poornam; Bellam ariselu|ariselu; Thirattipal|thirattupal|therattipal; Seedai|cheedai|uppu seedai; Kalkandu pongal|kalkandu sadam; Rava kesari|rava kesari bath;
      Sheera|sooji ka halwa|suji halwa|rava halwa; Mawa kachori|mawa kachauri; Kopra pak|nariyal pak; Ellu urundai|ellu urundai sweet|ellu bella|sesame jaggery balls; Kadalai urundai|peanut jaggery balls|shengdana ladoo; Mohan thal; Doodh pak|dudh pak; Dahi shrikhand|amrakhand|aamrakhand;
      Anjeer barfi|anjeer burfi|fig barfi; Kaju roll|kaju pista roll|kaju pista; Kesar peda|kesar pedha; Gulkand|gulkand sweet; Sewai|sevai kheer|meethi sewai|sivaiyan|sevaiyan; Chhena murki|murki|channa murki; Kheer sagar|khir sagar; Mihidana|mihi dana; Sitabhog sweet|seetabhog; Lavang latika|lavanga latika|lavang lata|lavanglatika; Gond katira|katira gond; Kalajamun|kala jamun|kalo jam|kala jamun sweet`,
    tryhard: ['Lassi'],
    legendary: ['Chiroti'],
    facts: {
      'Mysore pak': 'Created in the royal kitchen of the Mysore Palace in Karnataka.',
      Chiroti: 'A flaky, layered Karnataka sweet, traditionally made for weddings.',
      Lassi: 'A yogurt drink (sweet or salted) rather than a dessert, though sweet lassi often ends a meal.',
    },
  },
  {
    id: 'food-spice',
    category: 'food',
    prompt: 'Name a spice',
    qualifier: 'Single spices or well-known spice blends',
    missingTier: 'honours',
    answers: `
      Turmeric|arishina|manjal|pasupu|haldi powder|haldi; Cumin|jira|zeera|jeerige|seeragam|jeeragam|jeelakarra|cumin seeds|jeera; Coriander|dhaniya|kothambari|kothamalli|coriander seeds|coriander powder|dhania powder|dhania|cilantro seed; Cardamom|elakkai|yalakki|illaichi|cardamon|elaichi|green cardamom; Cinnamon|pattai|dalchina chekke|cinnamon stick|cinnamon bark|dalchini; Clove|lavang|krambu|lavanga|lavangam|cloves|laung;
      Black pepper|kari menasu|milagu|miriyalu|kurumulaku|kalimirch|black pepper powder|pepper|kali mirch|peppercorn|white pepper; Chili powder|menasinakayi|karam|red chili powder|red chilli powder|mirch|mirchi|dried red chilli|dry red chilli|chilli powder|red chilli|lal mirch|chili@Chili powder; Ginger|shunti|sukku|sonth|dried ginger|ginger powder|adrak|dry ginger|saunth; Garlic|lasun|bellulli|poondu|garlic powder|lahsun;
      Nutmeg|jathikai|jajikayi|jathikka|jaiphal|mace|javitri; Saffron|zafran|kumkuma puvvu|kumkumapoo|kesar; Fenugreek|menthya|venthayam|uluva|menthulu|methi seeds|fenugreek seeds|methi dana|methi; Mustard seed|sasive|kadugu|avalu|mustard seeds|black mustard|yellow mustard|mustard|rai|sarson; Fennel|badi saunf|sombu|badishep|perum jeerakam|variyali|fennel seeds|saunf seeds|saunf|fennel seed;
      Star anise|chakri phool|anasipoo|badian|chakra phool|star aniseed; Anise|aniseed; Bay leaf|tejpatta|biryani aku|malabar leaf|tamalpatra|tejpat|tej patta|bay leaves; Asafoetida|hing; Paprika; Cayenne pepper|cayenne; Allspice|pimento;
      Vanilla; Sumac; Caraway|caraway seed; Shahi jeera|black cumin seed|Bunium persicum@Bunium persicum; Ajwain|omum|oma|vamu|ajowan|ajwain seeds|ajmo|carom|carom seeds|bishop's weed; Nigella|kalonji seeds|mangrela|nigella seeds|black seed|kalonji|nigella seed|black cumin@Nigella sativa;
      Amchur|aamchur|aamchoor|dry mango powder|amchoor|mango powder|dried mango powder@Amchoor; Black cardamom|kali elaichi|moti elaichi|bada elaichi|brown cardamom|badi elaichi; Long pepper|hippali|thippili|pipal|pipramul|pippali|pipli; Sichuan pepper|Szechuan pepper;
      Juniper berry|juniper; Galangal; Garam masala|garam masala powder|garama masale; Chaat masala; Curry powder; Five-spice powder|five spice powder|5 spice|five spice|Chinese five spice@Five-spice powder;
      Ras el hanout; Za'atar|zaatar; Baharat; Celery seed; Dill seed|dill; Poppy seed|gasagase|posto|kasa kasa|poppy seeds|khuskhus|gasa gasa|khus khus|khaskhas; Sesame|ellu|nuvvulu|gingelly|til seeds|sesame seeds|white sesame|black sesame|sesame seed|til;
      Pink peppercorn; Grains of paradise; Mahleb|mahlab; Annatto|achiote; Kashmiri chilli|Kashmiri chili|Kashmiri red chilli powder|Kashmiri lal mirch|deghi mirch|Kashmiri mirch|Kashmiri red chilli@Kashmiri chilli;
      Stone flower|kalpasi|dagad phool@Parmotrema perlatum; Marathi moggu|kapok bud; Kokum; Tamarind;
      Sambar powder|sambar masala; Rasam powder|rasam masala@Rasam powder (spice); Pav bhaji masala; Tandoori masala; Curry leaf|curry leaves|kadi patta|kari patta@Curry tree; Byadgi chilli|Byadgi|byadgi mirch|byadgi menasinakayi|Byadagi chilli@Byadgi chilli; Guntur chilli|Guntur mirch|Guntur sannam|guntur chili@Guntur chilli; Mace@Mace (spice); Cassia bark|Chinese cinnamon|cassia cinnamon|cassia@Cinnamomum cassia;
      Cubeb|cubeb pepper|tailed pepper|kababchini|kabab chini|kankola@Piper cubeba; Kasuri methi|dried fenugreek leaves|kasoori methi|kasturi methi; Anardana|dried pomegranate seeds|pomegranate seed powder@Anardana; Kala namak|black salt|sanchal|himalayan black salt@Kala namak; Panch phoron|panch phoran|Bengali five spice@Panch phoron;
      Goda masala|kala masala|Maharashtrian masala; Biryani masala|biriyani masala|biryani spice mix; Chole masala|chana masala powder|chhole masala; Kitchen King masala|kitchen king; Meat masala|mutton masala|chicken masala|non-veg masala; Bisi bele bath powder|bisi bele bhath powder|bisibelebath masala|bisi bele bath masala|bisibele bath powder; Vangi bath powder|vangibath powder|vangi bhath masala;
      Sabzi masala|sabji masala|subzi masala|vegetable masala; Jaljeera powder|jal jeera|jaljeera masala|pani puri masala|golgappa masala; Dhana jeera powder|dhana jeera|dhania jeera powder|coriander cumin powder; Chettinad masala|Chettinad spice mix|Chettinad powder; Malvani masala|Malvani;
      Jerk seasoning|jerk spice|jamaican jerk; Cajun seasoning|Cajun spice|Creole seasoning; Old Bay seasoning|Old Bay@Old Bay Seasoning; Mixed spice|pudding spice|apple pie spice|pumpkin spice@Mixed spice; Herbes de Provence; Italian seasoning|pizza seasoning|pizza masala; Taco seasoning|fajita seasoning; Dukkah|duqqa; Berbere|berbere spice;
      Shichimi togarashi|shichimi|togarashi|seven spice@Shichimi; Furikake; Lemon pepper|lemon pepper seasoning; Garlic salt; Mustard powder|dry mustard|mustard flour; Wasabi|Japanese horseradish; Horseradish; Tajín|Tajin; Zhoug|zhug|skhug; Vadouvan|French masala; Advieh; Hawaij|hawayej;
      Peri peri spice|peri peri masala|peri peri seasoning; Chilli flakes|chili flakes|red pepper flakes|crushed red pepper|crushed chilli; Tikka masala|tikka masala powder|chicken tikka masala powder|tikka masala spice; Egg masala|anda masala; Fish masala|fish curry masala|fish fry masala; Pickle masala|achar masala|pickle masala powder; Tea masala|chai masala|chai spice|masala chai powder; Sherbet masala|sharbat masala`,
    legendary: ['Stone flower'],
    // Seed spices resolve to their plants' articles, and blends have none, so these are set by hand.
    tiers: { 'Celery seed': 'rare', 'Dill seed': 'rare', 'Sambar powder': 'honours', 'Rasam powder': 'rare', 'Pav bhaji masala': 'rare', 'Tandoori masala': 'rare', 'Curry leaf': 'honours', 'Shahi jeera': 'rare' },
    facts: { 'Stone flower': 'Kalpasi is actually a lichen, used in Chettinad and Bisi Bele Bath spice mixes.' },
  },
];
