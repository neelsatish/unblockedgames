module.exports = [
  {
    id: 'hist-roman-deity',
    category: 'history',
    prompt: 'Name a god or goddess from Roman mythology',
    qualifier: 'Roman names only; Greek names like Zeus do not count',
    answers: `
      Trivia; Consus; Lares|Lar; Penates|Di Penates; Genius; Mors@Mors (mythology); Discordia; Invidia; Fides@Fides (deity); Spes; Libertas; Pietas; Virtus; Honos; Veritas; Dies@Dies (mythology); Lupercus@Lupercus (mythology); Picus; Fauna; Larunda; Lucina@Lucina (mythology);
      Jupiter|Jupiter Optimus Maximus|Jupiter Best and Greatest|Jove@Jupiter (mythology); Juno@Juno (mythology); Neptune@Neptune (mythology); Ceres@Ceres (mythology); Minerva|Minerva Athena; Apollo; Diana@Diana (mythology);
      Mars@Mars (mythology); Venus@Venus (mythology); Vulcan@Vulcan (mythology); Mercury@Mercury (mythology); Bacchus|Liber Pater; Pluto@Pluto (mythology);
      Vesta@Vesta (mythology); Proserpina|Proserpine; Cupid|Amor; Victoria@Victoria (mythology); Fortuna|Lady Luck; Janus|Janus Bifrons; Saturn@Saturn (mythology);
      Ops@Ops; Aurora@Aurora (mythology); Luna@Luna (goddess); Sol@Sol (Roman mythology); Faunus; Flora@Flora (mythology); Pomona@Pomona (mythology); Terra|Tellus@Terra (mythology);
      Somnus; Bellona@Bellona (goddess); Quirinus; Liber; Silvanus@Silvanus (mythology); Vertumnus; Concordia@Concordia (mythology); Pax@Pax (mythology);
      Juventas; Terminus@Terminus (mythology); Aesculapius; Hercules|Herakles; Cybele|Magna Mater|Great Mother; Orcus; Dis Pater; Bona Dea; Salus;
      Juturna; Sancus; Portunus; Pales@Pales; Cardea; Saturnus@Saturn (mythology)`.replace('; Saturnus@Saturn (mythology)', ''),
    legendary: ['Cardea', 'Terminus'],
    facts: {
      Cardea: 'A Roman goddess of door hinges, believed to protect households from evil spirits.',
      Terminus: 'The god of boundary stones; Romans held a festival, the Terminalia, to honour him each February.',
    },
  },
  {
    id: 'hist-norse-deity',
    category: 'history',
    prompt: 'Name a god, goddess or being from Norse mythology',
    qualifier: 'Gods, goddesses, giants and creatures of the Norse myths',
    answers: `
      Yggdrasil@Yggdrasil; Auðumbla|Audhumla@Auðumbla; Fulla@Fulla; Sól|Sol@Sól (Germanic mythology); Máni|Mani@Máni; Nótt|Nott@Nótt; Jörð|Jord@Jörð; Hermóðr|Hermod@Hermóðr;
      Odin|Allfather|Wodan|Othinn|Woden|Wotan@Odin; Thor|Donar|Thunor|Thor Odinson@Thor; Loki|Loptr|Loki Laufeyjarson; Freyja|Freyia|Freya@Freyja; Freyr|Frey; Frigg|Frigga|Fricka|Frigga; Baldr|Baldur|Baldr the Beautiful|Balder|Baldur; Tyr|Tiw|Tiu|Ziu|Týr@Týr; Heimdall|Heimdal|Heimdallr@Heimdallr;
      Njord|Njörðr@Njörðr; Skadi|Skaði@Skaði; Bragi; Idun|Iðunn|Idunn@Iðunn; Sif|Lady Sif; Hel|Hela|Hell@Hel (being); Fenrir|Fenris Wolf|Fenris wolf|Fenrir wolf|Fenris|Fenrisulfr; Jormungandr|Midgard Serpent|Jörmungandr@Jörmungandr;
      Sleipnir|Sleipner; Hod|Höðr|Hodr@Höðr; Vidar|Víðarr@Víðarr; Vali@Váli (son of Odin); Ullr|Ull@Ullr; Forseti; Mimir|Mímir@Mímir; Aegir|Ægir@Ægir; Ran|Rán@Rán;
      Sigyn; Gefjon|Gefion@Gefjon; Eir; Hoenir|Hœnir@Hœnir; Buri|Búri@Búri; Ymir|Aurgelmir; Angrboda|Angrboða@Angrboða; Huginn and Muninn|Huginn|Muninn@Huginn and Muninn;
      Magni@Móði and Magni; Surtr|Surt@Surtr; Garmr|Garm@Garmr; Ratatoskr; Nidhogg|Níðhöggr@Níðhöggr; Valkyrie|Valkyur|Valkyries|Valkyries@Valkyrie; Fafnir|Fáfnir@Fáfnir;
      Nornir|Norns@Norns; Gullveig; Hyrrokkin|Hyrrokin@Hyrrokkin; Thrym|Þrymr@Þrymr; Skrymir|Skrýmir@Skrýmir; Mjolnir|Mjölnir@Mjölnir`,
    tryhard: ['Hyrrokkin'],
    legendary: ['Forseti', 'Gefjon'],
    facts: {
      Forseti: 'The god of justice and reconciliation, said to settle every dispute that came to him.',
      Gefjon: 'In the Prose Edda she ploughed away land from Sweden that became the Danish island of Zealand.',
    },
  },
  {
    id: 'hist-egyptian-deity',
    category: 'history',
    prompt: 'Name a god or goddess from ancient Egypt',
    qualifier: 'Deities of ancient Egyptian religion and myth',
    answers: `
      Tatenen@Tatenen; Nun|Nu@Nun (mythology); Kek|Kuk@Kuk (mythology); Heh@Heh (god); Qebehsenuef@Qebehsenuef; Duamutef@Duamutef; Imsety|Imset@Imset; Sopdu@Sopdu; Ihy;
      Ra|Re|Amun-Ra|Ra-Horakhty|Sun god|Re@Ra; Osiris|Usir|Asar; Isis|Aset|Ast; Horus|Heru|Hor; Set|Seth@Set (deity); Anubis|Anpu|Inpu; Thoth|Djehuty|Tehuti; Hathor|Het-Heru; Bastet|Bast|Bubastis|Bast; Sekhmet|Sakhmet|Sachmis; Ptah|Peteh; Amun|Amon|Amun-Ra|Amen@Amun;
      Aten|Aton@Aten; Nut|Nuit|Nuit@Nut (goddess); Geb|Seb; Shu@Shu (Egyptian god); Tefnut; Nephthys|Nebthet; Sobek|Suchos|Sebek|Sebek; Khnum; Khonsu|Khons;
      Maat|Mayet|Ma'at|Maat@Maat; Mut@Mut; Neith; Serket|Selket|Serqet@Serket; Taweret|Tauret|Taurt|Thoeris|Tawaret; Bes|Bisu@Bes; Apis@Apis (deity); Apep|Apophis|Apopis|Apep the Serpent|Apophis|Apopis@Apep;
      Atum|Tem; Khepri|Khepera; Hapi@Hapi (Nile god); Seshat|Sesheta; Wadjet|Uto|Buto@Wadjet; Nekhbet|Nekhbit; Min@Min (god); Montu|Mentu;
      Heka@Heka (god); Satet|Satis; Anuket|Anukis; Meretseger|Meresger; Anhur|Onuris; Ammit|Ammut; Renenutet|Renenet; Wepwawet|Wepwawet; Sokar|Seker;
      Neper|Nepri; Hemen; Mafdet; Nefertem|Nefertum; Imentet`,
    legendary: ['Meretseger', 'Ammit'],
    facts: {
      Meretseger: 'A cobra goddess of the Theban hills, her name means "she who loves silence", who watched over the workers\' tombs.',
      Ammit: 'A creature with a crocodile head, a lion\'s body and a hippo\'s hindquarters, who waited at the weighing of the heart.',
    },
  },
  {
    id: 'hist-ramayana-character',
    category: 'history',
    prompt: 'Name a character from the Ramayana',
    qualifier: 'Named characters of Valmiki\'s epic',
    answers: ` Subahu@Subahu; Viradha@Viradha; Anasuya|Anusuya@Anasuya; Bharadvaja|Bharadwaj@Bharadvaja; Guha|Nishadraj Guha@Guha (Ramayana); Tara@Tara (Ramayana); Narantaka|Narantak@Narantaka; Kubera|Kuber@Kubera;
      Rama|Raam|Shri Ram|Ramachandra|Raghava|Raghunatha|Ramchandra|Ram|Sri Rama@Rama; Sita|Seeta|Janaki|Vaidehi|Maithili|Sita Devi|Seetha@Sita; Lakshmana|Laxmana|Lakshman|Saumitri|Lakhan|Lakshman|Laxman@Lakshmana; Hanuman|Hanumanta|Anjaneya|Maruti|Pavanputra|Bajrangbali|Hanumant|Anjaneyulu|Hanumaan@Hanuman; Ravana|Ravan|Dashanan|Dashamukha|Lankesh|Ravanasura|Raavan@Ravana;
      Bharata|Bharath|Bharat@Bharata (Ramayana); Shatrughna|Shatrughan|Shatrugna|Shatrughan@Shatrughna; Dasharatha|Dasaratha|Dashrath|Dasarath|Dashratha|Dasaratha@Dasharatha; Kaushalya|Kausalya|Kaushalaya|Kausalya@Kausalya;
      Kaikeyi|Kaikai|Kaikayi|Kaikeyee@Kaikeyi; Sumitra@Sumitra; Sugriva|Sugreev|Sugreeva|Sugreeva@Sugriva; Vali|Bali|Vaali|Valin|Bali|Vaali@Vali (Ramayana); Angada|Angad|Angad@Angada;
      Jambavan|Jambavant|Jambavantha|Jambavan@Jambavan; Vibhishana|Vibhishan|Bibhishan|Vibheeshana|Bibhishana|Vibhishan|Vibheeshana@Vibhishana; Kumbhakarna|Kumbhkarna|Kumbhkaran|Kumbakarna|Kumbakaran|Kumbhkaran|Kumbakarna@Kumbhakarna;
      Indrajit|Meghnad|Meghanada|Meghanath|Indrajeet|Meghnad|Meghanada@Indrajit; Surpanakha|Shurpanakha|Soorpanakha|Surpanaka|Shoorpanakha|Shurpanakha|Soorpanakha@Shurpanakha; Mandodari|Mandodri@Mandodari; Maricha|Marich|Mareecha|Marichi@Maricha;
      Jatayu|Jatayus|Jatayoo|Jatayus@Jatayu; Sampati|Sampathi@Sampati; Shabari|Sabari|Shabri|Sabri|Sabari|Shabri@Shabari; Manthara|Kubja@Manthara; Valmiki|Valmeeki@Valmiki;
      Janaka|Janak|King Janaka@Janaka; Urmila|Urmilla@Urmila; Lava and Kusha|Lava|Kusha|Luv Kush|Lav Kush@Lava (Ramayana); Tataka|Tadaka|Taraka@Tataka;
      Ahalya|Ahilya@Ahalya; Trijata|Trijata@Trijata; Kabandha@Kabandha; Vishvamitra|Vishwamitra@Vishvamitra; Vasishtha|Vashistha|Vasistha@Vasishtha;
      Agastya|Agasthya@Agastya; Rishyasringa|Rishyashringa|Rishyasrnga@Rishyasringa; Nala@Nala (Ramayana);
      Nila@Nila (Ramayana); Sushena@Sushena; Atikaya@Atikaya; Prahasta@Prahasta; Mayasura|Maya@Mayasura`,
    legendary: ['Trijata', 'Sampati'],
    facts: {
      Trijata: 'A rakshasi who guarded Sita in Lanka but befriended her, and whose dream foretold Ravana\'s fall.',
      Sampati: 'The elder brother of Jatayu; with his wings burnt, he used his far sight to tell the vanaras where Sita was held.',
    },
  },
  {
    id: 'hist-mahabharata-character',
    category: 'history',
    prompt: 'Name a character from the Mahabharata',
    qualifier: 'Named characters of Vyasa\'s epic, Pandavas, Kauravas and others',
    answers: `
      Pandavas|Pandava@Pandava; Kauravas|Kaurava@Kaurava; Susharma|Trigarta Susharma@Susharma; Chitrasena@Chitrasena (Mahabharata); Dhrishtaketu@Dhrishtaketu; Takshaka@Takshaka; Janamejaya@Janamejaya; Vaishampayana@Vaishampayana; Ganga|Ganga Devi@Ganga (goddess); Vichitravirya@Vichitravirya; Dharma@Dharma; Vayu@Vayu; Indra@Indra; Surya@Surya; Agni@Agni; Parashurama|Parshuram@Parashurama; Dushala|Duhshala@Duhshala;
      Arjuna|Partha|Dhananjaya|Gandivadhari|Savyasachi|Phalguna|Arjun|Arjun@Arjuna; Bhima|Bheema|Bhimasena|Vrikodara@Bhima; Yudhishthira|Yudhisthir|Yudhishthra|Dharmaputra|Yudhishthir|Yudhisthira|Dharmaraja|Yudhishtir@Yudhishthira; Nakula|Nakul|Nakul@Nakula; Sahadeva|Sahdev|Sahadev@Sahadeva;
      Draupadi|Droupadi|Draupadhi|Yajnaseni|Panchaali|Panchali|Krishnaa@Draupadi; Krishna|Shri Krishna|Sri Krishna|Govinda|Madhava|Vasudeva|Keshava@Krishna; Karna|Radheya|Vasusena|Angaraj|Surya Putra|Karan@Karna; Duryodhana|Suyodhan|Duryodhan|Kauravaraj|Suyodhana|Duryodhan@Duryodhana; Dushasana|Dussasana|Dushasan|Duhshasana|Dussasana|Dushasan@Dushasana;
      Shakuni|Sakuni|Shakuni Mama|Gandharaj Shakuni|Sakuni@Shakuni; Bhishma|Bhisma|Devavrata|Gangaputra|Pitamah|Bheeshma@Bhishma; Drona|Dronacharya|Guru Drona|Dronacarya|Dronacharya|Guru Drona@Drona; Ashwatthama|Ashwathama|Aswatthama|Ashvatthama|Aswathama|Ashwathama|Aswatthama@Ashvatthama;
      Kripa|Kripacharya@Kripa; Kunti|Pritha|Kuntibhoja|Pritha@Kunti; Gandhari|Gandhaari|Gandhari Devi|Gandhaari@Gandhari; Dhritarashtra|Dhritrashtra|Dhritarastra|Dhritarashtra Maharaj|Dhritrashtra@Dhritarashtra; Pandu@Pandu; Vidura|Vidur|Vidur@Vidura;
      Vyasa|Ved Vyasa|Vedavyasa|Veda Vyasa|Krishna Dvaipayana|Ved Vyasa|Vedavyasa@Vyasa; Sanjaya@Sanjaya; Abhimanyu|Abhimanyu Arjun@Abhimanyu; Ghatotkacha|Ghatotkach|Ghatotkacha Bhima|Ghatotkach@Ghatotkacha; Hidimbi|Hidimba (female)@Hidimbi;
      Hidimba@Hidimba; Ekalavya|Eklavya|Ekalavya the archer|Eklavya@Ekalavya; Uttara@Uttara (Mahabharata); Subhadra|Subhadra Devi@Subhadra; Balarama|Balram|Baladeva|Balabhadra|Haladhara|Balram@Balarama; Satyaki|Yuyudhana@Satyaki;
      Drupada|Yajnasena@Drupada; Dhrishtadyumna|Dhrishtadyumna@Dhrishtadyumna; Shikhandi|Shikhandin|Sikhandi|Shikhandin@Shikhandi; Jayadratha|Jayadrath|Saindhava|Jayadrath@Jayadratha;
      Parikshit|Parikshita|Pariksit|Parikshita@Parikshit; Madri@Madri; Ulupi|Uloopi|Ulupi Nagakanya|Uloopi@Ulupi; Chitrangada@Chitrangada (princess); Barbarika|Barbarik@Barbarika;
      Iravan|Aravan@Iravan; Bhurishravas@Bhurishravas; Shalya|Salya@Shalya; Kritavarma@Kritavarma; Vikarna@Vikarna; Yuyutsu@Yuyutsu;
      Kichaka|Keechaka|Kichak|Keechaka@Kichaka; Virata|Matsya king Virata@Virata; Satyavati|Matsyagandha|Satyavathi|Yojanagandha|Matsyagandha@Satyavati; Shantanu|Santanu|Shantanu Maharaj|Shantanu@Shantanu; Amba@Amba (Mahabharata);
      Ambika@Ambika (Mahabharata); Ambalika@Ambalika; Sudeshna@Sudeshna; Bhagadatta@Bhagadatta; Shishupala|Sisupala|Shishupal|Sisupala@Shishupala; Jarasandha|Jarasandh|Jarasandha of Magadha|Jarasandh@Jarasandha;
      Dhaumya@Dhaumya`,
    tryhard: ['Barbarika'],
    legendary: ['Barbarika', 'Yuyutsu'],
    facts: {
      Barbarika: 'A folk-tradition warrior, grandson of Bhima, said to be able to end the war in one minute with just three arrows.',
      Yuyutsu: 'A son of Dhritarashtra by a maidservant who left his Kaurava brothers to join the Pandavas before the war.',
    },
  },
  {
    id: 'hist-mughal-emperor',
    category: 'history',
    prompt: 'Name an emperor of the Mughal Empire',
    qualifier: 'The 18 main emperors, from Babur (1526) to Bahadur Shah Zafar (1857)',
    strip: ['emperor'],
    closed: 18,
    answers: `
      Babur|Zahir ud-Din Muhammad Babur|Zaheeruddin Babur|Baber|Babar@Babur; Humayun|Humayoon|Nasir ud-Din Humayun|Humayun Badshah; Akbar|Akbar the Great|Akbar Mahan|Jalaluddin Akbar|Jalal ud-Din Akbar|Akbar-e-Azam|Shahenshah Akbar@Akbar; Jahangir|Jehangir|Salim|Nur ud-Din Jahangir|Prince Salim|Nuruddin Jahangir; Shah Jahan|Shahjahan|Shah Jehan|Khurram|Prince Khurram|Shahjehan|Shahjahan|Shah Jehan; Aurangzeb|Alamgir|Aurangzeb Alamgir|Aurangazeb|Aurungzeb|Alamgir I|Aurangzib|Muhi ud-Din Aurangzeb|Alamgir|Alamgir I@Aurangzeb;
      Bahadur Shah I|Bahadur Shah Alam|Shah Alam I|Bahadur Shah|Muazzam|Bahadur Shah Alam|Shah Alam I@Bahadur Shah I; Jahandar Shah|Jahandar|Jahandar Shah Bahadur; Farrukhsiyar|Farrukh Siyar|Farukhsiyar|Farrukhsiyar Badshah|Farrukhsiyar; Rafi ud-Darajat|Rafi-ud-Darjat@Rafi ud-Darajat;
      Rafi ud-Daulah|Shah Jahan II@Rafi ud-Daulah; Muhammad Shah|Muhammad Shah Rangila|Rangila|Mohammad Shah|Roshan Akhtar|Muhammad Shah Rangila|Rangila; Ahmad Shah Bahadur|Ahmad Shah@Ahmad Shah Bahadur;
      Alamgir II@Alamgir II; Shah Jahan III@Shah Jahan III; Shah Alam II|Shah Alam|Ali Gauhar@Shah Alam II; Akbar II|Akbar Shah II|Mirza Akbar|Akbar Shah II@Akbar II;
      Bahadur Shah II|Bahadur Shah Zafar|Bahadur Shah|Zafar|Bahadur Shah Zafar II|Abu Zafar Sirajuddin|Bahadur Shah Zafar|Bahadur Shah@Bahadur Shah II`,
    legendary: ['Rafi ud-Darajat', 'Rafi ud-Daulah'],
    facts: {
      'Rafi ud-Darajat': 'Became emperor in 1719 as a young man and reigned for only about three months.',
      'Rafi ud-Daulah': 'Ruled for just a few months in 1719, the second of two brothers to reign briefly that year.',
    },
  },
  {
    id: 'hist-freedom-fighter',
    category: 'history',
    prompt: 'Name an Indian freedom fighter',
    qualifier: 'Leaders and revolutionaries of the Indian independence movement, 1757 to 1947',
    answers: `
      Rani Durgavati|Durgavati@Rani Durgavati; Begum Hazrat Mahal|Hazrat Mahal@Begum Hazrat Mahal; Nana Sahib|Nana Saheb|Dhondu Pant@Nana Sahib; Kunwar Singh|Babu Kunwar Singh|Veer Kunwar Singh@Kunwar Singh; Maulana Mohammad Ali Jauhar|Mohammad Ali Jauhar|Maulana Mohammad Ali@Muhammad Ali Jauhar; Shaukat Ali|Maulana Shaukat Ali@Shaukat Ali (politician); Hakim Ajmal Khan@Hakim Ajmal Khan; Mohammad Ali Jinnah@Muhammad Ali Jinnah; Motilal Nehru|Pandit Motilal Nehru@Motilal Nehru; Chittaranjan Das|C R Das|Deshbandhu|Chitta Ranjan Das@Chittaranjan Das; Surendranath Banerjee|Surendranath Banerji|Surendra Nath Banerjee@Surendranath Banerjee; Gopinath Bordoloi|Gopinath Bardoloi@Gopinath Bordoloi; Sucheta Kripalani|Sucheta Kriplani@Sucheta Kripalani; Kamaladevi Chattopadhyay@Kamaladevi Chattopadhyay; Sardar Ajit Singh|Ajit Singh|Pagdi Sambhal Jatta@Ajit Singh (revolutionary); Kartar Singh Sarabha|Kartar Singh@Kartar Singh Sarabha; Batukeshwar Dutt|B K Dutt@Batukeshwar Dutt; Jatindra Nath Das|Jatin Das@Jatin Das; Bagha Jatin|Jatindranath Mukherjee@Jatindranath Mukherjee; Swami Vivekananda@Swami Vivekananda; Raja Ram Mohan Roy|Ram Mohan Roy@Ram Mohan Roy; Dayananda Saraswati|Swami Dayananda@Dayananda Saraswati; Shivaji Bhosale|Chhatrapati Shivaji|Shivaji Maharaj@Shivaji; Jhalkari Bai|Jhalkaribai@Jhalkaribai; Uda Devi|Udadevi Pasi@Uda Devi; Puli Thevar|Pulithevar@Puli Thevar; Maruthu Pandiyar|Marudhu Pandiyar@Marudhu Pandiyar; Kuyili@Kuyili; Dheeran Chinnamalai|Theerthagiri Sarkarai Mandradiar@Dheeran Chinnamalai;
      Mahatma Gandhi|Mohandas Karamchand Gandhi|M K Gandhi|Gandhiji|Mohandas K. Gandhi|Father of the Nation|Mahatma|Mohan Das Gandhi|Karamchand Gandhi|Gandhi|Mohandas Gandhi|MK Gandhi|Bapu@Mahatma Gandhi; Jawaharlal Nehru|Pandit Nehru|Pandit Jawaharlal Nehru|Jawahar Lal Nehru|Chacha Nehru|Nehru; Subhas Chandra Bose|Subhash Bose|Subhas Bose|Netaji Subhas Chandra Bose|Netaji Bose|Subash Chandra Bose|Subhash Chandra Bose|Subhash Chandra Bose|Netaji|Bose@Subhas Chandra Bose;
      Bhagat Singh|Shaheed Bhagat Singh|Shahid Bhagat Singh|Bhagath Singh|Sardar Bhagat Singh; Chandrashekhar Azad|Chandrashekar Azad|Chandra Shekhar Azad|Chandrasekhar Azad|Azad|Chandra Sekhar Azad|Chandra Shekhar Azad|Azad@Chandra Shekhar Azad; Vallabhbhai Patel|Sardar Patel|Vallabh Bhai Patel|Iron Man of India|Sardar Vallabhbhai Patel|Vallabhbhai Jhaverbhai Patel|Sardar Patel|Sardar Vallabhbhai Patel@Vallabhbhai Patel;
      Bal Gangadhar Tilak|Lokmanya Tilak|B G Tilak|Bal Gangadhar|Balgangadhar Tilak|Lokmanya Bal Gangadhar Tilak|Tilak|Lokmanya Tilak; Lala Lajpat Rai|Lajpat Rai|Punjab Kesari|Lion of Punjab|Lala Lajpatrai|Lajpat Rai; Bipin Chandra Pal|Bipin Pal|Bipinchandra Pal|Bipin Pal; Gopal Krishna Gokhale|Gokhale|G K Gokhale|Gopal Gokhale|Gokhale;
      Dadabhai Naoroji|Grand Old Man of India|Dadabhai Navroji|Naoroji|Naoroji; Rani Lakshmibai|Rani of Jhansi|Jhansi ki Rani|Laxmibai|Rani Laxmibai|Lakshmi Bai|Manikarnika|Jhansi Rani|Rani Lakshmi Bai|Lakshmibai|Rani of Jhansi|Jhansi ki Rani@Lakshmibai, Rani of Jhansi; Mangal Pandey|Mangal Pande|Mangalpandey;
      Tatya Tope|Tantia Tope|Tatia Tope|Tantya Tope|Ramchandra Pandurang Tope|Tantia Tope@Tatya Tope; Velu Nachiyar|Rani Velu Nachiyar|Veeramangai|Velunachiyar|Rani Velu Nachiyar@Velu Nachiyar; Kittur Chennamma|Rani Chennamma|Chennamma|Kittoor Rani Chennamma|Kittur Rani Chennamma|Kittur Rani|Rani Chennamma|Chennamma@Kittur Chennamma;
      Tipu Sultan|Tippu Sultan|Tiger of Mysore|Sultan Tipu|Tipu|Tiger of Mysore@Tipu Sultan; Abul Kalam Azad|Maulana Azad|Maulana Abul Kalam Azad|Abul Kalam Mohiyuddin Ahmed|Maulana Azad|Maulana Abul Kalam Azad@Abul Kalam Azad; Sarojini Naidu|Nightingale of India|Sarojini Chattopadhyay|Bharat Kokila|Nightingale of India;
      Rajendra Prasad|Dr Rajendra Prasad|Rajendra Babu|Deshratna; C. Rajagopalachari|Rajaji|Chakravarti Rajagopalachari|CR|C Rajagopalachari|Rajagopalachari|Rajaji|Rajagopalachari@C. Rajagopalachari; B. R. Ambedkar|Dr Ambedkar|Babasaheb|Bhimrao Ambedkar|Bhim Rao Ambedkar|Dr B R Ambedkar|Bhimrao Ramji Ambedkar|Ambedkar|Babasaheb Ambedkar|BR Ambedkar@B. R. Ambedkar;
      Abdul Ghaffar Khan|Frontier Gandhi|Badshah Khan@Abdul Ghaffar Khan; Rash Behari Bose; Sukhdev Thapar|Sukhdev|Shaheed Sukhdev|Sukhdev; Shivaram Rajguru|Rajguru|Shivram Rajguru|Shivaram Hari Rajguru|Rajguru;
      Ram Prasad Bismil|Bismil|Ram Prasad|Pandit Ram Prasad Bismil|Bismil; Ashfaqulla Khan|Ashfaqullah Khan|Ashfaq Ullah Khan|Ashfaqulla|Ashfaq|Ashfaqullah Khan; Khudiram Bose|Khudiram|Kshudiram Bose; Surya Sen|Masterda|Surya Sen Masterda|Surjya Sen|Masterda; Har Dayal|Lala Hardayal|Hardayal|Lala Har Dayal|Lala Har Dayal;
      Bhikaiji Cama|Madame Cama|Madam Cama|Bhikaji Cama|Bikhaiji Cama|Mother of Indian Revolution|Madame Cama|Madam Cama; Aruna Asaf Ali|Aruna Ganguly|Aruna Asaf|Grand Old Lady of the Independence Movement; Vinoba Bhave|Acharya Vinoba Bhave|Vinoba|Vinayak Narahari Bhave|Vinoba; Jayaprakash Narayan|JP|J P Narayan|Jai Prakash Narayan|Jaiprakash Narayan|Lok Nayak|JP Narayan|Loknayak; Annie Besant|Dr Annie Besant|Mrs Besant; Sri Aurobindo|Aurobindo Ghose|Aurobindo|Sri Aurobindo Ghose|Maharishi Aurobindo|Aurobindo Ghose|Aurobindo;
      Birsa Munda|Dharti Aba|Bhagwan Birsa|Birsa; Veerapandiya Kattabomman|Kattabomman|Veerapandya Kattabomman|Veera Pandiya Kattabomman|Veerapandiyan|Kattabomman|Veerapandiya Kattabomman@Veerapandiya Kattabomman; Alluri Sitarama Raju|Alluri Seetarama Raju|Alluri|Alluri Sitaramaraju|Manyam Veerudu|Alluri Sita Rama Raju|Alluri Sitarama Raju; Pingali Venkayya|Pingali Venkaiah|Pingali Venkayya|Pingali Venkaiyya;
      Udham Singh|Shaheed Udham Singh|Sardar Udham Singh|Ram Mohammad Singh Azad; Matangini Hazra; Kasturba Gandhi|Kasturba|Kasturbai|Ba|Kasturba Gandhi Ba|Kasturba; V. O. Chidambaram Pillai|VO Chidambaram Pillai|Chidambaram Pillai|VOC@V. O. Chidambaram Pillai;
      Subramania Bharati|Bharathiyar|Subramanya Bharathi|Bharati|Subramania Bharathi|Mahakavi Bharathiyar|Bharathi|Subramaniam Bharathi|Subramanya Bharathi|Bharathiyar|Subramania Bharathi@Subramania Bharati; Sangolli Rayanna|Rayanna|Sangolli Rayana|Sangolli Rayanna Hero; Rani Gaidinliu|Gaidinliu; Pazhassi Raja|Kerala Varma Pazhassi Raja@Pazhassi Raja;
      Durgabai Deshmukh; Lal Bahadur Shastri|Shastri; Maharana Pratap? ; Kanaklata Barua|Kanaklata Barua@Kanaklata Barua; Ullaskar Dutta;
      Vasudev Balwant Phadke|Vasudev Balwant Phadke@Vasudev Balwant Phadke; Rani Abbakka|Abbakka|Abbakka Rani|Abbakka Chowta|Abbakka Devi|Abbakka Chowta@Abbakka Chowta;
      Madan Lal Dhingra|Madan Lal Dhingra@Madan Lal Dhingra; Pritilata Waddedar|Pritilata Waddedar@Pritilata Waddedar; Vir Narayan Singh`.replace(/; Maharana Pratap\? ;/, ';').replace(/; Lala Hardayal Singh;/, ';').replace(/; Vir Narayan Singh$/, '').replace('Pritilata Waddedar|Pritilata Waddedar@', 'Pritilata Waddedar@').replace('Madan Lal Dhingra|Madan Lal Dhingra@', 'Madan Lal Dhingra@').replace('Kanaklata Barua|Kanaklata Barua@', 'Kanaklata Barua@').replace('Vasudev Balwant Phadke|Vasudev Balwant Phadke@', 'Vasudev Balwant Phadke@'),
    legendary: ['Matangini Hazra', 'Pingali Venkayya'],
    facts: {
      'Matangini Hazra': 'A Bengal veteran of the movement who led a procession at Tamluk in 1942 carrying the national flag.',
      'Pingali Venkayya': 'A man from Andhra who designed the flag that became the basis for India\'s national flag.',
    },
  },
  {
    id: 'hist-indian-president',
    category: 'history',
    prompt: 'Name a President of India',
    qualifier: 'Elected Presidents since 1950, up to 2025; acting presidents do not count',
    strip: ['president'],
    closed: 15,
    answers: `
      Rajendra Prasad|Rajendra Babu|Dr. Rajendra Prasad|Dr Rajendra Prasad; Sarvepalli Radhakrishnan|Dr Radhakrishnan|Dr S Radhakrishnan|S Radhakrishnan|Sarvepalli Radhakrishna|Radhakrishnan|S. Radhakrishnan@Sarvepalli Radhakrishnan; Zakir Husain|Zakir Hussein|Zakir Hussain|Dr Zakir Husain@Zakir Husain (politician);
      V. V. Giri|V.V. Giri|V V Giri|Varahagiri Venkata Giri|VV Giri|Varahagiri Venkata Giri|Giri@V. V. Giri; Fakhruddin Ali Ahmed|Fakhruddin Ali Ahmad|Fakhrudin Ali Ahmed|Fakhruddin Ali|Fakhruddin Ahmed; Neelam Sanjiva Reddy|N Sanjiva Reddy|Neelam Sanjeeva Reddy|Sanjeeva Reddy|Sanjiva Reddy|N. Sanjiva Reddy@Neelam Sanjiva Reddy;
      Zail Singh|Gyani Zail Singh|Zail Singh Giani|Giani Zail Singh@Zail Singh; R. Venkataraman|R Venkataraman|R. Venkatraman|Venkataraman|Ramaswamy Venkataraman@R. Venkataraman; Shankar Dayal Sharma|Shankar Dayal|S D Sharma|Shankar Dayal Sarma;
      K. R. Narayanan|K R Narayanan|Kocheril Raman Narayanan|K.R. Narayanan|Narayanan|KR Narayanan@K. R. Narayanan; A. P. J. Abdul Kalam|A.P.J. Abdul Kalam|Missile Man|People's President|Dr Kalam|Dr APJ Abdul Kalam|Avul Pakir Jainulabdeen Abdul Kalam|A P J Abdul Kalam|Abdul Kalam|Kalam|APJ Abdul Kalam@A. P. J. Abdul Kalam;
      Pratibha Patil|Pratibha Devi Singh Patil|Smt Pratibha Patil|Pratibha Devisingh Patil; Pranab Mukherjee|Pranab Kumar Mukherjee|Pranab Mukerjee|Pranab Da|Pranab; Ram Nath Kovind|Ramnath Kovind|Ram Nath Kovid|Kovind; Droupadi Murmu|Draupadi Murmu|Droupadi|Smt Droupadi Murmu|Murmu`,
    legendary: ['Fakhruddin Ali Ahmed', 'V. V. Giri'],
    facts: {
      'Fakhruddin Ali Ahmed': 'The second President to die in office, in 1977.',
      'V. V. Giri': 'The only President elected as an independent candidate, in the close 1969 contest.',
    },
  },
  {
    id: 'hist-indian-dynasty',
    category: 'history',
    prompt: 'Name a dynasty or empire that ruled part of India',
    qualifier: 'Ruling dynasties and empires of the Indian subcontinent before 1858',
    strip: ['dynasty', 'empire'],
    missingTier: 'deep',
    answers: `
      Kalinga|Kalinga Kingdom@Kalinga (historical region); Magadha|Magadha Empire@Magadha; Kosala|Kosala Kingdom@Kosala; Licchavi|Lichchavi@Licchavi (kingdom); Kamarupa|Kamrup@Kamarupa kingdom; Reddy dynasty|Reddys|Reddi dynasty@Reddy dynasty; Eastern Chalukya|Eastern Chalukyas|Vengi Chalukyas@Eastern Chalukyas; Western Chalukya|Western Chalukyas|Kalyani Chalukya@Western Chalukya Empire; Saluva dynasty|Saluvas@Saluva dynasty; Tuluva dynasty|Tuluva@Tuluva dynasty; Sangama dynasty|Sangama@Sangama dynasty; Aravidu dynasty|Aravidu@Aravidu dynasty; Madurai Nayak|Madurai Nayaks@Madurai Nayak dynasty; Keladi Nayaka|Keladi|Ikkeri Nayaks@Keladi Nayaka kingdom; Kingdom of Mysore|Mysore Kingdom|Mysore@Kingdom of Mysore; Bijapur Sultanate|Adil Shahi|Adil Shahis@Bijapur Sultanate; Golconda Sultanate|Qutb Shahi|Qutb Shahis@Golconda Sultanate; Ahmednagar Sultanate|Nizam Shahi|Ahmadnagar Sultanate@Ahmednagar Sultanate; Bidar Sultanate|Barid Shahi@Bidar Sultanate; Gujarat Sultanate@Gujarat Sultanate; Malwa Sultanate@Malwa Sultanate; Bengal Sultanate@Bengal Sultanate; Jaunpur Sultanate|Sharqi dynasty|Jaunpur@Jaunpur Sultanate; Sur Empire|Suri dynasty|Sur dynasty@Sur Empire; Hyderabad State|Nizam of Hyderabad|Nizams|Asaf Jahi@Hyderabad State; Peshwa|Peshwas@Peshwa; Holkar|Holkars|Holkar dynasty@Holkar dynasty; Scindia|Sindhia|Scindias@Scindia; Gaekwad|Gaekwads|Gaekwad dynasty@Gaekwad dynasty; Kingdom of Travancore|Travancore@Travancore; Kingdom of Cochin|Cochin|Kochi@Kingdom of Cochin; Zamorin|Zamorins|Samoothiri@Zamorin of Calicut; Rajput|Rajputs@Rajput; Indo-Scythians|Saka|Sakas@Indo-Scythians; Indo-Parthian Kingdom|Indo-Parthians|Pahlavas@Indo-Parthian Kingdom; Ikshvaku dynasty|Ikshvaku|Ikshvakus@Ikshvaku dynasty; Vishnukundina dynasty|Vishnukundin@Vishnukundina dynasty; Matsya Kingdom|Matsya@Matsya Kingdom; Alupas|Alupa dynasty|Alupa@Alupas; Shilahara dynasty|Shilahara|Silhara@Shilahara dynasty; Kalabhra dynasty|Kalabhras|Kalabhra@Kalabhras; Karkota dynasty|Karkota|Karkota Empire@Karkota Empire; Dogra dynasty|Dogra|Dogras@Dogra dynasty; Misl|Misls|Sikh Misls@Misl; Talpur dynasty|Talpur|Talpurs@Talpur dynasty; Kalhora dynasty|Kalhora@Kalhora dynasty; Koch dynasty|Koch|Koch kingdom@Koch dynasty; Kingdom of Manipur|Manipur Kingdom|Meitei Kingdom@Kingdom of Manipur; Jaintia Kingdom|Jaintia@Jaintia Kingdom; Chutia kingdom|Chutia@Chutia kingdom; Kachari Kingdom|Dimasa Kingdom|Kachari@Kachari Kingdom;
      Maurya Empire|Mauryan|Maurya; Gupta Empire|Gupta|Guptas; Chola dynasty|Cholas|Chola@Chola dynasty; Chera dynasty|Cheras|Chera; Pandya dynasty|Pandyas|Pandya;
      Pallava dynasty|Pallavas|Pallava; Chalukya dynasty|Chalukya|Chalukyas; Rashtrakuta dynasty|Rashtrakuta|Rashtrakutas; Hoysala Empire|Hoysala|Hoysalas;
      Kadamba dynasty|Kadamba|Kadambas; Western Ganga dynasty|Ganga|Gangas@Western Ganga dynasty; Vijayanagara Empire|Vijayanagara|Vijayanagar;
      Bahmani Sultanate|Bahmani|Bahmanis; Satavahana dynasty|Satavahana|Satavahanas; Kushan Empire|Kushan|Kushana; Shunga Empire|Sunga|Shunga;
      Kanva dynasty|Kanva|Kanvas; Nanda Empire|Nanda dynasty|Nanda|Nandas; Haryanka dynasty|Haryanka; Shaishunaga dynasty|Shishunaga|Shishunaga dynasty;
      Pala Empire|Pala|Palas; Sena dynasty|Sena|Senas; Gurjara-Pratihara dynasty|Pratihara|Gurjara-Pratihara|Pratiharas; Paramara dynasty|Paramara|Parmar;
      Chahamana dynasty|Chauhan|Chauhans|Chahamana; Chaulukya dynasty|Solanki|Solankis|Chaulukya; Chandela dynasty|Chandela|Chandelas;
      Kakatiya dynasty|Kakatiya|Kakatiyas; Seuna dynasty|Yadava|Yadavas|Seuna@Seuna (Yadava) dynasty; Mughal Empire|Mughal|Mughals; Maratha Empire|Maratha|Marathas;
      Sikh Empire|Sikh; Ahom dynasty|Ahom|Ahoms; Delhi Sultanate|Delhi Sultan; Vakataka dynasty|Vakataka|Vakatakas; Maukhari dynasty|Maukhari|Maukharis;
      Pushyabhuti dynasty|Vardhana dynasty|Harsha's dynasty@Pushyabhuti dynasty; Gahadavala dynasty|Gahadavala|Gahadvala; Wadiyar dynasty|Wodeyar|Wadiyar|Wodeyars@Wadiyar dynasty;
      Kalachuri dynasty|Kalachuri|Kalachuris@Kalachuris of Kalyani; Eastern Ganga dynasty|Eastern Ganga; Indo-Greek Kingdom|Indo-Greeks|Indo-Greek; Hindu Shahi|Shahi dynasty@Hindu Shahis;
      Khalji dynasty|Khilji|Khalji|Khilji dynasty; Tughlaq dynasty|Tughluq|Tughlaq|Tughlaq dynasty@Tughlaq dynasty; Lodi dynasty|Lodi|Lodis@Lodi dynasty;
      Sayyid dynasty|Sayyid|Sayyids@Sayyid dynasty; Mamluk dynasty (Delhi)|Slave dynasty|Mamluk dynasty|Mamluk@Mamluk dynasty (Delhi); Western Satraps|Kshatrapas|Saka Western Satraps@Western Satraps`,
    tryhard: ['Vakataka dynasty'],
    legendary: ['Vakataka dynasty', 'Maukhari dynasty'],
    facts: {
      'Vakataka dynasty': 'Ruled the Deccan in the 3rd to 5th centuries and sponsored some of the finest Ajanta caves.',
      'Maukhari dynasty': 'Ruled from Kannauj in the 6th century, and later fought for the same land that Harsha would take.',
    },
  },
  {
    id: 'hist-british-monarch',
    category: 'history',
    prompt: 'Name a King or Queen of England or Britain since 1066',
    qualifier: 'Crowned or regnant monarchs from William the Conqueror to Charles III',
    strip: ['king', 'queen'],
    answers: `
      William I|William the Conqueror|William 1|William of Normandy|William the Bastard|William the Conqueror@William the Conqueror; William II|William Rufus@William II of England; Henry I|Henry Beauclerc@Henry I of England;
      Stephen|King Stephen@Stephen, King of England; Matilda|Empress Matilda|Maud@Empress Matilda; Henry II|Henry 2|Henry Curtmantle|Henry Plantagenet@Henry II of England;
      Richard I|Richard the Lionheart|Richard Coeur de Lion|Richard 1|Richard the Lionheart|Richard Lionheart|Lionheart@Richard I of England; John|King John|John Lackland@John, King of England; Henry III@Henry III of England;
      Edward I|Edward 1|Edward Longshanks|Hammer of the Scots|Longshanks@Edward I of England; Edward II@Edward II of England; Edward III|Edward 3@Edward III of England; Richard II@Richard II of England;
      Henry IV@Henry IV of England; Henry V|Henry 5@Henry V of England; Henry VI@Henry VI of England; Edward IV@Edward IV of England; Edward V@Edward V of England;
      Richard III|Richard 3@Richard III of England; Henry VII|Henry 7|Henry Tudor@Henry VII of England; Henry VIII|Henry 8|Henry the Eighth@Henry VIII of England; Edward VI|Edward 6@Edward VI of England;
      Lady Jane Grey|Jane Grey|Queen Jane|Nine Days' Queen@Lady Jane Grey; Mary I|Mary Tudor|Mary 1|Queen Mary I|Bloody Mary@Mary I of England; Elizabeth I|Elizabeth 1|Virgin Queen|Elizabeth Tudor|Queen Elizabeth I|Queen Elizabeth the First|Good Queen Bess|Gloriana@Elizabeth I;
      James I|James 1|James VI and I|James VI@James VI and I; Charles I|Charles 1@Charles I of England; Charles II|Charles 2|Merry Monarch@Charles II of England; James II@James II of England;
      William III|William of Orange@William III of England; Mary II@Mary II of England; Anne|Queen Anne|Anne Stuart|Queen Anne@Anne, Queen of Great Britain;
      George I|George 1@George I of Great Britain; George II|George 2@George II of Great Britain; George III|George 3|Mad King George|Farmer George|King George III@George III; George IV|George 4|Prinny@George IV; William IV|William 4|Sailor King@William IV;
      Victoria|Alexandrina Victoria|Empress of India|Victoria Regina|Queen Victoria@Queen Victoria; Edward VII|King Edward VII|Edward 7|Bertie; George V|King George V|George 5; Edward VIII|King Edward VIII|Edward 8|Duke of Windsor; George VI|King George VI|George 6|Albert Frederick Arthur George; Elizabeth II|Queen Elizabeth 2|Elizabeth 2|Elizabeth the Second|Lilibet|Her Majesty|Queen Elizabeth II|Queen Elizabeth; Charles III|King Charles|Charles 3|Charles Philip Arthur George|Prince Charles|King Charles III`,
    legendary: ['Edward V', 'Lady Jane Grey'],
    facts: {
      'Edward V': 'Was king for about 11 weeks in 1483, aged 12, and was never crowned.',
      'Lady Jane Grey': 'Proclaimed queen in 1553 and reigned for only nine days, giving her the nickname the Nine Days\' Queen.',
    },
  },
  {
    id: 'hist-roman-emperor',
    category: 'history',
    prompt: 'Name a Roman emperor',
    qualifier: 'Emperors of Rome from Augustus to Romulus Augustulus, including usurpers who held the throne',
    strip: ['emperor'],
    answers: `
      Pupienus@Pupienus; Balbinus@Balbinus; Trebonianus Gallus@Trebonianus Gallus; Quintillus@Quintillus; Numerian@Numerian; Carinus@Carinus; Maximinus Daia|Maximinus Daza@Maximinus Daza; Severus II@Severus II; Valentinian II@Valentinian II; Valentinian III@Valentinian III; Marcian@Marcian; Leo I|Leo the Thracian@Leo I the Thracian; Majorian@Majorian; Anthemius@Anthemius; Olybrius@Olybrius; Glycerius@Glycerius; Julius Nepos|Nepos@Julius Nepos; Libius Severus@Libius Severus; Petronius Maximus@Petronius Maximus; Avitus@Avitus; Magnus Maximus|Maximus@Magnus Maximus; Magnentius@Magnentius; Vetranio@Vetranio;
      Augustus|Caesar Augustus|Gaius Octavius|Gaius Julius Caesar Octavianus|Octavian|Octavius@Augustus; Tiberius|Tiberius Caesar|Tiberius Julius Caesar@Tiberius; Caligula|Gaius Caesar|Gaius Caligula|Gaius Julius Caesar Germanicus|Gaius@Caligula; Claudius|Tiberius Claudius Caesar|Claudius Caesar@Claudius; Nero|Nero Claudius Caesar|Emperor Nero@Nero; Galba@Galba; Otho@Otho; Vitellius@Vitellius;
      Vespasian|Titus Flavius Vespasianus|Vespasianus@Vespasian; Titus@Titus; Domitian@Domitian; Nerva@Nerva; Trajan|Marcus Ulpius Traianus|Traianus@Trajan; Hadrian|Publius Aelius Hadrianus|Hadrianus@Hadrian; Antoninus Pius@Antoninus Pius;
      Marcus Aurelius|Marcus Aurelius Antoninus|Marcus Annius Verus@Marcus Aurelius; Lucius Verus@Lucius Verus; Commodus|Lucius Aelius Aurelius Commodus@Commodus; Pertinax@Pertinax; Didius Julianus|Julianus@Didius Julianus;
      Septimius Severus|Severus@Septimius Severus; Caracalla@Caracalla; Geta|Publius Septimius Geta@Publius Septimius Geta; Macrinus@Macrinus;
      Elagabalus|Heliogabalus|Elagabalus Sol|Varius Avitus|Heliogabalus@Elagabalus; Severus Alexander|Alexander Severus@Severus Alexander; Maximinus Thrax|Maximinus@Maximinus Thrax;
      Gordian I@Gordian I; Gordian II@Gordian II; Gordian III@Gordian III; Philip the Arab|Philip I@Philip the Arab; Decius@Decius;
      Valerian@Valerian (emperor); Gallienus@Gallienus; Claudius Gothicus|Claudius II@Claudius Gothicus; Aurelian@Aurelian; Tacitus@Tacitus (emperor);
      Probus@Probus (emperor); Carus@Carus; Diocletian|Diocletianus|Gaius Aurelius Valerius Diocletianus@Diocletian; Maximian@Maximian; Constantius Chlorus|Constantius I@Constantius Chlorus; Galerius@Galerius;
      Constantine the Great|Constantine|Constantine 1|Flavius Valerius Constantinus|Constantine I|Constantine@Constantine the Great; Maxentius@Maxentius; Licinius@Licinius; Constantine II@Constantine II (emperor);
      Constans|Constans I@Constans; Constantius II@Constantius II; Julian|Flavius Claudius Julianus|Julian the Philosopher|Julian the Apostate@Julian (emperor); Jovian@Jovian (emperor); Valentinian I@Valentinian I;
      Valens@Valens; Gratian@Gratian; Theodosius I|Theodosius|Theodosius 1|Flavius Theodosius|Theodosius the Great|Theodosius@Theodosius I; Honorius@Honorius (emperor); Arcadius@Arcadius;
      Romulus Augustulus|Romulus@Romulus Augustulus`,
    legendary: ['Didius Julianus'],
    facts: { 'Didius Julianus': 'Won the throne in 193 AD by outbidding rivals at an auction run by the Praetorian Guard, and lasted about two months.' },
  },
  {
    id: 'hist-pharaoh',
    category: 'history',
    prompt: 'Name a pharaoh of ancient Egypt',
    qualifier: 'Rulers of ancient Egypt from Narmer to Cleopatra',
    strip: ['pharaoh'],
    answers: `
      Amenhotep I@Amenhotep I; Seti II@Seti II; Twosret|Tausret@Twosret; Senusret II@Senusret II; Ramesses IV@Ramesses IV; Ramesses XI@Ramesses XI; Ptolemy III|Ptolemy III Euergetes@Ptolemy III Euergetes; Ptolemy V|Ptolemy V Epiphanes@Ptolemy V Epiphanes; Ptolemy XII|Ptolemy XII Auletes@Ptolemy XII Auletes; Caesarion|Ptolemy XV Caesarion|Ptolemy XV@Caesarion; Nectanebo I@Nectanebo I; Psamtik II@Psamtik II; Shabaka@Shabaka; Shebitku@Shebitku; Tantamani|Tanutamun@Tantamani; Osorkon II@Osorkon II; Seqenenre Tao|Seqenenre@Seqenenre Tao; Kamose@Kamose; Huni@Huni; Sekhemkhet@Sekhemkhet; Neferirkare Kakai|Neferirkare@Neferirkare Kakai; Nyuserre Ini|Nyuserre@Nyuserre Ini; Neferefre@Neferefre; Pepi I|Pepy I@Pepi I Meryre;
      Narmer|Menes|Meni|Menes@Narmer; Djoser|Zoser|Netjerikhet|Djeser|Tcheser|Zoser|Netjerikhet@Djoser; Sneferu|Snefru|Snofru|Seneferu|Snefru|Snofru@Sneferu; Khufu|Kheops|Cheops|Khufu Great Pyramid|Cheops@Khufu; Khafre|Chephren|Khefren|Rakhaef|Chephren@Khafre; Menkaure|Mycerinus|Menkaura|Menkheres|Mycerinus@Menkaure;
      Pepi II|Pepy II|Pepi II Neferkare@Pepi II Neferkare; Mentuhotep II|Nebhepetre Mentuhotep@Mentuhotep II; Senusret I|Sesostris I@Senusret I;
      Senusret III|Sesostris III@Senusret III; Amenemhat III@Amenemhat III; Sobekneferu|Neferusobek@Sobekneferu; Ahmose I|Ahmose@Ahmose I;
      Thutmose I|Tuthmosis I|Thutmosis I@Thutmose I; Thutmose II|Tuthmosis II@Thutmose II; Hatshepsut|Hatchepsut|Hatsheput|Hatshepsut Khnemetamun|Hatshepsu@Hatshepsut; Thutmose III|Tuthmosis III|Thutmosis III|Thothmes III|Napoleon of Egypt|Tuthmosis III@Thutmose III;
      Amenhotep II|Amenophis II@Amenhotep II; Amenhotep III|Amenophis III|Amenhotep 3|Amenhotep the Magnificent|Amenophis III@Amenhotep III; Akhenaten|Echnaton|Akhnaten|Amenhotep IV|Akhenaton|Ikhnaton|Amenhotep IV|Akhenaton|Ikhnaton@Akhenaten;
      Smenkhkare|Smenkhkara@Smenkhkare; Tutankhamun|Tutankhamon|Tutenkhamun|Tutankhaten|Tutankhamun the boy king|Boy King|King Tut|Tutankhamen|Tut@Tutankhamun; Ay@Ay (pharaoh); Horemheb|Haremhab@Horemheb; Ramesses I|Ramses I@Ramesses I;
      Seti I|Sethos I|Seti 1|Sety I|Sethos I@Seti I; Ramesses II|Ramses 2|Rameses|Ramses|Ozymandias|Ramses the Great|Rameses the Great|Rameses 2|Ramses II|Rameses II|Ramesses the Great@Ramesses II; Merneptah|Merenptah|Merneptah Baenre|Merenptah@Merneptah; Ramesses III|Ramses III|Ramses 3|Rameses III|Ramses III@Ramesses III;
      Psamtik I|Psammetichus I@Psamtik I; Necho II|Necho@Necho II; Apries|Wahibre@Apries; Amasis II|Ahmose II@Amasis II; Nectanebo II@Nectanebo II;
      Cleopatra VII|Queen Cleopatra|Cleopatra Philopator|Cleopatra 7|Cleopatra@Cleopatra; Ptolemy I Soter|Ptolemy I@Ptolemy I Soter; Taharqa|Taharka@Taharqa; Shoshenq I|Shishak|Sheshonk I@Shoshenq I;
      Teti|Teti I@Teti; Unas|Unis@Unas; Userkaf@Userkaf; Sahure@Sahure; Djedefre|Radjedef@Djedefre; Shepseskaf@Shepseskaf; Hor-Aha|Aha@Hor-Aha;
      Amenemhat I@Amenemhat I; Thutmose IV|Tuthmosis IV@Thutmose IV; Khasekhemwy@Khasekhemwy; Psusennes I@Psusennes I; Piye|Piankhi@Piye;
      Ptolemy II Philadelphus|Ptolemy II@Ptolemy II Philadelphus; Nefertiti@Nefertiti`.replace('; Nefertiti@Nefertiti', ''),
    legendary: ['Sobekneferu', 'Khasekhemwy'],
    facts: {
      Sobekneferu: 'Probably the first woman confirmed to have ruled Egypt as pharaoh, at the end of the 12th Dynasty.',
      Khasekhemwy: 'The last king of the Second Dynasty, who reunited Egypt after a period of unrest.',
    },
  },
  {
    id: 'hist-ancient-civilization',
    category: 'history',
    prompt: 'Name an ancient civilisation or empire',
    qualifier: 'Peoples and states of the ancient and early medieval world, before about 600 AD in the Old World or 1500 in the Americas',
    strip: ['civilization', 'civilisation', 'empire', 'ancient'],
    answers: `
      Ancient China|Chinese|Chinese civilization|Ancient Chinese@History of China; Hyksos@Hyksos; Philistines|Philistine@Philistines; Amorites|Amorite@Amorites; Canaanites|Canaanite@Canaanites; Bactrian|Bactria|Bactrians@Bactria; Tiwanaku|Tiahuanaco@Tiwanaku; Wari|Huari@Wari Empire; Chavín|Chavin@Chavín culture; Toltec|Toltecs@Toltec; Mixtec|Mixtecs@Mixtec; Cahokia@Cahokia; Hopewell|Hopewell culture@Hopewell tradition; Jomon|Jōmon@Jōmon period; Yayoi@Yayoi period; Goguryeo@Goguryeo; Funan@Funan; Champa|Cham@Champa; Nok|Nok culture@Nok culture; Numidia|Numidian|Numidians@Numidia; Garamantes|Garamantian@Garamantes; Meroë|Meroe|Meroitic@Meroë; Punt|Land of Punt@Land of Punt; Medes|Median|Media@Medes; Chaldean|Chaldeans|Chaldea@Chaldea; Ebla|Eblaite@Ebla; Ugarit|Ugaritic@Ugarit; Anglo-Saxon|Anglo-Saxons@Anglo-Saxons; Franks|Frankish|Franconian@Franks; Goths|Gothic|Gothic peoples@Goths; Visigoths|Visigoth@Visigoths; Vandals|Vandal@Vandals; Huns|Hun@Huns; Gauls|Gaul|Gallic@Gauls; Picts|Pictish|Pict@Picts; Sarmatians|Sarmatian@Sarmatians; Xiongnu|Hsiung-nu@Xiongnu; Kushan|Kushans|Kushan Empire@Kushan Empire; Sogdian|Sogdians|Sogdiana@Sogdia;
      Egyptian|Egyptians|Egyptian civilization|Egyptian civilisation|Ancient Egyptians|Egypt|Ancient Egypt@Ancient Egypt; Mesopotamian|Mesopotamians|Mesopotamian civilization|Mesopotamia|Fertile Crescent|Mesopotamia@Mesopotamia; Sumerian|Sumerians|Sumerian civilization|Sumeria|Sumer|Sumerians@Sumer; Akkadian|Akkad@Akkadian Empire;
      Babylonian|Babylonians|Babylon|Babylonian Empire|Babylonian civilization|Babylon|Babylonia@Babylonia; Assyrian|Assyrians|Assyrian Empire|Assyrian civilization|Assyria@Assyria; Indus Valley|Indus Valley Civilization|Indus Valley Civilisation|Harappan civilization|Harappan civilisation|Harappa and Mohenjo-daro|IVC|Indus Civilization|Harappa|Mohenjo-daro|Mohenjo Daro|Harappan|Harappan|Indus|Indus Valley Civilisation|Harappa@Indus Valley Civilisation;
      Persian|Persians|Persian Empire|Ancient Persia|Persian civilization|Persia|Achaemenid|Achaemenid Empire@Achaemenid Empire; Greek|Greeks|Ancient Greeks|Greek civilization|Greek civilisation|Hellenic|Greece|Ancient Greece@Ancient Greece; Roman|Romans|Ancient Romans|Roman civilization|Roman civilisation|Roman Empire|Roman Republic|Rome|Ancient Rome@Ancient Rome;
      Phoenician|Phoenicians|Phoenician civilization|Phoenicians|Phoenicia@Phoenicia; Minoan|Minoans|Minoan civilization|Minoan Crete|Crete|Minoans@Minoan civilization; Mycenaean|Mycenaeans@Mycenaean Greece; Hittite|Hittites@Hittites;
      Etruscan|Etruscans@Etruscan civilization; Carthaginian|Carthage|Carthaginians@Ancient Carthage; Maya|Mayans|Mayan civilization|Maya civilisation|Ancient Maya|Mayan|Mayans@Maya civilization;
      Aztec|Aztecs|Aztec civilization|Aztec Empire|Mexica|Aztecs@Aztec Empire; Inca|Incas|Inca Empire|Incan Empire|Inca civilization|Tawantinsuyu|Incas|Incan@Inca Empire; Olmec|Olmecs@Olmecs; Zapotec|Zapotecs@Zapotec civilization; Teotihuacan@Teotihuacan;
      Nazca|Nasca@Nazca culture; Moche|Mochica@Moche culture; Caral|Norte Chico@Caral-Supe civilization; Kushite|Kush|Nubia|Nubian@Kingdom of Kush;
      Aksumite|Aksum|Axum@Kingdom of Aksum; Parthian|Parthia|Parthians@Parthian Empire; Sasanian|Sassanid|Sasanian Empire@Sasanian Empire; Scythian|Scythians@Scythians;
      Celtic|Celts|Celt@Celts; Thracian|Thracians|Thrace@Thracians; Dacian|Dacians|Dacia@Dacia; Elamite|Elam@Elam; Urartian|Urartu@Urartu; Lydian|Lydia@Lydia;
      Phrygian|Phrygia@Phrygia; Nabataean|Nabataeans|Nabatean@Nabataeans; Mitanni|Mitannian@Mitanni; Kassite|Kassites@Kassites; Khmer|Khmer Empire@Khmer Empire;
      Ancestral Puebloan|Anasazi|Ancestral Puebloans@Ancestral Puebloans; Mississippian|Mississippian culture@Mississippian culture; Vedic|Vedic civilisation@Vedic period;
      Dilmun@Dilmun; Maurya|Mauryan|Mauryan Empire|Maurya Empire|Mauryas|Ashoka Empire|Mauryan Empire|Maurya Empire@Maurya Empire; Gupta|Gupta Empire|Guptas|Gupta dynasty|Golden Age of India|Gupta Empire@Gupta Empire; Han|Han dynasty|Han China|Han Empire|Han Chinese|Han dynasty|Han China@Han dynasty;
      Macedonian|Macedon|Macedonia|Macedonian Empire@Macedonia (ancient kingdom); Seleucid|Seleucids|Seleucid Empire@Seleucid Empire; Hellenistic|Hellenistic Greece@Hellenistic period`,
    legendary: ['Caral', 'Dilmun'],
    facts: {
      Caral: 'A city in Peru, about 5,000 years old, among the earliest in the Americas, built with no sign of pottery or walls of war.',
      Dilmun: 'A Bronze Age trading land in the Persian Gulf, linked to Bahrain, which Sumerian poems described as a paradise.',
    },
  },
  {
    id: 'hist-explorer',
    category: 'history',
    prompt: 'Name a famous explorer or traveller',
    qualifier: 'Explorers, navigators and travellers from history, not astronauts',
    strip: ['explorer'],
    answers: `
      Sven Hedin@Sven Hedin; Francisco de Orellana|Orellana@Francisco de Orellana; Juan Sebastián Elcano|Juan Sebastian Elcano|Elcano@Juan Sebastián Elcano; Giovanni da Verrazzano|Verrazzano|Verrazano@Giovanni da Verrazzano; Álvar Núñez Cabeza de Vaca|Cabeza de Vaca|Alvar Nunez Cabeza de Vaca@Álvar Núñez Cabeza de Vaca; Louis Antoine de Bougainville|Bougainville@Louis Antoine de Bougainville; Semyon Dezhnev|Dezhnev|Semen Dezhnev@Semyon Dezhnev; Nikolai Przhevalsky|Przhevalsky|Przewalski the explorer@Nikolai Przhevalsky; Aurel Stein|Marc Aurel Stein|Sir Aurel Stein@Aurel Stein; John Hanning Speke|Speke@John Hanning Speke; Samuel Baker|Samuel White Baker|Sir Samuel Baker@Samuel White Baker; Diogo Cão|Diogo Cao@Diogo Cão; Gil Eanes@Gil Eanes; Afonso de Albuquerque|Albuquerque@Afonso de Albuquerque; Pêro da Covilhã|Pero da Covilha@Pêro da Covilhã; Richard E. Byrd|Richard Byrd|Admiral Byrd@Richard E. Byrd; Ranulph Fiennes|Sir Ranulph Fiennes@Ranulph Fiennes; Reinhold Messner|Messner@Reinhold Messner; George Mallory|Mallory@George Mallory; Bachendri Pal@Bachendri Pal; Bjarni Herjólfsson|Bjarni Herjolfsson@Bjarni Herjólfsson; Brendan the Navigator|Saint Brendan|St Brendan@Brendan the Navigator; William of Rubruck|Rubruck@William of Rubruck; Odoric of Pordenone|Odoric@Odoric of Pordenone; Giovanni da Pian del Carpine|Carpini|John of Plano Carpini@Giovanni da Pian del Carpine; Benjamin of Tudela@Benjamin of Tudela; Al-Idrisi|Idrisi|Muhammad al-Idrisi@Muhammad al-Idrisi; Xu Xiake|Hsu Hsia-k'o@Xu Xiake; Wang Dayuan@Wang Dayuan; Frederick Cook|Dr Cook@Frederick Cook; Francisco Vázquez de Coronado|Coronado|Francisco Vasquez de Coronado@Francisco Vázquez de Coronado; Juan Rodríguez Cabrillo|Cabrillo|Juan Rodriguez Cabrillo@Juan Rodríguez Cabrillo; Sebastian Cabot@Sebastian Cabot (explorer); Martin Frobisher|Frobisher@Martin Frobisher; Humphrey Gilbert|Sir Humphrey Gilbert@Humphrey Gilbert; Jacques Marquette|Marquette@Jacques Marquette; Louis Jolliet|Joliet|Louis Joliet@Louis Jolliet; Zebulon Pike|Pike@Zebulon Pike; John C. Frémont|John Fremont|Fremont|John C. Fremont@John C. Frémont; Nain Singh Rawat|Nain Singh@Nain Singh Rawat; Rahul Sankrityayan|Rahul Sankrityayan@Rahul Sankrityayan; Alexander Mackenzie|Sir Alexander Mackenzie@Alexander Mackenzie (explorer); Tom Crean@Tom Crean (explorer); Ibn Jubayr|Ibn Jubair@Ibn Jubayr;
      Christopher Columbus|Cristoforo Colombo|Cristobal Colon|Christopher Colombus|Colombus|Chris Columbus|Kolumbus|Columbus@Christopher Columbus; Vasco da Gama|Vasco De Gama|Vasco Da Gama|Vasco|Gama|Vasco Dagama|Da Gama@Vasco da Gama; Ferdinand Magellan|Fernão de Magalhães|Fernando de Magallanes|Magelan|Magellan Ferdinand|Ferdinand Magelan|Magellan@Ferdinand Magellan; Marco Polo|Marco Polo the Venetian|Marko Polo@Marco Polo;
      James Cook|Captain Cook|Capt Cook|Captain James Cook|Captain Cook@James Cook; Amerigo Vespucci|Americus Vespucius|Vespucci|Amerigo Vespuci|Americo Vespucci|Vespucci@Amerigo Vespucci; Bartolomeu Dias|Bartholomew Diaz|Dias@Bartolomeu Dias; Henry Hudson|Hendrick Hudson|Captain Henry Hudson@Henry Hudson;
      John Cabot|Giovanni Caboto@John Cabot; Jacques Cartier|Cartier@Jacques Cartier; Samuel de Champlain|Champlain@Samuel de Champlain;
      Hernán Cortés|Hernando Cortes|Hernan Cortes|Cortes|Cortez|Hernando Cortez|Hernan Cortes|Cortes|Cortez@Hernán Cortés; Francisco Pizarro|Pizarro@Francisco Pizarro; Leif Erikson|Leif Ericson|Leif Eriksson|Leif Ericsson|Leif Eiriksson|Leif the Lucky|Leif Erikson|Leif Ericson|Leif Eriksson@Leif Erikson;
      Erik the Red|Eric the Red|Erik Thorvaldsson|Eirik the Red|Eric Red|Eric the Red@Erik the Red; Ibn Battuta|Ibn Batuta|Ibn Battutah|Ibn Batutah|Ibn Battuta Muhammad|Abu Abdullah Muhammad Ibn Battuta@Ibn Battuta; Zheng He|Cheng Ho|Admiral Zheng He|Zheng Ho|Cheng-ho|Ma Sanbao|Cheng Ho@Zheng He; Roald Amundsen|Amundsen Roald|Rold Amundsen|Amundsen@Roald Amundsen;
      Robert Falcon Scott|Captain Scott|Scott of the Antarctic|Robert Scott|Captain Robert Scott|Capt Scott|Captain Scott|Scott@Robert Falcon Scott; Ernest Shackleton|Shackleton|Sir Ernest Shackleton|Earnest Shackleton|Ernest Henry Shackleton|Shackleton@Ernest Shackleton; Edmund Hillary|Sir Edmund Hillary|Ed Hillary|Hilary|Edmund Hilary|Hillary@Edmund Hillary;
      Tenzing Norgay|Sherpa Tenzing|Tenzing Norkay|Tenzing Norgay Sherpa|Tenzing Sherpa|Sherpa Tenzing Norgay|Tenzing@Tenzing Norgay; Francis Drake|Sir Francis Drake|Drake|Francis Drake the Pirate|Sir Francis Drake|Drake@Francis Drake; Walter Raleigh|Sir Walter Raleigh|Raleigh@Walter Raleigh;
      Abel Tasman|Tasman@Abel Tasman; Vitus Bering|Bering@Vitus Bering; Juan Ponce de León|Ponce de Leon@Juan Ponce de León; Hernando de Soto|De Soto@Hernando de Soto;
      Vasco Núñez de Balboa|Balboa@Vasco Núñez de Balboa; Meriwether Lewis|Lewis@Meriwether Lewis; William Clark|Clark@William Clark (explorer);
      David Livingstone|Dr Livingstone|Dr David Livingstone|David Livingston|Livingston|Livingstone@David Livingstone; Henry Morton Stanley|Stanley@Henry Morton Stanley; Mungo Park@Mungo Park (explorer);
      Richard Francis Burton|Richard Burton@Richard Francis Burton; Alexander von Humboldt|Humboldt|Alexander Humboldt|Alexander Von Humboldt|Humboldt@Alexander von Humboldt; Fridtjof Nansen|Nansen@Fridtjof Nansen;
      Robert Peary|Peary@Robert Peary; Matthew Henson|Henson@Matthew Henson; Thor Heyerdahl|Heyerdahl@Thor Heyerdahl; Jacques Cousteau|Jacques-Yves Cousteau|Captain Cousteau|Cousteau|Jacques Cousto|Cousteau@Jacques Cousteau;
      Pytheas|Pytheas of Massalia@Pytheas; Xuanzang|Hiuen Tsang|Hsuan Tsang|Hieun Tsang|Hsuan-tsang|Huen Tsang|Xuan Zang|Hiven Tsang|Xuanzang the monk|Hiuen Tsang|Hsuan Tsang|Hieun Tsang@Xuanzang; Faxian|Fa-Hien|Fa Hien|Fa-hsien|Fa Xian|Fahien|Fa-Hian|Fa Hian|Fa-Hien|Fa Hien|Fa-hsien@Faxian;
      Afanasy Nikitin|Athanasius Nikitin@Afanasy Nikitin; Pedro Álvares Cabral|Pedro Alvares Cabral|Cabral@Pedro Álvares Cabral; Willem Barentsz|Barentsz@Willem Barentsz;
      Matthew Flinders|Flinders@Matthew Flinders; John Franklin|Franklin@John Franklin; Sacagawea|Sacajawea@Sacagawea; Henry the Navigator|Prince Henry the Navigator@Prince Henry the Navigator;
      Gertrude Bell@Gertrude Bell; Mary Kingsley@Mary Kingsley; Ibn Fadlan|Ahmad ibn Fadlan@Ahmad ibn Fadlan; Hanno the Navigator|Hanno@Hanno the Navigator`,
    legendary: ['Pytheas', 'Afanasy Nikitin'],
    facts: {
      Pytheas: 'A Greek from Massalia who sailed to Britain and beyond around 325 BC and described the midnight sun.',
      'Afanasy Nikitin': 'A Russian merchant who travelled to India in the 1460s and wrote "A Journey Beyond Three Seas".',
    },
  },
  {
    id: 'hist-inventor',
    category: 'history',
    prompt: 'Name a famous inventor',
    qualifier: 'Inventors of well-known machines and devices, ancient to modern, with a Wikipedia article',
    strip: ['inventor'],
    answers: `
      Zhang Heng|Chang Heng@Zhang Heng; Al-Jazari|Ismail al-Jazari|Al Jazari@Ismail al-Jazari; Ibn al-Haytham|Alhazen|Ibn Haytham@Ibn al-Haytham; Hans Lippershey|Lippershey@Hans Lippershey; Zacharias Janssen|Janssen@Zacharias Janssen; Robert Hooke|Hooke@Robert Hooke; Antonie van Leeuwenhoek|Leeuwenhoek|Van Leeuwenhoek@Antonie van Leeuwenhoek; Anders Celsius|Celsius@Anders Celsius; Daniel Gabriel Fahrenheit|Fahrenheit|Gabriel Fahrenheit@Daniel Gabriel Fahrenheit; James Dyson|Sir James Dyson|Dyson@James Dyson; Thomas Savery|Savery@Thomas Savery; Denis Papin|Papin@Denis Papin; Richard Trevithick|Trevithick@Richard Trevithick; Henry Bessemer|Bessemer|Sir Henry Bessemer@Henry Bessemer; Isambard Kingdom Brunel|Brunel|I K Brunel@Isambard Kingdom Brunel; John Boyd Dunlop|John Dunlop|Dunlop@John Boyd Dunlop; Charles Goodyear|Goodyear@Charles Goodyear; Louis Daguerre|Daguerre@Louis Daguerre; George Eastman|Eastman@George Eastman; Lumière brothers|Lumiere brothers|Louis Lumière|Auguste Lumière|Lumiere@Auguste and Louis Lumière; Nikolaus Otto|Nicolaus Otto|Otto@Nikolaus Otto; Wilhelm Maybach|Maybach@Wilhelm Maybach; Willis Carrier|Carrier@Willis Carrier; Gideon Sundback|Sundback@Gideon Sundback; Leo Baekeland|Baekeland@Leo Baekeland; Stephanie Kwolek|Kwolek@Stephanie Kwolek; László Bíró|Laszlo Biro|Biro@László Bíró; Percy Shaw|Shaw@Percy Shaw; Frank Whittle|Sir Frank Whittle|Whittle@Frank Whittle; Igor Sikorsky|Sikorsky@Igor Sikorsky; Robert Goddard|Robert H. Goddard|Goddard@Robert H. Goddard; Ernő Rubik|Erno Rubik|Rubik@Ernő Rubik; Martin Cooper|Cooper@Martin Cooper (inventor); Narinder Singh Kapany|N S Kapany|Kapany@Narinder Singh Kapany; Ajay Bhatt|Ajay V. Bhatt@Ajay Bhatt; Steve Jobs|Jobs@Steve Jobs; Steve Wozniak|Wozniak@Steve Wozniak; Grace Hopper|Hopper@Grace Hopper; Ada Lovelace|Lovelace@Ada Lovelace; Alan Turing|Turing@Alan Turing;
      Thomas Edison|Thomas Alva Edison|Thomas A. Edison|Edison Thomas|Thomas Alva|Wizard of Menlo Park|Edison@Thomas Edison; Alexander Graham Bell|Graham Bell|Alexander Bell|A. G. Bell|Alexander Grahambell|Graham Bell|Bell@Alexander Graham Bell; Nikola Tesla|Tesla Nikola|Nicola Tesla|Nikolai Tesla|Nikolas Tesla|Nicolai Tesla|Tesla@Nikola Tesla;
      Wright brothers|Wright Brothers|Orville and Wilbur Wright|Orville Wright|Wilbur Wright|The Wright Brothers|Wright Bros|Orville Wright|Wilbur Wright|Wright Brothers@Wright brothers; Guglielmo Marconi|Gugliemo Marconi|Marconi Guglielmo|Guglielmo Marconni|Marconi@Guglielmo Marconi; Johannes Gutenberg|Johann Gutenberg|Gutenberg Johannes|Johannes Gensfleisch|Gutenburg|Gutenberg@Johannes Gutenberg;
      James Watt|Watt James|Jim Watt|Watt@James Watt; George Stephenson|Stephenson@George Stephenson; Karl Benz|Carl Benz|Karl Friedrich Benz|Benz@Karl Benz; Henry Ford|Ford Henry|Henry Ford Sr|Ford@Henry Ford;
      Samuel Morse|Samuel F. B. Morse|Samuel Finley Breese Morse|Sam Morse|Morse@Samuel Morse; Alessandro Volta|Volta@Alessandro Volta; Benjamin Franklin|Ben Franklin|Franklin|Benjamin Franklyn|Franklin@Benjamin Franklin; Eli Whitney|Whitney@Eli Whitney;
      Alfred Nobel|Alfred Bernhard Nobel|Nobel Alfred|Nobel@Alfred Nobel; Louis Braille|Braille@Louis Braille; John Logie Baird|John Baird|J. L. Baird|J L Baird|Logie Baird|Logie Baird|Baird@John Logie Baird; Tim Berners-Lee|Tim Berners Lee|Timothy Berners-Lee|Sir Tim Berners-Lee|Timothy John Berners-Lee|TBL|Berners-Lee@Tim Berners-Lee;
      Charles Babbage|Babbage Charles|Father of the Computer|Babbage@Charles Babbage; Rudolf Diesel|Diesel@Rudolf Diesel; Gottlieb Daimler|Daimler@Gottlieb Daimler; Michael Faraday|Faraday Michael|Micheal Faraday|Faraday@Michael Faraday;
      Isaac Singer|Singer@Isaac Singer; Elias Howe|Howe@Elias Howe; Cyrus McCormick|McCormick@Cyrus McCormick; Robert Fulton|Fulton@Robert Fulton;
      Richard Arkwright|Arkwright@Richard Arkwright; James Hargreaves|Hargreaves@James Hargreaves; Samuel Crompton|Crompton@Samuel Crompton;
      Edmund Cartwright|Cartwright@Edmund Cartwright; John Kay|Kay@John Kay (flying shuttle); Thomas Newcomen|Newcomen@Thomas Newcomen; Humphry Davy|Davy@Humphry Davy;
      Joseph Swan|Swan@Joseph Swan; Lewis Latimer|Latimer@Lewis Howard Latimer; Elijah McCoy|McCoy@Elijah McCoy; Garrett Morgan|Morgan@Garrett Morgan;
      Granville Woods|Woods@Granville Woods; Cai Lun|Ts'ai Lun|Tsai Lun@Cai Lun; Bi Sheng|Pi Sheng@Bi Sheng; Archimedes|Archimedes of Syracuse|Archimedis@Archimedes;
      Hero of Alexandria|Heron of Alexandria|Heron@Hero of Alexandria; Ctesibius|Ktesibios@Ctesibius; Leonardo da Vinci|Leonardo|Leonardo Da Vinci|Da Vinci|Da Vinci@Leonardo da Vinci;
      Blaise Pascal|Pascal@Blaise Pascal; Evangelista Torricelli|Torricelli@Evangelista Torricelli; Christiaan Huygens|Huygens@Christiaan Huygens;
      Vladimir Zworykin|Zworykin@Vladimir K. Zworykin; Philo Farnsworth|Farnsworth@Philo Farnsworth; Hedy Lamarr|Hedwig Kiesler|Hedy Lamar|Lamarr@Hedy Lamarr; Percy Spencer|Spencer@Percy Spencer;
      Jagadish Chandra Bose|J. C. Bose|JC Bose|Jagdish Chandra Bose|J C Bose|Sir Jagadish Chandra Bose|Jagadish Bose|Jagdish Bose|J. C. Bose|JC Bose|Bose@Jagadish Chandra Bose; M. Visvesvaraya|Sir M Visvesvaraya|Mokshagundam Visvesvaraya|Sir Visvesvaraya|M Visvesvaraya|Visvesvaraya|Sir MV|Visveswaraya|Vishweshwaraiah|Sir M. Visvesvaraya|Visvesvaraiah|Visvesvaraya|Mokshagundam Visvesvaraya@M. Visvesvaraya; Wilhelm Röntgen|Wilhelm Conrad Röntgen|Wilhelm Roentgen|William Roentgen|Wilhelm Conrad Roentgen|Rontgen|Roentgen|Roentgen|Rontgen@Wilhelm Röntgen`,
    legendary: ['Ctesibius', 'Bi Sheng'],
    facts: {
      Ctesibius: 'A Greek engineer in Alexandria around 250 BC, said to have built the first accurate water clocks and a force pump.',
      'Bi Sheng': 'A Chinese commoner who made the first known movable type, from baked clay, around 1040 AD.',
    },
  },
  {
    id: 'hist-india-fort',
    category: 'history',
    prompt: 'Name a fort in India',
    qualifier: 'Historic forts in India, by their usual name',
    strip: ['fort'],
    missingTier: 'deep',
    answers: `
      Ajaygarh Fort@Ajaygarh Fort; Mandu Fort|Mandu|Mandavgarh@Mandu, Madhya Pradesh; Orchha Fort|Orchha|Orchha Palace@Orchha; Bhangarh Fort|Bhangarh@Bhangarh; Shaniwar Wada|Shaniwarwada|Shanivar Wada@Shaniwar Wada; Lohagad|Lohagad Fort|Lohagarh Maharashtra@Lohagad; Visapur Fort|Visapur@Visapur Fort; Harishchandragad|Harishchandragad Fort@Harishchandragad; Purandar Fort|Purandar|Purandhar@Purandar Fort; Naldurg Fort|Naldurg@Naldurg Fort; Madhugiri Fort|Madhugiri@Madhugiri; Belgaum Fort|Belagavi Fort|Belgaum Qila@Belgaum Fort; Kittur Fort|Kittur Kote|Kittur Palace@Kittur; St. Angelo Fort|St Angelo Fort|Fort St Angelo|Kannur Fort@St. Angelo Fort; Palakkad Fort|Tipu's Fort Palakkad|Palghat Fort|Tipu Fort@Palakkad Fort; Thirumayam Fort|Tirumayam Fort|Thirumayam@Thirumayam Fort; Dindigul Fort|Dindigul Malai Kottai|Dindigul Rock Fort@Dindigul Fort; Chunar Fort|Chunar|Chunargarh@Chunar Fort; Munger Fort|Monghyr Fort|Mungair Fort@Munger Fort; Raisen Fort|Raisen@Raisen Fort; Gagron Fort|Gagron|Gagraun Fort@Gagron Fort; Bala Quila|Alwar Fort|Bala Qila@Bala Quila; Uparkot Fort|Uperkot Fort|Uparkot|Junagadh Fort@Uparkot Fort; Bhadra Fort|Bhadra|Bhadra Fort Ahmedabad@Bhadra Fort; Diu Fort|Fort of Diu|Diu Qila@Diu Fort; Vijaydurg Fort|Vijaydurg|Vijaydurg Killa@Vijaydurg; Suvarnadurg|Suvarnadurg Fort|Suvarnadurga@Suvarnadurg; Vasai Fort|Bassein Fort|Baçaim Fort|Vasai Qila@Vasai Fort; Bandra Fort|Castella de Aguada Bandra|Bandra Qila@Bandra Fort; Reis Magos Fort|Reis Magos|Forte dos Reis Magos@Reis Magos Fort; Cabo de Rama Fort|Cabo de Rama|Cape Rama Fort@Cabo de Rama Fort; Qila Mubarak|Patiala Fort|Qila Mubarak Patiala@Qila Mubarak, Bathinda; Gobindgarh Fort|Gobindgarh|Gobindgarh Fort Amritsar|Bhangian Da Qila@Gobindgarh Fort; Bahu Fort|Bahu Qila|Bahu Fort Jammu@Bahu Fort; Hari Parbat|Hari Parbat Fort|Koh-i-Maran@Hari Parbat; Kotla Firoz Shah|Feroz Shah Kotla|Firoz Shah Kotla@Feroz Shah Kotla; Mysore Fort|Mysuru Fort@Mysore Fort; Pavagadh Fort|Pavagadh|Champaner Fort|Champaner@Champaner-Pavagadh Archaeological Park;
      Red Fort|Lal Qila|Lal Quila|Lal Kila|Delhi Red Fort|Red Fort Delhi|Lal Qilla|Lal Qila|Lal Quila@Red Fort; Agra Fort|Red Fort of Agra|Agra Red Fort|Akbarabad Fort|Lal Qila Agra|Red Fort of Agra@Agra Fort; Amer Fort|Amber Fort|Amer|Amber Palace|Amer Palace|Amber Fort Jaipur|Amer Fort Jaipur|Amber Fort|Amer@Amer Fort; Jaigarh Fort@Jaigarh Fort; Nahargarh Fort@Nahargarh Fort;
      Mehrangarh Fort|Mehrangarh|Meherangarh|Mehran Fort|Jodhpur Fort|Mehrangarh Jodhpur|Mehrangarh@Mehrangarh; Jaisalmer Fort|Sonar Quila|Golden Fort|Sonar Qila|Sonar Fort|Jaisalmer Qila|Sonar Quila|Golden Fort@Jaisalmer Fort; Chittorgarh Fort|Chittor Fort|Chittorgarh|Chittor|Chittaurgarh|Chittaurgarh Fort|Chitrakoot Fort|Chittor Fort|Chittorgarh|Chittor@Chittorgarh Fort;
      Kumbhalgarh Fort|Kumbhalgarh|Kumbalgarh|Kumbhalgarh Fort Rajasthan|Great Wall of India|Kumbhalmer|Kumbhalgarh@Kumbhalgarh; Ranthambore Fort|Ranthambhore Fort|Ranthambore|Ranthambhor|Ranthambhor Fort|Ranastambhapura|Ranthambhore Fort@Ranthambore Fort; Gwalior Fort|Gwalior Qila|Gwalior Kila|Gibraltar of India@Gwalior Fort; Golconda Fort|Golconda|Golkonda|Golkonda Fort|Golla Konda|Golconda@Golconda Fort;
      Bidar Fort|Bidar|Bidar Qila|Bidar Kote|Bidar Fort Karnataka@Bidar Fort; Gulbarga Fort|Kalaburagi Fort|Gulbarga|Kalaburgi Fort|Kalburgi Fort|Gulbarga Qila|Kalaburagi Kote|Kalaburagi Fort@Gulbarga Fort; Raichur Fort@Raichur Fort; Chitradurga Fort|Chitradurga|Kallina Kote|Chitradurga Kote|Elusuttina Kote|Stone Fort of Chitradurga|Chitradurga|Kallina Kote@Chitradurga Fort;
      Bangalore Fort|Bengaluru Fort|Bengaluru Kote|Bangalore Kote|Tipu Sultan Fort Bangalore@Bangalore Fort; Devanahalli Fort@Devanahalli Fort; Raigad Fort|Raigad|Raigarh Fort|Raigarh|Rairi|Raigad Killa|Raigad@Raigad Fort; Sinhagad|Sinhagad Fort|Singhagad|Singhgad|Sinhgad|Kondhana|Kondana Fort|Sinhagad Killa|Sinhagad Fort|Singhagad@Sinhagad; Pratapgad|Pratapgad Fort@Pratapgad;
      Shivneri Fort|Shivneri@Shivneri Fort; Rajgad Fort|Rajgad@Rajgad Fort; Torna Fort|Torna@Torna Fort; Daulatabad Fort|Devagiri|Devgiri|Daulatabad|Deogiri Fort|Deogiri|Devagiri|Devgiri@Daulatabad Fort;
      Panhala Fort|Panhala|Panhalgad|Panhala Killa|Panhalgarh|Panhala Kolhapur|Panhala@Panhala Fort; Sindhudurg Fort|Sindhudurg|Sindhudurg Killa|Malvan Fort|Sindhudurg Malvan|Sindhudurg@Sindhudurg Fort; Murud-Janjira|Janjira Fort|Janjira|Murud Janjira|Murud-Janjira Fort|Janjira Killa|Janjira Fort|Janjira|Murud Janjira@Murud-Janjira;
      Purana Qila|Old Fort|Purana Quila|Purana Kila|Old Fort Delhi|Indraprastha Fort|Old Fort@Purana Qila; Salimgarh Fort@Salimgarh Fort; Tughlaqabad Fort|Tughlaqabad|Tughlakabad|Tughlakabad Fort|Tuglakabad|Tughlaqabad@Tughlaqabad Fort; Kangra Fort|Kangra|Nagarkot|Nagarkot Fort|Kot Kangra|Kangra Qila|Kangra@Kangra Fort;
      Kalinjar Fort|Kalinjar@Kalinjar Fort; Jhansi Fort|Jhansi Qila|Jhansi Ka Kila|Jhansi Fort Uttar Pradesh|Jhansi|Rani Jhansi Fort@Jhansi Fort; Fort St. George|Fort St George|St George Fort|Fort Saint George|Chennai Fort|Madras Fort|Fort St George@Fort St. George, India; Fort William|William Fort|Fort William Kolkata|Fort William Calcutta|Calcutta Fort@Fort William, India;
      Gingee Fort|Senji Fort|Jinji Fort|Gingee|Senji|Gingi Fort|Chenji Fort|Troy of the East|Senji Fort|Jinji Fort|Gingee@Gingee Fort; Vellore Fort|Vellore Kotai|Vellore|Vellore Kottai|Vellore Fort Tamil Nadu@Vellore Fort; Rock Fort|Tiruchirappalli Rock Fort|Trichy Rock Fort|Rockfort|Trichy Fort|Rock Fort Trichy|Ucchi Pillayar Temple Fort|Tiruchirappalli Rock Fort|Trichy Rock Fort|Rockfort@Tiruchirappalli Rock Fort;
      Bekal Fort|Bekal|Bekal Kotta|Bekal Fort Kerala|Bekal Kasaragod|Bekal@Bekal Fort; Aguada Fort|Fort Aguada|Aguada|Aguada Fort Goa|Fort Aguada Goa@Fort Aguada; Chapora Fort@Chapora Fort; Rohtasgarh Fort|Rohtasgarh|Rohtas Fort|Rohtas|Rohtas Garh@Rohtasgarh Fort; Allahabad Fort|Prayagraj Fort|Allahabad Qila|Akbar Fort Allahabad|Illahabad Fort|Prayagraj Qila|Prayagraj Fort@Allahabad Fort;
      Lohagarh Fort|Lohagarh|Iron Fort|Bharatpur Fort|Lohagarh Bharatpur|Lohagarh@Lohagarh Fort; Junagarh Fort|Junagarh|Bikaner Fort|Junagadh Fort Bikaner|Junagarh Bikaner|Chintamani Fort@Junagarh Fort; Taragarh Fort@Taragarh Fort, Ajmer; Asirgarh Fort|Asirgarh@Asirgarh Fort;
      Kondapalli Fort|Kondapalli|Kondapalle Fort|Kondapalle|Kondapalli Killa@Kondapalli Fort; Warangal Fort|Warangal|Orugallu|Orugallu Fort|Ekashila Nagara|Warangal Qila@Warangal Fort; Bhongir Fort|Bhuvanagiri Fort@Bhongir Fort; Gooty Fort@Gooty Fort; Srirangapatna Fort@Srirangapatna`,
    legendary: ['Murud-Janjira', 'Gingee Fort'],
    facts: {
      'Murud-Janjira': 'A sea fort on an island off the Konkan coast that was said to have resisted every attempt to capture it.',
      'Gingee Fort': 'Shivaji is said to have called it the most impregnable fort in India, and the British nicknamed it the Troy of the East.',
    },
  },
  {
    id: 'hist-empire',
    category: 'history',
    prompt: 'Name an empire from history',
    qualifier: 'Empires from any period up to 1950, by their usual name',
    strip: ['empire'],
    missingTier: 'deep',
    answers: `
      Mamluk Sultanate|Mamluks|Mamluk Empire@Mamluk Sultanate (Cairo); Fatimid Caliphate|Fatimid|Fatimids@Fatimid Caliphate; Rashidun Caliphate|Rashidun|Rightly Guided Caliphate@Rashidun Caliphate; Seljuk Empire|Seljuk|Seljuks|Great Seljuk Empire@Seljuk Empire; Ghaznavid Empire|Ghaznavid|Ghaznavids|Ghazni Empire@Ghaznavid Empire; Ghurid dynasty|Ghurid|Ghurids|Ghorid@Ghurid dynasty; Almoravid dynasty|Almoravid|Almoravids@Almoravid dynasty; Almohad Caliphate|Almohad|Almohads@Almohad Caliphate; Ayyubid dynasty|Ayyubid|Ayyubids@Ayyubid dynasty; Hunnic Empire|Huns|Hun Empire@Huns; First Turkic Khaganate|Gokturk|Göktürk|Gokturks|Turkic Khaganate@First Turkic Khaganate; Khazar Khaganate|Khazars|Khazaria|Khazar Empire@Khazars; First Bulgarian Empire|Bulgarian Empire|Bulgaria@First Bulgarian Empire; Angevin Empire|Angevin@Angevin Empire; Swedish Empire|Sweden|Swedish@Swedish Empire; Second French Empire|Napoleon III Empire@Second French Empire; Italian colonial empire|Italian Empire|Italy@Italian Empire; Belgian colonial empire|Belgian Empire|Belgium@Belgian colonial empire; Chola dynasty|Chola Empire|Cholas|Chola@Chola dynasty; Hoysala Empire|Hoysala|Hoysalas@Hoysala Empire; Rashtrakuta dynasty|Rashtrakuta Empire|Rashtrakuta|Rashtrakutas@Rashtrakuta dynasty; Pala Empire|Pala|Palas|Pala Dynasty@Pala Empire; Durrani Empire|Durrani|Afghan Empire|Durrani Dynasty@Durrani Empire; Kanem–Bornu Empire|Kanem-Bornu|Kanem Empire|Bornu Empire@Kanem–Bornu Empire; Kingdom of Kongo|Kongo|Kongo Empire@Kingdom of Kongo; Oyo Empire|Oyo|Old Oyo@Oyo Empire; Sokoto Caliphate|Sokoto|Fulani Empire@Sokoto Caliphate; Mutapa Empire|Mwenemutapa|Mutapa|Monomotapa@Mutapa Empire; Great Zimbabwe|Kingdom of Zimbabwe|Zimbabwe Empire@Great Zimbabwe; Khwarazmian dynasty|Khwarazmian Empire|Khwarezmian Empire|Khwarezm|Khwarazm@Khwarazmian dynasty; Kievan Rus'|Kievan Rus|Rus'|Kyivan Rus@Kievan Rus'; Yuan dynasty|Yuan Empire|Yuan|Yuan China|Mongol Yuan@Yuan dynasty; Ming dynasty|Ming Empire|Ming|Ming China@Ming dynasty; Qin dynasty|Qin Empire|Qin|Qin China@Qin dynasty; Song dynasty|Song Empire|Song|Song China@Song dynasty; Sui dynasty|Sui|Sui Empire@Sui dynasty; Carthaginian Empire|Carthage|Carthaginian|Punic Empire@Ancient Carthage; Roman Republic|Republic of Rome@Roman Republic; Kingdom of Kush|Kush|Kushite Empire|Nubian Empire|Kushite@Kingdom of Kush; Kingdom of Mitanni|Mitanni|Mitannian Empire@Mitanni; Tibetan Empire|Tibet Empire|Tubo@Tibetan Empire;
      Roman Empire|Rome|Ancient Rome|Roman|Romans|Western Roman Empire|Imperial Rome|Empire of Rome|Rome@Roman Empire; Byzantine Empire|Eastern Roman Empire|Byzantium|Byzantine|Byzantines|East Roman Empire|Constantinople Empire|Eastern Empire|Eastern Roman Empire|Byzantium@Byzantine Empire; Ottoman Empire|Ottoman|Ottomans|Turkish Empire|Osmanli|Osmanli Empire|Ottoman Turkey|Sublime Porte|Ottoman|Ottomans@Ottoman Empire;
      Persian Empire|Achaemenid Empire|Achaemenid|Persia|Ancient Persia|Persian|Persians|First Persian Empire|Cyrus Empire|Achaemenid Empire|Achaemenid@Achaemenid Empire; Mongol Empire|Mongol|Mongols|Mongolian Empire|Genghis Khan Empire|Mongolia Empire|Mongol Khanate|Mongol|Mongols@Mongol Empire; British Empire|British|Britain|Empire of Britain|The British Empire|Raj|British Raj|Great Britain|British@British Empire;
      Mughal Empire|Mughal|Mughals|Mogul Empire|Moghul Empire|Mogul|Mughal Raj|Mughal Sultanate|Mughal India|Mughal Dynasty|Mughal|Mughals@Mughal Empire; Maurya Empire|Mauryan Empire|Maurya|Mauryas|Mauryan|Mauryan Dynasty|Maurya Dynasty|Ashoka Empire|Empire of Ashoka|Mauryan Empire|Maurya@Maurya Empire; Gupta Empire|Gupta|Guptas|Gupta Dynasty|Gupta period|Gupta Era|Gupta@Gupta Empire; Vijayanagara Empire|Vijayanagar|Vijayanagara|Vijaynagar Empire|Vijayanagara Kingdom|Vijayanagar Empire|Hampi Empire|Karnata Kingdom|Vijayanagar|Vijayanagara@Vijayanagara Empire;
      Maratha Empire|Maratha|Marathas|Maratha Confederacy|Maratha Kingdom|Maratha Swarajya|Shivaji Empire|Maratha|Marathas@Maratha Empire; Spanish Empire|Spain|Spanish|Hispanic Monarchy|Empire of Spain|Spain@Spanish Empire; Portuguese Empire|Portugal|Portuguese|Empire of Portugal|Lusitanian Empire|Portugal@Portuguese Empire; Dutch Empire|Dutch|Netherlands|Dutch Colonial Empire|Holland|Dutch East India|Dutch@Dutch Empire;
      French colonial empire|French Empire|French|France|French Colonial Empire|French Colonies|French Empire|French@French colonial empire; Russian Empire|Russia|Tsarist Russia|Imperial Russia|Tsardom of Russia|Russian Tsardom|Tsarist Empire|Russia@Russian Empire; Austro-Hungarian Empire|Austria-Hungary|Habsburg Empire|Austria Hungary|Austro Hungarian Empire|Austro-Hungarian|Habsburg Monarchy|Austrian Empire|Habsburg|Austria-Hungary|Habsburg Empire@Austria-Hungary;
      Holy Roman Empire|HRE|Holy Roman|German Empire Medieval|Sacrum Imperium@Holy Roman Empire; German Empire|Second Reich|Kaiserreich|Imperial Germany|German Reich|Wilhelmine Germany|Germany|Prussia|Second Reich@German Empire; Japanese Empire|Empire of Japan|Imperial Japan|Japan|Japanese Imperial|Dai Nippon|Great Japanese Empire|Empire of Japan|Imperial Japan@Empire of Japan;
      Aztec Empire|Aztec|Aztecs|Aztec Triple Alliance|Triple Alliance|Mexica Empire|Mexica|Aztec|Aztecs@Aztec Empire; Inca Empire|Inca|Incas|Incan Empire|Tawantinsuyu|Inka Empire|Inka|Incan|Inca|Incas@Inca Empire; Carolingian Empire|Carolingian@Carolingian Empire; Assyrian Empire|Assyria|Neo-Assyrian Empire@Neo-Assyrian Empire;
      Babylonian Empire|Babylonia|Neo-Babylonian Empire@Neo-Babylonian Empire; Akkadian Empire|Akkad@Akkadian Empire; Hittite Empire|Hittites@Hittite Empire;
      Macedonian Empire|Alexander's Empire|Empire of Alexander the Great|Macedon|Macedonia|Alexander Empire|Alexander the Great Empire|Alexandrian Empire|Hellenic Empire|Alexander's Empire|Empire of Alexander the Great@Macedonian Empire; Seleucid Empire|Seleucid|Seleucids|Seleucid Kingdom|Seleucid Dynasty|Seleucid@Seleucid Empire; Parthian Empire|Parthia@Parthian Empire;
      Sasanian Empire|Sassanid Empire|Sasanian|Sassanid|Sasanid Empire|Sassanian Empire|Neo-Persian Empire|Sassanids|Sasanids|Sassanid Empire|Sasanian|Sassanid@Sasanian Empire; Kushan Empire|Kushan|Kushana|Kushan Dynasty|Kushans|Kushana Empire|Kushan@Kushan Empire; Songhai Empire|Songhai|Songhay Empire|Songhay|Empire of Songhai|Songhai@Songhai Empire; Mali Empire|Mali|Empire of Mali|Malian Empire|Manden Empire|Mali@Mali Empire;
      Ghana Empire|Ghana|Wagadou|Wagadu Empire|Empire of Ghana|Ancient Ghana|Wagadou Empire|Ghana@Ghana Empire; Ethiopian Empire|Abyssinia@Ethiopian Empire; Khmer Empire|Khmer|Angkor Empire|Angkor|Angkorian Empire|Kambujadesa|Khmer@Khmer Empire; Srivijaya|Srivijaya Empire@Srivijaya;
      Majapahit|Majapahit Empire@Majapahit; Timurid Empire|Timurid|Timurids|Timurid Dynasty|Timurid Empire Samarkand|Timur Empire|Tamerlane Empire|Timurid Renaissance|Timurid|Timurids@Timurid Empire; Safavid Empire|Safavid|Safavids|Safavid Dynasty|Safavid Iran|Safavid Persia|Safavid|Safavids@Safavid Iran; Golden Horde@Golden Horde;
      Brazilian Empire|Empire of Brazil@Empire of Brazil; Ashanti Empire|Asante Empire|Ashanti@Ashanti Empire; Benin Empire|Kingdom of Benin|Edo Empire@Benin Empire;
      Sikh Empire|Sikh@Sikh Empire; Qing Empire|Qing dynasty|Qing|Manchu Empire|Manchu dynasty|Qing China|Great Qing|Manchu|Qing dynasty|Qing@Qing dynasty; Han Empire|Han dynasty|Han|Han China|Han period|Han Chinese Empire|Han dynasty@Han dynasty; Tang Empire|Tang dynasty|Tang|Tang China|Tang Era|Tang period|Tang dynasty@Tang dynasty;
      Delhi Sultanate|Delhi Sultan|Sultanate of Delhi|Delhi Sultanate India|Delhi Empire@Delhi Sultanate; Abbasid Caliphate|Abbasid|Abbasids|Abbasid Empire|Abbasid Dynasty|Abbasid Caliphate Baghdad|Abbasid@Abbasid Caliphate; Umayyad Caliphate|Umayyad|Umayyads|Umayyad Empire|Umayyad Dynasty|Ummayad Caliphate|Omayyad Caliphate|Umayyad@Umayyad Caliphate; Napoleonic Empire|First French Empire|Napoleon Empire|First French Empire|French Empire Napoleon|Napoleonic France|Empire of Napoleon|Napoleon's Empire|First French Empire@First French Empire;
      Zulu Kingdom|Zulu Empire@Zulu Kingdom; Mexican Empire@First Mexican Empire; Axumite Empire|Aksumite Empire|Kingdom of Aksum@Kingdom of Aksum`,
    legendary: ['Srivijaya', 'Ghana Empire'],
    facts: {
      Srivijaya: 'A sea power based on Sumatra that controlled trade through the Strait of Malacca from about the 7th to the 13th century.',
      'Ghana Empire': 'A West African empire rich in gold and salt that lay far to the north-west of the modern country of Ghana.',
    },
  },
  {
    id: 'hist-renaissance-artist',
    category: 'history',
    prompt: 'Name a Renaissance artist',
    qualifier: 'Painters, sculptors and architects of the European Renaissance, about 1300 to 1600',
    strip: ['artist', 'painter'],
    answers: `
      Giotto|Giotto di Bondone@Giotto; Cimabue@Cimabue; Duccio@Duccio; Simone Martini@Simone Martini; Pisanello@Pisanello; Pinturicchio@Pinturicchio; Piero di Cosimo@Piero di Cosimo; Fra Bartolomeo@Fra Bartolomeo; Michelozzo@Michelozzo; Giuliano da Sangallo@Giuliano da Sangallo; Antonio del Pollaiuolo|Pollaiuolo@Antonio del Pollaiuolo; Jacopo Sansovino|Sansovino@Jacopo Sansovino; Giambologna|Giovanni da Bologna@Giambologna; Jan Gossaert|Mabuse@Jan Gossaert; Bernard van Orley@Bernard van Orley; Dieric Bouts|Dirk Bouts@Dieric Bouts; Petrus Christus@Petrus Christus; Robert Campin|Master of Flémalle@Robert Campin; Hans Baldung|Hans Baldung Grien@Hans Baldung; Albrecht Altdorfer|Altdorfer@Albrecht Altdorfer; Lucas van Leyden@Lucas van Leyden; Jean Clouet@Jean Clouet; François Clouet|Francois Clouet@François Clouet; Pedro Berruguete@Pedro Berruguete; Alonso Berruguete@Alonso Berruguete;
      Leonardo da Vinci|Leonardo|Leonardo Da Vinci|Da Vinci|Leonardo di ser Piero da Vinci|Leonardo DaVinci|Leonardo de Vinci|Da Vinci|Leonardo@Leonardo da Vinci; Michelangelo|Michelangelo Buonarroti|Michaelangelo|Michelangelo Buonarotti|Michelangelo di Lodovico Buonarroti Simoni|Michelangelo Buonarroti Simoni|Michelangello|Michelangelo Buonarroti@Michelangelo; Raphael|Raffaello|Raffaello Sanzio|Raphael Sanzio|Raphael Santi|Raffael|Raphael of Urbino|Raffaello|Raffaello Sanzio@Raphael;
      Donatello|Donato di Niccolò di Betto Bardi|Donato di Betto Bardi@Donatello; Sandro Botticelli|Botticelli|Alessandro Filipepi|Sandro Boticelli|Botticelli@Sandro Botticelli; Titian|Tiziano|Tiziano Vecellio|Titien|Tiziano@Titian; Giorgione|Giorgio da Castelfranco|Giorgione da Castelfranco@Giorgione; Tintoretto|Jacopo Tintoretto|Jacopo Robusti|Tintoreto@Tintoretto;
      Paolo Veronese|Veronese|Paolo Caliari|Veronese@Paolo Veronese; Filippo Brunelleschi|Brunelleschi|Filippo Brunelesco|Brunelleschi@Filippo Brunelleschi; Masaccio@Masaccio; Fra Angelico|Beato Angelico|Giovanni da Fiesole|Fra Angelico of Florence|Beato Angelico@Fra Angelico;
      Piero della Francesca@Piero della Francesca; Andrea Mantegna|Mantegna@Andrea Mantegna; Giovanni Bellini|Bellini@Giovanni Bellini; Jan van Eyck|Van Eyck|Jan Van Eyck|Johannes van Eyck|Van Eyck@Jan van Eyck;
      Hieronymus Bosch|Bosch|Jheronimus Bosch|Hieronymous Bosch|Jeroen Bosch|Bosch@Hieronymus Bosch; Pieter Bruegel the Elder|Bruegel|Brueghel|Pieter Bruegel|Pieter Brueghel|Pieter Breughel|Peter Bruegel|Bruegel|Brueghel@Pieter Bruegel the Elder; Albrecht Dürer|Albrecht Durer|Durer|Dürer|Albrecht Duerer|Duerer|Albrecht Durer|Durer|Dürer@Albrecht Dürer;
      Hans Holbein the Younger|Holbein|Hans Holbein|Holbein the Younger|Holbein@Hans Holbein the Younger; Lucas Cranach the Elder|Cranach@Lucas Cranach the Elder; Matthias Grünewald|Grunewald@Matthias Grünewald;
      Rogier van der Weyden|Van der Weyden@Rogier van der Weyden; Hans Memling|Memling@Hans Memling; Andrea del Verrocchio|Verrocchio|Andrea Verrocchio|Verrocchio@Andrea del Verrocchio;
      Lorenzo Ghiberti|Ghiberti@Lorenzo Ghiberti; Benvenuto Cellini|Cellini@Benvenuto Cellini; Giorgio Vasari|Vasari@Giorgio Vasari; Correggio@Correggio;
      Parmigianino@Parmigianino; Pontormo|Jacopo Pontormo@Pontormo; Bronzino@Bronzino; El Greco|Doménikos Theotokópoulos|Domenikos Theotokopoulos|Greco@El Greco; Domenico Ghirlandaio|Ghirlandaio@Domenico Ghirlandaio;
      Pietro Perugino|Perugino@Pietro Perugino; Luca Signorelli|Signorelli@Luca Signorelli; Paolo Uccello|Uccello@Paolo Uccello; Filippo Lippi|Fra Filippo Lippi@Filippo Lippi;
      Andrea del Sarto@Andrea del Sarto; Giulio Romano@Giulio Romano; Andrea Palladio|Palladio@Andrea Palladio; Sofonisba Anguissola@Sofonisba Anguissola;
      Lavinia Fontana@Lavinia Fontana; Quentin Matsys|Massys|Metsys@Quentin Matsys; Joachim Patinir|Patinir@Joachim Patinir; Hugo van der Goes@Hugo van der Goes;
      Gerard David@Gerard David; Jean Fouquet|Fouquet@Jean Fouquet; Antonello da Messina@Antonello da Messina; Carlo Crivelli|Crivelli@Carlo Crivelli;
      Lorenzo Lotto|Lotto@Lorenzo Lotto; Sebastiano del Piombo@Sebastiano del Piombo; Rosso Fiorentino@Rosso Fiorentino; Tilman Riemenschneider@Tilman Riemenschneider;
      Gentile Bellini@Gentile Bellini; Vittore Carpaccio|Carpaccio@Vittore Carpaccio; Donato Bramante|Bramante@Donato Bramante; Luca della Robbia@Luca della Robbia`,
    legendary: ['Sofonisba Anguissola', 'Joachim Patinir'],
    facts: {
      'Sofonisba Anguissola': 'An Italian portrait painter from Cremona who became court painter to Philip II of Spain.',
      'Joachim Patinir': 'A Flemish painter often called the first artist to treat landscape as the main subject of a picture.',
    },
  },
  {
    id: 'hist-greek-philosopher',
    category: 'history',
    prompt: 'Name an ancient Greek philosopher',
    qualifier: 'Philosophers of the ancient Greek world, including later Greek-writing thinkers up to about 500 AD',
    strip: ['philosopher'],
    answers: `
      Alcmaeon of Croton|Alcmaeon@Alcmaeon of Croton; Eudoxus of Cnidus|Eudoxus@Eudoxus of Cnidus; Heraclides Ponticus|Heraclides@Heraclides Ponticus; Philo of Alexandria|Philo|Philo Judaeus@Philo; Damascius@Damascius; Euclid of Megara|Eucleides of Megara@Euclid of Megara; Stilpo@Stilpo; Diodorus Cronus@Diodorus Cronus; Phaedo of Elis|Phaedo@Phaedo of Elis; Hipparchia of Maroneia|Hipparchia@Hipparchia of Maroneia; Diogenes of Babylon@Diogenes of Babylon; Ariston of Chios@Ariston of Chios;
      Socrates|Sokrates|Socrates of Athens@Socrates; Plato|Platon|Aristocles@Plato; Aristotle|Aristoteles|Aristotle of Stagira@Aristotle; Pythagoras|Pythagoras of Samos|Pythagorus@Pythagoras; Thales|Thales of Miletus Philosopher|Thales the Milesian|Thales of Miletus@Thales of Miletus; Anaximander@Anaximander;
      Anaximenes|Anaximenes of Miletus@Anaximenes of Miletus; Heraclitus|Heraclitus of Ephesus|Weeping Philosopher|Herakleitos@Heraclitus; Parmenides|Parmenides of Elea@Parmenides; Zeno of Elea|Zeno@Zeno of Elea; Empedocles|Empedocles of Acragas|Empedokles@Empedocles;
      Anaxagoras|Anaxagoras of Clazomenae@Anaxagoras; Democritus|Democritus of Abdera|Laughing Philosopher|Demokritos@Democritus; Leucippus@Leucippus; Protagoras|Protagoras of Abdera@Protagoras; Gorgias|Gorgias of Leontini@Gorgias; Diogenes|Diogenes of Sinope|Diogenes the Cynic@Diogenes;
      Epicurus|Epikouros|Epicurus of Samos@Epicurus; Zeno of Citium|Zeno the Stoic|Zeno of Kition|Zeno the Stoic@Zeno of Citium; Epictetus|Epiktetos@Epictetus; Pyrrho@Pyrrho; Xenophanes@Xenophanes; Antisthenes@Antisthenes;
      Aristippus@Aristippus; Theophrastus@Theophrastus; Plotinus|Plotinos@Plotinus; Plutarch@Plutarch; Chrysippus@Chrysippus; Cleanthes@Cleanthes; Carneades@Carneades;
      Sextus Empiricus@Sextus Empiricus; Hypatia|Hypatia of Alexandria@Hypatia; Proclus@Proclus; Porphyry|Porphyry of Tyre@Porphyry (philosopher); Iamblichus@Iamblichus;
      Speusippus@Speusippus; Xenocrates@Xenocrates; Crates of Thebes|Crates@Crates of Thebes;
      Philolaus@Philolaus; Melissus of Samos|Melissus@Melissus of Samos; Archytas@Archytas; Thrasymachus@Thrasymachus; Prodicus@Prodicus; Hippias of Elis|Hippias@Hippias;
      Pherecydes of Syros|Pherecydes@Pherecydes of Syros; Diogenes of Apollonia@Diogenes of Apollonia; Aristarchus of Samos@Aristarchus of Samos; Strato of Lampsacus@Strato of Lampsacus;
      Panaetius@Panaetius; Posidonius@Posidonius; Arcesilaus@Arcesilaus; Menippus@Menippus; Cebes@Cebes of Thebes; Aristocles@Aristocles of Messene`.replace('; Aristocles@Aristocles of Messene', '').replace('; Cebes@Cebes of Thebes', ''),
    legendary: ['Crates of Thebes'],
    facts: {
      'Crates of Thebes': 'A Cynic who is said to have given away his fortune to live a life of poverty in Athens.',
    },
  },
  {
    id: 'hist-round-table-knight',
    category: 'history',
    prompt: 'Name a Knight of the Round Table',
    qualifier: 'Knights of King Arthur\'s court in the legends, such as in Malory\'s Le Morte d\'Arthur',
    strip: ['sir'],
    missingTier: 'deep',
    answers: `
      Bagdemagus|Sir Bagdemagus@Bagdemagus; Accolon|Sir Accolon of Gaul@Accolon; Guinglain|Gingalain|Sir Guinglain@Guinglain; Marhaus|Sir Marhaus@Marhaus; Morholt|The Morholt@Morholt; Meleagant|Maleagant|Sir Meleagant@Meleagant;
      Lancelot|Sir Lancelot du Lac|Lancelot du Lac|Launcelot du Lake|Sir Launcelot|Lancelot of the Lake|Launcelot|Sir Lancelot@Lancelot; Galahad|Galaad|Sir Galahad the Pure|Galahad the Pure|Sir Galahad@Galahad; Gawain|Gawain of Orkney|Sir Gawain of Orkney|Gwalchmai|Walwain|Gauvain|Sir Gawain|Gawaine@Gawain; Percival|Parsifal|Percivale|Sir Percival|Sir Perceval|Peredur|Perceval|Parzival@Percival; Bors|Sir Bors de Ganis|Bors de Ganis|Bors the Younger|Sir Bors@Bors the Younger;
      Tristan|Tristan of Lyonesse|Sir Tristram|Tristran|Tristram of Lyonesse|Drystan|Tristram|Sir Tristan@Tristan; Kay|Sir Kai|Kai|Cai|Sir Kay the Seneschal|Cei|Sir Kay|Cai@Kay (Arthurian legend); Bedivere|Bedevere|Sir Bedevere|Bedwyr|Sir Bedivere the Bold|Bedwyr|Sir Bedivere@Bedivere; Gareth|Sir Gareth of Orkney|Beaumains|Gareth Beaumains|Sir Gareth@Gareth; Gaheris|Sir Gaheris|Gaheriet|Gaheris@Gaheris;
      Agravain|Sir Agravain|Agravaine|Agravayne|Agravaine@Agravain; Mordred|Medraut|Sir Mordred|Modred|Mordred the Traitor|Modred@Mordred; Lamorak|Sir Lamorak|Lamorack|Lamorak de Galis|Lamorack@Lamorak; Palamedes|Sir Palamedes|Palomides|Sir Palomides@Palamedes (Arthurian legend); Yvain|Sir Ywain|Owain|Ywain|Iwain|Owein|Knight of the Lion|Yvain the Knight of the Lion|Ywain|Owain|Iwain@Yvain; Erec|Sir Erec|Geraint|Erec and Enide@Erec;
      Sagramore@Sagramore; Dagonet|Sir Dagonet@Dagonet; Lionel@Lionel (Arthurian legend); Ector|Sir Ector@Ector (Arthurian legend); Pellinore|King Pellinore|Sir Pellinore|Pellinor|King Pellinore@King Pellinore; Caradoc|Caradoc Briefbras@Caradoc;
      Lucan|Lucan the Butler@Lucan the Butler; Griflet|Girflet@Griflet; Dinadan|Sir Dinadan@Dinadan; Balin|Sir Balin@Balin and Balan; Bleoberis|Bleoberis de Ganis@Bleoberis;
      Galehaut|Galehault@Galehaut; Pelleas|Sir Pelleas@Pelleas; Tor|Sir Tor@Tor (Arthurian knight); Hector de Maris|Ector de Maris@Hector de Maris;
      Elyan the White@Elyan the White; Segwarides|Segwarides@Segwarides; Brunor@Brunor; Ironside|Sir Ironside@Ironside (Arthurian knight)`.replace('Segwarides|Segwarides@Segwarides', 'Segwarides@Segwarides'),
    tryhard: ['Dinadan'],
    legendary: ['Dagonet', 'Dinadan'],
    facts: {
      Dagonet: 'The jester of Arthur\'s court who was knighted by the king as a joke and proved braver than expected.',
      Dinadan: 'A witty knight who made fun of the demands of chivalry and of tournaments.',
    },
  },
  {
    id: 'hist-delhi-sultan',
    category: 'history',
    prompt: 'Name a ruler of the Delhi Sultanate',
    qualifier: 'Sultans of Delhi from Qutb ud-Din Aibak (1206) to Ibrahim Lodi (1526)',
    strip: ['sultan'],
    missingTier: 'deep',
    answers: `
      Qutb ud-Din Aibak|Qutubuddin Aibak|Qutub-ud-din Aibak|Qutb-ud-din Aibak|Qutubuddin Aibek|Qutb ud din Aibak|Qutab ud din Aibak|Qutub ud-Din Aibak|Qutbuddin Aibek|Qutub-ud-din Aibek|Qutubuddin Aibeg|Qutbuddin Aibak|Qutb-ud-din Aibak|Aibak|Aybak@Qutb ud-Din Aibak; Aram Shah|Aram Baksh@Aram Shah; Iltutmish|Altamish|Illtutmish|Shamsuddin Altamash|Iltutmush|Iltumish|Shams-ud-din Iltutmish|Altamash|Shams ud-Din Iltutmish|Altamash|Shamsuddin Iltutmish@Iltutmish;
      Rukn ud-Din Firuz|Ruknuddin Firoz@Rukn ud-Din Firuz; Razia Sultana|Raziya Sultan|Razia Sultan|Razia Begum|Sultana Razia|Raziya Begum|Jalâlat ud-Dîn Raziyâ|Razia al-Din|Sultan Razia|Sultana Raziya|Raziyya|Razia|Raziya|Radiyya@Razia Sultana; Muiz ud-Din Bahram|Bahram Shah|Muizuddin Bahram@Muiz ud-Din Bahram;
      Ala ud-Din Masud|Alauddin Masud|Masud Shah@Ala ud-Din Masud; Nasir ud-Din Mahmud|Nasiruddin Mahmud@Nasir ud-Din Mahmud; Ghiyas ud-Din Balban|Ghiyasuddin Balban|Ghiyas-ud-din Balban|Ghiyath ud-Din Balban|Balban the Great|Ulugh Khan Balban|Balban|Ghiyasuddin Balban@Balban;
      Muiz ud-Din Qaiqabad|Kaiqubad|Qaiqabad|Muizuddin Kaikobad@Muiz ud-Din Qaiqabad; Kayumars|Shamsuddin Kayumars@Kayumars (Delhi sultan);
      Jalal ud-Din Khalji|Jalaluddin Khalji|Jalal-ud-din Khalji|Jalaluddin Khilji|Jalal ud-Din Khilji|Jalal-ud-Din Firuz Khalji|Jalal-ud-din Firuz|Jalal ud-din Firuz Khalji|Jalaluddin Firuz Khilji|Jalaluddin Khilji|Jalal-ud-din Khilji|Jalaluddin Khalji@Jalal-ud-Din Khalji; Alauddin Khalji|Alauddin Khilji|Ala-ud-din Khalji|Alauddin Khaljii|Ali Gurshasp|Ala-ud-din Khilji|Alla-ud-din Khilji|Allauddin Khilji|Alaudin Khilji|Alauddin Khalji of Delhi|Ala ud-Din Khilji|Alauddin Khalji|Ala-ud-Din Khilji|Alauddin Khilji|Ala ud-Din Khalji|Ala-ud-din Khilji@Alauddin Khalji;
      Shihab ud-Din Umar|Shihabuddin Umar@Shihab ud-Din Umar; Qutb ud-Din Mubarak Shah|Qutbuddin Mubarak Shah|Mubarak Shah Khalji@Qutb ud-Din Mubarak Shah; Khusrau Khan|Nasiruddin Khusrau Shah@Khusrau Khan;
      Ghiyath al-Din Tughluq|Ghiyasuddin Tughlaq|Tughlaq|Ghazi Malik|Ghiyas ud-Din Tughlaq|Ghiyas-ud-din Tughlaq|Ghiyasuddin Tughluq|Ghiyath al-Din Tughlaq|Ghyasuddin Tughlaq|Tughluq Shah|Tughlaq Shah|Ghiyath ud-Din Tughluq|Ghiyas ud-Din Tughluq|Ghazi Malik Tughlaq|Ghiyasuddin Tughlaq|Tughlaq|Ghazi Malik|Ghiyas ud-Din Tughlaq@Ghiyath al-Din Tughluq; Muhammad bin Tughluq|Muhammad bin Tughlaq|Mohammed bin Tughlaq|Muhammad Tughlaq|Muhammad Shah II|Jauna Khan|Ulugh Khan|Mad King|Muhammad Bin Tughluq|Mohammad Tughlaq|Muhammad-bin-Tughlaq|Mohammed Tughlaq|Muhammad Tuglaq|Muhammad bin Tuglaq|Mahomed Tughlaq|Muhammad Tughluq|Muhammad Tughlaq|Muhammad bin Tughlaq|Mohammad bin Tughlaq@Muhammad bin Tughluq;
      Firuz Shah Tughlaq|Feroz Shah Tughlaq|Firoz Shah Tughlaq|Firuz Tughlaq|Feroze Shah Tughlaq|Firoz Tughlaq|Feroz Tughlaq|Firoz Shah|Feroz Shah|Firuz Shah|Firuz Shah Tughluq|Firuz Tughluq|Firoz Shah Tughluq|Feroz Shah Tughluq|Firoz Shah Tughlaq|Firuz Shah Tughluq@Firuz Shah Tughlaq; Tughlaq Shah II|Ghiyath al-Din Tughluq II|Tughluq Shah II@Tughlaq Shah II; Abu Bakr Shah@Abu Bakr Shah;
      Khizr Khan|Khizr Khan Sayyid|Khizr Khan Sayyid of Delhi|Khizar Khan|Khizr Khan Sayyid|Khidr Khan|Khizr Khan Sayyid Dynasty|Khizr Khan Sayyid@Khizr Khan; Alam Shah|Ala ud-Din Alam Shah|Alauddin Alam Shah@Alam Shah; Bahlul Lodi|Bahlul Lodhi|Bahlol Lodhi|Bahlul Khan|Buhlul Lodhi|Bahlul Shah Lodi|Bahlol Lodi|Buhlul Lodi|Bahlul Khan Lodi@Bahlul Lodi;
      Sikandar Lodi|Sikandar Shah Lodi|Nizam Khan|Sikander Shah Lodi|Sikandar Lodhi|Sikandar Khan|Sikandar Khan Lodi|Sikander Lodi@Sikandar Lodi; Ibrahim Lodi|Ibrahim Lodhi|Ibrahim Shah Lodi|Ibrahim Khan|Ibrahim Lodi of Delhi|Ibrahim Khan Lodi@Ibrahim Lodi`,
    legendary: ['Aram Shah', 'Alam Shah'],
    facts: {
      'Aram Shah': 'Took the throne after Aibak\'s death in 1210 and was removed within a year by Iltutmish.',
      'Alam Shah': 'The last of the Sayyid dynasty, who gave up the throne to Bahlul Lodi and retired to Badaun.',
    },
  },
  {
    id: 'hist-viceroy-india',
    category: 'history',
    prompt: 'Name a British Governor-General or Viceroy of India',
    qualifier: 'Holders of the office from Warren Hastings (1773) to Louis Mountbatten (1947), or C. Rajagopalachari as the last Governor-General',
    strip: ['lord', 'viceroy', 'governor-general', 'governor general'],
    missingTier: 'deep',
    answers: `
      Warren Hastings|Governor Hastings|Warren Hasting|Hastings@Warren Hastings; Charles Cornwallis|Lord Cornwallis|Marquis Cornwallis|Earl Cornwallis|Marquess Cornwallis|Cornwallis Charles|Cornwallis|Lord Cornwallis@Charles Cornwallis, 1st Marquess Cornwallis;
      John Shore|Lord Teignmouth|Sir John Shore@John Shore, 1st Baron Teignmouth; Richard Wellesley|Lord Wellesley|Marquess Wellesley|Wellesley|Marquis Wellesley|Earl of Mornington|Lord Wellesley|Wellesley@Richard Wellesley, 1st Marquess Wellesley;
      Gilbert Elliot|Lord Minto I|Minto I@Gilbert Elliot-Murray-Kynynmound, 1st Earl of Minto; Francis Rawdon-Hastings|Marquess of Hastings|Lord Moira|Lord Hastings@Francis Rawdon-Hastings, 1st Marquess of Hastings;
      William Amherst|Lord Amherst|Amherst@William Amherst, 1st Earl Amherst; William Bentinck|Lord Bentinck|William Henry Cavendish-Bentinck|Lord William Bentinck|Bentinck@Lord William Bentinck;
      Lord Auckland|George Eden|Earl of Auckland|Auckland|George Eden|Auckland@George Eden, 1st Earl of Auckland; Lord Ellenborough|Edward Law|Earl of Ellenborough|Ellenborough|Edward Law|Ellenborough@Edward Law, 1st Earl of Ellenborough;
      Henry Hardinge|Lord Hardinge I|Hardinge I@Henry Hardinge, 1st Viscount Hardinge; Lord Dalhousie|James Andrew Broun-Ramsay|Marquess of Dalhousie|Lord Dalhousie of India|Earl of Dalhousie|James Andrew Broun Ramsay|Dalhousie|James Broun-Ramsay|Marquess of Dalhousie@James Broun-Ramsay, 1st Marquess of Dalhousie;
      Charles Canning|Earl Canning|Viscount Canning|Charles John Canning|Lord Canning|Canning@Charles Canning, 1st Earl Canning; Lord Elgin|James Bruce|Elgin|Earl of Elgin|Elgin I@James Bruce, 8th Earl of Elgin;
      John Lawrence|Lord Lawrence|Sir John Lawrence|Lawrence@John Lawrence, 1st Baron Lawrence; Lord Mayo|Richard Bourke|Earl of Mayo|6th Earl of Mayo|Richard Bourke|Mayo@Richard Bourke, 6th Earl of Mayo;
      Lord Northbrook|Thomas Baring|Earl of Northbrook|1st Earl of Northbrook|Thomas Baring|Northbrook@Thomas Baring, 1st Earl of Northbrook; Lord Lytton|Edward Robert Bulwer-Lytton|Earl of Lytton|Robert Bulwer-Lytton|Owen Meredith|Robert Bulwer-Lytton|Lytton@Robert Bulwer-Lytton, 1st Earl of Lytton;
      Lord Ripon|George Robinson|Marquess of Ripon|Earl de Grey|Marquess of Ripon|George Robinson|Ripon@George Robinson, 1st Marquess of Ripon; Lord Dufferin|Frederick Hamilton-Temple-Blackwood|Marquess of Dufferin|Marquess of Dufferin and Ava|Earl of Dufferin|Dufferin|Frederick Hamilton-Temple-Blackwood@Frederick Hamilton-Temple-Blackwood, 1st Marquess of Dufferin and Ava;
      Lord Lansdowne|Henry Petty-Fitzmaurice|Marquess of Lansdowne|5th Marquess of Lansdowne|Lansdowne|Henry Petty-Fitzmaurice@Henry Petty-Fitzmaurice, 5th Marquess of Lansdowne; Lord Elgin II|Victor Bruce|Elgin II@Victor Bruce, 9th Earl of Elgin;
      Lord Curzon|Lord Curzon of Kedleston|George Nathaniel Curzon|Curzon of Kedleston|Marquess Curzon|Curzon|George Curzon@George Curzon, 1st Marquess Curzon of Kedleston; Lord Minto|Gilbert Elliot-Murray-Kynynmound|Earl of Minto|Minto II|4th Earl of Minto|Minto|Minto II|Gilbert Elliot-Murray-Kynynmound@Gilbert Elliot-Murray-Kynynmound, 4th Earl of Minto;
      Lord Hardinge|Charles Hardinge|Baron Hardinge of Penshurst|Hardinge of Penshurst|Charles Hardinge|Hardinge|Hardinge II@Charles Hardinge, 1st Baron Hardinge of Penshurst; Lord Chelmsford|Frederic Thesiger|Viscount Chelmsford|Lord Chelmsford|Chelmsford|Frederic Thesiger@Frederic Thesiger, 1st Viscount Chelmsford;
      Lord Reading|Rufus Isaacs|Marquess of Reading|Earl of Reading|Rufus Isaacs|Reading@Rufus Isaacs, 1st Marquess of Reading; Lord Irwin|Edward Frederick Lindley Wood|Edward Wood|Viscount Halifax|Lord Halifax|Halifax|Edward Wood|Lord Halifax|Halifax@Edward Wood, 1st Earl of Halifax;
      Lord Willingdon|Freeman Freeman-Thomas|Marquess of Willingdon|Viscount Willingdon|Willingdon|Freeman Freeman-Thomas@Freeman Freeman-Thomas, 1st Marquess of Willingdon; Lord Linlithgow|Victor Alexander John Hope|Marquess of Linlithgow|Viscount Linlithgow|Linlithgow|Victor Hope@Victor Hope, 2nd Marquess of Linlithgow;
      Lord Wavell|Archibald Percival Wavell|Field Marshal Wavell|Viscount Wavell|Earl Wavell|Archibald Wavell|Archibald Wavell|Wavell@Archibald Wavell, 1st Earl Wavell; Lord Mountbatten|Lord Louis Mountbatten|Earl Mountbatten|Lord Mountbatten of Burma|Dickie Mountbatten|Mountbatten of Burma|Louis Mountbatten|Mountbatten@Louis Mountbatten, 1st Earl Mountbatten of Burma;
      C. Rajagopalachari|Rajaji|Rajagopalachari@C. Rajagopalachari; Charles Metcalfe|Lord Metcalfe|Metcalfe@Charles Metcalfe, 1st Baron Metcalfe; George Barlow|Sir George Barlow@Sir George Barlow, 1st Baronet;
      John Adam|John Adam@John Adam (administrator)`,
    tryhard: ['John Adam'],
    legendary: ['John Shore', 'John Adam'],
    facts: {
      'John Shore': 'Governor-General from 1793 to 1798 who succeeded Cornwallis and was later made Baron Teignmouth.',
      'John Adam': 'A Scottish East India Company official who was acting Governor-General for about seven months in 1823.',
    },
  },
  {
    id: 'hist-greek-creature',
    category: 'history',
    prompt: 'Name a monster or creature from Greek mythology',
    qualifier: 'Beasts, monsters and mythical creatures of Greek myth; gods and heroes do not count',
    answers: `
      Graeae|Graiai|Grey Sisters|Gray Sisters@Graeae; Stheno@Stheno; Telchines@Telchines; Laestrygonians|Laestrygones|Lestrygonians@Laestrygonians; Calydonian Boar|Calydonian boar|Boar of Calydon@Calydonian Boar; Teumessian fox|Teumessian Fox|Cadmean Vixen@Teumessian fox; Hippalectryon@Hippalectryon; Keres|Ker@Keres (mythology); Amphisbaena|Amphisbaina@Amphisbaena; Polyphemus|Polyphemos@Polyphemus; Nessus|Nessos@Nessus (mythology); Chiron|Cheiron@Chiron; Arion|Arion the Horse@Arion (mythology); Antaeus|Antaios@Antaeus;
      Minotaur|Asterion|Asterius|Bull of Minos@Minotaur; Medusa|Medousa|Gorgon Medusa|Snake-haired Gorgon@Medusa; Cerberus|Kerberos|Hound of Hades|Three-headed dog|Hades dog@Cerberus; Hydra|Lernaean Hydra|Lernean Hydra|Many-headed Hydra|Lernaean Serpent|Lernaean Hydra@Lernaean Hydra; Chimera|Chimaera|Khimaira|Chimera of Lycia|Chimaera@Chimera (mythology); Sphinx|Theban Sphinx|Sphinx of Thebes|Phix@Sphinx;
      Cyclops|Cyclopes|Kyklops|Kyklopes|One-eyed giant|Polyphemus the Cyclops|Cyclopes@Cyclopes; Pegasus|Winged horse|Pegasos|Flying horse@Pegasus; Centaur|Centaurs|Kentauros|Kentauroi|Horse-man|Centaurs@Centaur; Satyr|Satyrs|Satyroi|Faun|Silenus|Satyrs@Satyr; Harpy|Harpies|Harpyia|Harpyiai|Hounds of Zeus|Harpies@Harpy; Siren|Sirens|Seiren|Seirenes|Sea Siren|Sirens@Siren (mythology);
      Scylla|Skylla|Sea monster Scylla@Scylla; Charybdis|Kharybdis|Whirlpool Charybdis@Charybdis; Typhon|Typhoeus|Typhaon|Father of Monsters@Typhon; Echidna@Echidna (mythology); Nemean Lion|Nemean lion|Lion of Nemea|Nemaean Lion|Nemean Lion of Heracles|Nemean lion@Nemean lion; Erymanthian Boar@Erymanthian Boar;
      Stymphalian Birds|Stymphalian birds|Stymphalian Bird|Birds of Stymphalos|Stymphalian|Stymphalian birds@Stymphalian birds; Ladon@Ladon (mythology); Orthrus|Orthros@Orthrus; Python@Python (mythology); Gorgon|Gorgons|Gorgo|Gorgones|Gorgons@Gorgon;
      Griffin|Gryphon|Griffon|Gryps|Grypes|Gryphus|Gryphon|Griffon@Griffin; Hippocampus|Hippocamp@Hippocampus (mythology); Lamia@Lamia (mythology); Empusa@Empusa; Cretan Bull@Cretan Bull;
      Ceryneian Hind|Cerynitian Hind|Golden Hind@Ceryneian Hind; Mares of Diomedes|Man-eating mares@Mares of Diomedes; Geryon|Geryones|Geryon the Giant|Three-bodied Geryon@Geryon; Argus Panoptes|Argus@Argus Panoptes;
      Talos|Talos the Bronze Giant|Bronze Giant|Bronze Automaton@Talos; Ophiotaurus@Ophiotaurus; Hecatoncheires|Hundred-Handed Ones|Hundred-Handers@Hecatoncheires; Giants|Gigantes@Gigantes; Titans|Titan@Titan (mythology);
      Nymph|Nymphs@Nymph; Dryad|Dryads@Dryad; Naiad|Naiads@Naiad; Nereid|Nereids@Nereid; Phoenix@Phoenix (mythology); Chrysaor@Chrysaor; Colchian Dragon|Dragon of Colchis@Dragon of Colchis;
      Sea serpent|Cetus@Cetus (mythology); Chimaera? `.replace('; Chimaera? ', ''),
    legendary: ['Ophiotaurus', 'Empusa'],
    facts: {
      Ophiotaurus: 'A creature that was half bull and half serpent, said to bring the power to defeat the gods to whoever burned its entrails.',
      Empusa: 'A shape-shifting spirit in the service of Hecate, said to have one leg of bronze and one of a donkey.',
    },
  },
  {
    id: 'hist-trojan-war-figure',
    category: 'history',
    prompt: 'Name a character from the Trojan War',
    qualifier: 'Named heroes, kings, seers and others from the Iliad, the Odyssey and the myths around Troy',
    answers: `
      Epeius|Epeios|Epeus@Epeius; Anchises@Anchises; Ascanius|Iulus|Ascanius Aeneas@Ascanius; Telamon@Telamon; Talthybius@Talthybius; Dares Phrygius|Dares@Dares Phrygius; Dictys Cretensis|Dictys@Dictys Cretensis;
      Achilles|Achilleus|Achiles|Achilles of Phthia@Achilles; Hector|Hektor|Hector of Troy@Hector; Paris|Alexandros|Paris of Troy|Alexander|Paris Alexander|Prince Paris|Alexander|Paris of Troy@Paris (mythology); Helen of Troy|Helen|Helen of Sparta|Helene|Helen of Argos|Helen of Greece|Queen Helen|Helen Menelaus|Helen|Helen of Sparta@Helen of Troy; Menelaus|Menelaos|Menelaus of Sparta|King Menelaus@Menelaus;
      Agamemnon|Agamemnon of Mycenae|King Agamemnon|Agamemnon of Argos@Agamemnon; Odysseus|Ulysses|Odyseus|Odysseus of Ithaca|Ulysses of Ithaca|Odysseas|Ulysses@Odysseus; Priam|Priamos|King Priam of Troy|King Priam|Priam of Troy|King Priam@Priam; Hecuba|Hekabe|Hecabe|Hekuba|Queen Hecuba|Hekabe@Hecuba; Cassandra|Kassandra|Alexandra|Cassandra of Troy|Cassandra Priam@Cassandra; Andromache|Andromache of Troy|Andromache Hector@Andromache; Patroclus|Patroklos|Patrocles|Patroclus of Opus|Patroklos@Patroclus;
      Ajax the Great|Ajax|Great Ajax|Telamonian Ajax|Aias|Ajax Telamon|Ajax the Elder|Ajax of Salamis|Big Ajax|Ajax|Great Ajax|Telamonian Ajax@Ajax the Great; Ajax the Lesser|Lesser Ajax|Little Ajax|Locrian Ajax|Ajax the Locrian|Ajax Oileus|Aias the Lesser|Ajax the Little|Lesser Ajax@Ajax the Lesser; Nestor|Nestor of Pylos|King Nestor@Nestor (mythology); Diomedes|Diomede|Diomedes of Argos|Tydeides@Diomedes;
      Aeneas|Aineas|Aeneas of Troy|Aeneas the Trojan@Aeneas; Sarpedon@Sarpedon; Glaucus@Glaucus (son of Hippolochus); Thersites|Thersites the Ugly@Thersites; Calchas|Kalchas|Calchas the Seer|Calchas the Prophet@Calchas; Laocoön|Laocoon|Laokoon|Laocoon of Troy|Priest Laocoon|Laocoon@Laocoön; Sinon|Sinon the Greek@Sinon; Philoctetes@Philoctetes;
      Neoptolemus|Pyrrhus|Neoptolemos|Neoptolemus Achilles|Achilles Son|Pyrrhus|Neoptolemos@Neoptolemus; Briseis|Briseis of Lyrnessus|Hippodamia@Briseis; Chryseis@Chryseis; Penthesilea|Penthesileia|Penthesilea Amazon|Queen Penthesilea@Penthesilea; Memnon|Memnon of Ethiopia|Memnon King of Ethiopia@Memnon (mythology); Deiphobus@Deiphobus;
      Helenus@Helenus; Polyxena@Polyxena; Troilus@Troilus; Antenor@Antenor (mythology); Pandarus@Pandarus; Idomeneus@Idomeneus; Teucer@Teucer;
      Palamedes@Palamedes (mythology); Machaon@Machaon (mythology); Podalirius@Podalirius; Automedon@Automedon; Eurypylus@Eurypylus (son of Telephus); Nireus@Nireus;
      Protesilaus@Protesilaus; Thetis@Thetis; Peleus@Peleus; Dolon@Dolon (mythology); Rhesus|Rhesos@Rhesus (king of Thrace); Euphorbus@Euphorbus; Astyanax@Astyanax;
      Iphigenia|Iphigeneia|Iphigenia of Aulis@Iphigenia; Clytemnestra|Klytaimnestra|Clytaemnestra|Clytemnestre|Clytaimnestra@Clytemnestra; Orestes@Orestes; Aeneid? `.replace('; Aeneid? ', ''),
    legendary: ['Dolon', 'Nireus'],
    facts: {
      Dolon: 'A Trojan sent to spy on the Greek camp by night, who was caught by Odysseus and Diomedes.',
      Nireus: 'The king of Syme, said in the Iliad to be the most handsome Greek at Troy after Achilles.',
    },
  },
  {
    id: 'hist-greek-city',
    category: 'history',
    prompt: 'Name a city or city-state of ancient Greece',
    qualifier: 'Cities of the ancient Greek world, mainland, islands and colonies, before Roman rule',
    missingTier: 'deep',
    answers: `
      Naxos@Naxos; Massalia|Marseille|Massilia@Marseille; Taras|Tarentum|Taranto@Taranto; Akragas|Agrigentum|Agrigento@Agrigento; Gela@Gela; Selinunte|Selinus@Selinunte; Elea|Velia@Velia; Poseidonia|Paestum@Paestum; Messana|Messina|Zancle@Messina; Catana|Catania@Catania; Corcyra|Corfu|Kerkyra@Corfu; Piraeus|Peiraieus@Piraeus; Salamis@Salamis Island; Lemnos@Lemnos; Lesbos@Lesbos; Thera|Santorini@Santorini; Melos|Milos@Milos; Pella@Pella; Philippi@Philippi; Larissa@Larissa; Alexandria@Alexandria; Gortyn|Gortys@Gortyn; Nemea@Nemea; Dodona@Dodona; Sicyon|Sikyon@Sicyon; Tegea@Tegea; Chaeronea@Chaeronea; Sinope@Sinope, Turkey; Chalcedon|Kadikoy@Chalcedon; Cyzicus|Kyzikos@Cyzicus; Iolcus|Iolkos@Iolcus; Naucratis@Naucratis;
      Athens|Athenae|Athina|Ancient Athens City|Athenai|Ancient Athens@Classical Athens; Sparta|Lacedaemon|Lakedaimon|Lacedaemonia|Spartan city|Lakonia@Sparta; Corinth|Korinthos|Corinthos|Korinth|Ancient Corinth@Ancient Corinth; Thebes|Thivai|Thebai|Boeotian Thebes|Thiva@Thebes, Greece; Argos|Argos Greece|Argus@Argos, Peloponnese; Delphi|Pytho|Delfoi|Delphoi@Delphi;
      Olympia|Olympia Greece|Olympia Elis@Olympia, Greece; Megara@Megara; Syracuse|Syrakousai|Syracuse Sicily|Siracusa|Syrakuse@Syracuse, Sicily; Miletus|Miletos|Milet|Miletus Ionia@Miletus; Ephesus|Ephesos|Efes|Ephesus Turkey@Ephesus; Halicarnassus|Halikarnassos|Bodrum|Halicarnassos@Halicarnassus; Eretria|Eretrea@Eretria;
      Chalcis@Chalcis; Delos|Dilos@Delos; Mycenae|Mykenai|Mykene|Mycenae Greece|Mycenea@Mycenae; Tiryns@Tiryns; Pylos@Pylos; Knossos|Cnossus|Knossos Crete|Cnossos|Knosos@Knossos; Troy|Ilion|Ilium|Troia|Wilusa|Hisarlik@Troy; Pergamon|Pergamum|Pergamos|Bergama|Pergamum@Pergamon; Priene@Priene;
      Aegina|Aigina|Egina@Aegina; Epidaurus|Epidauros@Epidaurus; Plataea|Plataia|Plataies@Plataea; Mantinea@Mantinea; Olynthus@Olynthus; Elis@Elis; Abdera@Abdera, Thrace; Amphipolis@Amphipolis;
      Potidaea@Potidaea; Cumae|Kyme|Cuma@Cumae; Byzantium|Byzantion|Istanbul Ancient|Byzantion@Byzantium; Sybaris|Sybaris Italy@Sybaris; Croton|Kroton@Crotone; Cyrene@Cyrene, Libya; Smyrna|Izmir|Smyrne@Smyrna;
      Rhodes|Rhodos|Rodos|Rhodos@Rhodes; Lindos@Lindos; Eleusis|Eleusina|Elefsina@Eleusis; Marathon|Marathonas@Marathon, Greece; Thermopylae|Thermopylai|Hot Gates|Thermopyles@Thermopylae; Naupactus@Naupactus; Phocaea@Phocaea;
      Colophon@Colophon, Ionia; Mytilene@Mytilene; Chios@Chios; Samos|Samos Island@Samos; Kos|Cos Island|Kos Island|Cos@Kos; Paros@Paros; Thasos@Thasos`,
    legendary: ['Sybaris', 'Abdera'],
    facts: {
      Sybaris: 'A rich Greek colony in southern Italy whose name gave English the word "sybarite", for someone who loves luxury.',
      Abdera: 'The Thracian home of Democritus and Protagoras, yet teased in antiquity for the foolishness of its people.',
    },
  },
  {
    id: 'hist-mesoamerican-deity',
    category: 'history',
    prompt: 'Name an Aztec, Maya or Inca god or goddess',
    qualifier: 'Deities of Mesoamerican and Andean mythology',
    answers: `
      Xochipilli@Xochipilli; Chantico@Chantico; Tepeyollotl@Tepeyollotl; Yacatecuhtli@Yacatecuhtli; Huehueteotl|Huehuetéotl@Huehueteotl; Hunab Ku@Hunab Ku; Ixtab@Ixtab; Bolon Tzacab@Kʼawiil; Cizin|Kisin@Cizin; Gucumatz@Gucumatz; Xbalanque@Xbalanque; Hunahpu@Hunahpu; Mama Ocllo@Mama Ocllo; Pariacaca@Pariacaca; Ekeko@Ekeko; Catequil@Catequil;
      Quetzalcoatl|Quetzalcóatl|Feathered Serpent|Quetzalcoatl the Feathered Serpent|Quetzalcohuatl@Quetzalcoatl; Huitzilopochtli|Huitzilopochli|Hummingbird of the South|Blue Tezcatlipoca|Huitzilopochtli Aztec@Huitzilopochtli; Tezcatlipoca|Smoking Mirror|Lord of the Smoking Mirror|Tezcatlipoca Aztec@Tezcatlipoca; Tlaloc|Tlaloque|Tláloc|Tlaloc Rain God|Rain God@Tlaloc; Xipe Totec|Xipe|Our Lord the Flayed One|Xipetotec@Xipe Totec; Coatlicue|Coatlicue Aztec|Serpent Skirt|Lady Serpent Skirt@Coatlicue;
      Coyolxauhqui@Coyolxauhqui; Chalchiuhtlicue@Chalchiuhtlicue; Xochiquetzal|Xochiquetzal Aztec|Xochiquétzal@Xochiquetzal; Mictlantecuhtli|Mictlantecutli|Mictlantecuhtli Aztec|Lord of Mictlan@Mictlantecuhtli; Mictecacihuatl|Mictecacihuatl@Mictecacihuatl;
      Centeotl@Centeotl; Xolotl|Xolotl Aztec|Xolotl the Dog God|Xolotl God@Xolotl; Tonatiuh|Tonatiuh Aztec|Tonatiuh Sun God|Fifth Sun@Tonatiuh; Ometeotl@Ometeotl; Tlaltecuhtli@Tlaltecuhtli; Itzamna|Itzamná|Itzamna Maya|Itzam Na|Zamna|Itzamná@Itzamna; Kukulkan|Kukulcan|Kukulkan Maya|Kukulcan@Kukulkan;
      Chaac|Chac|Chaak|Chaac Maya|Chac Maya|Rain God Chaac|Chac|Chaak@Chaac; Ixchel|Ix Chel|Ixchel Maya|Ix-Chel|Lady Rainbow|Ix Chel@Ixchel; Hun Hunahpu@Hun Hunahpu; Camazotz|Camazotz Maya|Bat God|Death Bat@Camazotz; Ah Puch|Yum Cimil@Ah Puch; Kinich Ahau|Kinich Ahau@Kinich Ahau;
      Inti|Inti Sun God|Apu-punchau|Punchau@Inti; Viracocha|Wiracocha|Huiracocha|Con-Tici Viracocha|Viracocha Inca|Contiki Viracocha|Wiracocha@Viracocha; Pachamama|Mama Pacha|Mother Earth|Pacha Mama|Pachamama Inca@Pachamama; Mama Quilla|Mama Kilya|Mama Quilla Moon|Mama Killa|Mama Killa@Mama Killa; Illapa|Illapa@Illapa; Supay@Supay; Pachacamac@Pachacamac;
      Mama Cocha@Mama Cocha; Ek Chuaj@Ek Chuaj; Yum Kaax@Yum Kaax; Huracan|Hurakan@Huracan; Mixcoatl@Mixcoatl; Tlazolteotl@Tlazolteotl; Mayahuel@Mayahuel;
      Ehecatl@Ehecatl; Chicomecoatl@Chicomecoatl; Cihuacoatl@Cihuacoatl; Xiuhtecuhtli@Xiuhtecuhtli; Itzpapalotl@Itzpapalotl; Tzitzimitl@Tzitzimitl;
      Huehuecoyotl@Huehuecoyotl; Patecatl@Patecatl; Tlazolteotl2? `.replace('; Tlazolteotl2? ', '').replace('Mictecacihuatl|Mictecacihuatl@', 'Mictecacihuatl@').replace('Kinich Ahau|Kinich Ahau@', 'Kinich Ahau@').replace('Illapa|Illapa@', 'Illapa@'),
    legendary: ['Mayahuel', 'Ek Chuaj'],
    facts: {
      Mayahuel: 'The Aztec goddess of the maguey plant, from which the drink pulque is made.',
      'Ek Chuaj': 'A Maya god of merchants and cacao, often shown carrying a pack on his back.',
    },
  },
  {
    id: 'hist-chinese-dynasty',
    category: 'history',
    prompt: 'Name a Chinese dynasty',
    qualifier: 'Dynasties and ruling houses of China, ancient to 1912, including the shorter-lived ones',
    strip: ['dynasty'],
    missingTier: 'deep',
    answers: `
      Five Dynasties and Ten Kingdoms|Five Dynasties|Ten Kingdoms@Five Dynasties and Ten Kingdoms; Three Kingdoms|Three Kingdoms period@Three Kingdoms; Sixteen Kingdoms@Sixteen Kingdoms; Northern and Southern dynasties|Northern and Southern Dynasties@Northern and Southern dynasties; Spring and Autumn period|Spring and Autumn@Spring and Autumn period; Warring States period|Warring States@Warring States period; Former Qin@Former Qin; Later Qin@Later Qin; Former Yan@Former Yan; Later Yan@Later Yan; Former Liang@Former Liang; Later Zhao@Later Zhao; Former Zhao@Former Zhao; Northern Liang@Northern Liang; Western Liao|Qara Khitai|Kara Khitai@Qara Khitai; Dali Kingdom|Dali@Dali Kingdom; Nanzhao@Nanzhao; Bohai|Balhae@Balhae; Tibetan Empire@Tibetan Empire;
      Xia dynasty|Xia@Xia dynasty; Shang dynasty|Shang|Yin dynasty|Shang Empire|Shang China|Shang Dynasty China|Yin Shang|Shang|Yin dynasty@Shang dynasty; Zhou dynasty|Zhou|Chou dynasty|Zhou Empire|Zhou China|Zhou Dynasty China|Chou Dynasty|Zhou@Zhou dynasty; Western Zhou|Western Zhou dynasty@Western Zhou;
      Eastern Zhou|Eastern Zhou dynasty@Eastern Zhou; Qin dynasty|Qin|Ch'in dynasty|Chin dynasty|Qin Empire|Qin China|Qin Dynasty China|First Imperial Dynasty|Qin@Qin dynasty; Han dynasty|Han|Han Empire|Han China|Han period|Han Chinese Empire|Han Dynasty China|Han@Han dynasty; Western Han|Former Han@Western Han; Eastern Han|Later Han@Eastern Han;
      Xin dynasty|Xin@Xin dynasty; Cao Wei|Wei@Cao Wei; Shu Han|Shu@Shu Han; Eastern Wu|Wu@Eastern Wu; Western Jin|Western Jin dynasty@Jin dynasty (266–420);
      Eastern Jin|Eastern Jin dynasty@Eastern Jin; Northern Wei@Northern Wei; Liu Song dynasty|Liu Song@Liu Song dynasty; Southern Qi@Southern Qi; Liang dynasty|Liang@Liang dynasty;
      Chen dynasty|Chen@Chen dynasty; Sui dynasty|Sui|Sui Empire|Sui China|Sui Dynasty China|Sui@Sui dynasty; Tang dynasty|Tang|Tang Empire|Tang China|Tang Era|Tang Period|Tang Dynasty China|Tang@Tang dynasty; Wu Zhou|Zhou of Wu Zetian@Wu Zhou; Liao dynasty|Liao|Khitan Liao@Liao dynasty;
      Song dynasty|Song|Sung dynasty|Song Empire|Song China|Song Dynasty China|Sung Dynasty|Song@Song dynasty; Northern Song|Northern Song dynasty@Northern Song; Southern Song|Southern Song dynasty@Southern Song; Western Xia|Xi Xia|Tangut Xia@Western Xia;
      Jin dynasty (Jurchen)|Jin dynasty|Jurchen Jin|Later Jin Jurchen@Jin dynasty (1115–1234); Yuan dynasty|Yuan|Mongol Yuan|Yuan China|Yuan Empire|Yuan Dynasty China|Mongol dynasty|Yuan@Yuan dynasty; Ming dynasty|Ming|Ming Empire|Ming China|Ming Dynasty China|Ming period|Ming@Ming dynasty;
      Qing dynasty|Qing|Manchu dynasty|Qing Empire|Manchu|Ching dynasty|Ch'ing dynasty|Qing China|Great Qing|Manchu Dynasty|Qing Dynasty China|Qing|Manchu dynasty@Qing dynasty; Shun dynasty|Shun@Shun dynasty; Southern Ming@Southern Ming; Later Liang|Later Liang dynasty@Later Liang (Five Dynasties);
      Later Tang|Later Tang dynasty@Later Tang; Later Jin|Later Jin dynasty@Later Jin (Five Dynasties); Later Han (Five Dynasties)|Later Han dynasty@Later Han (Five Dynasties);
      Later Zhou|Later Zhou dynasty@Later Zhou; Southern Tang@Southern Tang; Northern Zhou@Northern Zhou; Northern Qi@Northern Qi; Western Wei@Western Wei; Eastern Wei@Eastern Wei`,
    legendary: ['Xin dynasty', 'Western Xia'],
    facts: {
      'Xin dynasty': 'Founded by Wang Mang, it lasted only 14 years, between the Western and Eastern Han.',
      'Western Xia': 'A Tangut state in north-west China that created its own script.',
    },
  },
  {
    id: 'hist-ottoman-sultan',
    category: 'history',
    prompt: 'Name a sultan of the Ottoman Empire',
    qualifier: 'The 36 sultans, from Osman I (c. 1299) to Mehmed VI (1922)',
    strip: ['sultan'],
    closed: 36,
    answers: `
      Osman I|Osman Gazi|Othman|Osman Bey|Osman 1|Osman Ghazi|Othman I|Osman I Gazi|Uthman|Osman Gazi|Osman@Osman I; Orhan|Orhan Gazi|Orhan Bey|Orhan I|Orhan Ghazi|Orhan Gazi|Orhan I@Orhan; Murad I|Hudavendigar|Murad Hüdavendigâr|Murad 1|Murad Hudavendigar|Murad the First|Murad@Murad I; Bayezid I|Bayezid the Thunderbolt|Beyazit I|Bayazid I|Yildirim Bayezid|Bajazet I|Yildirim Beyazit|Yildirim|Bayezid Yildirim|Bayezid 1|Bayezid the Thunderbolt|Beyazit I@Bayezid I; Mehmed I|Mehmed Celebi@Mehmed I;
      Murad II@Murad II; Mehmed II|Mehmet II|Mehmet the Conqueror|Fatih Sultan Mehmet|Mohammed II|Muhammad II|Mehmed Fatih|Mohammed the Conqueror|Mehmed 2|Fatih Sultan Mehmed|Fatih|Mehmed the Conqueror|Mehmet the Conqueror|Fatih Sultan Mehmed@Mehmed the Conqueror; Bayezid II|Beyazit II|Bayazid II|Bayezid the Just|Bayezid 2|Bayezid the Pious|Beyazit II@Bayezid II; Selim I|Selim the Grim|Yavuz Selim|Selim 1|Yavuz Sultan Selim|Selim the Resolute|Selim the Stern|Selim the Grim|Yavuz Sultan Selim@Selim I;
      Suleiman the Magnificent|Suleyman|Suleiman Kanuni|Suleiman I|Suleyman I|Kanuni Sultan Suleiman|Soliman the Magnificent|Suleyman the Magnificent Sultan|Suleiman the Lawgiver|Suleiman 1|Suleiman Magnificent|Suleman|Sulayman|Suleyman Kanuni|Sultan Suleiman|Suleiman I|Suleyman the Magnificent|Suleiman the Lawgiver|Suleiman@Suleiman the Magnificent; Selim II|Selim the Sot@Selim II; Murad III@Murad III;
      Mehmed III@Mehmed III; Ahmed I|Ahmet I|Ahmed 1|Ahmed the First|Ahmet I@Ahmed I; Mustafa I@Mustafa I; Osman II|Osman the Young@Osman II; Murad IV|Murad 4|Murad the Fourth|Murad the Conqueror@Murad IV; Ibrahim|Ibrahim the Mad|Deli Ibrahim|Ibrahim I|Ibrahim 1|Ibrahim the Mad|Ibrahim I@Ibrahim of the Ottoman Empire;
      Mehmed IV|Mehmet IV|Mehmed the Hunter|Mehmed 4|Mehmed the Hunter@Mehmed IV; Suleiman II@Suleiman II of the Ottoman Empire; Ahmed II@Ahmed II; Mustafa II@Mustafa II; Ahmed III@Ahmed III; Mahmud I@Mahmud I;
      Osman III@Osman III; Mustafa III@Mustafa III; Abdul Hamid I|Abdulhamid I|Abdul Hamid 1|Abdulhamid I@Abdul Hamid I; Selim III|Selim 3|Selim the Reformer@Selim III; Mustafa IV|Mustafa 4@Mustafa IV; Mahmud II|Mahmud 2|Mahmut II|Mahmud the Reformer@Mahmud II;
      Abdulmejid I|Abdulmecid|Abdülmecid I|Abdul Mejid|Abdul Majid I|Abdulmecid I|Abdulmajid I|Abdulmecid I|Abdulmejid@Abdulmejid I; Abdulaziz|Abdul Aziz|Abdülaziz|Abdulaziz I|Abdul Aziz I|Abdulaziz I|Abdul Aziz@Abdulaziz; Murad V@Murad V; Abdul Hamid II|Abdulhamid II|Abdul Hamid 2|Abdülhamid II|Red Sultan|Abdulhamid|Abdul Hamid the Damned|Abdul Hamid II Sultan|Abdul Hamid Khan|Abdulhamid II|Abdul Hamid the Damned@Abdul Hamid II;
      Mehmed V|Mehmed Resad|Mehmed Reshad|Mehmet V|Mehmed 5|Mehmed V Resad|Mehmed Resad|Mehmed Reshad@Mehmed V; Mehmed VI|Vahdettin|Mehmet VI|Mehmed 6|Mehmed Vahideddin|Mehmed VI Vahideddin|Vahideddin|Mehmed Vahideddin|Vahdettin@Mehmed VI`,
    legendary: ['Mustafa I', 'Murad V'],
    facts: {
      'Mustafa I': 'Was placed on the throne twice, in 1617 and again in 1622, and was set aside both times.',
      'Murad V': 'Reigned for only 93 days in 1876 before being removed as unfit to rule.',
    },
  },
  {
    id: 'hist-moonwalker',
    category: 'history',
    prompt: 'Name an astronaut who walked on the Moon',
    qualifier: 'The 12 people who walked on the Moon during Apollo, 1969 to 1972',
    strip: ['astronaut'],
    closed: 12,
    answers: `
      Neil Armstrong|Neil Alden Armstrong|Neil|Armstrong Neil|Neil A. Armstrong|Neil A Armstrong|Armstrong@Neil Armstrong; Buzz Aldrin|Edwin Aldrin|Edwin Buzz Aldrin|Buzz|Edwin E. Aldrin Jr|Dr Buzz Aldrin|Edwin Eugene Aldrin Jr|Aldrin Buzz|Edwin E Aldrin|Edwin Aldrin Jr|Aldrin|Edwin Aldrin@Buzz Aldrin; Pete Conrad|Charles Pete Conrad|Charles Conrad|Pete Conrad Jr|Charles Conrad Jr|Charles Peter Conrad Jr|Charles Conrad|Conrad@Pete Conrad; Alan Bean|Alan LaVern Bean|Alan L. Bean|Al Bean|Alan L Bean|Bean@Alan Bean;
      Alan Shepard|Alan Bartlett Shepard|Alan Shepard Jr|Al Shepard|Alan B. Shepard Jr|Alan B Shepard|Alan Shepherd|Al Shepherd|Alan Shephard|Shepard@Alan Shepard; Edgar Mitchell|Edgar Dean Mitchell|Ed Mitchell|Edgar D. Mitchell|Edgar D Mitchell|Dr Edgar Mitchell|Mitchell@Edgar Mitchell; David Scott|Dave Scott|David R. Scott|David Randolph Scott|David R Scott|Dave Scott Apollo 15|Dave Scott@David Scott; James Irwin|Jim Irwin|James B. Irwin|James Benson Irwin|James B Irwin|Irwin Apollo 15|Jim Irwin|Irwin@James Irwin;
      John Young|John W. Young|John Watts Young|John W Young|John Young Apollo 16|Young@John Young (astronaut); Charles Duke|Charlie Duke|Charles M. Duke Jr|Charles Moss Duke|Charles M Duke|Charles Duke Jr|Charlie Duke Apollo 16|Charlie Duke|Duke@Charles Duke; Gene Cernan|Eugene Cernan|Eugene Andrew Cernan|Eugene A. Cernan|Eugene A Cernan|Gene Cernan Apollo 17|Eugene Cernan|Cernan@Gene Cernan; Harrison Schmitt|Jack Schmitt|Harrison H. Schmitt|Harrison Hagan Schmitt|Dr Jack Schmitt|Harrison H Schmitt|Dr Harrison Schmitt|Jack Schmitt|Schmitt@Harrison Schmitt`,
    legendary: ['Harrison Schmitt', 'Alan Shepard'],
    facts: {
      'Harrison Schmitt': 'The only professional geologist to walk on the Moon, on Apollo 17.',
      'Alan Shepard': 'At 47 the oldest to walk on the Moon at the time, and famous for hitting golf balls there on Apollo 14.',
    },
  },
  {
    id: 'hist-first-lady',
    category: 'history',
    prompt: 'Name a First Lady of the United States',
    qualifier: 'Wives, and other women who served as hostess, of Presidents up to 2025',
    strip: ['first lady'],
    answers: `
      Angelica Singleton Van Buren@Angelica Singleton Van Buren; Emily Donelson@Emily Donelson; Harriet Lane@Harriet Lane; Mary Arthur McElroy|Mary McElroy@Mary Arthur McElroy; Rose Cleveland@Rose Cleveland; Priscilla Cooper Tyler|Priscilla Tyler@Priscilla Cooper Tyler; Sarah Yorke Jackson|Sarah Jackson@Sarah Yorke Jackson;
      Martha Washington|Martha Dandridge Custis Washington|Martha Dandridge Custis|Martha Custis|Lady Washington; Abigail Adams|Abigail Smith Adams|Abigail Smith|Abigail Adams First Lady; Dolley Madison|Dolly Madison|Dolley Payne Madison|Dolley Payne Todd|Dolly Payne Madison|Dolly; Elizabeth Monroe; Louisa Adams; Rachel Jackson; Anna Harrison|Anna Symmes Harrison; Letitia Tyler;
      Julia Tyler|Julia Gardiner Tyler|Julia Gardiner|Julia Gardiner Tyler First Lady; Sarah Polk|Sarah Childress Polk; Margaret Taylor; Abigail Fillmore; Jane Pierce; Mary Todd Lincoln|Mary Lincoln|Mary Todd|Mary Ann Todd Lincoln|Mary Ann Todd|Mary Lincoln|Mary Todd; Eliza Johnson;
      Julia Grant|Julia Dent Grant; Lucy Webb Hayes|Lucy Hayes|Lemonade Lucy; Lucretia Garfield; Frances Folsom Cleveland|Frances Cleveland; Caroline Harrison;
      Ida McKinley; Edith Roosevelt|Edith Kermit Roosevelt; Helen Herron Taft|Helen Taft|Nellie Taft; Ellen Axson Wilson|Ellen Wilson; Edith Wilson|Edith Bolling Galt Wilson|Edith Bolling Galt|Edith Bolling Wilson|Edith Bolling|Edith Bolling Galt Wilson;
      Florence Harding|Florence Kling Harding; Grace Coolidge|Grace Anna Goodhue Coolidge|Grace Goodhue|Grace Goodhue Coolidge|Grace Anna Goodhue; Lou Henry Hoover|Lou Hoover; Eleanor Roosevelt|Anna Eleanor Roosevelt|Eleanor|Mrs Roosevelt|Eleanor Roosevelt First Lady; Bess Truman|Elizabeth Virginia Wallace Truman|Bess Wallace|Bess Wallace Truman|Elizabeth Wallace Truman; Mamie Eisenhower|Mamie Geneva Doud Eisenhower|Mamie Doud|Mamie Doud Eisenhower|Mamie Geneva Doud;
      Jacqueline Kennedy|Jacqueline Bouvier|Jacqueline Lee Bouvier|Jacqueline Bouvier Kennedy|Jacqueline Lee Bouvier Kennedy Onassis|Jackie Kennedy|Jacqueline Kennedy Onassis|Jackie O|Jackie Onassis@Jacqueline Kennedy Onassis; Lady Bird Johnson|Claudia Taylor Johnson|Claudia Alta Taylor|Lady Bird|Claudia Johnson|Claudia Johnson@Lady Bird Johnson;
      Pat Nixon|Patricia Nixon|Thelma Catherine Ryan Nixon|Thelma Ryan|Patricia Ryan Nixon|Thelma Catherine Ryan; Betty Ford|Elizabeth Ford|Elizabeth Bloomer Ford|Elizabeth Anne Bloomer|Betty Bloomer Ford|Betty Bloomer|Elizabeth Ann Bloomer Ford; Rosalynn Carter|Rosalynn Smith Carter|Eleanor Rosalynn Smith|Rosalyn Carter|Rosalynn Smith; Nancy Reagan|Nancy Davis Reagan|Nancy Davis|Anne Frances Robbins; Barbara Bush|Barbara Pierce Bush|Barbara Pierce|Babs Bush; Hillary Clinton|Hillary Rodham Clinton|Hillary Diane Rodham|Hillary Rodham|Hilary Clinton|Hillary D Clinton|Hilary Rodham Clinton|Hillary Rodham Clinton; Laura Bush|Laura Welch Bush|Laura Welch|Laura Lane Welch Bush; Michelle Obama|Michelle LaVaughn Robinson Obama|Michelle Robinson|Michelle Robinson Obama|Michelle L Obama|Michele Obama; Melania Trump|Melania Knauss|Melanija Knavs|Melania Knavs|Melania; Jill Biden|Dr Jill Biden|Jill Tracy Jacobs|Jill Jacobs Biden|Jill T Biden|Jill;
      Hannah Van Buren|Hannah Hoes Van Buren; Elizabeth Kortright Monroe? `.replace('; Elizabeth Kortright Monroe? ', ''),
    legendary: ['Letitia Tyler', 'Margaret Taylor'],
    facts: {
      'Letitia Tyler': 'Died in the White House in 1842 while her husband was President, after a stroke that left her unable to appear in public.',
      'Margaret Taylor': 'Rarely appeared in public as First Lady and left most hostess duties to her daughter.',
    },
  },
  {
    id: 'hist-vijayanagara-ruler',
    category: 'history',
    prompt: 'Name a ruler of the Vijayanagara Empire',
    qualifier: 'Kings and regents of the empire (1336 to about 1646), from Harihara I onward',
    strip: ['raya', 'deva raya', 'king'],
    missingTier: 'deep',
    answers: `
      Harihara I|Hakka|Harihara Raya I|Hariharaya|Harihara Raya|Hariharaya I|Harihara 1|Harihara@Harihara I; Bukka Raya I|Bukka Raya|Bukka I|Bukka|Bukkaraya|Bukka Raya 1|Bukka Rayalu|Bukkaraya I|Bukka I|Bukka Raya|Bukka@Bukka Raya I; Harihara II@Harihara II; Virupaksha Raya I|Virupaksha I@Virupaksha I;
      Bukka Raya II|Bukka II@Bukka Raya II; Deva Raya I|Devaraya I@Deva Raya I; Ramachandra Raya@Ramachandra Raya; Vira Vijaya Bhupati|Vira Vijaya Bukka Raya@Vira Vijaya Bukka Raya;
      Deva Raya II|Devaraya II|Praudha Deva Raya|Gajabetekara|Deva Raya 2|Immadi Deva Raya|Devaraya 2|Deva Raya Gajabetekara|Praudha Devaraya|Devaraya II|Praudha Deva Raya|Gajabetekara@Deva Raya II; Mallikarjuna Raya|Mallikarjuna@Mallikarjuna Raya; Virupaksha Raya II|Virupaksha II@Virupaksha Raya II;
      Praudha Raya@Praudha Raya; Saluva Narasimha Deva Raya|Saluva Narasimha|Saluva Narasimha Raya|Narasimha Saluva|Saluva Narasimha Rayalu|Saluva Narasimha Deva|Saluva Narasimha@Saluva Narasimha Deva Raya; Narasimha Raya II|Immadi Narasimha|Narasimha II|Narasimha Raya 2|Immadi Narasimha Raya|Narasimha Rayalu|Immadi Narasimha@Narasimha Raya II;
      Tuluva Narasa Nayaka|Narasa Nayaka|Narasanayaka|Narasa Nayaka Vijayanagara|Narasa Nayaka Tuluva|Tuluva Narasa|Narasa Nayaka|Narasa Nayaka@Tuluva Narasa Nayaka; Vira Narasimha Raya|Vira Narasimha|Vira Narasimha Rayalu|Vira Narasimha Raya Vijayanagara|Veera Narasimha Raya|Veera Narasimha|Vira Narasimha@Vira Narasimha Raya; Krishnadevaraya|Krishna Deva Raya|Krishnadeva Raya|Sri Krishnadevaraya|Krishna Devaraya|Krishnadevarayalu|Sri Krishna Devaraya|Andhra Bhoja|Krishnadevaraya Vijayanagara|Krishnadevaraya Emperor|Krishna Deva Rayalu|Sri Krishnadeva Raya|Krishnaraya|Krishna Raya|Krishnadeva Rayalu|Krishnadevarayalu Vijayanagara|Krishna Deva Raya|Krishnadeva Raya|Sri Krishnadevaraya@Krishnadevaraya;
      Achyuta Deva Raya|Achyutaraya|Achyuta Raya|Achyutadevaraya|Achyuta Deva Rayalu|Achutaraya|Achuta Raya|Achyuta Deva Raya Vijayanagara|Achyuta Raya|Achyutaraya@Achyuta Deva Raya; Venkata I|Venkata Deva Raya I@Venkata I; Sadasiva Raya|Sadashiva Raya|Sadasivaraya|Sadashivaraya|Sadasiva Rayalu|Sadashiva Raya Vijayanagara|Sadashiva Raya|Sadashiva@Sadasiva Raya;
      Aliya Rama Raya|Rama Raya|Ramaraya|Aliya Ramaraya|Rama Raya of Vijayanagara|Aliya Rama Rayalu|Aliya Rama Raya Vijayanagara|Rama Rayalu|Ramaraya Vijayanagara|Rama Raya|Ramaraya@Aliya Rama Raya; Tirumala Deva Raya|Tirumala Raya@Tirumala Deva Raya; Sriranga I|Sriranga Raya I@Sriranga I;
      Venkata II|Venkatapati Deva Raya|Venkata Raya II|Venkatapati Rayalu|Venkata Deva Raya|Venkatapati Raya|Venkata Deva Raya II@Venkatapati Raya; Rama Deva Raya|Ramadeva Raya@Rama Deva Raya; Venkata III@Venkata III; Sriranga II|Sriranga Raya II@Sriranga II;
      Sriranga III@Sriranga III; Vira Pratapa Deva Raya|Pratapa Deva Raya@Vira Pratapa Deva Raya`,
    legendary: ['Virupaksha Raya II', 'Rama Deva Raya'],
    facts: {
      'Virupaksha Raya II': 'A weak last ruler of the Sangama line, whose reign ended in a coup in the 1480s.',
      'Rama Deva Raya': 'A king of the Aravidu line who ruled in the early 1600s from Chandragiri and Vellore.',
    },
  },
];
