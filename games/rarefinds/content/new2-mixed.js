// New question specs; see CONTENT-GUIDE.md.
module.exports = [
  {
    id: 'ent-bond-film',
    category: 'entertainment',
    prompt: 'Name a James Bond film',
    qualifier: 'Official Eon films, plus Never Say Never Again',
    strip: ['film', 'movie'],
    answers: `Dr. No|dr no@Dr. No (film); From Russia with Love@From Russia with Love (film); Goldfinger@Goldfinger (film); Thunderball@Thunderball (film);
You Only Live Twice@You Only Live Twice (film); On Her Majesty's Secret Service@On Her Majesty's Secret Service (film);
Diamonds Are Forever@Diamonds Are Forever (film); Live and Let Die@Live and Let Die (film);
The Man with the Golden Gun@The Man with the Golden Gun (film); The Spy Who Loved Me@The Spy Who Loved Me (film);
Moonraker@Moonraker (film); For Your Eyes Only@For Your Eyes Only (film); Octopussy; Never Say Never Again; A View to a Kill;
The Living Daylights; Licence to Kill|license to kill; GoldenEye|golden eye@GoldenEye; Tomorrow Never Dies; The World Is Not Enough;
Die Another Day; Casino Royale@Casino Royale (2006 film); Quantum of Solace; Skyfall; Spectre@Spectre (2015 film); No Time to Die`,
    legendary: ['Never Say Never Again', 'Octopussy'],
    facts: {
      'Never Say Never Again': 'A 1983 Bond film made outside the official Eon series, with Sean Connery returning to the role.',
      Octopussy: 'Partly shot in Udaipur, Rajasthan, with a chase through the city in tuk-tuks.',
    },
  },
  {
    id: 'ent-spielberg-film',
    category: 'entertainment',
    prompt: 'Name a film directed by Steven Spielberg',
    qualifier: 'Feature films he directed, not ones he only produced',
    strip: ['film', 'movie'],
    answers: `Duel@Duel (1971 film); The Sugarland Express; Jaws@Jaws (film); Close Encounters of the Third Kind;
1941@1941 (film); Raiders of the Lost Ark; E.T. the Extra-Terrestrial|et|e.t.; Indiana Jones and the Temple of Doom;
The Color Purple@The Color Purple (1985 film); Empire of the Sun@Empire of the Sun (film); Indiana Jones and the Last Crusade;
Always@Always (1989 film); Hook@Hook (film); Jurassic Park@Jurassic Park (film); Schindler's List;
The Lost World: Jurassic Park|lost world; Amistad@Amistad (film); Saving Private Ryan; A.I. Artificial Intelligence|ai;
Minority Report@Minority Report (film); Catch Me If You Can@Catch Me If You Can; The Terminal@The Terminal;
War of the Worlds@War of the Worlds (2005 film); Munich@Munich (2005 film);
Indiana Jones and the Kingdom of the Crystal Skull; The Adventures of Tintin|tintin@The Adventures of Tintin (film);
War Horse@War Horse (film); Lincoln@Lincoln (film); Bridge of Spies@Bridge of Spies (film); The BFG@The BFG (2016 film);
The Post@The Post (film); Ready Player One@Ready Player One (film); West Side Story@West Side Story (2021 film); The Fabelmans`,
    legendary: ['Duel', 'The Sugarland Express'],
    facts: {
      Duel: 'Made for American TV in 1971, this tale of a truck chasing a car got a cinema release and launched his career.',
      'The Sugarland Express': 'His first theatrical feature, released in 1974, a year before Jaws.',
    },
  },
  {
    id: 'ent-hp-creature',
    category: 'entertainment',
    prompt: 'Name a magical creature from the Harry Potter world',
    qualifier: 'Beasts, beings and creatures from the books, films or Fantastic Beasts; not named individuals',
    groups: {
      textbook: 'Dragon; Hippogriff|buckbeak; Basilisk; Dementor; Phoenix; Centaur; Werewolf; House-elf|house elf|elf; Troll; Unicorn; Goblin',
      honours: 'Thestral; Boggart; Niffler; Acromantula|giant spider; Hungarian Horntail; Giant; Merpeople|merperson|merman|mermaid; Ghoul; Poltergeist; Grindylow; Pixie|Cornish pixie; Bowtruckle; Kneazle; Mandrake; Veela; Vampire; Sphinx; Inferius|inferi; Blast-Ended Skrewt|skrewt; Occamy; Demiguise; Erumpent; Thunderbird; Puffskein; Owl; Ghost; Three-headed dog|fluffy; Nundu; Flobberworm; Doxy; Salamander; Hinkypunk; Chimaera|chimera; Nifflers',
      rare: 'Augurey; Bundimun; Fire crab; Murtlap; Knarl; Red Cap; Manticore; Runespoor; Quintaped; Snidget; Jarvey; Imp; Leprechaun; Lobalug; Streeler; Plimpy; Porlock; Fwooper; Hippocampus; Horklump; Zouwu; Swooping Evil; Graphorn; Kelpie; Nogtail; Ashwinder; Clabbert; Crup; Diricawl; Dugbog; Glumbumble; Jobberknoll; Mooncalf; Raven; Sea serpent; Wampus; Chupacabra; Cerberus',
      deep: 'Kappa; Banshee; Hodag; Griffin|gryphon; Trevor; Basilisk serpent; Peruvian Vipertooth|Peruvian vipertooth; Chizpurfle; Re\'em; Abraxan; Aethonan; Winged horse; Pogrebin; Yeti; Wrackspurt; Nargle; Heliopath; Blibbering Humdinger; Crumple-Horned Snorkack|snorkack',
      legendary: 'Lethifold; Billywig',
    },
    legendary: ['Lethifold', 'Billywig'],
    facts: {
      Lethifold: 'A living cloak that smothers sleepers at night; only a Patronus can drive it off.',
      Billywig: 'An Australian insect whose sting makes you giddy and float off the ground.',
    },
  },
  {
    id: 'ent-amitabh-film',
    category: 'entertainment',
    prompt: 'Name a film starring Amitabh Bachchan',
    qualifier: 'Feature films he acted in, including cameos',
    strip: ['film', 'movie'],
    answers: `Saat Hindustani; Anand@Anand (1971 film); Zanjeer@Zanjeer (1973 film); Deewaar@Deewaar; Sholay; Don@Don (1978 film);
Amar Akbar Anthony; Muqaddar Ka Sikandar@Muqaddar Ka Sikandar (1978 film); Kabhi Kabhie@Kabhi Kabhie; Satte Pe Satta; Namak Halaal;
Sharaabi|sharabi; Mard@Mard (1985 film); Shahenshah@Shahenshah (1988 film);
Agneepath@Agneepath (1990 film); Hum@Hum (1991 film); Khuda Gawah|khudagawah; Mohabbatein; Kabhi Khushi Kabhie Gham|k3g;
Baghban@Baghban (2003 film); Sarkar@Sarkar (2005 film); Cheeni Kum|chini kum; Paa@Paa (film); Piku;
Pink@Pink (2016 film); Badla@Badla (2019 film); Gulabo Sitabo; Brahmastra|brahmastra part one@Brahmāstra Part One: Shiva;
Bhoothnath; Aankhen@Aankhen (2002 film); Dev@Dev (2004 film); Waqt: The Race Against Time|waqt@Waqt: The Race Against Time;
Bunty Aur Babli; Kabhi Alvida Naa Kehna; Eklavya: The Royal Guard|eklavya; Nishabd; 102 Not Out; Thugs of Hindostan;
Sooryavansham; Major Saab; Suhaag@Suhaag (1979 film); Mr. Natwarlal; Trishul@Trishul (1978 film); Kaala Patthar; Silsila@Silsila;
Do Anjaane; Abhimaan@Abhimaan (1973 film); Naseeb@Naseeb (1981 film); Kaalia; Yaarana@Yaarana (1981 film);
Andhaa Kanoon; Inquilaab@Inquilaab (1984 film); Bade Miyan Chote Miyan@Bade Miyan Chote Miyan (1998 film);
Kalki 2898 AD; Jhund@Jhund (film); Chehre; Goodbye@Goodbye (2022 film); Uunchai|uchai; Ghoomer; Bombay to Goa@Bombay to Goa (1972 film); Parwana@Parwana (1971 film);
Reshma Aur Shera; Ek Rishtaa: The Bond of Love|ek rishtaa; Veer-Zaara; Hum Kaun Hai?; Boom@Boom (2003 film)`,
    legendary: ['Saat Hindustani', 'Bombay to Goa'],
    facts: {
      'Saat Hindustani': 'His very first film, released in 1969.',
      'Bombay to Goa': 'A 1972 road comedy set on a bus ride, from the early part of his career.',
    },
  },
  {
    id: 'ent-akshay-film',
    category: 'entertainment',
    prompt: 'Name a film starring Akshay Kumar',
    qualifier: 'Hindi feature films he acted in',
    strip: ['film', 'movie'],
    answers: `Khiladi@Khiladi (1992 film); Mohra@Mohra (1994 film); Sabse Bada Khiladi; Hera Pheri@Hera Pheri (2000 film);
Phir Hera Pheri; Awara Paagal Deewana; Dhadkan@Dhadkan (2000 film); Ajnabee@Ajnabee (2001 film); Aan: Men at Work; Mujhse Shaadi Karogi;
Andaaz; Garam Masala; Waqt: The Race Against Time|waqt@Waqt: The Race Against Time; Namastey London; Bhool Bhulaiyaa; Singh Is Kinng|singh is king;
Welcome@Welcome (2007 film); Heyy Babyy|hey babyy; Jaan-E-Mann; Chandni Chowk to China; Housefull@Housefull (2010 film);
Khatta Meetha; Patiala House@Patiala House (film); Thank You@Thank You (2011 film); Desi Boyz; Rowdy Rathore; Khiladi 786;
OMG – Oh My God!|omg|oh my god; Special 26; Holiday: A Soldier Is Never Off Duty|holiday; Baby@Baby (2015 Hindi film);
Airlift@Airlift (film); Rustom@Rustom (film); Jolly LLB 2; Toilet: Ek Prem Katha|toilet; Gold@Gold (2018 film);
2.0@2.0 (film); Kesari@Kesari (2019 film); Mission Mangal; Good Newwz; Sooryavanshi; Bell Bottom@Bell Bottom (2021 film);
Bachchhan Paandey|bachchan pandey; Samrat Prithviraj; Raksha Bandhan@Raksha Bandhan (film); Ram Setu@Ram Setu (film);
Selfiee; Boss@Boss (2013 Hindi film); Entertainment@Entertainment (2014 film); Housefull 4; Laxmii|laxmmi;
Atrangi Re; Brothers@Brothers (2015 film); Mission Raniganj; Singh Is Bliing; Hera Pheri 3; Jolly LLB 3; Housefull 5; Kesari Chapter 2`,
    legendary: ['Sabse Bada Khiladi', 'Mujhse Shaadi Karogi'],
    facts: {
      'Sabse Bada Khiladi': 'A 1995 entry in his Khiladi series of action films.',
      'Mujhse Shaadi Karogi': 'A 2004 comedy in which he starred opposite Salman Khan and Priyanka Chopra.',
    },
  },
  {
    id: 'ent-cruise-film',
    category: 'entertainment',
    prompt: 'Name a film starring Tom Cruise',
    qualifier: 'Feature films he acted in',
    strip: ['film', 'movie'],
    answers: `Top Gun; Risky Business; Cocktail@Cocktail (1988 film); Rain Man; Born on the Fourth of July@Born on the Fourth of July (film);
Days of Thunder; Far and Away; A Few Good Men; The Firm@The Firm (1993 film); Interview with the Vampire;
Mission: Impossible|mission impossible@Mission: Impossible (film); Jerry Maguire; Eyes Wide Shut; Magnolia@Magnolia (film);
Mission: Impossible 2|mi2@Mission: Impossible 2; Vanilla Sky; Minority Report@Minority Report (film); The Last Samurai;
Collateral@Collateral (film); War of the Worlds@War of the Worlds (2005 film); Mission: Impossible III|mi3@Mission: Impossible III;
Lions for Lambs; Valkyrie@Valkyrie (film); Tropic Thunder; Knight and Day;
Mission: Impossible – Ghost Protocol|ghost protocol@Mission: Impossible – Ghost Protocol; Rock of Ages@Rock of Ages (2012 film);
Jack Reacher@Jack Reacher (film); Oblivion@Oblivion (2013 film); Edge of Tomorrow; Jack Reacher: Never Go Back;
The Mummy@The Mummy (2017 film); American Made@American Made (film); Mission: Impossible – Rogue Nation|rogue nation@Mission: Impossible – Rogue Nation;
Mission: Impossible – Fallout|fallout@Mission: Impossible – Fallout; Top Gun: Maverick|maverick@Top Gun: Maverick;
Mission: Impossible – Dead Reckoning Part One|dead reckoning@Mission: Impossible – Dead Reckoning Part One;
Mission: Impossible – The Final Reckoning|final reckoning@Mission: Impossible – The Final Reckoning;
Legend@Legend (1985 film); The Outsiders@The Outsiders (film); Taps@Taps (film); Endless Love@Endless Love (1981 film);
All the Right Moves@All the Right Moves (film); Losin' It; Austin Powers in Goldmember|goldmember`,
    legendary: ['Taps', 'Losin\' It'],
    facts: {
      Taps: 'His film debut, a small part in the 1981 military school drama.',
      "Losin' It": 'A 1983 teen road comedy filmed partly in Mexico, early in his career.',
    },
  },
  {
    id: 'ent-jackie-chan-film',
    category: 'entertainment',
    prompt: 'Name a film starring Jackie Chan',
    qualifier: 'Feature films he acted in or voiced',
    strip: ['film', 'movie'],
    answers: `Drunken Master; Police Story@Police Story (1985 film); Project A@Project A (film); Wheels on Meals; Armour of God; Rumble in the Bronx;
Rush Hour@Rush Hour (1998 film); Rush Hour 2; Rush Hour 3; Shanghai Noon; Shanghai Knights; The Tuxedo; The Medallion;
Around the World in 80 Days@Around the World in 80 Days (2004 film); The Karate Kid@The Karate Kid (2010 film);
Kung Fu Panda; Kung Fu Panda 2; Kung Fu Panda 3; The Spy Next Door; Little Big Soldier; Shinjuku Incident;
Snake in the Eagle's Shadow; The Young Master; Dragon Lord; Who Am I?@Who Am I? (1998 film); Mr. Nice Guy|mr nice guy@Mr. Nice Guy (1997 film);
The Accidental Spy; New Police Story; Rob-B-Hood; The Forbidden Kingdom;
Dragon Blade@Dragon Blade (film); Skiptrace; Kung Fu Yoga; The Foreigner@The Foreigner (2017 film); Chinese Zodiac|armour of god iii@CZ12;
Supercop|police story 3@Police Story 3: Super Cop; Crime Story@Crime Story (1993 film); City Hunter@City Hunter (1993 film); Twin Dragons;
Thunderbolt@Thunderbolt (1995 film); Operation Condor; Drunken Master II|legend of drunken master; Robin-B-Hood;
Ride On@Ride On (2023 film); Railroad Tigers; Bleeding Steel; The Lego Ninjago Movie; Kung Fu Killer; The Big Brawl;
Battle Creek Brawl; Fantasy Mission Force; The Cannonball Run; The Protector@The Protector (1985 film); Dragons Forever; Miracles@Miracles (1989 film);
Karate Kid: Legends|legends@Karate Kid: Legends; Fearless Hyena; Spiritual Kung Fu;`,
    legendary: ['The Big Brawl', 'Fearless Hyena'],
    facts: {
      'The Big Brawl': 'His first American-made film as the lead, released in 1980.',
      'Fearless Hyena': 'A 1979 kung fu comedy that he also directed.',
    },
  },
  {
    id: 'food-mango-variety',
    category: 'food',
    prompt: 'Name a variety of mango',
    qualifier: 'Named mango cultivars grown in India or elsewhere',
    strip: ['mango'],
    groups: {
      textbook: 'Alphonso|hapus|haphus; Totapuri|bangalora|thotapuri|bangalora mango; Dasheri|dussehri|dashehari; Langra|langda; Kesar; Banganapalli|benishan|banganapalle; Neelam|neelum; Chausa|chaunsa; Raspuri; Badami|karnataka alphonso',
      honours: 'Himsagar|himsagara; Amrapali; Mallika; Malgova|mulgoba|malgoa; Imam Pasand|himayat; Sindhura; Safeda; Pairi|paheri; Rumani; Kent; Tommy Atkins; Haden; Keitt; Ataulfo|honey mango; Sindhri; Fazli; Zardalu; Mankurad|mancurad|malcorada; Kalapadi; Dilpasand; Bombay Green; Gulab Khas; Kalmi; Sabja; Bangalora',
      rare: 'Himayat; Bathua; Bombai; Chandrakaran; Gopalbhog; Kishen Bhog; Lakshmanbhog; Mahmood Bahar; Peddarasalu; Priyur; Suvarnarekha; Swarnarekha; Vanraj; Zill; Irwin; Nam Dok Mai; Carabao|manila mango|ataulfo; Maya; Kensington Pride|bowen; Valencia Pride; Palmer; Glenn; Edward; Beverly; Sensation; Sabre; Amini; Rajapuri',
      deep: 'Kari; Pyrie; Mamidi Tandra; Cheruku Rasalu; Panchadara Kalasa; Banesan; Jahangir; Mulgoa; Alampur Baneshan; Dilkhush; Khasulkhas',
      legendary: 'Taiyo no Tamago|miyazaki|miyazaki mango; Kohitur',
    },
    legendary: ['Taiyo no Tamago', 'Kohitur'],
    facts: {
      'Taiyo no Tamago': 'A Japanese mango from Miyazaki whose name means "egg of the sun"; single fruits can sell for a very high price.',
      Kohitur: 'A historic mango variety from Murshidabad, West Bengal, now very rare.',
    },
  },
  {
    id: 'food-noodle',
    category: 'food',
    prompt: 'Name a type of noodle or a noodle dish',
    qualifier: 'Noodles of any cuisine, but not Italian pasta',
    strip: ['noodles', 'noodle'],
    answers: `Ramen|ramyeon|ramyun|ramen noodles; Udon; Soba; Somen; Lo mein; Chow mein|chowmein|chow-mein; Pad thai|padthai; Pho; Vermicelli;
Rice noodles@Rice noodles; Glass noodles|cellophane noodles|bean thread noodles@Cellophane noodles; Hakka noodles@Hakka noodles; Maggi@Maggi;
Instant noodles|instant noodle@Instant noodles; Laksa; Dan dan noodles|dandan noodles@Dandanmian; Biang biang noodles|biangbiang@Biangbiang noodles;
Japchae|chapchae; Naengmyeon|cold noodles; Jajangmyeon|black bean noodles; Shirataki noodles|shirataki; Egg noodles@Egg noodle;
Wonton noodles|wonton mee; Hokkien mee@Hokkien mee; Mie goreng|mi goreng|mee goreng; Khao soi; Char kway teow|char kuey teow;
Lamian|la mian|hand-pulled noodles@Lamian; Pancit; Yakisoba; Tsukemen; Mee pok|bak chor mee; Singapore noodles|singapore noodle@Singapore-style noodles;
  Ho fun|hor fun@Hor fun; Mee goreng; Sevai|idiyappam|string hoppers@Idiyappam; Top Ramen@Top Ramen; Indomie@Indomie; Nissin Cup Noodles|cup noodles@Cup Noodles; Spaetzle; Tteokbokki`,
    legendary: ['Biang biang noodles', 'Khao soi'],
    facts: {
      'Biang biang noodles': 'Wide hand-pulled noodles from Shaanxi, China, named for the sound they make when slapped on the counter.',
      'Khao soi': 'A curried coconut noodle soup from northern Thailand and Laos.',
    },
  },
  {
    id: 'food-biscuit-brand',
    category: 'food',
    prompt: 'Name an Indian biscuit or cookie brand',
    qualifier: 'Biscuit brands or products sold in India',
    strip: ['biscuit', 'biscuits'],
    groups: {
      textbook: 'Parle-G|parle g|parleg; Good Day|britannia good day; Marie Gold|marie|marie biscuit; Bourbon; Oreo; Hide & Seek|hide and seek; Monaco; Krackjack|krack jack; Jim Jam|jimjam; Tiger|britannia tiger',
      honours: 'Milk Bikis|milk biscuit; 50-50|fifty fifty|5050; Little Hearts; Treat; NutriChoice|nutri choice; Pure Magic; Time Pass|timepass; Dark Fantasy; Sunfeast|sun feast; Mom\'s Magic|moms magic; Unibic; Cream Cracker; Bisk Farm|biskfarm; Britannia; Parle; Priyagold|priya gold; Cadbury Bournvita biscuits|bournvita biscuit; McVitie\'s|mcvities; Digestive; Glucose biscuits|glucose; Oreo Cream; Hide and Seek Fab; Cheese Cracker',
      rare: 'Anmol; Cremica; Nankhatai|nan khatai; Khari; Melody; Lotte Choco Pie|choco pie; Bourbon Choco; Yummy; Bakeri; Kreams; Milk Bikis Choco; Sunfeast Mom\'s Magic; Marie Light; Elaichi Rusk; Rusk; Britannia Rusk; Biscafe; Jeera biscuit|jeera; Tasty Treat; Ajwain biscuit; Wafers; Cookie Man',
      deep: 'Rosette; Mario; Nice Time|nice; Sugar Free Gold; Shrewsbury; Sooji Rusk; Little Heart; Funtastik; Nutri Choice Oats; Milano; Happy Happy; Bhagat',
      legendary: 'Osmania biscuit|osmania; Karachi biscuits|karachi bakery',
    },
    legendary: ['Osmania biscuit', 'Karachi biscuits'],
    facts: {
      'Osmania biscuit': 'A sweet-and-salty tea biscuit from Hyderabad, named after the last Nizam, Osman Ali Khan.',
      'Karachi biscuits': 'Fruit biscuits made famous by Karachi Bakery in Hyderabad, now a Bengaluru favourite too.',
    },
  },
  {
    id: 'food-punjabi-dish',
    category: 'food',
    prompt: 'Name a Punjabi dish',
    qualifier: 'Dishes and drinks of Punjab cuisine',
    groups: {
      textbook: 'Butter chicken|murgh makhani; Dal makhani|dal makhni; Sarson da saag|sarson ka saag; Makki di roti|makki ki roti; Chole bhature|chhole bhature|chola bhatura; Amritsari kulcha|amritsari kulche|kulcha; Rajma|rajma chawal; Tandoori chicken; Paneer tikka; Lassi',
      honours: 'Aloo paratha; Paratha|parantha; Naan; Palak paneer; Kadai paneer|karahi paneer; Shahi paneer; Matar paneer|mutter paneer; Chole|chana masala; Gobi paratha; Kadhi pakora|punjabi kadhi; Pakora|pakoda; Samosa; Raita; Gajar halwa; Kheer; Jalebi; Phirni; Pinni; Panjiri; Tandoori roti; Missi roti; Pindi chana; Amritsari fish|amritsari machhi; Sattu paratha; Paneer paratha; Butter naan; Lassi sweet; Chaas|chhaas; Kulfi; Tandoori paneer',
      rare: 'Sarson da saag aur makki di roti; Lauki kofta; Kala chana; Chicken tikka; Seekh kebab; Dal tadka; Baingan bharta; Mah ki dal; Sev toast; Mutton rogan josh; Karah prasad|kada prasad; Dahi bhalla; Pindi chole; Paneer bhurji; Patiala lassi; Gur; Atte ka halwa; Pani puri; Pethe di sabzi; Aloo tikki; Kadhi chawal; Rajma masala; Lachha paratha; Bathua raita; Mooli paratha; Tandoori chaap|soya chaap|soya chaap',
      deep: 'Pinni ladoo; Maa chole di dal; Meethe chawal; Gulgule; Sattu; Pethe ka halwa; Jhatpat; Bhatura; Kheema kaleji; Patiala peg; Khoya; Sag aloo; Dhaba dal',
      legendary: 'Kanji',
    },
    legendary: ['Kanji'],
    facts: {
      Kanji: 'A fermented, tangy carrot drink made in north India around Holi and winter.',
      Pinni: 'A dense winter sweet of flour, ghee, sugar and nuts, made across Punjab.',
    },
  },
  {
    id: 'food-kerala-dish',
    category: 'food',
    prompt: 'Name a Kerala dish',
    qualifier: 'Dishes and snacks of Kerala cuisine',
    groups: {
      textbook: 'Appam|palappam; Puttu; Kadala curry|kadala; Idiyappam|string hoppers|noolputtu; Sadya; Avial|aviyal; Thoran; Sambar; Payasam|palada payasam; Parotta|kerala parotta|malabar parotta',
      honours: 'Olan; Pachadi; Kichadi; Erissery; Parippu|parippu curry; Pazham pori|banana fry|ethakka appam; Unniyappam; Fish curry|meen curry|meen vevichathu; Karimeen pollichathu|karimeen; Chicken stew|ishtu|stew; Egg roast; Thalassery biryani|malabar biryani; Pathiri; Kozhukatta|kozhukkattai; Ada|ela ada; Kappa|tapioca|kappa and meen curry; Banana chips|upperi; Sharkara upperi; Halwa|kozhikode halwa; Rasam; Moru|moru curry|sambaram; Pulissery; Kinnathappam; Kallappam; Vellayappam; Nadan chicken curry; Cutlet; Elaneer payasam|tender coconut payasam',
      rare: 'Mathanga erissery; Cabbage thoran; Chakka varatti|jackfruit halwa; Achappam; Kuzhalappam; Neypathal; Puttu kadala; Chemmeen roast|prawn roast; Avalose unda; Pidi|pidi and chicken curry; Meen pollichathu; Erachi ularthiyathu|ularthiyathu; Kumbilappam; Chatti pathiri; Mutta surka; Kaipola; Vattayappam; Elayada; Nei appam; Sukhiyan|suhiyan; Parippu vada; Ulli vada; Pazhampori; Chakka puzhukku; Kappa biryani; Koonthal fry; Meen peera; Chemmeen thoran; Kerala sambar|kerala sambhar',
      deep: 'Mutta thoran; Kunji pathiri; Kalathappam; Pidi kozhi; Pazham nurukku; Mambazha pulissery; Njandu roast|crab roast; Kakka erachi; Aracha chorum kozhi; Perakka; Inji curry|puli inji; Naranga curry',
      legendary: 'Mutta mala; Kallummakkaya',
    },
    legendary: ['Mutta mala', 'Kallummakkaya'],
    facts: {
      'Mutta mala': 'A Malabar sweet of egg yolks cooked in sugar syrup and strung in garland shapes.',
      Kallummakkaya: 'Mussels stuffed with spiced rice or coconut, a Malabar speciality.',
    },
  },
  {
    id: 'food-bengali-dish',
    category: 'food',
    prompt: 'Name a Bengali dish',
    qualifier: 'Dishes, snacks and sweets of Bengali cuisine',
    groups: {
      textbook: 'Rasgulla|rosogolla|roshogolla; Sandesh|sondesh; Mishti doi|mishti dahi; Hilsa|ilish|ilish maach; Macher jhol|fish curry|maacher jhol; Luchi; Kathi roll|kati roll; Jhalmuri; Puchka|phuchka|pani puri; Khichuri|khichdi',
      honours: 'Aloo posto; Shukto; Chingri malai curry|prawn malai curry|malaikari; Kosha mangsho|kosha mutton; Cholar dal; Begun bhaja; Dhokar dalna; Panta bhat; Payesh|payesh kheer; Cham cham|chomchom; Rasmalai; Langcha; Mihidana; Sitabhog; Pantua; Kolkata biryani; Mughlai paratha; Egg roll; Aloo dum; Kochuri; Nolen gur; Patishapta; Malpua; Ghugni; Ilish bhapa|shorshe ilish; Daab chingri; Tangra macher jhol; Basanti pulao; Chicken cutlet; Fish fry; Bhetki fry|fish kabiraji; Chanar jilipi; Nolen gurer payesh',
      rare: 'Chorchori; Lau ghonto; Radhaballavi; Telebhaja; Aloo bhaja; Beguni; Muri ghonto; Doi maach; Chitol macher muithya; Kasundi; Narkel naru; Tilkut; Ghee bhat; Bhapa pitha; Dudh puli; Pithe; Puli pithe; Nimki; Gokul pithe; Mangsher jhol; Posto bata; Alur dom; Echorer dalna; Chhanar dalna',
      deep: 'Kalojam; Jol bhora sandesh; Lyangcha; Rajbhog; Mishti pulao; Murighonto; Pabda; Bhapa ilish; Dim kosha; Thor ghonto; Chingri bhapa',
      legendary: 'Mochar ghonto|mocha ghonto; Ledikeni',
    },
    legendary: ['Mochar ghonto', 'Ledikeni'],
    facts: {
      'Mochar ghonto': 'A dry curry of banana flower, coconut and spices, a Bengali festival favourite.',
      Ledikeni: 'A fried, syrup-soaked sweet said to be named after Lady Canning, wife of a Governor-General, in the 1850s.',
    },
  },
  {
    id: 'geo-namma-metro',
    category: 'geography',
    prompt: 'Name a Namma Metro station in Bengaluru',
    qualifier: 'Open stations on the Purple, Green or Yellow lines',
    strip: ['metro', 'station', 'metro station'],
    groups: {
      textbook: 'Majestic|kempegowda station|nadaprabhu kempegowda station; MG Road|mahatma gandhi road; Indiranagar; Baiyappanahalli; Whitefield|kadugodi; Yeshwanthpur|yeshwantpur; Jayanagar; Banashankari; Nagasandra; Silk Institute; Vidhana Soudha; Cubbon Park; Lalbagh; Kengeri; Challaghatta',
      honours: 'Trinity; Halasuru|ulsoor; Swami Vivekananda Road; Krishnarajapuram|kr puram|krpuram; Benniganahalli; Hoodi; Seetharamapalya; Kundalahalli; Nallurhalli; Sri Sathya Sai Hospital; Pattandur Agrahara; Kadugodi Tree Park; Hopefarm Channasandra; City Railway Station|krantiveera sangolli rayanna|ksr bengaluru; Magadi Road; Hosahalli; Vijayanagar; Attiguppe; Deepanjali Nagar; Mysore Road; Nayandahalli; Rajarajeshwari Nagar; Jnanabharathi; Pattanagere; Kengeri Bus Terminal; Dasarahalli; Jalahalli; Peenya; Peenya Industry; Mahalakshmi; Rajajinagar; Kuvempu Road; Srirampura; Chickpete; National College; South End Circle; Rashtreeya Vidyalaya Road|rv road; Jaya Prakash Nagar|jp nagar|jayaprakash nagar; Yelachenahalli; Konanakunte Cross; Doddakallasandra; Vajarahalli; Thalaghattapura; Sir M. Visvesvaraya|sir mv|sir visvesvaraya; Krishna Rajendra Market|kr market|city market; Mantri Square Sampige Road|sampige road|malleshwaram; Central College|central college station',
      rare: 'Madavara; Chikkabidarakallu; Manjunathanagar; Bagalakunte; Bommasandra|electronic city; Hosa Road; Singasandra; Kudlu Gate; Hongasandra; Bommanahalli; Central Silk Board|silk board; Konappana Agrahara; Infosys Foundation Konappana Agrahara; Huskur Road; Hebbagodi; Delta Electronics Bommasandra; Ragigudda; Jayadeva Hospital|jayadeva; BTM Layout; ',
      deep: 'Tumakuru Road; Bashyam Circle; Hennur; Kalyan Nagar; Nagawara; HBR Layout; Kempapura',
      legendary: 'Sandal Soap Factory; Goraguntepalya',
    },
    legendary: ['Sandal Soap Factory', 'Goraguntepalya'],
    facts: {
      'Sandal Soap Factory': 'Named for the Mysore Sandal Soap factory beside it, run by Karnataka Soaps and Detergents.',
      Goraguntepalya: 'A junction station on the Green Line near the Tumakuru Road and the Outer Ring Road.',
    },
  },
  {
    id: 'geo-world-lake',
    category: 'geography',
    prompt: 'Name a famous lake in the world',
    qualifier: 'Freshwater or salt lakes outside India, such as the Great Lakes',
    strip: ['lake', 'loch'],
    answers: `Superior@Lake Superior; Victoria@Lake Victoria; Huron@Lake Huron; Michigan@Lake Michigan; Tanganyika@Lake Tanganyika;
Baikal@Lake Baikal; Great Bear Lake|great bear; Malawi|nyasa|lake nyasa@Lake Malawi; Great Slave Lake|great slave; Erie@Lake Erie;
Winnipeg@Lake Winnipeg; Ontario@Lake Ontario; Ladoga@Lake Ladoga; Balkhash@Lake Balkhash; Vostok@Lake Vostok; Titicaca@Lake Titicaca;
Onega@Lake Onega; Eyre@Lake Eyre; Nicaragua@Lake Nicaragua; Geneva@Lake Geneva; Como@Lake Como; Garda@Lake Garda;
Constance@Lake Constance|bodensee; Maggiore@Lake Maggiore; Lucerne@Lake Lucerne; Chad@Lake Chad; Turkana@Lake Turkana;
Albert@Lake Albert (Africa); Kivu@Lake Kivu; Tahoe@Lake Tahoe; Powell@Lake Powell; Mead@Lake Mead; Loch Ness@Loch Ness; Van@Lake Van;
Urmia@Lake Urmia; Qinghai@Qinghai Lake; Poyang@Poyang Lake; Lake District@Lake District; Windermere@Windermere; Crater Lake@Crater Lake;
Okeechobee@Lake Okeechobee; Champlain@Lake Champlain; Louise@Lake Louise, Alberta; Great Salt Lake|great salt@Great Salt Lake; Tonlé Sap|tonle sap@Tonlé Sap;
Inle@Inle Lake; Toba@Lake Toba; Biwa@Lake Biwa; Taupō|taupo@Lake Taupō; Wakatipu@Lake Wakatipu; Rotorua@Lake Rotorua; Lake Placid@Lake Placid, New York;
Bled@Lake Bled; Plitvice@Plitvice Lakes National Park; Ohrid@Lake Ohrid; Annecy@Lake Annecy; Balaton@Lake Balaton; Natron@Lake Natron;
Nakuru@Lake Nakuru; Naivasha@Lake Naivasha; Volta@Lake Volta; Kariba@Lake Kariba; Nasser@Lake Nasser; Manasarovar|mansarovar@Lake Manasarovar;
Pangong|pangong tso@Pangong Tso; Dead Sea@Dead Sea`,
    legendary: ['Natron', 'Vostok'],
    facts: {
      Natron: 'A salty, alkaline lake in Tanzania whose waters can turn red and are home to huge flocks of flamingos.',
      Vostok: 'A freshwater lake buried beneath more than 3 km of Antarctic ice.',
    },
  },
  {
    id: 'geo-us-state-capital',
    category: 'geography',
    prompt: 'Name the capital city of a US state',
    qualifier: 'State capitals, not Washington, D.C.',
    closed: 50,
    answers: `Montgomery@Montgomery, Alabama; Juneau; Phoenix@Phoenix, Arizona; Little Rock; Sacramento; Denver; Hartford@Hartford, Connecticut;
Dover@Dover, Delaware; Tallahassee; Atlanta; Honolulu; Boise; Springfield@Springfield, Illinois; Indianapolis; Des Moines; Topeka;
Frankfort@Frankfort, Kentucky; Baton Rouge; Augusta@Augusta, Maine; Annapolis; Boston; Lansing@Lansing, Michigan;
Saint Paul|st paul|st. paul@Saint Paul, Minnesota; Jackson@Jackson, Mississippi; Jefferson City; Helena@Helena, Montana;
Lincoln@Lincoln, Nebraska; Carson City; Concord@Concord, New Hampshire; Trenton@Trenton, New Jersey; Santa Fe@Santa Fe, New Mexico;
Albany@Albany, New York; Raleigh; Bismarck@Bismarck, North Dakota; Columbus@Columbus, Ohio; Oklahoma City; Salem@Salem, Oregon; Harrisburg;
Providence@Providence, Rhode Island; Columbia@Columbia, South Carolina; Pierre@Pierre, South Dakota; Nashville; Austin@Austin, Texas;
Salt Lake City; Montpelier@Montpelier, Vermont; Richmond@Richmond, Virginia; Olympia@Olympia, Washington; Charleston@Charleston, West Virginia;
Madison@Madison, Wisconsin; Cheyenne`,
    legendary: ['Montpelier', 'Pierre'],
    facts: {
      Montpelier: 'The smallest state capital in the USA by population, and the only one without a McDonald\'s for years.',
      Pierre: 'The capital of South Dakota, and one of the least populated state capitals.',
    },
  },
  {
    id: 'geo-tn-district',
    category: 'geography',
    prompt: 'Name a district of Tamil Nadu',
    qualifier: 'Any of the 38 districts',
    closed: 38,
    strip: ['district'],
    answers: `Ariyalur@Ariyalur district; Chengalpattu@Chengalpattu district; Chennai@Chennai district; Coimbatore@Coimbatore district;
Cuddalore@Cuddalore district; Dharmapuri@Dharmapuri district; Dindigul@Dindigul district; Erode@Erode district;
Kallakurichi@Kallakurichi district; Kanchipuram@Kanchipuram district|kancheepuram; Kanyakumari@Kanyakumari district;
Karur@Karur district; Krishnagiri@Krishnagiri district; Madurai@Madurai district; Mayiladuthurai@Mayiladuthurai district;
Nagapattinam@Nagapattinam district; Namakkal@Namakkal district; Nilgiris@Nilgiris district|the nilgiris|nilgiri; Perambalur@Perambalur district;
Pudukkottai@Pudukkottai district; Ramanathapuram@Ramanathapuram district; Ranipet@Ranipet district; Salem@Salem district;
Sivaganga@Sivaganga district; Tenkasi@Tenkasi district; Thanjavur@Thanjavur district|tanjore; Theni@Theni district;
Thoothukudi@Thoothukudi district|tuticorin; Tirunelveli@Tirunelveli district|nellai; Tirupathur@Tirupathur district;
Tiruppur@Tiruppur district|tirupur; Tiruvallur@Tiruvallur district|thiruvallur; Tiruvannamalai@Tiruvannamalai district;
Tiruvarur@Tiruvarur district|thiruvarur; Tiruchirappalli@Tiruchirappalli district|trichy|tiruchi; Vellore@Vellore district;
Viluppuram@Viluppuram district|villupuram|viluppuram; Virudhunagar@Virudhunagar district|virudhnagar`,
    legendary: ['Mayiladuthurai', 'Kallakurichi'],
    facts: {
      Mayiladuthurai: 'One of the newest districts of Tamil Nadu, carved out of Nagapattinam in 2020.',
      Kallakurichi: 'Created in 2019 when it was split off from Viluppuram district.',
    },
  },
  {
    id: 'geo-kerala-town',
    category: 'geography',
    prompt: 'Name a city or town in Kerala',
    qualifier: 'Cities, municipal towns and well-known places in Kerala',
    answers: `Thiruvananthapuram|trivandrum|tvm; Kochi|cochin|ernakulam; Kozhikode|calicut; Thrissur|trichur|thrissur pooram; Kollam|quilon;
Alappuzha|alleppey|alleppy; Kannur|cannanore; Kottayam; Palakkad|palghat; Malappuram; Kasaragod|kasargod; Pathanamthitta;
Idukki@Idukki district; Wayanad@Wayanad district; Munnar; Thekkady; Varkala; Kovalam; Guruvayur; Thalassery|tellicherry;
Kayamkulam; Changanassery|changanacherry; Perumbavoor; Muvattupuzha; Kothamangalam; Angamaly; Aluva|alwaye; Tirur; Payyannur;
Vadakara|badagara; Kanhangad; Nedumangad; Neyyattinkara; Attingal; Chalakudy|chalakkudy; Irinjalakuda; Kunnamkulam; Ponnani;
Perinthalmanna; Manjeri; Mattannur; Taliparamba; Cherthala; Thodupuzha; Ettumanoor; Pala@Pala, Kerala; Kattappana;
Sulthan Bathery|sultan bathery|bathery; Mananthavady; Kalpetta; Adoor; Thiruvalla|tiruvalla; Punalur; Paravur@Paravur, Kollam;
Kottarakkara; Alathur; Kodungallur|cranganore; Koyilandy; Nilambur; Mavelikkara; Chengannur; Varapuzha|varapuzha; Kumarakom;
Vaikom; Ottappalam; Shoranur; Mannarkad; Tanur@Tanur, Kerala; Kuthuparamba|koothuparamba; Peermade; Marayoor; Vagamon; Athirappilly|athirapally`,
    legendary: ['Marayoor', 'Peermade'],
    facts: {
      Marayoor: 'A town in Idukki known for natural sandalwood forests and dolmens.',
      Peermade: 'A hill town in Idukki, famous for tea, coffee and cardamom plantations.',
    },
  },
  {
    id: 'geo-rajasthan-city',
    category: 'geography',
    prompt: 'Name a city or town in Rajasthan',
    qualifier: 'Cities and well-known towns in Rajasthan',
    answers: `Jaipur; Jodhpur; Udaipur; Jaisalmer; Bikaner; Ajmer; Pushkar; Kota@Kota, Rajasthan; Alwar; Bharatpur@Bharatpur, Rajasthan;
Mount Abu; Chittorgarh|chittor; Bundi; Sikar; Jhunjhunu; Bhilwara; Sri Ganganagar|ganganagar; Hanumangarh; ;
Pali@Pali, Rajasthan; ; Nagaur; ; Dungarpur; Banswara; Sawai Madhopur|ranthambore; Jhalawar; Baran@Baran, Rajasthan;
Dholpur; Karauli; Rajsamand; Sirohi; Jalore; Dausa; Bhiwadi; Beawar; Kishangarh; Phalodi; Pokaran|pokhran; Mandawa; Nathdwara;
Kumbhalgarh; Ranakpur; Deeg; Shekhawati; Ramgarh@Ramgarh, Rajasthan; Abu Road; Neemrana; ; Bhinmal; ; Tijara; Laxmangarh|lakshmangarh; Fatehpur@Fatehpur, Rajasthan; Khetri; `,
    legendary: ['Neemrana', 'Kumbhalgarh'],
    facts: {
      Neemrana: 'Home to a 15th-century fort-palace that is now a heritage hotel.',
      Kumbhalgarh: 'A 15th-century fort in the Aravalli hills whose wall stretches about 36 km, among the longest in the world.',
    },
  },
  {
    id: 'nat-deer-antelope',
    category: 'nature',
    prompt: 'Name a deer or antelope',
    qualifier: 'Deer, antelopes and gazelles; species or common groups',
    strip: ['deer', 'antelope'],
    answers: `Chital|spotted deer|axis deer|cheetal@Chital; Sambar|sambar deer@Sambar (deer); Barasingha|swamp deer@Barasingha; Hog deer@Hog deer;
Muntjac|barking deer@Muntjac; Musk deer@Musk deer; Hangul|kashmir stag@Hangul; Sangai|eld's deer|brow-antlered deer@Eld's deer;
Blackbuck|black buck@Blackbuck; Chinkara|indian gazelle@Indian gazelle; Nilgai|blue bull@Nilgai; Chousingha|four-horned antelope@Four-horned antelope;
Tibetan antelope|chiru@Tibetan antelope; Red deer@Red deer; Fallow deer@Fallow deer; Roe deer@Roe deer; Elk|wapiti@Elk; Moose@Moose;
Reindeer|caribou@Reindeer; White-tailed deer@White-tailed deer; Mule deer@Mule deer; Sika deer@Sika deer; Père David's deer|pere david's deer@Père David's deer;
Chevrotain|mouse deer@Chevrotain; Pudu@Pudu; Impala@Impala; Springbok@Springbok; Gazelle@Gazelle; Thomson's gazelle@Thomson's gazelle;
Grant's gazelle@Grant's gazelle; Wildebeest|gnu@Wildebeest; Eland|common eland@Common eland; Kudu|greater kudu@Greater kudu; Oryx@Oryx;
Gemsbok@Gemsbok; Hartebeest@Hartebeest; Topi@Topi; Waterbuck@Waterbuck; Kob@Kob; Dik-dik|dikdik@Dik-dik; Duiker@Duiker;
Bongo@Bongo (antelope); Sable antelope|sable@Sable antelope; Roan antelope@Roan antelope; Saiga@Saiga antelope; Addax@Addax;
Steenbok@Steenbok; Klipspringer@Klipspringer; Gerenuk@Gerenuk; Pronghorn@Pronghorn; ; Nyala@Nyala; Sitatunga@Sitatunga;
Blesbok@Blesbok; Bontebok@Bontebok; Lechwe@Lechwe; Puku@Puku; Reedbuck@Reedbuck; Rhebok@Grey rhebok; ; Oribi@Oribi;
Persian fallow deer@Persian fallow deer; Marsh deer@Marsh deer; Pampas deer@Pampas deer; Water deer@Water deer; Tufted deer@Tufted deer;
 Dama gazelle@Dama gazelle; Goitered gazelle@Goitered gazelle; Slender-horned gazelle@Rhim gazelle`,
    legendary: ['Water deer', 'Chevrotain'],
    facts: {
      'Water deer': 'A small deer with no antlers but long tusk-like canine teeth, native to China and Korea.',
      Chevrotain: 'Also called mouse deer, it is the smallest hoofed mammal in the world.',
    },
  },
  {
    id: 'nat-rodent',
    category: 'nature',
    prompt: 'Name a rodent',
    qualifier: 'Rats, mice, squirrels and other gnawing mammals; not rabbits or hares',
    answers: `Rat@Rat; Mouse@Mouse; Squirrel@Squirrel; Guinea pig|cavy@Guinea pig; Hamster@Hamster; Gerbil@Gerbil; Beaver@Beaver;
Porcupine@Porcupine; Capybara@Capybara; Chinchilla@Chinchilla; Marmot@Marmot; Chipmunk@Chipmunk; Gopher@Pocket gopher|pocket gopher;
Prairie dog@Prairie dog; Lemming@Lemming; Vole@Vole; Muskrat@Muskrat; Coypu|nutria@Coypu; Naked mole-rat|naked mole rat@Naked mole-rat;
Dormouse@Dormouse; Jerboa@Jerboa; Agouti@Agouti; Paca@Paca; Degu@Common degu; Groundhog|woodchuck@Groundhog; Kangaroo rat@Kangaroo rat;
Hutia@Hutia; Springhare@Springhare; Viscacha@Viscacha; Mara@Mara (mammal); Flying squirrel@Flying squirrel;
Giant pouched rat|gambian pouched rat@Gambian pouched rat; Brown rat|common rat|sewer rat@Brown rat; Black rat|house rat|roof rat@Black rat;
Lesser bandicoot rat|bandicoot rat@Lesser bandicoot rat; Indian giant squirrel|malabar giant squirrel@Indian giant squirrel;
Indian palm squirrel|three-striped palm squirrel|palm squirrel@Indian palm squirrel; House mouse@House mouse; Harvest mouse@Eurasian harvest mouse;
Deer mouse@Peromyscus; Pacarana@Pacarana; Tuco-tuco@Tuco-tuco; Ground squirrel@Ground squirrel; Red squirrel@Red squirrel;
Grey squirrel|gray squirrel@Eastern gray squirrel; Fox squirrel@Fox squirrel; Mole-rat@Mole-rat; Bamboo rat@Bamboo rat; Cotton rat@Cotton rat;
Wood rat|packrat@Woodrat; Hispid cotton rat; Dassie rat@Dassie rat; Cane rat@Cane rat; Rock cavy@Rock cavy; Spiny mouse@Spiny mouse;
Fat dormouse|edible dormouse@Edible dormouse; Siberian chipmunk@Siberian chipmunk; Hairy-footed gerbil; Fat sand rat@Fat sand rat; Indian crested porcupine@Indian crested porcupine;
Malayan porcupine; Bobak marmot@Bobak marmot; Alpine marmot@Alpine marmot; Mountain beaver@Mountain beaver; Musk rat; Kangaroo mouse@Kangaroo mouse;
  Hamster Syrian|golden hamster|syrian hamster@Golden hamster; ; Fancy rat@Fancy rat; Squirrel glider`,
    legendary: ['Pacarana', 'Springhare'],
    facts: {
      Pacarana: 'A rare, slow-moving South American rodent with white stripes down its back.',
      Springhare: 'Not a hare at all but a hopping African rodent that looks like a tiny kangaroo.',
    },
  },
  {
    id: 'nat-wading-bird',
    category: 'nature',
    prompt: 'Name a heron, stork, crane, ibis or other wading bird',
    qualifier: 'Long-legged water birds such as egrets, flamingos, spoonbills and waders',
    answers: `Grey heron|gray heron@Grey heron; Purple heron@Purple heron; Great egret|large egret@Great egret; Little egret@Little egret; Cattle egret@Cattle egret;
Indian pond heron|paddybird|pond heron@Indian pond heron; Black-crowned night heron|night heron@Black-crowned night heron; Great blue heron@Great blue heron;
Painted stork@Painted stork; Black-necked stork@Black-necked stork; Asian openbill|openbill stork@Asian openbill; White stork@White stork;
Marabou stork|marabou@Marabou stork; Greater adjutant|adjutant stork@Greater adjutant; Lesser adjutant@Lesser adjutant; Sarus crane|sarus@Sarus crane;
Demoiselle crane@Demoiselle crane; Common crane|eurasian crane@Common crane; Siberian crane@Siberian crane; Whooping crane@Whooping crane;
Black-necked crane@Black-necked crane; Grey crowned crane|crowned crane@Grey crowned crane; Greater flamingo|flamingo@Greater flamingo;
Lesser flamingo@Lesser flamingo; American flamingo@American flamingo; Chilean flamingo@Chilean flamingo; Eurasian spoonbill|spoonbill@Eurasian spoonbill;
Roseate spoonbill@Roseate spoonbill; Glossy ibis@Glossy ibis; Black-headed ibis|oriental ibis@Black-headed ibis; Red-naped ibis|black ibis@Red-naped ibis;
Scarlet ibis@Scarlet ibis; Sacred ibis@African sacred ibis; Shoebill@Shoebill; Hamerkop@Hamerkop; Eurasian bittern|bittern@Eurasian bittern;
Little bittern@Little bittern; Black-winged stilt|stilt@Black-winged stilt; Pied avocet|avocet@Pied avocet; Northern lapwing|lapwing@Northern lapwing;
Red-wattled lapwing@Red-wattled lapwing; Pheasant-tailed jacana|jacana@Pheasant-tailed jacana; Bronze-winged jacana@Bronze-winged jacana;
Common sandpiper|sandpiper@Common sandpiper; Common snipe|snipe@Common snipe; Eurasian curlew|curlew@Eurasian curlew;
Black-tailed godwit|godwit@Black-tailed godwit; Ruff@Ruff (bird); Kentish plover@Kentish plover; Little ringed plover@Little ringed plover;
Painted snipe|greater painted-snipe@Greater painted-snipe; Purple swamphen|purple moorhen@Western swamphen; Common moorhen|moorhen@Common moorhen;
Eurasian coot|coot@Eurasian coot; White-breasted waterhen|waterhen@White-breasted waterhen; Limpkin@Limpkin; Wood stork@Wood stork; Jabiru@Jabiru;
   Western reef heron@Western reef heron; Striated heron|little heron@Striated heron; Goliath heron@Goliath heron;
Chinese pond heron@Chinese pond heron; Woolly-necked stork@Asian woolly-necked stork; Spot-billed pelican@Spot-billed pelican; Dalmatian pelican@Dalmatian pelican`,
    legendary: ['Shoebill', 'Hamerkop'],
    facts: {
      Shoebill: 'A huge African wader with a bill shaped like a clog, which stands motionless for hours waiting for fish.',
      Hamerkop: 'An African wader that builds one of the largest nests of any bird, a domed structure that can weigh 50 kg.',
    },
  },
  {
    id: 'nat-palm',
    category: 'nature',
    prompt: 'Name a type of palm tree',
    qualifier: 'Palm species or well-known palm kinds, not cycads or bananas',
    strip: ['palm'],
    answers: `Coconut|coconut palm|cocos nucifera@Coconut; Date palm|date@Date palm; Oil palm|african oil palm@Elaeis guineensis; Areca nut palm|betel nut palm|areca palm|supari@Areca catechu;
Palmyra palm|toddy palm|borassus|tal@Borassus flabellifer; Royal palm@Roystonea; Fan palm@Arecaceae; Talipot palm|talipot@Corypha umbraculifera;
Queen palm@Syagrus romanzoffiana; Washingtonia|washington palm@Washingtonia; Bottle palm@Hyophorbe lagenicaulis; Fishtail palm|caryota@Caryota;
Windmill palm@Trachycarpus fortunei; Cabbage palm|sabal palm|sabal@Sabal palmetto; Doum palm@Hyphaene thebaica; ;
Rattan|rattan palm@Rattan; Nipa palm|nipa@Nypa fruticans; Coco de mer@Coco de mer; Jelly palm|pindo palm@Butia capitata; Sugar palm|arenga|gomuti@Arenga pinnata;
Kentia palm|kentia@Howea forsteriana; Areca palm|butterfly palm|golden cane palm@Dypsis lutescens; Lady palm@Rhapis excelsa; Parlour palm|parlor palm@Chamaedorea elegans;
Canary Island date palm@Phoenix canariensis; Acai palm|acai|açaí@Açaí palm; Peach palm@Bactris gasipaes; Carnauba palm|carnauba@Copernicia prunifera;
Wild date palm|sendhi|indian date palm@Phoenix sylvestris; Mexican fan palm@Washingtonia robusta; Sago palm@Metroxylon sagu;
Chilean wine palm|jubaea@Jubaea; Foxtail palm@Wodyetia bifurcata; Ivory nut palm@Phytelephas; ; Cohune palm@Attalea cohune;
Bismarck palm@Bismarckia nobilis; Traveller's palm|travellers palm@Ravenala madagascariensis; Triangle palm@Dypsis decaryi; Pygmy date palm|miniature date palm@Phoenix roebelenii;
Mazari palm@Nannorrhops; Palmetto@Serenoa repens; Jaggery palm|kithul|fishtail@Caryota urens; ; Chamaerops|european fan palm|mediterranean fan palm@Chamaerops; Cuban royal palm@Roystonea regia; Yellow butterfly palm`,
    legendary: ['Coco de mer', 'Talipot palm'],
    facts: {
      'Coco de mer': 'Native to two Seychelles islands, it produces the largest seed of any plant, weighing up to 25 kg.',
      'Talipot palm': 'It flowers only once, after 30 to 80 years, then dies after producing the largest inflorescence in the plant kingdom.',
    },
  },
  {
    id: 'nat-mushroom',
    category: 'nature',
    prompt: 'Name a type of mushroom or fungus',
    qualifier: 'Edible, poisonous or well-known fungi, including yeasts and moulds',
    strip: ['mushroom', 'mushrooms'],
    answers: `Button mushroom|white mushroom|portobello|cremini|champignon@Agaricus bisporus; Oyster mushroom|dhingri@Pleurotus ostreatus; Shiitake@Shiitake;
Chanterelle@Chanterelle; Morel@Morchella; Truffle@Truffle; Porcini|penny bun|cep@Boletus edulis; Enoki|enokitake|enoki mushroom@Enokitake;
Fly agaric|fly amanita@Amanita muscaria; Death cap@Amanita phalloides; Destroying angel@Amanita virosa; Puffball@Puffball; Shaggy mane@Coprinus comatus;
Chicken of the woods|sulphur shelf@Laetiporus; Lion's mane|lions mane|monkey head@Hericium erinaceus; Reishi|lingzhi@Ganoderma lucidum;
Cordyceps@Cordyceps; Milky mushroom@Calocybe indica; Paddy straw mushroom|straw mushroom@Volvariella volvacea; Yeast@Yeast;
Penicillium@Penicillium; Bracket fungus|shelf fungus@Bracket fungus; Ink cap|inky cap@Coprinopsis atramentaria; Stinkhorn@Phallales;
Honey fungus@Armillaria; Maitake|hen of the woods@Grifola frondosa; Wood ear|cloud ear@Auricularia auricula-judae; Chaga@Inonotus obliquus;
Turkey tail@Trametes versicolor; Blewit@Clitocybe nuda; Parasol mushroom@Macrolepiota procera; Cauliflower mushroom@Sparassis;
Earthstar@Geastrum; Bird's nest fungus@Nidulariaceae; Jack-o'-lantern mushroom|jack o lantern mushroom@Omphalotus olearius; Matsutake@Matsutake;
Shimeji|beech mushroom@Hypsizygus tessellatus; Nameko@Nameko; King oyster mushroom|king trumpet@Pleurotus eryngii; Aspergillus@Aspergillus;
Rhizopus|bread mould|bread mold@Rhizopus; Mucor@Mucor; Candida@Candida (fungus); Saccharomyces|baker's yeast@Saccharomyces cerevisiae;
Ergot@Claviceps purpurea; Rust fungus|rust@Pucciniales; Smut fungus|smut@Ustilaginomycetes; Corn smut|huitlacoche@Ustilago maydis; Orange peel fungus@Aleuria aurantia;
Scarlet elf cup@Sarcoscypha coccinea; Bleeding tooth fungus@Hydnellum peckii; Devil's fingers@Clathrus archeri; Artist's conk@Ganoderma applanatum;
Slime mould@Slime mold; Hyphae; Mycelium@Mycelium; Lichen@Lichen; Black truffle@Tuber melanosporum; White truffle@Tuber magnatum; Caesar's mushroom@Amanita caesarea;
Field mushroom@Agaricus campestris; Horse mushroom@Agaricus arvensis; Brown cap boletus|bay bolete@Imleria badia; Orange birch bolete@Leccinum versipelle`,
    legendary: ['Bleeding tooth fungus', "Devil's fingers"],
    facts: {
      'Bleeding tooth fungus': 'It oozes red, blood-like droplets from its white surface when young.',
      "Devil's fingers": 'A red, tentacled fungus that starts life inside an egg-like sac and smells of rotting meat.',
    },
  },
  {
    id: 'sport-ind-hockey-player',
    category: 'sport',
    prompt: 'Name an Indian hockey player',
    qualifier: 'Men or women who have played hockey for India, past or present',
    answers: `Dhyan Chand|major dhyan chand@Dhyan Chand; Balbir Singh Sr.|balbir singh senior|balbir singh@Balbir Singh Sr.; Dhanraj Pillay@Dhanraj Pillay;
Sardar Singh@Sardar Singh; PR Sreejesh|sreejesh|p r sreejesh@P. R. Sreejesh; ;
Manpreet Singh@Manpreet Singh (field hockey); Rani Rampal@Rani Rampal; Mandeep Singh@Mandeep Singh (field hockey); Birendra Lakra@Birendra Lakra;
; Rupinder Pal Singh@Rupinder Pal Singh; ; Ajit Pal Singh@Ajit Pal Singh;
Mohammed Shahid|mohammad shahid@Mohammed Shahid; ; Dilip Tirkey@Dilip Tirkey; Jugraj Singh@Jugraj Singh;
Viren Rasquinha@Viren Rasquinha; Gagan Ajit Singh@Gagan Ajit Singh; Lalit Upadhyay@Lalit Upadhyay; Vivek Sagar Prasad@Vivek Sagar Prasad;
Akashdeep Singh@Akashdeep Singh; Hardik Singh@Hardik Singh; Abhishek@Abhishek (field hockey); Sumit@Sumit (field hockey);
Jarmanpreet Singh@Jarmanpreet Singh; Amit Rohidas@Amit Rohidas; Savita Punia@Savita Punia; Vandana Katariya@Vandana Katariya;
Gurjit Kaur@Gurjit Kaur; Neha Goyal@Neha Goyal; Sushila Chanu@Sushila Chanu; Leslie Claudius@Leslie Claudius; ;
Prithipal Singh@Prithipal Singh; Ashok Kumar@Ashok Kumar (field hockey); Vasudevan Baskaran|baskaran@Vasudevan Baskaran; Mir Ranjan Negi@Mir Ranjan Negi;
Charanjit Singh@Charanjit Singh (field hockey); Roop Singh@Roop Singh; Jaipal Singh Munda|jaipal singh@Jaipal Singh Munda; Dhananjay Mahadik; Shivendra Singh@Shivendra Singh;
; Rajkumar Pal@Rajkumar Pal; ; ; Tushar Khandker@Tushar Khandker;
Ignace Tirkey@Ignace Tirkey; Jagbir Singh@Jagbir Singh; Pargat Singh@Pargat Singh; Mohinder Pal Singh; ; Nikkin Thimmaiah@Nikkin Thimmaiah; SV Sunil@S. V. Sunil; Danish Mujtaba@Danish Mujtaba; ; `,
    legendary: ['Leslie Claudius', 'Roop Singh'],
    facts: {
      'Leslie Claudius': 'One of only a handful of Indian players with three Olympic gold medals in hockey.',
      'Roop Singh': 'Brother of Dhyan Chand; the Roop Singh Stadium in Gwalior is named after him.',
    },
  },
  {
    id: 'sport-ind-women-cricketer',
    category: 'sport',
    prompt: 'Name an Indian women\'s cricketer',
    qualifier: 'Women who have played international cricket for India',
    answers: `Mithali Raj@Mithali Raj; Jhulan Goswami@Jhulan Goswami; Harmanpreet Kaur@Harmanpreet Kaur; Smriti Mandhana@Smriti Mandhana;
Shafali Verma@Shafali Verma; Deepti Sharma@Deepti Sharma; Jemimah Rodrigues@Jemimah Rodrigues; Richa Ghosh@Richa Ghosh;
Renuka Singh Thakur|renuka singh@Renuka Singh Thakur; Pooja Vastrakar@Pooja Vastrakar; Shikha Pandey@Shikha Pandey; Poonam Yadav@Poonam Yadav;
Radha Yadav@Radha Yadav; Rajeshwari Gayakwad@Rajeshwari Gayakwad; Veda Krishnamurthy@Veda Krishnamurthy; Punam Raut@Punam Raut;
Anjum Chopra@Anjum Chopra; Diana Edulji@Diana Edulji; Shantha Rangaswamy@Shantha Rangaswamy; Neetu David@Neetu David; Karuna Jain@Karuna Jain;
; ; Taniya Bhatia@Taniya Bhatia; Mansi Joshi@Mansi Joshi; Arundhati Reddy@Arundhati Reddy;
Anuja Patil@Anuja Patil; Ekta Bisht@Ekta Bisht; Titas Sadhu@Titas Sadhu; Yastika Bhatia@Yastika Bhatia; Shreyanka Patil@Shreyanka Patil;
Asha Sobhana|asha shobhana@Asha Sobhana; Amanjot Kaur@Amanjot Kaur; Uma Chetry@Uma Chetry; Kranti Goud@Kranti Goud; Mamatha Maben@Mamatha Maben;
Jaya Sharma@Jaya Sharma; Amita Sharma@Amita Sharma; Mona Meshram@Mona Meshram; Thirush Kamini@Thirush Kamini; Gouher Sultana@Gouher Sultana;
Priya Punia@Priya Punia; Harleen Deol@Harleen Deol; Sushma Verma@Sushma Verma; Bharati Fulmali@Bharati Fulmali; Devika Vaidya@Devika Vaidya;
Sajeevan Sajana|sajana sajeevan@Sajeevan Sajana; Monica Sharma; Lata Mondal@Lata Mondal; Nuzhat Parween@Nuzhat Parween; Rumeli Dhar@Rumeli Dhar;
Sulakshana Naik@Sulakshana Naik; Sandhya Agarwal@Sandhya Agarwal; Shubhangi Kulkarni@Shubhangi Kulkarni; Anagha Deshpande@Anagha Deshpande; Ayushi Soni`,
    legendary: ['Shantha Rangaswamy', 'Diana Edulji'],
    facts: {
      'Shantha Rangaswamy': 'From Bengaluru, she captained India in the first women\'s Test match the team ever played, in 1976.',
      'Diana Edulji': 'A left-arm spinner who captained India and later served on the Committee of Administrators of Indian cricket.',
    },
  },
  {
    id: 'sport-pl-stadium',
    category: 'sport',
    prompt: 'Name a football stadium used in the English Premier League',
    qualifier: 'Home grounds of clubs that have played in the Premier League, current or former',
    strip: ['stadium'],
    answers: `Old Trafford@Old Trafford; Anfield@Anfield; Emirates Stadium|emirates@Emirates Stadium; Stamford Bridge@Stamford Bridge (stadium);
Etihad Stadium|etihad|city of manchester stadium@City of Manchester Stadium; Tottenham Hotspur Stadium|spurs stadium@Tottenham Hotspur Stadium;
London Stadium|olympic stadium london@London Stadium; Goodison Park@Goodison Park; Villa Park@Villa Park; St James' Park|st james park@St James' Park;
Elland Road@Elland Road; Selhurst Park@Selhurst Park; Craven Cottage@Craven Cottage; Molineux Stadium|molineux@Molineux Stadium;
Dean Court|vitality stadium@Dean Court; Falmer Stadium|amex stadium|american express stadium|amex@Falmer Stadium; Gtech Community Stadium|brentford community stadium@Gtech Community Stadium;
Turf Moor@Turf Moor; City Ground@City Ground; Carrow Road@Carrow Road; Bramall Lane@Bramall Lane; King Power Stadium|king power@King Power Stadium;
St Mary's Stadium|st marys@St Mary's Stadium; Portman Road@Portman Road; Kenilworth Road@Kenilworth Road; Vicarage Road@Vicarage Road;
Ewood Park@Ewood Park; The Hawthorns|hawthorns@The Hawthorns; Riverside Stadium@Riverside Stadium; Stadium of Light@Stadium of Light;
Highbury@Highbury; White Hart Lane@White Hart Lane; Upton Park|boleyn ground@Boleyn Ground; Highfield Road@Highfield Road;
Hillsborough Stadium|hillsborough@Hillsborough Stadium; Loftus Road@Loftus Road; Reebok Stadium|macron stadium|university of bolton stadium|toughsheet stadium@Toughsheet Community Stadium;
Pride Park Stadium|pride park@Pride Park Stadium; Fratton Park@Fratton Park; Ayresome Park@Ayresome Park; Maine Road@Maine Road;
; Filbert Street@Filbert Street; Roker Park@Roker Park; Burnden Park@Burnden Park; Ashton Gate@Ashton Gate Stadium;
Bloomfield Road@Bloomfield Road; Madejski Stadium|select car leasing stadium|mad stadium@Select Car Leasing Stadium; Kirklees Stadium|john smith's stadium|accu stadium@John Smith's Stadium;
Valley Parade@Valley Parade; Wigan DW Stadium|dw stadium|jjb stadium@Brick Community Stadium; Liberty Stadium|swansea.com stadium@Liberty Stadium;
Cardiff City Stadium@Cardiff City Stadium; Britannia Stadium|bet365 stadium@Bet365 Stadium; KC Stadium|mkm stadium@MKM Stadium;
Ricoh Arena|coventry building society arena|city of coventry stadium@Coventry Building Society Arena; Withdean Stadium@Withdean Stadium;
Priestfield Stadium@Priestfield Stadium; Oakwell@Oakwell; Griffin Park@Griffin Park; Selhurst; Goldstone Ground@Goldstone Ground; Baseball Ground@Baseball Ground;
; `,
    legendary: ['Baseball Ground', 'Upton Park'],
    facts: {
      'Upton Park': 'West Ham home for 112 years until 2016, when the club moved to the London Stadium.',
      'Baseball Ground': 'Derby County\'s home until 1997; it got its name because its owner was keen on baseball in the 1890s.',
    },
  },
  {
    id: 'sport-ind-tennis-player',
    category: 'sport',
    prompt: 'Name an Indian tennis player',
    qualifier: 'Players from India who have competed professionally',
    answers: `Leander Paes@Leander Paes; Mahesh Bhupathi@Mahesh Bhupathi; Sania Mirza@Sania Mirza; Rohan Bopanna@Rohan Bopanna; Vijay Amritraj@Vijay Amritraj;
Anand Amritraj@Anand Amritraj; Ramesh Krishnan@Ramesh Krishnan; Somdev Devvarman@Somdev Devvarman; Yuki Bhambri@Yuki Bhambri; Sumit Nagal@Sumit Nagal;
Ankita Raina@Ankita Raina; Prarthana Thombare@Prarthana Thombare; Rutuja Bhosale@Rutuja Bhosale; Divij Sharan@Divij Sharan; Purav Raja@Purav Raja;
Saketh Myneni@Saketh Myneni; Ramkumar Ramanathan@Ramkumar Ramanathan; Sriram Balaji@Sriram Balaji; Jeevan Nedunchezhiyan@Jeevan Nedunchezhiyan;
Nirupama Sanjeev|nirupama vaidyanathan@Nirupama Sanjeev; Nandan Bal@Nandan Bal; Zeeshan Ali@Zeeshan Ali; Gaurav Natekar@Gaurav Natekar;
Vishal Uppal@Vishal Uppal; Karman Kaur Thandi@Karman Thandi; Prajnesh Gunneswaran@Prajnesh Gunneswaran; Mukund Sasikumar@Mukund Sasikumar;
Arjun Kadhe@Arjun Kadhe; ; Rohit Rajpal@Rohit Rajpal; ; Jaidip Mukerjea@Jaidip Mukerjea;
Premjit Lall@Premjit Lall; Ramanathan Krishnan|ramanathan krishnan@Ramanathan Krishnan;  Sunitha Rao@Sunitha Rao;
Shikha Uberoi@Shikha Uberoi; Nirupama Mankad; Isha Lakhani@Isha Lakhani; ; ;
N. Vijay Sundar Prashanth|vijay sundar prashanth@N. Vijay Sundar Prashanth; ; Poojashree Venkatesha@Poojashree Venkatesha; Siddhant Banthia@Siddhant Banthia;
Sasikumar Mukund; ;  ; Sanam Singh@Sanam Singh; Ramanathan; `,
    legendary: ['Jaidip Mukerjea', 'Premjit Lall'],
    facts: {
      'Jaidip Mukerjea': 'An Indian Davis Cup player of the 1960s who reached the Wimbledon quarter-finals in doubles.',
      'Premjit Lall': 'A Davis Cup player from the 1950s and 60s who later managed the Indian team.',
    },
  },
];
