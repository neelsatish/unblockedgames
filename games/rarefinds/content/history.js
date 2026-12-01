module.exports = [
  {
    id: 'hist-greek-deity',
    category: 'history',
    prompt: 'Name a god or goddess from Greek mythology',
    qualifier: 'Greek names only; Roman names like Jupiter do not count',
    answers: `
      Aether@Aether (mythology); Hemera@Hemera; Ananke@Ananke; Phanes@Phanes; Pontus@Pontus (mythology); Amphitrite@Amphitrite; Hygieia|Hygeia@Hygieia; Aristaeus@Aristaeus; Momus@Momus; Coeus@Coeus; Crius@Crius; Eileithyia|Ilithyia@Eileithyia; Phorcys@Phorcys; Thaumas@Thaumas; Astraeus@Astraeus; Bia@Bia (mythology); Despoina@Despoina; Dike|Dice@Dike (mythology); Eunomia@Eunomia; Horae|Hours@Horae; Charites|Graces@Charites; Moirai|Fates|The Fates@Moirai; Erinyes|Furies@Erinyes; Hesperides@Hesperides; Pheme@Pheme; Phoebe@Phoebe (Titaness);
      Zeus|Zeus Olympios|Father Zeus; Hera; Poseidon; Demeter; Athena|Pallas Athena|Athena Parthenos|Athene; Apollo|Phoebus|Phoebus Apollo; Artemis; Ares; Aphrodite; Hephaestus|Hephestus|Hephaesteus|Hephaistos; Hermes|Hermes Psychopompos; Dionysus|Dionysius|Dionisos|Dionysos;
      Hades|Aidoneus|Aides|Haides; Hestia; Persephone|Kore; Eros; Nike@Nike (mythology); Hecate|Hecat|Hekate; Pan@Pan (god); Helios|Helius; Selene|Selena|Mene; Eos|Heos; Gaia|Mother Earth|Gaie|Gaea|Ge;
      Uranus|Ouranos@Uranus (mythology); Cronus|Kronos; Rhea@Rhea (mythology); Hypnos|Hypnus|Sleep; Thanatos|Death|Thanatus; Nemesis@Nemesis (mythology); Tyche;
      Asclepius|Asklepios; Hebe@Hebe (mythology); Iris@Iris (mythology); Morpheus|Morphius; Nyx; Erebus@Erebus; Chaos|Khaos@Chaos (cosmogony);
      Tartarus; Oceanus|Okeanos; Tethys@Tethys (mythology); Hyperion@Hyperion (Titan); Themis; Mnemosyne; Atlas@Atlas (mythology);
      Prometheus; Epimetheus; Triton@Triton (mythology); Proteus; Nereus; Aeolus|Aiolos@Aeolus (son of Hippotes); Boreas@Boreas (god); Zephyrus|Zephyr;
      Notus; Eurus; Hymen|Hymenaeus@Hymen (god); Harmonia; Eris@Eris (mythology); Enyo; Deimos@Deimos (deity); Phobos@Phobos (mythology);
      Priapus; Calliope; Clio; Erato; Euterpe; Melpomene; Polyhymnia; Terpsichore; Thalia@Thalia (Muse); Urania; Clotho; Lachesis;
      Atropos; Charon; Heracles|Alcides|Herakles; Kratos|Cratos@Kratos (mythology); Iapetus; Theia; Psyche@Psyche (mythology); Metis@Metis (mythology); Leto; Dione@Dione (mythology)`,
    tryhard: ['Heracles'],
    legendary: ['Hymen'],
    facts: {
      Heracles: 'A hero who only became a god after his death (the Romans called him Hercules).',
      Hymen: 'The god of weddings; Greek wedding songs called out his name.',
    },
  },
  {
    id: 'hist-us-president',
    category: 'history',
    prompt: 'Name a President of the United States',
    qualifier: 'Anyone who has held the office, up to 2025',
    strip: ['president'],
    closed: 45,
    answers: `
      George Washington|President Washington|Washington; John Adams|Adams; Thomas Jefferson|Tom Jefferson|Jefferson; James Madison|Madison; James Monroe|Monroe;
      John Quincy Adams|John Q. Adams|John Q Adams|Adams|JQA; Andrew Jackson|Old Hickory|Andy Jackson|Jackson; Martin Van Buren|Little Magician|Martin Van Burren|Van Buren; William Henry Harrison|William Harrison|Tippecanoe|Harrison; John Tyler|Tyler;
      James K. Polk|James Knox Polk|James K Polk|James Polk|Polk; Zachary Taylor|Zach Taylor|Old Rough and Ready|Taylor; Millard Fillmore|Fillmore; Franklin Pierce|Pierce; James Buchanan|Buchanan;
      Abraham Lincoln|Honest Abe|Abe|Abraham Lincon|Lincoln|Abe Lincoln; Andrew Johnson|Johnson; Ulysses S. Grant|Ulysses Simpson Grant|US Grant|U. S. Grant|Ulysses S Grant|Ulysses Grant|Grant; Rutherford B. Hayes|Rutherford Birchard Hayes|Rutherford B Hayes|Rutherford Hayes|Hayes;
      James A. Garfield|James Abram Garfield|James A Garfield|James Garfield|Garfield; Chester A. Arthur|Chester Alan Arthur|Chester A Arthur|Chester Arthur|Arthur; Grover Cleveland|Stephen Grover Cleveland|Cleveland; Benjamin Harrison|Ben Harrison|Harrison;
      William McKinley|William McKinley Jr|McKinley; Theodore Roosevelt|Teddy|TR|Theodore|Theodore Roosevelt Jr|Teddy Roosevelt|Roosevelt; William Howard Taft|William Taft|Howard Taft|Taft; Woodrow Wilson|Thomas Woodrow Wilson|Wilson;
      Warren G. Harding|Warren Gamaliel Harding|Warren G Harding|Warren Harding|Harding; Calvin Coolidge|Silent Cal|John Calvin Coolidge|Cal Coolidge|Coolidge; Herbert Hoover|Herbert C. Hoover|Herbert Clark Hoover|Hoover; Franklin D. Roosevelt|Franklin Delano Roosevelt|Franklin D Roosevelt|Franklin Delano|FDR|Franklin Roosevelt|Roosevelt;
      Harry S. Truman|Harry S Truman|Harry Truman|Truman; Dwight D. Eisenhower|Dwight Eisenhower|Dwight David Eisenhower|Dwight D Eisenhower|General Eisenhower|Eisenhower|Ike; John F. Kennedy|John Fitzgerald Kennedy|Jack Kennedy|John F Kennedy|JFK|Kennedy|John Kennedy;
      Lyndon B. Johnson|Lyndon Baines Johnson|Lyndon B Johnson|LBJ|Lyndon Johnson|Johnson; Richard Nixon|Richard M. Nixon|Richard Milhous Nixon|Tricky Dick|Richard M Nixon|Nixon; Gerald Ford|Gerald R. Ford|Gerald Rudolph Ford|Jerry Ford|Gerald R Ford|Ford; Jimmy Carter|James Carter|James Earl Carter|Jimmy|James E. Carter|Carter; Ronald Reagan|Ronald W. Reagan|Ronald Wilson Reagan|Dutch|Ronnie Reagan|Reagan;
      George H. W. Bush|George Herbert Walker Bush|Bush 41|George Bush Senior|George H.W. Bush|41st president|George HW Bush|Bush Sr|George Bush Sr|Bush|George Bush; Bill Clinton|William Jefferson Clinton|William Clinton|William J. Clinton|William J Clinton|Bill|Clinton; George W. Bush|George Walker Bush|Bush 43|George Bush Junior|George W. Bush|George Bush Jr|George W Bush|Bush Jr|Dubya|Bush|George Bush;
      Barack Obama|Barack Hussein Obama|Barack H. Obama|Barak Obama|Barrack Obama|Barack H Obama|Obama; Donald Trump|Donald J. Trump|Donald John Trump|Donald J Trump|Donald|Trump; Joe Biden|Joseph R. Biden|Joseph Biden Jr|Joe|Joseph R Biden|Joseph Robinette Biden|Biden|Joseph Biden`,
    legendary: ['Chester A. Arthur'],
  },
  {
    id: 'hist-indian-pm',
    category: 'history',
    prompt: 'Name a Prime Minister of India',
    qualifier: 'Including acting prime ministers, up to 2025',
    strip: ['prime minister'],
    closed: 15,
    answers: `
      Jawaharlal Nehru|Chacha Nehru|Pt Nehru|Pandit Jawaharlal Nehru|Jawahar Lal Nehru|Jawaharlal|Nehru|Pandit Nehru; Gulzarilal Nanda|Gulzari Lal Nanda|Gulzarilal|Gulzari Lal|Nanda; Lal Bahadur Shastri|Lal Bahadur|Lal Bahadur Shastry|Shastry|Shastri; Indira Gandhi|Mrs Gandhi|Indira Priyadarshini Gandhi|Indira Nehru Gandhi|Iron Lady of India|Indira;
      Morarji Desai|Morarji Ranchhodji Desai|Morarji|Desai; Charan Singh|Chaudhary Charan Singh|Chaudhary Charan Singh; Rajiv Gandhi|Rajeev Gandhi|Rajiv Ratna Gandhi|Rajiv; V. P. Singh|V.P. Singh|V P Singh|Vishwanath Pratap Singh|Raja of Manda|VP Singh|Vishwanath Pratap Singh;
      Chandra Shekhar|Chandrashekhar|Chandra Sekhar|Chandrasekhar|Young Turk@Chandra Shekhar; P. V. Narasimha Rao|P.V. Narasimha Rao|P V Narasimha Rao|Narasimha Rao|PV Rao|Pamulaparthi Venkata Narasimha Rao|PV Narasimha Rao|Narasimha Rao; Atal Bihari Vajpayee|Atal Behari Vajpayee|Atalji|AB Vajpayee|Atal Vajpayee|Vajpayee|Vajpayee|Atal Vajpayee;
      H. D. Deve Gowda|H.D. Deve Gowda|H D Deve Gowda|Devegowda|Deve Gowda|HD Devegowda|Haradanahalli Doddegowda Deve Gowda|HD Deve Gowda|Deve Gowda; I. K. Gujral|I.K. Gujral|I K Gujral|Inder Kumar Gujral|Inder Gujral|IK Gujral|Gujral|Inder Kumar Gujral; Manmohan Singh|Dr Manmohan Singh|Manmohan|Dr. Manmohan Singh|Manmohan; Narendra Modi|Narendra Damodardas Modi|Namo|Narendra Damodar Das Modi|Narendra D Modi|Modi`,
    legendary: ['Gulzarilal Nanda'],
    facts: { 'Gulzarilal Nanda': 'Acting Prime Minister twice, each time for 13 days, after the deaths of Nehru and Shastri.' },
  },
  {
    id: 'hist-shakespeare',
    category: 'history',
    prompt: 'Name a play by William Shakespeare',
    qualifier: 'The 38 plays usually counted in his canon',
    closed: 38,
    answers: `
      All's Well That Ends Well|Alls Well That Ends Well|All's Well|Alls Well; Antony and Cleopatra|Anthony and Cleopatra|Antony & Cleopatra|Antony Cleopatra; As You Like It; The Comedy of Errors|Comedy of Errors; Coriolanus@Coriolanus; Cymbeline;
      Hamlet|Hamlet, Prince of Denmark|The Tragedy of Hamlet|Hamlet Prince of Denmark; Henry IV, Part 1|Henry 4 Part 1|Henry IV part one|Henry IV Part 1|Henry IV|1 Henry IV; Henry IV, Part 2|Henry 4 Part 2|2 Henry IV|Henry IV part two|Henry IV Part 2|Henry IV|2 Henry IV; Henry V|Henry 5|Henry the Fifth@Henry V (play);
      Henry VI, Part 1|Henry 6 Part 1|1 Henry VI|Henry VI part one|Henry VI Part 1|Henry VI; Henry VI, Part 2|Henry 6 Part 2|2 Henry VI|Henry VI part two|Henry VI Part 2|Henry VI; Henry VI, Part 3|Henry 6 Part 3|3 Henry VI|Henry VI part three|Henry VI Part 3|Henry VI;
      Henry VIII|Henry 8|Henry the Eighth@Henry VIII (play); Julius Caesar|The Tragedy of Julius Caesar@Julius Caesar (play); King John|The Life and Death of King John@King John (play); King Lear|The Tragedy of King Lear|Lear; Love's Labour's Lost|Love's Labours Lost|Loves Labour Lost|Love Labour's Lost|Love's Labour Lost|Loves Labours Lost;
      Macbeth|The Scottish Play|Mac Beth; Measure for Measure|Measure 4 Measure; The Merchant of Venice|Merchant of Venice; The Merry Wives of Windsor|Merry Wives of Windsor|Merry Wives; A Midsummer Night's Dream|A Midsummer Nights Dream|Midsummer Night Dream|Midsummer Night's Dream|MND|Midsummer Nights Dream;
      Much Ado About Nothing|Much Ado; Othello|Othello, the Moor of Venice|Othello the Moor of Venice; Pericles, Prince of Tyre|Pericles Prince of Tyre|Pericles; Richard II|Richard 2|Richard the Second@Richard II (play); Richard III|Richard 3|Richard the Third@Richard III (play);
      Romeo and Juliet|Romeo & Juliet|Romeo and Juliette|Romeo n Juliet|Romeo Juliet; The Taming of the Shrew|Taming of the Shrew|Taming of a Shrew|Shrew; The Tempest|Tempest; Timon of Athens|Timon; Titus Andronicus|Titus; Troilus and Cressida|Troilus & Cressida|Troilus and Criseyde; Twelfth Night|Twelfth Night, or What You Will|12th Night|Twelfth Night or What You Will;
      The Two Gentlemen of Verona|Two Gentlemen of Verona|Two Gentlemen; The Two Noble Kinsmen|Two Noble Kinsmen; The Winter's Tale|Winter's Tale|Winter Tale|Winters Tale`,
    legendary: ['The Two Noble Kinsmen'],
    facts: { 'The Two Noble Kinsmen': 'Co-written with John Fletcher, and left out of the 1623 First Folio.' },
  },
];
