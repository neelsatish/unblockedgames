module.exports = [
  {
    id: 'ent-dreamworks-film',
    category: 'entertainment',
    prompt: 'Name a DreamWorks Animation feature film',
    strip: ['movie','film'],
    qualifier: 'Animated feature films released by DreamWorks Animation, 1998 to 2025',
    missingTier: 'deep',
    answers: `
      Antz; The Prince of Egypt|Prince of Egypt; The Road to El Dorado|El Dorado|Road to El Dorado; Chicken Run; Shrek@Shrek; Spirit: Stallion of the Cimarron|Spirit;
      Sinbad: Legend of the Seven Seas|Sinbad; Shark Tale; Shrek 2|Shrek Two; Madagascar@Madagascar (2005 film); Wallace & Gromit: The Curse of the Were-Rabbit|Wallace and Gromit|Curse of the Were-Rabbit;
      Over the Hedge; Flushed Away; Shrek the Third|Shrek Three|Shrek 3; Bee Movie; Kung Fu Panda@Kung Fu Panda (film); Madagascar: Escape 2 Africa|Escape 2 Africa|Madagascar 2;
      Monsters vs. Aliens|Monsters versus Aliens|Monsters vs Aliens; How to Train Your Dragon@How to Train Your Dragon (2010 film); Shrek Forever After|Shrek Forever|Shrek Four|Shrek 4; Megamind; Kung Fu Panda 2;
      Puss in Boots@Puss in Boots (2011 film); Rise of the Guardians|Guardians; Madagascar 3: Europe's Most Wanted|Madagascar 3; The Croods; Turbo@Turbo (2013 film);
      Mr. Peabody & Sherman|Peabody and Sherman|Mr Peabody and Sherman; How to Train Your Dragon 2|HTTYD 2; Penguins of Madagascar@Penguins of Madagascar (film); Home@Home (2015 film);
      Kung Fu Panda 3; Trolls@Trolls (film); The Boss Baby; Captain Underpants: The First Epic Movie|Captain Underpants;
      How to Train Your Dragon: The Hidden World|HTTYD 3|How to Train Your Dragon 3|The Hidden World; Abominable@Abominable (2019 film); Trolls World Tour|Trolls 2; The Croods: A New Age|Croods 2|The Croods 2;
      The Boss Baby: Family Business|Boss Baby 2; Spirit Untamed|Spirit 2; The Bad Guys@The Bad Guys (film); Puss in Boots: The Last Wish|The Last Wish|Puss in Boots 2; Ruby Gillman, Teenage Kraken|Ruby Gillman;
      Trolls Band Together|Trolls 3; Kung Fu Panda 4; The Wild Robot; Dog Man@Dog Man (film); Gabby's Dollhouse: The Movie|Gabbys Dollhouse; The Bad Guys 2|Bad Guys 2;
      Joseph: King of Dreams`,
    legendary: ['Joseph: King of Dreams'],
    facts: { 'Joseph: King of Dreams': 'A 2000 direct-to-video musical that retells the Bible story of Joseph.' },
  },
  {
    id: 'ent-ghibli-film',
    category: 'entertainment',
    prompt: 'Name a Studio Ghibli film',
    strip: ['movie','film'],
    qualifier: 'Feature films from Nausicaä (1984) to The Boy and the Heron (2023)',
    missingTier: 'deep',
    answers: `
      Nausicaä of the Valley of the Wind|Nausicaä|Nausicca|Nausicaa@Nausicaä of the Valley of the Wind (film); Castle in the Sky|Tenku no Shiro Laputa|Laputa; Grave of the Fireflies|Fireflies|Hotaru no Haka;
      My Neighbor Totoro|Tonari no Totoro|My Neighbour Totoro|Totoro; Kiki's Delivery Service|Majo no Takkyubin|Kikis Delivery Service|Kiki; Only Yesterday|Omohide Poro Poro@Only Yesterday (1991 film); Porco Rosso|Kurenai no Buta|Crimson Pig;
      Ocean Waves; Pom Poko|Heisei Tanuki Gassen Ponpoko; Whisper of the Heart|Mimi wo Sumaseba; Princess Mononoke|Mononoke Hime|Mononoke; My Neighbors the Yamadas|The Yamadas; Spirited Away|Sen to Chihiro; The Cat Returns|Neko no Ongaeshi;
      Howl's Moving Castle|Howl|Howls Moving Castle@Howl's Moving Castle (film); Tales from Earthsea|Gedo Senki|Earthsea; Ponyo|Ponyo on the Cliff by the Sea|Gake no Ue no Ponyo; Arrietty|Borrower Arrietty|The Borrower Arrietty|Karigurashi no Arrietty|The Secret World of Arrietty;
      From Up on Poppy Hill|Kokuriko-zaka Kara|Poppy Hill; The Wind Rises|Kaze Tachinu; The Tale of the Princess Kaguya|Kaguya-hime no Monogatari|Princess Kaguya@The Tale of the Princess Kaguya (film); When Marnie Was There|Omoide no Marnie|Marnie@When Marnie Was There (film); The Red Turtle;
      Earwig and the Witch|Aya and the Witch; The Boy and the Heron|How Do You Live|Boy and the Heron`,
    legendary: ['Ocean Waves'],
    facts: { 'Ocean Waves': 'A 1993 teen drama made for TV by younger Ghibli staff.' },
  },
  {
    id: 'ent-hp-character',
    category: 'entertainment',
    prompt: 'Name a Harry Potter character',
    strip: ['professor','prof'],
    qualifier: 'Named characters (people, creatures and ghosts) from the seven books and the films',
    missingTier: 'deep',
    groups: {
      textbook: 'Harry Potter|The Boy Who Lived|Potter|Harry; Hermione Granger|Granger|Hermione; Ron Weasley|Ronald Weasley|Ronald|Ronnie|Ron; Albus Dumbledore|Albus|Professor Dumbledore|Dumbledore; Severus Snape|Severus|Professor Snape|Snape; Lord Voldemort|Voldy|He Who Must Not Be Named|You-Know-Who|The Dark Lord|Dark Lord|Tom Marvolo Riddle|Voldemort|Tom Riddle; Draco Malfoy|Malfoy|Draco; Rubeus Hagrid|Rubeus|Hagrid; Sirius Black|Padfoot|Snuffles|Sirius; Dobby',
      honours: `Minerva McGonagall|Minerva|Professor McGonagall|McGonagall; Neville Longbottom|Longbottom|Neville; Luna Lovegood|Lovegood|Loony Lovegood|Luna; Ginny Weasley|Ginevra Weasley|Ginevra|Ginny; Fred Weasley|Gred|Fred; George Weasley|Forge|George;
        Bellatrix Lestrange|Bellatrix; Remus Lupin|Remus|Moony|Professor Lupin|Lupin; Cedric Diggory|Diggory|Cedric; Dolores Umbridge|Dolores|Umbridge; Hedwig; Fawkes; Peter Pettigrew|Peter|Wormtail|Pettigrew;
        Lucius Malfoy|Lucius; Cho Chang|Cho; Viktor Krum|Viktor|Krum; Fleur Delacour|Fleur; Moaning Myrtle|Myrtle Warren|Myrtle; Gilderoy Lockhart|Gilderoy|Lockhart; Argus Filch|Argus|Filch;
        Molly Weasley|Molly|Mrs Weasley; Arthur Weasley|Arthur|Mr Weasley; Crookshanks; Scabbers; Nagini; Buckbeak; Kreacher; Mad-Eye Moody|Alastor Moody|Moody;
        Nymphadora Tonks|Nymphadora|Tonks; Vernon Dursley|Vernon|Uncle Vernon; Petunia Dursley|Petunia|Aunt Petunia; Dudley Dursley|Dudley; Rita Skeeter|Rita|Skeeter; Quirinus Quirrell|Quirinus|Professor Quirrell|Quirrell;
        Fluffy; Aragog; Norbert; Horace Slughorn|Horace|Slughorn; Sybill Trelawney|Sybil Trelawney|Sibyll Trelawney|Trelawney; Filius Flitwick|Filius|Flitwick; Pomona Sprout|Pomona|Sprout;
        Narcissa Malfoy|Narcissa|Narcissa Black; Madam Rosmerta|Rosmerta; Regulus Black|Regulus; Teddy Lupin|Edward Lupin|Teddy; Albus Severus Potter|Albus Severus; Scorpius Malfoy|Scorpius; Helena Ravenclaw|The Grey Lady|Grey Lady; Andromeda Tonks|Andromeda; Rodolphus Lestrange|Rodolphus; Rose Weasley|Rose Granger-Weasley; Hugo Weasley|Hugo Granger-Weasley; Tina Goldstein|Porpentina Goldstein|Tina; Queenie Goldstein|Queenie; Jacob Kowalski|Jacob; Credence Barebone|Credence`,
      rare: `Seamus Finnigan|Seamus; Dean Thomas; Lavender Brown|Lavender; Parvati Patil|Parvati; Padma Patil|Padma; Oliver Wood|Wood; Percy Weasley|Percy; Bill Weasley|William Weasley|Bill;
        Charlie Weasley|Charlie; Gregory Goyle|Goyle; Vincent Crabbe|Crabbe; Pansy Parkinson|Pansy; Madam Pomfrey|Poppy Pomfrey; Madam Hooch|Rolanda Hooch; Madam Pince|Irma Pince;
        Peeves; Nearly Headless Nick|Sir Nicholas; The Bloody Baron|Bloody Baron; The Fat Friar|Fat Friar; The Fat Lady|Fat Lady; Cornelius Fudge|Cornelius|Fudge; Rufus Scrimgeour|Scrimgeour;
        Kingsley Shacklebolt|Kingsley; Garrick Ollivander|Mr Ollivander|Ollivander; Ludo Bagman|Bagman; Barty Crouch Jr; Barty Crouch Sr|Bartemius Crouch|Mr Crouch; Gellert Grindelwald|Gellert|Grindelwald; Griphook; Winky;
        Firenze; Grawp; Colin Creevey|Creevey; Lily Potter|Lily Evans; James Potter|Prongs; Salazar Slytherin|Slytherin; Godric Gryffindor|Gryffindor; Rowena Ravenclaw|Ravenclaw;
        Helga Hufflepuff|Hufflepuff; Marcus Flint|Flint; Cormac McLaggen|McLaggen; Ernie Macmillan|Ernie; Hannah Abbott|Hannah; Justin Finch-Fletchley|Justin; Susan Bones|Susan;
        Lee Jordan; Angelina Johnson|Angelina; Katie Bell; Alicia Spinnet|Alicia; Romilda Vane|Romilda; Blaise Zabini|Zabini; Theodore Nott|Nott; Fang; Trevor; Pigwidgeon|Pig; Errol;
        Amos Diggory|Mr Diggory; Ted Tonks; Frank Longbottom; Alice Longbottom; Augusta Longbottom|Neville's Gran|Nevilles Gran|Gran; Millicent Bulstrode|Millicent; Terry Boot; Michael Corner; Anthony Goldstein; Roger Davies; Percival Graves; Leta Lestrange|Leta; Rabastan Lestrange|Rabastan; Yaxley; Pius Thicknesse|Thicknesse; Madam Malkin|Malkin; Florean Fortescue; Bertha Jorkins|Bertha; Penelope Clearwater|Penelope; Adrian Pucey|Pucey; Daphne Greengrass; Cassius Warrington|Warrington; Graham Montague|Montague; Scabior; Gregorovitch; Hestia Jones; Emmeline Vance; Sturgis Podmore|Sturgis; Gwenog Jones; Demelza Robins|Demelza; Sir Cadogan|Cadogan; Bogrod; Ragnok; Witherwings; Mosag; Frank Bryce; Tom Riddle Sr|Tom Riddle Senior|Mr Riddle; Mary Riddle; James Sirius Potter; Lily Luna Potter|Lily Luna; Victoire Weasley|Victoire; Dirk Cresswell; Mr. Borgin|Mr Borgin|Borgin; Mr. Burke|Mr Burke|Caractacus Burke; Rowle; Travers; Mulciber; Avery; Gibbon; Marcus Belby; Gornuk`,
      deep: `Fenrir Greyback|Greyback; Dedalus Diggle|Diggle; Mundungus Fletcher|Mundungus; Elphias Doge|Doge; Xenophilius Lovegood|Xenophilius; Aberforth Dumbledore|Aberforth;
        Ariana Dumbledore|Ariana; Cuthbert Binns|Professor Binns|Binns; Charity Burbage|Burbage; Amycus Carrow; Alecto Carrow; Antonin Dolohov|Dolohov; Augustus Rookwood|Rookwood;
        Walden Macnair|Macnair; Igor Karkaroff|Karkaroff; Olympe Maxime|Madame Maxime; Gabrielle Delacour|Gabrielle; Mafalda Hopkirk|Hopkirk; Merope Gaunt|Merope; Marvolo Gaunt|Marvolo;
        Morfin Gaunt|Morfin; Nicolas Flamel|Nicholas Flamel|Flamel; Perenelle Flamel; Arabella Figg|Mrs Figg; Marge Dursley|Aunt Marge; Stan Shunpike|Stan; Mrs Norris; Hokey;
        Bathilda Bagshot|Bagshot; Ignotus Peverell|Peverell; Newt Scamander|Newt; Bane; Dennis Creevey; Zacharias Smith; Marietta Edgecombe|Marietta`,
      legendary: 'Wilhelmina Grubbly-Plank|Grubbly-Plank; Hepzibah Smith',
    },
    facts: {
      'Wilhelmina Grubbly-Plank': 'The substitute Care of Magical Creatures teacher who covers for Hagrid.',
      'Hepzibah Smith': 'A rich collector who showed young Tom Riddle her treasures and was later murdered.',
    },
  },
  {
    id: 'ent-hogwarts-teacher',
    category: 'entertainment',
    prompt: 'Name a Hogwarts professor or headmaster',
    strip: ['professor','prof'],
    qualifier: 'Teachers and headmasters of Hogwarts named in the seven books',
    missingTier: 'deep',
    groups: {
      textbook: 'Albus Dumbledore|Albus|Professor Dumbledore|Dumbledore; Severus Snape|Severus|Professor Snape|Snape; Minerva McGonagall|Minerva|Professor McGonagall|McGonagall; Rubeus Hagrid|Rubeus|Professor Hagrid|Hagrid; Remus Lupin|Remus|Professor Lupin|Lupin; Dolores Umbridge|Dolores|Professor Umbridge|Umbridge',
      honours: `Gilderoy Lockhart|Gilderoy|Professor Lockhart|Lockhart; Quirinus Quirrell|Quirinus|Professor Quirrell|Quirrell; Horace Slughorn|Horace|Professor Slughorn|Slughorn; Sybill Trelawney|Sybil Trelawney|Professor Trelawney|Trelawney; Filius Flitwick|Filius|Professor Flitwick|Flitwick; Pomona Sprout|Pomona|Professor Sprout|Sprout;
        Alastor Moody|Alastor|Mad-Eye Moody|Moody; Madam Hooch|Professor Hooch|Rolanda Hooch; Cuthbert Binns|Cuthbert|Professor Binns|Binns`,
      rare: `Aurora Sinistra|Aurora|Professor Sinistra|Sinistra; Septima Vector|Septima|Professor Vector|Vector; Bathsheda Babbling|Babbling; Charity Burbage|Burbage; Wilhelmina Grubbly-Plank|Grubbly-Plank; Firenze|Professor Firenze;
        Amycus Carrow; Alecto Carrow; Armando Dippet|Professor Dippet|Dippet; Phineas Nigellus Black|Phineas Nigellus`,
      deep: 'Herbert Beery|Beery; Galatea Merrythought|Merrythought; Dilys Derwent|Derwent; Dexter Fortescue; Everard; Dumbledore\'s predecessor|Headmaster Dippet',
      legendary: 'Silvanus Kettleburn|Kettleburn',
    },
    facts: { 'Silvanus Kettleburn': 'Hagrid\'s predecessor teaching Care of Magical Creatures, who retired to enjoy his remaining limbs.' },
  },
  {
    id: 'ent-marvel-hero',
    category: 'entertainment',
    prompt: 'Name a Marvel superhero',
    qualifier: 'Heroes (solo or team members) from Marvel comics or the MCU, up to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'Spider-Man|Spidey|Spiderman|Peter Parker; Iron Man|Ironman|Tony Stark; Captain America|Cap|Steve Rogers; Thor|Thor Odinson|God of Thunder; Hulk|Incredible Hulk|The Hulk|Bruce Banner; Black Panther|T\'Challa; Doctor Strange|Stephen Strange|Strange|Dr Strange; Wolverine|Logan|James Howlett; Deadpool|Wade Wilson',
      honours: `Black Widow|Natasha Romanoff; Hawkeye|Ronin|Clint Barton; Ant-Man|Antman|Scott Lang; Captain Marvel|Carol Danvers; Scarlet Witch|Wanda Maximoff|Wanda; Vision;
        Falcon|Sam Wilson; Winter Soldier|Bucky Barnes|Bucky; War Machine|James Rhodes|Rhodey; Star-Lord|Starlord|Peter Quill; Gamora; Drax|Drax the Destroyer; Rocket|Rocket Raccoon;
        Groot|I am Groot; Mantis; Nebula; Wasp|Hope van Dyne; Shang-Chi; Ms. Marvel|Ms Marvel|Kamala Khan; Miles Morales; Daredevil|Man Without Fear|Matt Murdock; Punisher|Frank Castle;
        Cyclops|Scott Summers; Storm|Ororo Munroe|Ororo; Jean Grey|Marvel Girl|Dark Phoenix|Phoenix; Rogue|Anna Marie; Gambit|Remy LeBeau|Remy; Beast|Hank McCoy; Nightcrawler|Kurt Wagner; Professor X|Professor Xavier|Xavier|Charles Xavier; Iceman; Colossus;
        Mr. Fantastic|Mister Fantastic|Reed Richards; Invisible Woman|Susan Storm|Invisible Girl|Sue Storm; Human Torch|Johnny Storm; Thing|Benjamin Grimm|The Thing|Ben Grimm; Silver Surfer|Norrin Radd; Ghost Rider|Johnny Blaze|Danny Ketch;
        Luke Cage; Iron Fist|Danny Rand; Jessica Jones; Moon Knight; She-Hulk|Jennifer Walters;
        Venom|Eddie Brock; Loki; Wong; Hank Pym|Giant-Man|Yellowjacket|Giant Man; X-23|Laura Kinney; Spider-Man 2099|Miguel O'Hara|Spiderman 2099; Pavitr Prabhakar|Spider-Man India|Indian Spider-Man; Sif; Heimdall; Yondu; Monica Rambeau|Photon|Spectrum; Sentry; Cosmo the Spacedog|Cosmo`,
      rare: `Quicksilver|Pietro|Pietro Maximoff; Nick Fury|Fury; Okoye; Shuri; Valkyrie; Blade; Hercules; Namor|Sub-Mariner; Elektra; Cloak and Dagger|Cloak; Dagger;
        Spider-Woman|Jessica Drew; Spider-Gwen|Ghost-Spider|Gwen Stacy; Kate Bishop; Echo|Maya Lopez; Nova|Richard Rider; Adam Warlock; Havok; Psylocke; Cable; Domino;
        Bishop; Jubilee; Kitty Pryde|Shadowcat; Angel|Archangel|Warren Worthington; Longshot; Dazzler; Banshee; Emma Frost; Sunspot; Cannonball; Magik; Wolfsbane;
        Ironheart|Riri Williams; Ikaris; Sersi; Thena; Kingo; Makkari; Phastos; Druig; Ajak; Spider-Ham|Peter Porker; Spider-Man Noir|Spider-Noir; Peni Parker;
        Black Knight; Captain Britain; Doctor Voodoo; Hulkling; Wiccan; America Chavez; Patriot; Stature|Cassie Lang; Wonder Man; Beta Ray Bill; Silk|Cindy Moon;
        Janet van Dyne; Jamie Madrox|Multiple Man; Polaris|Lorna Dane; Misty Knight; Colleen Wing; Hobie Brown|Spider-Punk|Spiderpunk; Jane Foster|Mighty Thor|Lady Thor; Clea; Crystal; Gorgon; Karnak; Quasar; Throg; Hellcat|Patsy Walker; Goliath|Bill Foster; White Tiger; U.S. Agent|US Agent|John Walker; Iron Patriot; Skaar; Amadeus Cho|Totally Awesome Hulk; Kid Loki; Werewolf by Night|Jack Russell; Man-Thing; Morbius; M'Baku|MBaku; Nakia; Hogun; Volstagg; Fandral; Union Jack; Forge; Sage; Marrow; Armor; Strong Guy; Husk; Rictor; Shatterstar; X-Man|Nate Grey; Hope Summers; Ancient One|The Ancient One; Mar-Vell|Captain Marvel Mar-Vell; Sunfire; Blink; Mimic; Gwenpool`,
      deep: `Machine Man; Nighthawk; Tigra; Moondragon; Mockingbird; Songbird; Speedball; Firestar; Darkhawk; Thunderstrike; Warpath; Triton; Medusa; Black Bolt; Lockjaw;
        Ka-Zar; Devil Dinosaur; Moon Girl; Spider-Girl|May Parker; Arachne; Prowler; Sasquatch; Puck`,
      legendary: 'Howard the Duck; Squirrel Girl',
    },
    facts: {
      'Howard the Duck': 'A cigar-chomping talking duck from another world, star of a notorious 1986 film.',
      'Squirrel Girl': 'A hero famous for beating supervillains, even Thanos, with help from her squirrel friends.',
    },
  },
  {
    id: 'ent-dc-hero',
    category: 'entertainment',
    prompt: 'Name a DC Comics superhero',
    qualifier: 'Heroes of DC comics, films, TV or games, up to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'Superman|Kal-El|Man of Steel|Man of Tomorrow|Clark Kent; Batman|Dark Knight|Caped Crusader|Bruce Wayne; Wonder Woman|Diana|Diana of Themyscira|Diana Prince; The Flash|Scarlet Speedster|Fastest Man Alive|Flash|Barry Allen; Aquaman|Orin|King of Atlantis|Arthur Curry; Green Lantern; Robin|Dick Grayson; Supergirl|Kara Danvers|Kara Zor-El; Batgirl|Barbara Gordon|Oracle',
      honours: `Cyborg|Victor Stone; Green Arrow|Oliver Queen; Shazam|Captain Marvel|Billy Batson; Martian Manhunter|Martian Man Hunter|Manhunter|J'onn J'onzz; Hawkman; Hawkgirl|Kendra Saunders|Shiera Hall; Nightwing; Catwoman|Selina Kyle;
        Black Canary|Dinah Lance; Zatanna|Zatanna Zatara; Blue Beetle|Jaime Reyes; Booster Gold|Michael Carter; Atom|Ray Palmer|The Atom; Raven|Rachel Roth; Starfire|Kory Anders; Beast Boy|Garfield Logan|Gar Logan|Changeling; Wonder Girl|Cassie Sandsmark; Batwoman|Kate Kane; Static|Static Shock;
        Swamp Thing; Constantine|John Constantine; Harley Quinn|Harleen Quinzel; Red Hood|Jason Todd; Damian Wayne|Damian; Mera; Plastic Man; Doctor Fate|Kent Nelson|Dr Fate; Spectre|Jim Corrigan|The Spectre;
        Huntress; Question|The Question; Vixen; Firestorm; Elongated Man; Stargirl|Courtney Whitmore; Kid Flash|Wally West; Superboy|Conner Kent;
        Krypto|Krypto the Superdog|Superdog; Tim Drake|Red Robin; Black Adam; Peacemaker; Doctor Manhattan|Dr Manhattan; Rorschach; Kilowog; Abin Sur`,
      rare: `Hourman; Wildcat; Doctor Mid-Nite; Jonah Hex; Animal Man; Metamorpho; Mister Terrific|Michael Holt; Black Lightning; Batwing; Orphan; Cassandra Cain; Azrael; Spoiler;
        Steel|John Henry Irons; Power Girl|Karen Starr; Mister Miracle|Scott Free; Big Barda; Orion; Captain Atom; Mary Marvel; Bumblebee; Aqualad|Kaldur; Speedy|Arsenal|Roy Harper;
        Impulse|Bart Allen; Jessica Cruz; John Stewart; Guy Gardner; Hal Jordan; Kyle Rayner; Alan Scott; Jay Garrick; Ted Kord; Katana; Sandman|Wesley Dodds; Midnighter;
        Apollo; Blue Devil; Adam Strange; Ragman; Phantom Stranger; Lobo; Etrigan; Deadman; Detective Chimp; Congorilla; Vibe; Geo-Force;
        Stephanie Brown; Donna Troy; Jesse Quick; Max Mercury; Nite Owl; Silk Spectre|Silk Spectre II; Ozymandias; Comedian|The Comedian; Rick Flag; Bloodsport; Simon Baz; Tempest; Lagoon Boy; Terra; Jade; Obsidian; Icon; Hardware; Blackhawk; Highfather; Atom Smasher; Fire; Ice; Signal; Bat-Mite|Bat Mite; Ace the Bat-Hound|Ace the Bat Hound; Streaky the Supercat|Streaky; Comet the Super-Horse|Comet; Beppo the Super-Monkey|Beppo; Kid Eternity; Captain Marvel Jr|Freddy Freeman|Captain Marvel Junior`,
      deep: `Vigilante; Skyman; Doll Man; Uncle Sam; Liberty Belle; Red Tornado; Crimson Avenger; Starman; Johnny Thunder; Sargon the Sorcerer; Lightning Lad; Saturn Girl;
        Cosmic Boy; Brainiac 5; Shrinking Violet; Chameleon Boy; Ultra Boy; Bouncing Boy; Mon-El; Dream Girl; Element Lad; Sun Boy; Phantom Girl; Invisible Kid; Karate Kid; Dawnstar`,
      legendary: 'Matter-Eater Lad; Ambush Bug',
    },
    facts: {
      'Matter-Eater Lad': 'A Legion of Super-Heroes member whose power is eating absolutely anything.',
      'Ambush Bug': 'A comic-relief hero who knows he is in a comic book and breaks the fourth wall.',
    },
  },
  {
    id: 'ent-starwars-char',
    category: 'entertainment',
    prompt: 'Name a Star Wars character',
    qualifier: 'Named characters from the films and live-action or animated series, up to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'Luke Skywalker|Luke; Darth Vader|Lord Vader|Vader|Anakin Skywalker|Anakin; Princess Leia|Leia Organa|Princess Leia Organa|Leia; Han Solo|Han; Yoda; Obi-Wan Kenobi|Kenobi|Old Ben|Obi-Wan|Ben Kenobi; Chewbacca|Chewie; R2-D2|Artoo|Artoo-Detoo|R2D2; C-3PO|Threepio|See-Threepio|C3PO; Emperor Palpatine|Sheev Palpatine|The Emperor|Emperor|Palpatine|Darth Sidious',
      honours: `Boba Fett|Fett; Jabba the Hutt|Jabba; Lando Calrissian|Lando; Darth Maul|Maul; Mace Windu|Windu; Padmé Amidala|Queen Amidala|Amidala|Padme Amidala|Padme; Qui-Gon Jinn|Qui-Gon; Count Dooku|Dooku|Darth Tyranus;
        General Grievous|Grievous; Jar Jar Binks|Jar Jar; Ahsoka Tano|Snips|Ahsoka; Rey|Rey Skywalker|Rey Palpatine; Finn|FN-2187; Poe Dameron|Poe; Kylo Ren|Ben Solo; BB-8|BB8; Din Djarin|The Mandalorian|Mando; Grogu|Baby Yoda|The Child;
        Jyn Erso|Jyn; Cassian Andor|Andor; K-2SO|K2SO; Captain Phasma|Phasma; Supreme Leader Snoke|Snoke; Grand Moff Tarkin|Tarkin; Wedge Antilles|Wedge; Admiral Ackbar|Ackbar; Greedo; Watto;
        Wicket; Sebulba; Nute Gunray|Gunray; Cad Bane; Kanan Jarrus; Ezra Bridger; Hera Syndulla; Sabine Wren; Zeb Orrelios; Thrawn|Grand Admiral Thrawn;
        Chopper|C1-10P; Grand Inquisitor; Bib Fortuna|Bib; Salacious Crumb|Salacious B. Crumb; Kuiil; The Armorer|Armorer; Cobb Vanth; Hunter; Wrecker; Tech; Echo; Crosshair; Omega; Fives; Jocasta Nu; Depa Billaba; Jannah; DJ; Babu Frik; D-O; Rune Haako; Dr. Pershing|Dr Pershing|Pershing; Migs Mayfeld|Mayfeld; Peli Motto|Peli`,
      rare: `Bossk; IG-88; Dengar; Nien Nunb; Mon Mothma; Bail Organa; Shmi Skywalker|Shmi; Cliegg Lars; Owen Lars|Uncle Owen; Beru Lars|Aunt Beru; Jango Fett;
        Wat Tambor; Shaak Ti; Kit Fisto; Plo Koon; Ki-Adi-Mundi; Aayla Secura; Luminara Unduli; Barriss Offee; Captain Rex|Rex; Commander Cody|Cody; Hondo Ohnaka|Hondo;
        Asajj Ventress|Ventress; Savage Opress; Darth Bane; Darth Plagueis|Plagueis; Moff Gideon|Gideon; Cara Dune; Greef Karga|Greef; IG-11; Fennec Shand|Fennec;
        Bo-Katan Kryze|Bo-Katan; Luthen Rael|Luthen; Maz Kanata|Maz; General Hux|Hux; Rose Tico|Rose; Vice Admiral Holdo|Holdo; Lor San Tekka; Unkar Plutt|Plutt;
        Zorii Bliss; Qi'ra|Qira; Tobias Beckett|Beckett; Enfys Nest; L3-37|L3; Dryden Vos; Saw Gerrera|Saw; Chirrut Imwe|Chirrut; Baze Malbus|Baze; Bodhi Rook|Bodhi;
        Orson Krennic|Krennic; Galen Erso;
        Reva|Third Sister|Reva Sevander; Fifth Brother; Second Sister; Seventh Sister; Kino Loy; Syril Karn; Dedra Meero; Maarva Andor|Maarva; Bix Caleen|Bix; Karis Nemik|Nemik; Vel Sartha|Vel; Cinta Kaz|Cinta; Tala Durith|Tala; Baylan Skoll|Baylan; Shin Hati|Shin; Morgan Elsbeth|Elsbeth; Huyang; Paz Vizsla|Paz; Axe Woves; Mara Jade; Revan|Darth Revan; Starkiller|Galen Marek; Kyle Katarn; Sabé|Sabe; Captain Typho|Typho; Dormé|Dorme; Adi Gallia; Saesee Tiin; Stass Allie; Yarael Poof; Zuckuss; 4-LOM|4LOM; Allegiant General Pryde|General Pryde|Pryde; Lieutenant Connix|Connix; Admiral Raddus|Raddus; General Draven|Draven; General Madine|Madine; Captain Needa|Needa; General Rieekan|Rieekan; Kitster; Jira; Jacen Solo`,
      deep: `Lobot; Ponda Baba; Dr. Evazan|Evazan; Figrin D'an; Max Rebo; Sy Snootles; Oola; Wuher; Biggs Darklighter|Biggs; Porkins|Red Six; Garven Dreis|Red Leader;
        Admiral Piett|Piett; Admiral Ozzel|Ozzel; General Veers|Veers; Teebo; Logray; Chief Chirpa|Chirpa; Paploo; Droopy McCool; Dexter Jettster|Dex; Zam Wesell|Zam;
        Taun We; Lama Su; Gasgano; Oppo Rancisis; Eeth Koth; Boss Nass; Tion Medon; Orn Free Taa; Poggle the Lesser`,
      legendary: 'Yaddle; Ben Quadinaros',
    },
    facts: {
      Yaddle: 'A small green Jedi Council member of Yoda\'s species, seen in The Phantom Menace.',
      'Ben Quadinaros': 'The Podracer whose engines failed to start in the Boonta Eve Classic.',
    },
  },
  {
    id: 'ent-lotr-char',
    category: 'entertainment',
    prompt: 'Name a character from The Lord of the Rings or The Hobbit',
    qualifier: 'Named characters in Tolkien\'s Middle-earth books or the Peter Jackson films',
    missingTier: 'deep',
    groups: {
      textbook: 'Frodo Baggins|Frodo; Gandalf|Gandalf the Grey|Gandalf the White|Mithrandir|Olorin; Aragorn|Elessar|Estel|King Elessar|Strider; Legolas|Legolas Greenleaf; Gimli; Samwise Gamgee|Samwise the Brave|Sam Gamgee|Sam|Samwise; Gollum|Stinker|Slinker|Sméagol|Smeagol; Sauron|The Dark Lord|Necromancer|Gorthaur|The Eye; Bilbo Baggins|Bilbo; Saruman|Saruman the White|Curunir',
      honours: `Boromir; Faramir; Merry|Merry Brandybuck|Meriadoc Brandybuck|Meriadoc; Pippin|Pippin Took|Peregrin Took|Peregrin; Théoden|King Theoden|Theoden; Éowyn|Lady Eowyn|Dernhelm|Eowyn; Éomer|Eomer; Arwen|Arwen Undómiel|Arwen Undomiel|Evenstar; Elrond; Galadriel; Celeborn;
        Treebeard|Fangorn the Ent|Fangorn; Gríma Wormtongue|Grima|Grima Wormtongue|Wormtongue; Smaug|Smaug the Golden|Smaug the Terrible; Thorin Oakenshield|Thorin; Radagast|Radagast the Brown; Denethor; Witch-king of Angmar|Lord of the Nazgul|Witchking|Witch King; Shelob;
        Balrog|Durin's Bane|Durins Bane|Flame of Udun; Bard the Bowman|Bard; Beorn|Beorn the Skin-changer; Thranduil; Tom Bombadil|Bombadil; Glorfindel; Shadowfax; Azog; Bolg; Gothmog; Haldir;
        Nazgûl|Nazgul|Ringwraith|Ringwraiths|Black Riders|Nine Riders; Alfrid|Alfrid Lickspittle; Master of Lake-town|Master of Laketown|The Master; Bert; Tom; William; Lindir; Rúmil|Rumil; Orophin; Éothain|Eothain; Théodred|Theodred; Farmer Cotton|Tom Cotton; Elanor Gamgee|Elanor; Lurtz; Khamûl|Khamul; Girion|Lord Girion; Hamfast Gamgee|Hamfast; Eru Ilúvatar|Eru Iluvatar|Iluvatar|Ilúvatar`,
      rare: `Fili; Kili; Balin; Dwalin; Bifur; Bofur; Bombur; Oin; Gloin|Glóin; Dori; Nori; Ori; Tauriel; Lobelia Sackville-Baggins|Lobelia; Rosie Cotton|Rosie;
        Gaffer Gamgee|Gaffer; Barliman Butterbur|Butterbur; Gamling; Hama|Háma; Erkenbrand; Elendil; Isildur; Gil-galad; Círdan|Cirdan; Lúthien|Luthien; Beren;
        Fëanor|Feanor; Morgoth|Melkor; Húrin|Hurin; Túrin Turambar|Turin Turambar|Turin; Eärendil|Earendil; Ungoliant; Gwaihir; Great Goblin; Grishnákh|Grishnakh;
        Uglúk|Ugluk; Shagrat; Gorbag; Mouth of Sauron; Imrahil; Beregond; Elladan; Elrohir; Gildor Inglorion|Gildor; Farmer Maggot|Maggot; Lotho Sackville-Baggins|Lotho;
        Manwë|Manwe; Varda|Elbereth; Ulmo; Aulë|Aule; Yavanna; Mandos|Námo; Arathorn; Gilraen; Eldarion; Anárion|Anarion; Elros; Alatar; Pallando; Otho Sackville-Baggins|Otho; Yazneg; Sharku; Elfhelm; Hirgon; Mîm|Mim; Old Took|Gerontius Took; Scatha`,
      deep: `Ted Sandyman; Goldberry; Barrow-wight; Bill Ferny; Quickbeam; Celebrimbor; Ar-Pharazôn|Ar-Pharazon; Ancalagon; Glaurung; Thingol; Melian; Finrod; Fingolfin; Fingon;
        Maedhros; Maglor; Celegorm; Curufin; Dáin Ironfoot|Dain Ironfoot|Dain; Thráin|Thrain; Thrór|Thror; Roäc|Roac; Bill the Pony; Ghân-buri-Ghân|Ghan-buri-Ghan; Halbarad`,
      legendary: 'Old Man Willow; Fatty Bolger|Fredegar Bolger',
    },
    facts: {
      'Old Man Willow': 'A malevolent ancient tree in the Old Forest that tried to trap the hobbits.',
      'Fatty Bolger': 'The hobbit who stayed behind at Crickhollow to pretend to be Frodo.',
    },
  },
  {
    id: 'ent-disney-villain',
    category: 'entertainment',
    prompt: 'Name a Disney villain',
    qualifier: 'Villains and antagonists of Disney and Pixar animated feature films, up to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'Scar|Taka; Maleficent|Mistress of All Evil; Ursula|Sea Witch; Jafar|Jaffar|Grand Vizier Jafar; Captain Hook|James Hook|Hook; Cruella de Vil|Cruella De Ville|Cruella Deville|Cruella; Gaston; Queen of Hearts; Evil Queen|Queen Grimhilde|Grimhilde|The Evil Queen|Wicked Queen; Hades',
      honours: `Shere Khan|Sher Khan; Kaa; Dr. Facilier|Shadow Man|Doctor Facilier|Facilier; Governor Ratcliffe|Ratcliffe; Frollo|Claude Frollo|Judge Claude Frollo; Lady Tremaine|Wicked Stepmother|Evil Stepmother|Stepmother; Shan Yu|Shanyu; Hans|Prince Hans;
        Mother Gothel|Gothel; Yzma; Syndrome|Buddy Pine|Buddy; Lotso|Lots-O'-Huggin' Bear; Stinky Pete; Sid; Randall; Chef Skinner|Skinner; Emperor Zurg|Zurg; Lawrence; Tamatoa; Te Kā|Te Ka;
        Madam Mim|Mim; Prince John|King John; Sir Hiss; Sheriff of Nottingham; Medusa; Professor Ratigan|Rattigan|Ratigan; Monstro; Stromboli; Honest John; Peg-Leg Pete|Pete; Percival McLeach|McLeach;
        Clayton; Sykes; Bill Sikes; Lucifer; Chernabog|Night on Bald Mountain; Bellwether|Dawn Bellwether; Edgar;
        Hopper|Hopper the Grasshopper; Tick-Tock the Crocodile|Tick-Tock|Tick Tock|Crocodile; Brutus and Nero|Brutus|Nero`,
      rare: `King Candy|Turbo; Yokai|Callaghan; Ernesto de la Cruz|Ernesto; Charles Muntz|Muntz; Duke of Weselton|Weselton; Pain and Panic|Pain; Panic; Flotsam and Jetsam|Flotsam; Jetsam;
        Si and Am|Si; Am; Iago; Dr. Hamsterviel|Hamsterviel; Gantu; Kronk; Rourke|Lyle Tiberius Rourke; Queen Narissa|Narissa; Lord Farquaad; Doctor Cornelius Robotnik;
        Randall Boggs; Henry J. Waternoose|Waternoose; Zira; Kovu; Nuka; Kenai; Amos Slade; Giant|The Giant; Mr. Snoops|Snoops;
        Shenzi; Banzai; Ed; Monsieur D'Arque|D'Arque; Stabbington Brothers; Horace and Jasper|Jasper; Horace; Frank Baxter; Mr. Toad's weasels|Weasels; ;
        Fidget; Anastasia Tremaine|Anastasia; Drizella Tremaine|Drizella; Vanessa; Morgana; Forte; Sabor; Abis Mal; Long John Silver|Silver; Scroop; Helga Sinclair|Helga; Namaari; Magnifico|King Magnifico; Mor'du|Mordu; Chick Hicks|Chick; Professor Z|Professor Zundapp; AUTO|Auto; Darla; Al McWhiggin|Al; Ercole; Butch; The Coachman|Coachman; Molt; Thumper; Cy-Bugs|Cybugs|Cy Bugs; Sour Bill`,
      deep: 'Mr. Smee; Fagin; Scud',
      legendary: 'Alameda Slim; Horned King',
    },
    facts: {
      'Alameda Slim': 'A yodelling cattle rustler in Home on the Range who hypnotises cows with his singing.',
      'Horned King': 'The skeletal tyrant of The Black Cauldron, one of Disney\'s darkest villains.',
    },
  },
  {
    id: 'ent-looney-tunes',
    category: 'entertainment',
    prompt: 'Name a Looney Tunes character',
    qualifier: 'Named Looney Tunes and Merrie Melodies characters from Warner Bros. cartoons, 1930s to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'Bugs Bunny|Bugs; Daffy Duck|Daffy; Porky Pig|Porky; Tweety|Tweety Bird|Tweety Pie; Sylvester|Sylvester the Cat|Sylvester Cat; Elmer Fudd|Elmer; Wile E. Coyote|Wile E|Wiley Coyote|Wile E Coyote|Coyote; Road Runner|Beep Beep|Roadrunner; Taz|Tasmanian Devil; Speedy Gonzales|Speedy|Speedy Gonzalez',
      honours: `Foghorn Leghorn|Foghorn; Pepé Le Pew|Pepe|Pepe Le Pew; Yosemite Sam|Yosemite; Marvin the Martian|Marvin|Marvin Martian; Lola Bunny|Lola; Granny|Granny Grundy; Petunia Pig|Petunia; Henery Hawk|Henery|Henry Hawk; Gossamer|Hairy Monster; Sam Sheepdog;
        Ralph Wolf; Marc Antony|Marc Anthony|Mark Antony; Michigan J. Frog|Michigan Frog Singer|Michigan Frog; Witch Hazel; Hippety Hopper; Beaky Buzzard; Slowpoke Rodriguez; Penelope Pussycat|Penelope;
        Charlie Dog; Barnyard Dawg|Barnyard Dog; Miss Prissy; Claude Cat|Claude; Bosko; Sniffles; Cool Cat; Hector the Bulldog|Hector; Goofy Gophers|Mac and Tosh; Duck Dodgers|Dodgers`,
      rare: `Rocky and Mugsy|Rocky; Mugsy; Honey Bunny; Pete Puma; Egghead Jr|Egghead Junior; K-9; Instant Martians; Hubie and Bertie|Hubie; Bertie; Pussyfoot; Buddy; Beans; Piggy;
        Foxy; Goopy Geer; Spike and Chester|Spike; Chester; Sylvester Jr|Sylvester Junior; Babs Bunny; Buster Bunny; Mama Bear; Papa Bear; Junyer Bear|Junior Bear;
        Cicero Pig;
        Plucky Duck|Plucky; Hamton J. Pig|Hamton Pig|Hamton; Dizzy Devil|Dizzy; Elmyra Duff|Elmyra; Montana Max; Gogo Dodo|Gogo; Furrball; Sweetie Pie|Sweetie; Fifi La Fume|Fifi; Shirley the Loon|Shirley; Calamity Coyote|Calamity; Lil' Beeper|Little Beeper|Lil Beeper; Toro the Bull|Toro; Merlin the Magic Mouse|Merlin; Second Banana; Gabby Goat; Bunny and Claude; Count Bloodcount`,
      deep: 'Gruesome Gorilla; Mr. Meek; Nasty Canasta',
      legendary: 'Cecil Turtle; Hugo the Abominable Snowman|Hugo',
    },
    facts: {
      'Cecil Turtle': 'The tortoise who beat Bugs Bunny in a famous race.',
      'Hugo the Abominable Snowman': 'A big yeti who hugs and squeezes things a little too hard.',
    },
  },
  {
    id: 'ent-cn-show',
    category: 'entertainment',
    prompt: 'Name a Cartoon Network show',
    qualifier: 'Original series that aired on Cartoon Network (US or India), 1992 to 2025',
    missingTier: 'deep',
    answers: `
      Dexter's Laboratory|Dexters Lab|Dexter's Lab|Dexters Laboratory; Johnny Bravo; Cow and Chicken; I Am Weasel; The Powerpuff Girls@The Powerpuff Girls; Ed, Edd n Eddy|Ed Edd and Eddy|Ed Edd & Eddy|Ed Edd n Eddy;
      Courage the Cowardly Dog|Courage; Samurai Jack; Codename: Kids Next Door|KND|Kids Next Door; Foster's Home for Imaginary Friends|Fosters|Fosters Home for Imaginary Friends;
      The Grim Adventures of Billy & Mandy|Grim Adventures|Billy and Mandy|Billy & Mandy; Ben 10@Ben 10 (2005 TV series); Teen Titans@Teen Titans (TV series); Teen Titans Go!|TTG|Teen Titans Go;
      Camp Lazlo; Chowder@Chowder (TV series); Adventure Time|Adventure Time with Finn and Jake; Regular Show; The Amazing World of Gumball|Amazing World of Gumball|Gumball; Steven Universe|SU; Uncle Grandpa;
      Clarence@Clarence (American TV series); We Bare Bears|We Bear Bears; Total Drama@Total Drama; Class of 3000; My Gym Partner's a Monkey|My Gym Partner is a Monkey|My Gym Partners a Monkey;
      The Marvelous Misadventures of Flapjack|Flapjack; Robotboy; Generator Rex; Sym-Bionic Titan; Star Wars: The Clone Wars@Star Wars: The Clone Wars (2008 TV series);
      Green Lantern: The Animated Series; Young Justice@Young Justice (TV series); Craig of the Creek; Victor and Valentino; Summer Camp Island; Infinity Train;
      OK K.O.! Let's Be Heroes|OK KO; Apple & Onion|Apple and Onion; Elliott from Earth; Mao Mao: Heroes of Pure Heart|Mao Mao; Villainous@Villainous (TV series); Unikitty;
      Space Ghost Coast to Coast|Space Ghost; Baby Looney Tunes; Squirrel Boy; Johnny Test; Ninjago@Ninjago; Ben 10: Alien Force|Alien Force; Ben 10: Ultimate Alien|Ultimate Alien;
      Ben 10: Omniverse|Omniverse; Ben 10 (2016 TV series)|Ben 10 reboot; Time Squad; Megas XLR; Evil Con Carne; Sheep in the Big City; Making Fiends@Making Fiends (TV series); Mike, Lu & Og|Mike Lu and Og;
      Whatever Happened to Robot Jones?|Robot Jones; Hi Hi Puffy AmiYumi|Hi Hi Puffy Ami Yumi; Atomic Betty; Sealab 2021; Moral Orel; The Looney Tunes Show|Looney Tunes Show;
        Tom and Jerry; Scooby-Doo|Scooby Doo; The Flintstones|Flintstones; The Jetsons|Jetsons; Popeye|Popeye the Sailor; Yogi Bear; The Secret Saturdays|Secret Saturdays; Mighty Magiswords; Bunnicula@Bunnicula (TV series); ThunderCats Roar|ThunderCats; Transformers: Animated|Transformers Animated; Batman: The Brave and the Bold|Brave and the Bold; Beware the Batman; Justice League Action; Dragon Ball Z|DBZ; Lamput; Total Dramarama; Toonami; Bakugan Battle Brawlers|Bakugan; Roll No. 21|Roll No 21|Roll Number 21`,
    legendary: ['Whatever Happened to Robot Jones?'],
    facts: { 'Whatever Happened to Robot Jones?': 'A short-lived 2002 series about a robot student trying to understand school life.' },
  },
  {
    id: 'ent-nick-show',
    category: 'entertainment',
    prompt: 'Name a Nickelodeon show',
    qualifier: 'Series that aired on Nickelodeon, cartoons or live-action, up to 2025',
    missingTier: 'deep',
    answers: `
      SpongeBob SquarePants|SpongeBob|Spongebob; Rugrats; Hey Arnold!|Hey Arnold; Doug@Doug (TV series); The Ren & Stimpy Show|Ren and Stimpy; Rocko's Modern Life|Rocko Modern Life|Rockos Modern Life;
      Aaahh!!! Real Monsters|Real Monsters|Aaahh Real Monsters; The Wild Thornberrys|Wild Thornberries|Thornberrys|Wild Thornberrys; CatDog; The Angry Beavers|Angry Beavers; As Told by Ginger; The Fairly OddParents|Fairly Odd Parents|FOP|Fairly OddParents;
      Danny Phantom; Jimmy Neutron: Boy Genius|The Adventures of Jimmy Neutron Boy Genius|Jimmy Neutron; Avatar: The Last Airbender|ATLA|Avatar The Last Airbender|Avatar; The Legend of Korra|Korra|Legend of Korra; Invader Zim|Zim; Dora the Explorer|Dora;
      Go, Diego, Go!|Go Diego Go; Blue's Clues|Blues Clues; Bubble Guppies; Fresh Beat Band|The Fresh Beat Band; Team Umizoomi|Umizoomi; Wonder Pets!|Wonder Pets; The Backyardigans|Backyardigans;
      Ni Hao, Kai-Lan|Ni Hao Kai-Lan; PAW Patrol|Paw Patrol; Shimmer and Shine; Blaze and the Monster Machines|Blaze Monster Machines|Blaze; Max & Ruby|Max and Ruby; Little Bear@Little Bear (TV series);
      iCarly|I Carly; Victorious; Drake & Josh|Drake and Josh; Zoey 101|Zoey; Ned's Declassified School Survival Guide|Neds Declassified|Ned's Declassified|Neds Declassified; Unfabulous; Big Time Rush@Big Time Rush (TV series); Sam & Cat|Sam and Cat; Henry Danger;
      The Thundermans|Thundermans; Game Shakers; Nicky, Ricky, Dicky & Dawn|Nicky Ricky Dicky and Dawn; Hunter Street@Hunter Street (TV series); All That@All That; Kenan & Kel|Kenan and Kel; The Amanda Show|Amanda Show;
      Figure It Out@Figure It Out (American game show); Double Dare@Double Dare (American game show); Legends of the Hidden Temple; Guts@Guts (game show); The Loud House|Loud House;
      The Casagrandes|Casagrandes; Harvey Beaks; Sanjay and Craig; Breadwinners@Breadwinners (TV series); Pig Goat Banana Cricket; Fanboy & Chum Chum|Fanboy and Chum Chum; Planet Sheen; T.U.F.F. Puppy|TUFF Puppy;
      Teenage Mutant Ninja Turtles@Teenage Mutant Ninja Turtles (2012 TV series); Tak and the Power of Juju; Wow! Wow! Wubbzy!|Wubbzy; Rolie Polie Olie; Shiva@Shiva (Indian TV series); Motu Patlu|Motu and Patlu;
        All Grown Up!|All Grown Up; Danger Force; Fairly Odder|The Fairly OddParents: Fairly Odder; True Jackson, VP|True Jackson VP; House of Anubis; Every Witch Way; The Penguins of Madagascar|Penguins of Madagascar; Kamp Koral: SpongeBob's Under Years|Kamp Koral; The Patrick Star Show|Patrick Star Show; The Mighty B!|The Mighty B|Mighty B; Back at the Barnyard; Kung Fu Panda: Legends of Awesomeness|Legends of Awesomeness; Catscratch|Cat Scratch; ChalkZone|Chalk Zone; My Life as a Teenage Robot|Teenage Robot; KaBlam!|KaBlam; Rocket Power; Clarissa Explains It All|Clarissa; Are You Afraid of the Dark?|Are You Afraid of the Dark; The Adventures of Pete & Pete|Pete and Pete; Little Bill; Yo Gabba Gabba!|Yo Gabba Gabba; Peppa Pig; Rubble & Crew|Rubble and Crew; Nick Arcade; Rise of the Teenage Mutant Ninja Turtles|Rise of the TMNT; Nella the Princess Knight; Blue's Clues & You!|Blues Clues and You; Winx Club; Roll No. 21|Roll No 21|Roll Number 21; Bandbudh Aur Budbak`,
    legendary: ['Hunter Street'],
    facts: { 'Hunter Street': 'A Dutch-Belgian mystery series about foster siblings, shown on Nickelodeon.' },
  },
  {
    id: 'ent-spongebob-char',
    category: 'entertainment',
    prompt: 'Name a SpongeBob SquarePants character',
    qualifier: 'Named characters from the series or its films, up to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'SpongeBob SquarePants|Sponge Bob|SpongeBob; Patrick Star|Patrick; Squidward Tentacles|Squidward Q. Tentacles|Squidward; Mr. Krabs|Mister Krabs|Eugene H. Krabs|Mr Krabs|Eugene Krabs; Sandy Cheeks|Sandy Squirrel|Sandy; Plankton|Sheldon J. Plankton|Sheldon|Sheldon Plankton; Gary the Snail|Gary; Mrs. Puff|Mrs Puff; Pearl Krabs|Pearl; Karen',
      honours: `Larry the Lobster|Larry; Mermaid Man|Mermaidman; Barnacle Boy|Barnacleboy; Flying Dutchman|The Dutchman|Dutchman; Squilliam Fancyson|Squilliam; King Neptune|Neptune; Bubble Bass; Man Ray; Dirty Bubble;
        Patchy the Pirate|Patchy; Potty the Parrot|Potty; Old Man Jenkins|Jenkins; Margaret SquarePants|Mrs. SquarePants|Mrs SquarePants; Harold SquarePants|Mr. SquarePants|Mr SquarePants;
        Grandma SquarePants|Grandma; DoodleBob|Doodle Bob|Doodlebob; Hans; Kevin C. Cucumber|Kevin; Nat Peterson|Nat; Fred|Fred Rechid; Bubble Buddy; Mindy; Dennis; Flats the Flounder|Flats;
        Bikini Bottom Fire Department|Fire Department; The Hash-Slinging Slasher|Hash-Slinging Slasher; Realistic Fish Head; Poseidon; Cecil Kelp|Cecil`,
      rare: `Betsy Krabs; Stanley S. SquarePants|Cousin Stanley|Stanley; Mrs. Tentacles|Mrs Tentacles; Johnny Krill; Prawn; Smitty Werbenmanjensen|Smitty;
        Hall Monitor|Hall Monitor Fish; French Narrator|The French Narrator|Narrator; Painty the Pirate|Painty; Sea Bear|Sea Bears`,
      deep: 'Madame Kassandra',
      legendary: 'Perch Perkins',
    },
    facts: { 'Perch Perkins': 'The news-reporter fish who anchors Bikini Bottom broadcasts.' },
  },
  {
    id: 'ent-simpsons-char',
    category: 'entertainment',
    prompt: 'Name a character from The Simpsons',
    qualifier: 'Named characters from the TV series or the 2007 film, up to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'Homer Simpson|Homer J. Simpson|Homer J Simpson|Homie|Homer; Marge Simpson|Marjorie Simpson|Marge; Bart Simpson|El Barto|Bartholomew Simpson|Bart; Lisa Simpson|Lisa Marie Simpson|Lisa; Maggie Simpson|Maggie; Ned Flanders|Ned|Flanders; Moe Szyslak|Moe|Moe Sizlak|Moe; Mr. Burns|Monty Burns|Monty|Mr Burns|Montgomery Burns; Apu Nahasapeemapetilon|Apu|Apu; Krusty the Clown|Krusty|Herschel Krustofsky|Krusty; Milhouse Van Houten|Milhouse|Milhouse',
      honours: `Waylon Smithers|Waylon|Smithers; Principal Skinner|Principal Seymour Skinner|Seymour|Seymour Skinner|Skinner; Nelson Muntz|Nelson; Ralph Wiggum|Ralph; Chief Wiggum|Clancy Wiggum; Comic Book Guy|Jeff Albertson|CBG|Jeff Albertson; Groundskeeper Willie|Willie;
        Sideshow Bob|Bob Terwilliger; Barney Gumble|Barney; Lenny Leonard|Lenny; Carl Carlson|Carl; Edna Krabappel|Edna|Mrs Krabappel; Otto Mann|Otto; Reverend Lovejoy|Lovejoy; Dr. Hibbert|Doctor Hibbert|Dr Hibbert|Julius Hibbert;
        Dr. Nick|Dr Nick|Nick Riviera; Kent Brockman|Brockman; Mayor Quimby|Joe Quimby|Diamond Joe Quimby|Quimby; Santa's Little Helper|Santas Little Helper|SLH; Snowball II|Snowball 2|Snowball Two|Snowball; Abe Simpson|Abraham Simpson|Grandpa Abe|Grampa|Grandpa Simpson; Patty Bouvier|Patty; Selma Bouvier|Selma;
        Troy McClure|McClure; Professor Frink|Frink; Lionel Hutz|Hutz; Fat Tony; Itchy; Scratchy; Rod Flanders|Rod; Todd Flanders|Todd; Maude Flanders|Maude; Martin Prince|Martin; Sherri; Terri`,
      rare: `Cletus Spuckler|Cletus; Brandine; Hans Moleman|Moleman|Moleman; Rainier Wolfcastle|McBain; Disco Stu; Superintendent Chalmers|Chalmers; Agnes Skinner|Agnes; Jimbo Jones|Jimbo;
        Dolph Starbeam|Dolph; Kearney Zzyzwicz|Kearney; Database; Uter; Wendell Borton|Wendell; Lewis Clark|Lewis; Janey Powell|Janey; Gil Gunderson|Gil; Duffman;
        Blue-Haired Lawyer|Blue Haired Lawyer; Drederick Tatum|Tatum; Kang; Kodos; Mona Simpson|Mona; Herb Powell|Herb; Bumblebee Man; Artie Ziff|Ziff; Poochie;
        Lunchlady Doris|Doris Grau; Jasper Beardly|Jasper; Mr. Largo|Largo; Mrs. Hoover|Elizabeth Hoover; Luann Van Houten|Luann; Kirk Van Houten|Kirk;
        Manjula Nahasapeemapetilon|Manjula; Bleeding Gums Murphy|Bleeding Gums; Lindsey Naegle|Naegle; Snake Jailbird|Snake; Sideshow Mel|Mel; Lurleen Lumpkin|Lurleen;
        Eleanor Abernathy|Crazy Cat Lady|Cat Lady; Judge Snyder|Roy Snyder; Sarah Wiggum|Sarah; Cecil Terwilliger|Cecil; Gabbo; Bill and Marty|Bill|Marty; Jacqueline Bouvier|Jacqueline|Jackie Bouvier; Ling Bouvier|Ling; Squeaky-Voiced Teen|Squeaky Voiced Teen|Squeaky; Blinky; Spider-Pig|Plopper|Spider Pig; Allison Taylor|Allison; Old Jewish Man; Cookie Kwan|Cookie; Louie; Legs; Johnny Tightlips|Tightlips; Mrs. Muntz|Mrs Muntz; Mindy Simmons|Mindy; Mr. Costington|Costington; Capital City Goofball; Stampy; Laddie`,
      deep: `Dr. Marvin Monroe|Marvin Monroe; Lance Murdock; Captain McCallister|Captain McAllister; Rich Texan; Eddie; Lou; Ruth Powers|Ruth; Laura Powers|Laura; Mr. Teeny|Mr Teeny;
        Princess Kashmir|Kashmir; Reverend Lovejoy's wife|Helen Lovejoy; Brother Faith; Birch Barlow; Mr. Bergstrom|Bergstrom; Hugo Simpson|Hugo; Jub-Jub|Jub Jub; Zia Simpson|Zia`,
      legendary: 'Frank Grimes|Grimey; Hank Scorpio|Scorpio',
    },
    facts: {
      'Frank Grimes': 'A hard-working everyman driven to despair by Homer\'s luck, in the episode "Homer\'s Enemy".',
      'Hank Scorpio': 'The friendly boss who hires Homer, while quietly plotting to take over the world.',
    },
  },
  {
    id: 'ent-doraemon',
    category: 'entertainment',
    prompt: 'Name a Doraemon character or gadget',
    qualifier: 'Named characters, or gadgets from the 4D pocket, in the manga, anime or films',
    missingTier: 'deep',
    groups: {
      textbook: 'Doraemon|Doremon|Robot Cat; Nobita Nobi|Nobita; Shizuka Minamoto|Shizuka Chan|Sizuka|Shizuka; Gian|Giant|Jaian|Jian|Takeshi Goda|Gian Goda; Suneo|Sunio|Suneo Honekawa; Dorami|Dorami Chan; Anywhere Door|Magic Door|Doraemon Door|Dokodemo Door|Any Where Door; Bamboo-copter|Helicopter|Bamboo Helicopter|Propeller Cap|Take-copter|Take Copter|Bamboo Copter; Time Machine; Dorayaki|Dora Cake|Doracake|Dorakeki|Dora-yaki|Dora yaki; 4D Pocket|Fourth Dimensional Pocket|Four Dimensional Pocket|Doraemon Pocket',
      honours: `Time Kerchief|Time Handkerchief; Small Light|Mini Light|Shrinking Light|Shrink Ray; Big Light; Memory Bread|Anki Pan; Translation Konjac|Translation Gummy|Translation Konnyaku|Honyaku Konnyaku|Translation Jelly;
        Gourmet Table Cloth|Table Cloth|Gourmet Tablecloth; Dress-up Camera|Dress Up Camera; Moshimo Box|If Box; Time Furoshiki|Time Cloth; Air Cannon|Air cannon;
        Spare Pocket; Dekisugi|Hidetoshi Dekisugi; Nobisuke Nobi|Nobisuke; Tamako Nobi|Tamako; Sewashi|Sewashi Nobi; Mr. Kaminari|Kaminari|Mr Kaminari;
        Jaiko|Jaiko Goda; Nobita's Teacher|Teacher|Sensei;
        Doraemon's Bell|Doraemon Bell; Mii-chan|Mi-chan|Miichan|Mii Chan; Mini-Dora|Mini Dora|Mini Doras; Dora the Kid|Dora-the-Kid; Dora-nichov|Doranichov|Dora Nichov; El Matadora|Matadora; Dora-med III|Doramed III; Dora-rinho|Dorarinho; Wang-Dora|Wang Dora; Gian's Mother|Gian's Mom|Gians Mom|Mrs Goda; Suneo's Mother|Suneo's Mom|Suneos Mom`,
      rare: `Unfairness Pistol; Scale Mirror; Time Rope; Gravity Painter|Gravity Controller; Color Spray; Weather Control|Weather Machine; Teddy Robot|Teddy Bear Robot;
        Mighty Gloves|Super Gloves; Replica Maker|Mirror World; Copy Robot|Copy Machine; Bubble Gun; Spy Satellite; Air Ball; Hypnosis Mirror; Eraser Lamp; Shrink Bat;
        Brain Switch; Shadow Dye; Time TV; Time Mirror; Time Pot; Wish Candy; Ghost Mirror;
        Fixed Point Camera|Fixed-Point Camera; Yaruki Switch|Motivation Switch; Magic Hand`,
      deep: `Boomerang Hat; Quiz Radio; Truth Apple|Lie Detector Apple; Love Letter Hat; Shadow Catcher; Echo Gun; Smell Taker; Water Maker; Energy Bar; Ant Dye; Hair Growth Tonic;
        Mist Maker; Reducing Pot; Bonsai Tree; Genie Lamp; Wearable Wind`,
      legendary: 'Gulliver Tunnel',
    },
    facts: { 'Gulliver Tunnel': 'A gadget that makes things smaller as they pass through it.' },
  },
  {
    id: 'ent-disney-channel',
    category: 'entertainment',
    prompt: 'Name a Disney Channel show',
    qualifier: 'Series that aired on Disney Channel (US or India), 1983 to 2025',
    missingTier: 'deep',
    answers: `
      Hannah Montana|Hannah; Lizzie McGuire|Lizzie; Wizards of Waverly Place|WOWP|Wizards of Waverly; Phineas and Ferb|Phineas & Ferb; Good Luck Charlie|GLC; Austin & Ally|Austin and Ally; Jessie@Jessie (2011 TV series);
      Shake It Up@Shake It Up (American TV series); Kim Possible|Kim; Recess@Recess (TV series); Gravity Falls; DuckTales@DuckTales (2017 TV series); Raven's Home|Ravens Home; Even Stevens; That's So Raven|Thats So Raven|Raven|Thats So Raven;
      The Suite Life of Zack & Cody|Suite Life|Zack and Cody|Zack & Cody|Suite Life of Zack and Cody; The Suite Life on Deck|Suite Life on Deck; Sonny with a Chance; Liv and Maddie|Liv & Maddie; Girl Meets World|GMW;
      Andi Mack; Dog with a Blog; A.N.T. Farm|ANT Farm; Lab Rats@Lab Rats (American TV series); K.C. Undercover|KC Undercover; Bunk'd|Bunkd; Big City Greens; The Owl House|Owl House;
      Amphibia@Amphibia (TV series); Star vs. the Forces of Evil|Star Butterfly|Star vs the Forces of Evil; Miraculous: Tales of Ladybug & Cat Noir|Ladybug|Miraculous Ladybug and Cat Noir|Ladybug and Cat Noir|Miraculous Ladybug|Miraculous; Doc McStuffins|Doc McStuffin|Doctor McStuffins; Sofia the First;
      Jake and the Never Land Pirates; Mickey Mouse Clubhouse|Mickey Clubhouse; Handy Manny; Little Einsteins; Special Agent Oso; Wander Over Yonder; Milo Murphy's Law|Milo Murphys Law;
      Lilo & Stitch: The Series|Lilo and Stitch The Series; Pepper Ann; The Proud Family|Proud Family; Lloyd in Space; Kickin' It|Kickin It; Zeke and Luther; Pair of Kings;
      Jonas@Jonas (TV series); Camp Rock; The Wizards Return; The Lion Guard|Lion Guard; Chip 'n Dale: Rescue Rangers|Rescue Rangers@Chip 'n Dale: Rescue Rangers (TV series); TaleSpin; Gargoyles@Gargoyles (TV series); The Emperor's New School|Emperors New School;
      The Replacements@The Replacements (TV series); American Dragon: Jake Long|American Dragon; Fish Hooks; Pickle and Peanut; Randy Cunningham: 9th Grade Ninja|Randy Cunningham; Mighty Med; Best Friends Whenever;
        So Random!|So Random; I Didn't Do It@I Didn't Do It (TV series); Tangled: The Series|Tangled The Series|Rapunzel's Tangled Adventure@Tangled: The Series; Elena of Avalor; The 7D|7D; Vampirina; Fancy Nancy; Puppy Dog Pals; Doraemon@Doraemon (2005 TV series); Bluey@Bluey (2018 TV series); Mickey Mouse@Mickey Mouse (TV series); Darkwing Duck; Adventures of the Gummi Bears|Gummi Bears; Phil of the Future; Cory in the House; Brandy & Mr. Whiskers|Brandy and Mr Whiskers; Dave the Barbarian; The Weekenders|Weekenders; Fillmore!|Fillmore; Penn Zero: Part-Time Hero|Penn Zero; Sydney to the Max; Spidey and His Amazing Friends|Spidey; SuperKitties|Super Kitties; Coop & Cami Ask the World|Coop and Cami Ask the World; Just Roll with It; Kiff@Kiff (TV series); Hamster & Gretel|Hamster and Gretel; Goof Troop; Timon & Pumbaa|Timon and Pumbaa; Aladdin@Aladdin (animated TV series); Quack Pack; Mickey Mouse Funhouse|Funhouse; Mickey and the Roadster Racers|Roadster Racers; Minnie's Bow-Toons|Minnies Bow-Toons`,
    legendary: ['Pickle and Peanut'],
    facts: { 'Pickle and Peanut': 'A 2015 cartoon about a pickle and a peanut who are best friends and daredevils.' },
  },
  {
    id: 'ent-naruto-char',
    category: 'entertainment',
    prompt: 'Name a Naruto character',
    qualifier: 'Named characters from the Naruto and Boruto manga and anime, up to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'Naruto Uzumaki|Seventh Hokage|Naruto; Sasuke Uchiha|Sasuke; Sakura Haruno|Sakura; Kakashi Hatake|Sixth Hokage|Copy Ninja|Kakashi Sensei|Kakashi; Itachi Uchiha|Itachi; Madara Uchiha|Madara; Hinata Hyuga|Hinata Hyuuga|Hinata; Gaara|Gaara of the Sand|Kazekage|Fifth Kazekage; Jiraiya|Pervy Sage|Toad Sage|Jiraya; Rock Lee|Lee',
      honours: `Shikamaru Nara|Shikamaru; Neji Hyuga|Neji Hyuuga|Neji; Tsunade|Fifth Hokage|Lady Tsunade; Orochimaru; Minato Namikaze|Fourth Hokage|Yellow Flash|Minato; Kushina Uzumaki|Kushina; Obito Uchiha|Tobi|Obito; Pain|Pein|Nagato; Konan;
        Kisame Hoshigaki|Kisame; Deidara; Sasori; Hidan; Kakuzu; Zetsu; Might Guy|Maito Gai|Gai|Might Gai|Guy; Tenten; Choji Akimichi|Chouji|Chōji|Choji; Ino Yamanaka|Ino; Kiba Inuzuka|Kiba; Shino Aburame|Shino;
        Temari; Kankuro|Kankurou; Asuma Sarutobi|Asuma; Kurenai Yuhi|Kurenai; Iruka Umino|Iruka Sensei|Iruka; Hiruzen Sarutobi|The Professor|Sarutobi|Third Hokage|Hiruzen; Danzo Shimura|Danzo; Konohamaru Sarutobi|Konohamaru;
        Boruto Uzumaki|Boruto; Sarada Uchiha|Sarada; Mitsuki; Kurama|Kyubi|Nine-Tailed Fox|Nine-Tails|Nine Tails|Kyuubi; Kaguya Otsutsuki|Kaguya; Hashirama Senju|First Hokage|Hashirama; Tobirama Senju|Second Hokage|Tobirama;
        Zabuza Momochi|Demon of the Hidden Mist|Zabuza; Haku; Killer B|Killer Bee; Jugo; Karin; Suigetsu;
        Akamaru; Kawaki; Jigen; Shikadai Nara|Shikadai; Inojin Yamanaka|Inojin; Chocho Akimichi|Chocho; Metal Lee; Yahiko; Rasa; Tazuna; Gato; Inari; Dosu Kinuta|Dosu; Shukaku|One-Tail|One Tail; Matatabi|Two-Tails|Two Tails; Isobu|Three-Tails|Three Tails; Son Goku|Four-Tails|Four Tails; Kokuo|Five-Tails|Five Tails; Saiken|Six-Tails|Six Tails; Chomei|Seven-Tails|Seven Tails; Gyuki|Eight-Tails|Eight Tails; Ten-Tails|Juubi|Jubi|Ten Tails; White Zetsu`,
      rare: `Kabuto Yakushi|Kabuto; Anko Mitarashi|Anko; Yamato; Sai; Shizune; Tonton; Pakkun; Gamabunta; Katsuyu; Manda; Rin Nohara|Rin; Mikoto Uchiha|Mikoto; Fugaku Uchiha|Fugaku;
        Shisui Uchiha|Shisui; Hanabi Hyuga|Hanabi; Hiashi Hyuga|Hiashi; Himawari Uzumaki|Himawari; Kimimaro; Tayuya; Sakon; Ukon; Kidomaru; Jirobo; Gamakichi; Gamatatsu;
        Ebisu; Hayate Gekko|Hayate; Genma Shiranui|Genma; Ibiki Morino|Ibiki; Inoichi Yamanaka|Inoichi; Shikaku Nara|Shikaku; Choza Akimichi|Choza; Tsume Inuzuka|Tsume;
        Mei Terumi|Mei; Onoki; Darui; Samui; Yugito Nii|Yugito; Roshi; Han; Utakata; Fu; Yagura; Kurotsuchi;
        Baki; Yashamaru; Zaku Abumi|Zaku; Kin Tsuchi|Kin; Ay|Fourth Raikage; Omoi; Karui; Chojuro; Akatsuchi; Mangetsu Hozuki|Mangetsu; Mebuki Haruno|Mebuki; Kizashi Haruno|Kizashi; Hizashi Hyuga|Hizashi; Sakumo Hatake|Sakumo; Izumi Uchiha|Izumi; Mirai Sarutobi|Mirai; Hana Inuzuka|Hana; Kuromaru; Aoda; Ma and Pa|Ma; Denki Kaminarimon|Denki; Iwabe Yuino|Iwabe; Wasabi Izuno|Wasabi; Namida Suzumeno|Namida; Sumire Kakei|Sumire; Kashin Koji|Kashin; Ada; Boro; Gengetsu Hozuki; Torune Aburame|Torune; Fu Yamanaka; Third Raikage`,
      deep: `Chiyo; Mizuki; Isshiki Otsutsuki|Isshiki; Momoshiki Otsutsuki|Momoshiki; Kinshiki; Code; Eida; Delta; Shira; Amado; Daemon; Ao; Udon; Kagami Uchiha|Kagami;
        Hagoromo Otsutsuki|Hagoromo; Hamura; Indra; Asura; Fukasaku; Shima; Ebizo; Black Zetsu`,
      legendary: 'Moegi; Gamahiro',
    },
    facts: {
      Moegi: 'Konohamaru\'s teammate and a young ninja of the new generation.',
      Gamahiro: 'One of the aged toad sages of Mount Myoboku.',
    },
  },
  {
    id: 'ent-onepiece-char',
    category: 'entertainment',
    prompt: 'Name a One Piece character',
    qualifier: 'Named characters from the One Piece manga and anime, up to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'Monkey D. Luffy|Monkey D Luffy|Straw Hat|Mugiwara|Luffy; Roronoa Zoro|Zorro|Roronoa Zorro|Zoro; Nami|Cat Burglar Nami; Usopp|Usop|Sogeking; Sanji|Black Leg Sanji|Vinsmoke Sanji; Tony Tony Chopper|Tony Chopper|Doctor Chopper|Chopper; Nico Robin|Miss All Sunday|Robin; Franky|Cutty Flam; Brook|Soul King; Jinbe|Jinbei|Knight of the Sea|Jimbei',
      honours: `Portgas D. Ace|Portgas D Ace|Fire Fist Ace|Ace; Sabo; Shanks|Red-Haired Shanks|Red Hair Shanks; Gol D. Roger|Gold Roger|Pirate King|Gol D Roger|Gold Roger|Roger; Whitebeard|Shirohige|Edward Newgate; Blackbeard|Black Beard|Marshall D. Teach|Teach; Kaido|Kaidou; Big Mom|Linlin|Charlotte Linlin; Dracule Mihawk|Hawk Eyes|Hawkeye Mihawk|Mihawk;
        Buggy|Buggy the Clown; Crocodile|Sir Crocodile; Donquixote Doflamingo|Don Quixote Doflamingo|Joker|Doflamingo; Trafalgar Law|Trafalgar D. Water Law|Trafalgar D Water Law|Surgeon of Death|Torao|Law; Eustass Kid|Captain Kid|Kid; Boa Hancock|Hancock; Monkey D. Garp|Garp the Fist|Monkey D Garp|Garp; Monkey D. Dragon|Monkey D Dragon|Dragon; Sengoku; Akainu|Sakazuki;
        Aokiji|Admiral Aokiji|Kuzan; Kizaru|Borsalino; Fujitora|Issho; Smoker|White Hunter; Tashigi; Coby|Koby; Helmeppo; Arlong; Kuro; Don Krieg; Enel|Eneru; Rob Lucci|Lucci; Kaku; Blueno; Kalifa;
        Nefertari Vivi|Princess Vivi|Vivi; Carrot; Yamato|Oni Princess; Perona; Bartolomeo; Cavendish; Rebecca; Vinsmoke Judge|Judge; Vinsmoke Reiju|Reiju; Vinsmoke Ichiji|Ichiji; Vinsmoke Niji|Niji;
        Charlotte Katakuri|Katakuri; Charlotte Smoothie|Smoothie; Charlotte Cracker|Cracker; Queen; King|Alber; Jack|Jack the Drought; Kin'emon|Kinemon; Kozuki Momonosuke|Momonosuke;
        Kozuki Oden|Oden; Kanjuro; Raizo; Denjiro;
        Alvida; Kuma|Bartholomew Kuma; Vegapunk|Dr. Vegapunk|Dr Vegapunk; Shirahoshi|Princess Shirahoshi; Caesar Clown|Caesar; Iceburg; Kuina; Karoo; Nefertari Cobra|Cobra; Emporio Ivankov|Ivankov|Iva; Imu; Orochi|Kurozumi Orochi; Monet; Vergo; Shiryu|Shiryu of the Rain; Jesus Burgess|Burgess; Laffitte|Lafitte; Van Augur|Van Auger; Doc Q; Avalo Pizarro|Pizarro; Catarina Devon|Catarina; Tsuru|Great Staff Officer Tsuru|Vice Admiral Tsuru`,
      rare: `Zeff|Red-Leg Zeff; Gaimon; Nojiko; Bellemere; Genzo; Kaya; Laboon; Crocus; Dr. Hiriluk|Hiriluk; Dr. Kureha|Kureha; Wapol; Chess; Kuromarimo; Foxy; Porche; Hamburg;
        Mr. 2 Bon Clay|Bon Clay|Bentham; Mr. 3|Galdino; Mr. 5|Gem; Miss Valentine; Miss Doublefinger|Zala; Miss Merry Christmas|Drophy; Miss Golden Week|Marianne;
        Wyper; Gan Fall|Ohm; Satori; Shura; Conis; Pagaya; Aisa; Genbo; Marco; Jozu; Vista; Izo; Thatch; Haruta; Namur; Blamenco; Atmos; Curiel; Kingdew; Fossa; Squard;
        Oars; Absalom; Ryuma; Gecko Moria|Moria; Hogback; Cindry; Lola; Kumashi; Inuarashi; Nekomamushi;
        Gin; Johnny; Yosaku; Morgan|Axe-Hand Morgan; Higuma; Igaram; Pell; Chaka; Kohza|Koza; Paulie; Tom the Shipwright|Tom Shipwright; Mr. 1|Daz Bones|Daz Bonez|Mr 1; Kokoro; Chimney; Gonbe; Zunesha|Zunisha; Fukaboshi; Ryuboshi; Manboshi; Hody Jones|Hody; Otohime; Aramaki|Ryokugyu|Admiral Ryokugyu; Lilith; Edison; Shaka; Atlas; Pythagoras; York; Stussy; Gorosei|Five Elders; Saint Saturn|Jaygarcia Saturn|Saturn; Vander Decken IX|Vander Decken; Lassoo; Miss Friday`,
      deep: `Mocha; Pekoms; Tamago; Daifuku; Opera; Compote; Brûlée|Brulee; Galette; Pudding; Pound; Mont-d'Or|Mont d'Or; Nusjuro; Hyori; Sasaki; Who's-Who; Page One; Ulti; Black Maria;
        Sheepshead; Basil Hawkins|Hawkins; Scratchmen Apoo|Apoo; X Drake|Drake; Capone Bege|Bege; Urouge; Killer; Jewelry Bonney|Bonney; Bepo; Penguin; Shachi; Pica; Diamante; Trebol; Sugar; Violet; Dellinger; Lao G`,
      legendary: 'Pedro; Mr. 4|Babe',
    },
    facts: {
      Pedro: 'A Mink captain who sacrificed himself on Whole Cake Island so his allies could escape.',
      'Mr. 4': 'A Baroque Works agent who fights alongside his talking gun-cat Lassoo.',
    },
  },
  {
    id: 'ent-srk-film',
    category: 'entertainment',
    prompt: 'Name a Shah Rukh Khan film',
    strip: ['movie','film'],
    qualifier: 'Hindi feature films with Shah Rukh Khan in an acting role (cameos count), 1992 to 2025',
    missingTier: 'deep',
    answers: `
      Deewana@Deewana (1992 film); Maya Memsaab|Maya Memsahib; Baazigar; Darr@Darr; Kabhi Haan Kabhi Naa|KHKN; Karan Arjun; Dilwale Dulhania Le Jayenge|Dilwale Dulhaniya Le Jayenge|DDLJ; Zamaana Deewana; Ram Jaane; Chaahat@Chaahat (1996 film); Trimurti;
      Dil To Pagal Hai|DTPH; Koyla; Pardes@Pardes (1997 film); Dil Se..|Dil Se; Duplicate@Duplicate (1998 film); Kuch Kuch Hota Hai|Kuch Kuch|KKHH; Baadshah@Baadshah (1999 film); Josh@Josh (2000 film); Mohabbatein|Mohabatein;
      Hey Ram@Hey Ram; Phir Bhi Dil Hai Hindustani; Asoka@Asoka (2001 film); One 2 Ka 4|One Two Ka Four; Kabhi Khushi Kabhie Gham|Kabhi Khushi Kabhi Gham|K3G; Devdas@Devdas (2002 Hindi film); Hum Tumhare Hain Sanam;
      Chalte Chalte@Chalte Chalte (2003 film); Kal Ho Naa Ho|Kal Ho Na Ho|KHNH; Main Hoon Na|Main Hu Na|Main Hoon Naa; Veer-Zaara|Veer Zara|Veer Zaara; Swades; Paheli@Paheli (2005 film); Kabhi Alvida Naa Kehna; Don|Don 1@Don (2006 Hindi film); Chak De! India|Chak De|Chak De India; Om Shanti Om|OSO;
      Rab Ne Bana Di Jodi|RNBDJ; Billu; My Name Is Khan|MNIK; Ra.One|Ra One|RaOne; Don 2|Don The King Is Back; Jab Tak Hai Jaan|JTHJ; Chennai Express; Happy New Year@Happy New Year (2014 film); Dilwale@Dilwale (2015 film);
      Fan@Fan (2016 film); Raees@Raees (2017 film); Jab Harry Met Sejal; Zero@Zero (2018 film); Pathaan@Pathaan (film); Jawan@Jawan (film); Dunki@Dunki (film); Ae Dil Hai Mushkil|ADHM; Brahmāstra|Brahmastra@Brahmāstra: Part One – Shiva;
      Rocketry: The Nambi Effect|Rocketry The Nambi Effect|Rocketry; Tubelight@Tubelight (2017 Hindi film); Dear Zindagi;
        Raju Ban Gaya Gentleman; King Uncle; Anjaam; Chamatkar; Dil Aashna Hai; Guddu@Guddu (film); Oh Darling Yeh Hai India|Oh Darling! Yeh Hai India@Oh Darling! Yeh Hai India!; English Babu Desi Mem; Yes Boss@Yes Boss (film); Army@Army (1996 film); Shakti: The Power|Shakti The Power|Shakti`,
    legendary: ['Hey Ram'],
    facts: { 'Hey Ram': 'A 2000 Kamal Haasan epic about Partition, in which Shah Rukh Khan played a friend.' },
  },
  {
    id: 'ent-aamir-film',
    category: 'entertainment',
    prompt: 'Name an Aamir Khan film',
    strip: ['movie','film'],
    qualifier: 'Hindi feature films with Aamir Khan in an acting role, 1973 to 2025',
    missingTier: 'deep',
    answers: `
      Qayamat Se Qayamat Tak|QSQT; Raakh; Love Love Love@Love Love Love (1989 film); Dil@Dil (1990 film); Awwal Number; Jo Jeeta Wohi Sikandar|Jo Jeeta Wohi Sikander|JJWS; Deewana Mastana; Daulat Ki Jung; Hum Hain Rahi Pyar Ke; Andaz Apna Apna|AAA;
      Baazi@Baazi (1995 film); Rangeela@Rangeela (1995 film); Raja Hindustani; Ishq@Ishq (1997 film); Ghulam@Ghulam (1998 film); Sarfarosh@Sarfarosh (1999 film); Earth@Earth (1998 film); Mann@Mann (1999 film);
      Lagaan|Lagaan Once Upon a Time in India; Dil Chahta Hai|DCH; Mela@Mela (2000 film); Rang De Basanti|RDB; Fanaa; Taare Zameen Par|Like Stars on Earth|Tare Zameen Par; Ghajini@Ghajini (2008 film); 3 Idiots|3 Idiot|Three Idiots; Delhi Belly; Talaash@Talaash (2012 film);
      Dhoom 3; PK@PK (film); Dangal@Dangal (2016 film); Secret Superstar; Thugs of Hindostan|Thugs of Hindustan|TOH; Laal Singh Chaddha|LSC|Lal Singh Chaddha|Laal Singh Chadda; Sitaare Zameen Par|Sitare Zameen Par;
      Mangal Pandey: The Rising|Mangal Pandey; Yaadon Ki Baaraat@Yaadon Ki Baaraat (1973 film); Madhosh@Madhosh (1994 film); Holi@Holi (1984 film); Parampara@Parampara (1993 film);
        Dil Hai Ke Manta Nahin; Akele Hum Akele Tum; Isi Ka Naam Zindagi; Aatank Hi Aatank; Tum Mere Ho; Afsana Pyar Ka; Jawani Zindabad`,
    legendary: ['Yaadon Ki Baaraat'],
    facts: { 'Yaadon Ki Baaraat': 'Aamir Khan made his screen debut as a child actor in this 1973 hit.' },
  },
  {
    id: 'ent-rajini-film',
    category: 'entertainment',
    prompt: 'Name a Rajinikanth film',
    strip: ['movie','film'],
    qualifier: 'Feature films starring Rajinikanth, 1975 to 2025',
    missingTier: 'deep',
    answers: `
      Apoorva Raagangal|Apurva Raagangal; Moondru Mudichu; Bhairavi@Bhairavi (1978 film); 16 Vayathinile|Padhinaru Vayathinile; Mullum Malarum; Billa@Billa (1980 film);
      Polladhavan@Polladhavan (1980 film); Thillu Mullu; Netrikann|Netrikkan; Nallavanukku Nallavan; Mr. Bharath|Mister Bharath|Mr Bharat|Mr Bharath; Mappillai@Mappillai (1989 film); Manithan@Manithan (1987 film);
      Velaikaran@Velaikaran (1987 film); Guru Sishyan@Guru Sishyan (1988 film); Thalapathi|Thalapati|Thalapathy; Annaamalai|Annamalai; Mannan@Mannan (film); Uzhaippali; Muthu@Muthu (1995 film); Baashha|Basha|Baatsha|Baasha;
      Arunachalam@Arunachalam (film); Padayappa; Baba@Baba (2002 film); Chandramukhi@Chandramukhi (film)|Chandramuki; Sivaji: The Boss|Shivaji|Sivaji; Kuselan|Kuchelan|Kathanayakudu; Enthiran|Robot|Endhiran;
      Kochadaiiyaan|Kochadaiyaan|Kochadaiiyan; Lingaa|Linga; Kabali|Kabaali; Kaala@Kaala (2018 film); 2.0@2.0 (film)|Robot 2.0|Enthiran 2|Robot 2; Petta@Petta (film)|Pettai; Darbar@Darbar (film); Annaatthe|Annatthe|Annaathe; Jailer@Jailer (2023 Tamil film)|Jailor; Lal Salaam|Lal Salam;
      Vettaiyan|Vettayan|Vettaiyan The Hunter; Coolie@Coolie (2025 film); Hum@Hum (1991 film); Andha Kanoon|Andhaa Kaanoon; Thambikku Entha Ooru; Padikkadavan@Padikkadavan (1985 film); Dharmathin Thalaivan;
      Raja Chinna Roja; Panakkaran; Veera@Veera (1994 film);
        Ninaithale Inikkum@Ninaithale Inikkum (1979 film); Aarilirunthu Arubathu Varai|Aarilirunthu Arubadhu Varai; Murattu Kaalai@Murattu Kaalai (1980 film)|Murattu Kalai; Johnny@Johnny (1980 film); Moondru Mugam; Naan Mahaan Alla; Thanga Magan@Thanga Magan (1983 film); Sri Raghavendra|Sri Raghavendrar@Sri Raghavendrar; Rajathi Raja|Rajadhi Raja@Rajadhi Raja (1989 film); Geraftaar; Dosti Dushmani; Insaaf Kaun Karega; Phool Bane Angaray; Khoon Ka Karz; Uttar Dakshin; Bhagwan Dada; Ranga@Ranga (1982 film); Engeyo Ketta Kural|Enkeyo Ketta Kural@Enkeyo Ketta Kural; Thanikattu Raja; Thee@Thee (1981 film)`,
    legendary: ['Andha Kanoon'],
    facts: { 'Andha Kanoon': 'His 1983 Bollywood debut, in which he starred opposite Amitabh Bachchan.' },
  },
  {
    id: 'ent-dahl-book',
    category: 'entertainment',
    prompt: 'Name a book by Roald Dahl',
    strip: ['roald dahl','book'],
    qualifier: 'Books by Roald Dahl for children or adults, including poetry, memoir and short-story collections',
    missingTier: 'deep',
    answers: `
      The Gremlins|Gremlins; James and the Giant Peach|James and Giant Peach; Charlie and the Chocolate Factory|Willy Wonka|Willy Wonka and the Chocolate Factory|Charlie and Chocolate Factory; The Magic Finger; Fantastic Mr Fox|Fantastic Mister Fox|Fantastic Mr. Fox; Charlie and the Great Glass Elevator|Great Glass Elevator;
      Danny, the Champion of the World|Danny Champion of the World|Danny the Champion of the World; The Twits; George's Marvellous Medicine|Georges Marvelous Medicine|George's Marvelous Medicine|Georges Marvellous Medicine; The Enormous Crocodile; Revolting Rhymes; Dirty Beasts;
      The BFG|BFG|The Big Friendly Giant; The Witches|Witches@The Witches (novel); The Giraffe and the Pelly and Me|Giraffe and Pelly and Me|Giraffe and the Pelly and Me; Boy: Tales of Childhood|Boy Tales of Childhood|Boy; Going Solo; Matilda@Matilda (novel);
      Rhyme Stew; Esio Trot; The Vicar of Nibbleswicke; The Minpins; Over to You@Over to You: Ten Stories of Flyers and Flying; Someone Like You@Someone like You (short story collection); Kiss Kiss@Kiss Kiss (book); Switch Bitch; My Uncle Oswald; Tales of the Unexpected@Tales of the Unexpected (short story collection); Skin and Other Stories|Skin;
      Ah, Sweet Mystery of Life|Ah Sweet Mystery of Life; Two Fables; The Mildenhall Treasure; Memories with Food at Gipsy House|Memories with Food; Roald Dahl's Cookbook|Cookbook;
      The Wonderful Story of Henry Sugar|Henry Sugar; Roald Dahl's Book of Ghost Stories|Book of Ghost Stories;
        Roald Dahl's Guide to Railway Safety|Guide to Railway Safety; Some Time Never: A Fable for Supermen|Sometime Never|Some Time Never; The Great Automatic Grammatizator|Great Automatic Grammatizator`,
    legendary: ['The Vicar of Nibbleswicke'],
    facts: { 'The Vicar of Nibbleswicke': 'Dahl\'s last book: a vicar suffers from a condition that makes him read words backwards.' },
  },
  {
    id: 'ent-blyton-book',
    category: 'entertainment',
    prompt: 'Name an Enid Blyton book or series',
    qualifier: 'Series or individual books by Enid Blyton, including those in the Famous Five and Malory Towers sequences',
    missingTier: 'deep',
    groups: {
      textbook: 'Famous Five|The Famous Five|Famous 5; Secret Seven|The Secret Seven|Secret 7; Malory Towers|Mallory Towers|Mallory Tower; St Clare\'s|St Clares|Saint Clares|Saint Clare|St. Clare\'s; Noddy|Noddy in Toyland|Noddy Toyland; The Magic Faraway Tree|Magic Faraway Tree|Faraway Tree; The Enchanted Wood; The Naughtiest Girl|Naughtiest Girl in the School|The Naughtiest Girl in the School|Naughtiest Girl; The Wishing Chair|Wishing Chair|Adventures of the Wishing-Chair|Wishing-Chair',
      honours: `Five on a Treasure Island|Five on Treasure Island; Five Go Adventuring Again; Five Run Away Together; Five Go to Smuggler's Top; Five Go Off in a Caravan; Five on Kirrin Island Again;
        Five Go Off to Camp; Five Get into Trouble; Five Fall into Adventure; Five on a Hike Together; Five Have a Wonderful Time; Five Go Down to the Sea; Five Go to Mystery Moor;
        Five Have Plenty of Fun; Five on a Secret Trail; Five Go to Billycock Hill; Five Get into a Fix; Five on Finniston Farm; Five Go to Demon's Rocks; Five Have a Mystery to Solve;
        Five Are Together Again; The Adventurous Four; The Five Find-Outers|Find-Outers; The Island of Adventure; The Castle of Adventure; The Valley of Adventure; The Sea of Adventure;
        The Mountain of Adventure; The Ship of Adventure; The Circus of Adventure; The River of Adventure; First Term at Malory Towers; Second Form at Malory Towers;
        Third Year at Malory Towers; Upper Fourth at Malory Towers; In the Fifth at Malory Towers; Last Term at Malory Towers; The Secret Island|Secret Island;
        The Children of Cherry Tree Farm|Cherry Tree Farm; Mr Galliano's Circus|Mr. Galliano's Circus|Galliano's Circus; The Folk of the Faraway Tree;
        Secret Seven Adventure; Well Done Secret Seven|Well Done, Secret Seven; Secret Seven on the Trail; Go Ahead Secret Seven|Go Ahead, Secret Seven; Good Work Secret Seven|Good Work, Secret Seven; Secret Seven Win Through; Three Cheers Secret Seven|Three Cheers, Secret Seven; Secret Seven Mystery; Puzzle for the Secret Seven; Secret Seven Fireworks; Good Old Secret Seven; Shock for the Secret Seven; Look Out Secret Seven|Look Out, Secret Seven; Fun for the Secret Seven; Little Noddy Goes to Toyland|Noddy Goes to Toyland; Hurrah for Little Noddy; Noddy and His Car; Noddy Goes to School; Noddy Goes to Sea; Well Done Noddy; Noddy Goes to the Seaside; Noddy and the Bumpy Dog; Noddy Meets Father Christmas; Up the Faraway Tree; The Wishing-Chair Again|The Wishing Chair Again; The Adventurous Four Again; The Naughtiest Girl Again; The Naughtiest Girl Is a Monitor; Brer Rabbit`,
      rare: `The Twins at St Clare's; The O'Sullivan Twins; Claudine at St Clare's; Fifth Formers of St Clare's; Summer Term at St Clare's; Second Form at St Clare's; Kitty at St Clare's;
        The Mystery of the Burnt Cottage; The Mystery of the Disappearing Cat; The Mystery of the Secret Room; The Mystery of the Spiteful Letters; The Mystery of the Missing Necklace;
        The Mystery of the Hidden House; The Mystery of the Pantomime Cat; The Mystery of the Invisible Thief; The Mystery of the Vanished Prince; The Mystery of the Strange Bundle;
        The Mystery of Holly Lane; The Mystery of Tally-Ho Cottage; The Mystery of the Missing Man; The Mystery of the Strange Messages; The Mystery of Banshee Towers;
        Amelia Jane|Naughty Amelia Jane; Mr Pink-Whistle|Mr. Pink-Whistle; Binkle and Flip; Mr Meddle; Bimbo and Topsy; The Secret of Spiggy Holes|Spiggy Holes; The Secret of Killimooin|Killimooin;
        The Rockingdown Mystery|Rockingdown Mystery; The Rilloby Fair Mystery|Rilloby Fair Mystery; The Ring O' Bells Mystery|Ring O Bells Mystery; The Rubadub Mystery|Rubadub Mystery; The Rat-a-Tat Mystery|Rat-a-Tat Mystery; The Ragamuffin Mystery|Ragamuffin Mystery; The Barney Mysteries|Barney Mysteries; The Adventure Series|Adventure Series; The Put-Em-Rights|Put-Em-Rights;  Brer Rabbit Again`,
      deep: `Bumpy and His Bus; Mr Twiddle; Josie, Click and Bun|Josie Click and Bun; Willow Farm; Round the Year with Enid Blyton; Tales of Toyland; The Boy Next Door; The Treasure Hunters|Treasure Hunters;
        Pole Star Family; The Children's Life of Christ|Children's Life of Christ`,
      legendary: 'The Land of Far-Beyond|Land of Far-Beyond; The Six Bad Boys|Six Bad Boys',
    },
    facts: {
      'The Land of Far-Beyond': 'Blyton\'s 1942 retelling of The Pilgrim\'s Progress for children.',
      'The Six Bad Boys': 'A 1951 story about boys who get into trouble and are helped to change.',
    },
  },
  {
    id: 'ent-percyjackson-char',
    category: 'entertainment',
    prompt: 'Name a Percy Jackson character',
    qualifier: 'Named characters (heroes, gods, monsters) in Percy Jackson and the Olympians and Heroes of Olympus',
    missingTier: 'deep',
    groups: {
      textbook: 'Percy Jackson|Perseus Jackson|Perseus|Percy; Annabeth Chase|Wise Girl|Annabeth; Grover Underwood|Grover; Poseidon; Zeus; Hades; Athena; Luke Castellan|Luke; Chiron; Mr. D|Bacchus|Dionysus|Mr D',
      honours: `Thalia Grace|Thalia; Nico di Angelo|Nico Di Angelo|Ghost King|Nico; Clarisse La Rue|Clarisse; Tyson|Tyson the Cyclops; Rachel Elizabeth Dare|Rachel; Sally Jackson|Sally; Paul Blofis|Paul; Gabe Ugliano|Gabe;
        Kronos|Cronus; Medusa; Minotaur; Hephaestus; Ares; Aphrodite; Apollo; Artemis; Hermes; Demeter; Hera; Hestia; Persephone; Hecate; Nike; Hypnos; Charon; Cerberus;
        Echidna; Chimera; Jason Grace|Jason; Piper McLean|Piper; Leo Valdez|Leo; Hazel Levesque|Hazel; Frank Zhang|Frank; Reyna Ramírez-Arellano|Reyna Ramirez-Arellano|Reyna Avila Ramirez-Arellano|Reyna; Calypso; Gaea|Gaia; Octavian;
        Zoë Nightshade|Zoe Nightshade|Zoe; Bessie; Lupa; Ella the Harpy|Ella; Tempest; Nyx; Tartarus; Chaos; Ouranos|Uranus; Aeolus; Hercules|Heracles; Pegasus; Triton; Amphitrite; Daedalus; Minos; Pandora; Estelle Blofis|Estelle; Tristan McLean|Tristan; Terminus; Midas; Khione; Boreas; Quintus; The Furies|Furies|Kindly Ones; Kelli; Orion; Bellerophon; Medea; Esperanza Valdez|Esperanza`,
      rare: `Pan; Nemesis; Eris; Thanatos; Iris; Tantalus; Mrs. Dodds|Alecto|Mrs Dodds; Silena Beauregard|Silena; Charles Beckendorf|Beckendorf; Travis Stoll|Travis; Connor Stoll|Connor;
        Katie Gardner|Katie; Pollux; Will Solace|Will; Lou Ellen; Michael Yew; Kayla Knowles|Kayla; Drew Tanaka|Drew; Frederick Chase|Frederick; Mr. Brunner|Mr Brunner; Argus;
        Blackjack; Mrs. O'Leary|Mrs O'Leary; Arion; Jake Mason|Jake; Ethan Nakamura|Ethan; Bianca di Angelo|Bianca; Manticore|Dr. Thorn|Dr Thorn; Arachne; Antaeus; Polyphemus;
        Scylla; Charybdis; Empousa; Laistrygonian|Laistrygonians; Telekhines; Naiad; Dryad; Satyr; Cyclops;
        Dakota; Gwen; Lityerses; Harley; Nereus; Eurystheus; Mellie; Ganymede; Narcissus; Hippolyta; Otrera; Kampe; Calais; Zethes`,
      deep: `Bob the Titan|Bob|Small Bob; Iapetus; Hyperion; Krios|Crius; Koios; Oceanus; Atlas; Prometheus; Epimetheus; Rhea; Themis; Mnemosyne; Phoebe; Tethys; Theia; Pasiphae;
        Sherman Yang|Sherman; Leila; Phobos; Deimos; Hylla Ramírez-Arellano|Hylla; Otis; Ephialtes; Ladon; Festus; Gleeson Hedge|Coach Hedge|Hedge`,
      legendary: 'Clovis; Damasen',
    },
    facts: {
      Clovis: 'A permanently sleepy camper from the Hypnos cabin.',
      Damasen: 'A friendly giant who helps Percy and Annabeth in Tartarus.',
    },
  },
  {
    id: 'ent-christie-novel',
    category: 'entertainment',
    prompt: 'Name an Agatha Christie novel',
    strip: ['novel','book'],
    qualifier: 'Novels (not short-story collections or plays) by Agatha Christie, including those under the name Mary Westmacott',
    missingTier: 'deep',
    answers: `
      The Mysterious Affair at Styles|Mysterious Affair at Styles|Styles; The Secret Adversary; The Murder on the Links; The Man in the Brown Suit; The Secret of Chimneys; The Murder of Roger Ackroyd|Roger Ackroyd; The Big Four@The Big Four (novel);
      The Mystery of the Blue Train; The Seven Dials Mystery; The Murder at the Vicarage|Murder at the Vicarage; Giant's Bread; The Sittaford Mystery|Murder at Hazelmoor; Peril at End House; Lord Edgware Dies|Thirteen at Dinner; Murder on the Orient Express|Orient Express;
      Why Didn't They Ask Evans?|The Boomerang Clue|Why Didnt They Ask Evans; Three Act Tragedy|Murder in Three Acts; Death in the Clouds|Death in the Air; The A.B.C. Murders|The ABC Murders|ABC Murders; Murder in Mesopotamia; Cards on the Table; Dumb Witness|Poirot Loses a Client;
      Death on the Nile; Appointment with Death; Hercule Poirot's Christmas|Murder for Christmas|A Holiday for Murder|Hercule Poirots Christmas; Murder Is Easy|Easy to Kill; And Then There Were None|Ten Little Indians; One, Two, Buckle My Shoe|One Two Buckle My Shoe;
      Sad Cypress; Evil Under the Sun; N or M?|N or M; The Body in the Library; Five Little Pigs|Murder in Retrospect; The Moving Finger; Towards Zero; Death Comes as the End; Sparkling Cyanide|Remembered Death; Crooked House; Taken at the Flood|There Is a Tide;
      They Came to Baghdad; Mrs McGinty's Dead|Blood Will Tell|Mrs McGintys Dead; They Do It with Mirrors; After the Funeral|Funerals Are Fatal; A Pocket Full of Rye; Destination Unknown|So Many Steps to Death@Destination Unknown (novel); Hickory Dickory Dock|Hickory Dickory Death; Dead Man's Folly|Dead Mans Folly;
      4.50 from Paddington|4:50 from Paddington|The 4.50 from Paddington; Ordeal by Innocence; Cat Among the Pigeons; The Pale Horse; The Mirror Crack'd from Side to Side|The Mirror Crackd; The Clocks; A Caribbean Mystery;
      At Bertram's Hotel; Third Girl; Endless Night@Endless Night (novel); By the Pricking of My Thumbs; Hallowe'en Party|Halloween Party; Passenger to Frankfurt; Nemesis@Nemesis (Christie novel); Elephants Can Remember;
      Postern of Fate; Curtain: Poirot's Last Case|Curtain; Sleeping Murder|Miss Marple's Last Case; Unfinished Portrait@Unfinished Portrait (novel); Absent in the Spring; The Rose and the Yew Tree; A Daughter's a Daughter|A Daughters a Daughter; The Burden;
        The Hollow; A Murder Is Announced`,
    legendary: ['Giant\'s Bread'],
    facts: { 'Giant\'s Bread': 'Published in 1930 under her pen name Mary Westmacott, a non-mystery novel about music.' },
  },
  {
    id: 'ent-stranger-things',
    category: 'entertainment',
    prompt: 'Name a character from Stranger Things',
    qualifier: 'Named characters from the Netflix series, seasons 1 to 4',
    missingTier: 'deep',
    groups: {
      textbook: 'Eleven|Elle|011|Jane Ives|El|Jane Hopper; Mike Wheeler|Michael Wheeler|Mike; Dustin Henderson|Dusty Bun|Dustin; Lucas Sinclair|Lucas; Will Byers|Will the Wise|Zombie Boy|Will; Max Mayfield|Mad Max|Maxine Mayfield|Max; Jim Hopper|Hop|Chief Hop|Hopper|Chief Hopper; Steve Harrington|Steve the Hair|Steve; Nancy Wheeler|Nancy; Joyce Byers|Joyce',
      honours: `Jonathan Byers|Jonathan; Eddie Munson|Eddie the Freak|Eddie; Robin Buckley|Robin; Billy Hargrove|Billy; Vecna|Mr Whatsit|Henry Creel|One; Demogorgon; Mind Flayer|Shadow Monster; Dr. Brenner|Dr Martin Brenner|Papa|Martin Brenner|Brenner;
        Murray Bauman|Murray; Erica Sinclair|Erica; Barb Holland|Barb; Karen Wheeler|Karen; Ted Wheeler|Ted; Dart|D'Artagnan; Kali|Eight; Bob Newby|Bob; Dr. Owens|Sam Owens|Owens;
        Jason Carver|Jason; Chrissy Cunningham|Chrissy; Fred Benson|Fred; Dmitri Antonov|Enzo|Dmitri; Yuri Ismaylov|Yuri; Lonnie Byers|Lonnie; Angela;
        Holly Wheeler|Holly; Sara Hopper|Sara; Mews; Victor Creel|Victor; Virginia Creel; Alice Creel; Ray Carroll|Ray; Flo; Dr. Kay|Dr Kay|Kay; Vickie|Vicki`,
      rare: `Powell; Callahan; Mr. Clarke|Scott Clarke|Clarke; Mrs. Kline|Kline; Mayor Larry Kline|Larry Kline; Tommy Hagan|Tommy; Carol Perkins|Carol; Troy Walsh|Troy; James Hobbs|Hobbs;
        Charles Sinclair|Charles; Heather Holloway|Heather; Alexei; Nikolai; Gareth Emerick|Gareth; Jeff; Axel; Keith; Grace; Allen; Demodogs|Demodog; Demobats|Demobat;
        Terry Ives|Terry; Becky Ives|Becky; Neil Hargrove|Neil; Susan Hargrove|Susan; Mr. Munson|Wayne Munson|Wayne; Patrick McKinney|Patrick`,
      deep: 'Agent Harmon; Ms. Sullivan|Sullivan; Mrs. Henderson|Claudia Henderson|Claudia; Mr. Frazier; Brenda; Mr. Rosen; Mr. Lawrence|Lawrence; Mr. Corman|Corman',
      legendary: 'Suzie|Suzie Bingham; Argyle',
    },
    facts: {
      Suzie: 'Dustin\'s long-distance girlfriend from Utah, famous for singing the Neverending Story song with him.',
      Argyle: 'The pizza delivery driver who becomes Jonathan\'s friend in California.',
    },
  },
  {
    id: 'ent-tintin-album',
    category: 'entertainment',
    prompt: 'Name a Tintin adventure',
    strip: ['tintin','adventures of tintin'],
    qualifier: 'The 24 Tintin albums by Hergé, 1930 to 1976 (the unfinished Tintin and Alph-Art counts)',
    closed: 24,
    missingTier: 'deep',
    answers: `
      Tintin in the Land of the Soviets|Tintin in Soviets|Soviets|Land of the Soviets; Tintin in the Congo|Tintin au Congo|Tintin in Congo; Tintin in America; Cigars of the Pharaoh|Pharaoh's Cigars|Pharaohs Cigars; The Blue Lotus;
      The Broken Ear|Broken Ear; The Black Island; King Ottokar's Sceptre|King Ottokar|Ottokars Sceptre|Ottokars Scepter|King Ottokars Sceptre|King Ottokar's Scepter; The Crab with the Golden Claws|Crab with Golden Claws|Golden Claws; The Shooting Star;
      The Secret of the Unicorn|Secret of Unicorn; Red Rackham's Treasure|Red Rackham|Red Rackhams Treasure|Red Rackhams Treasure; The Seven Crystal Balls|7 Crystal Balls; Prisoners of the Sun; Land of Black Gold|Black Gold; Destination Moon@Destination Moon (comics);
      Explorers on the Moon|Explorers on Moon; The Calculus Affair; The Red Sea Sharks; Tintin in Tibet; The Castafiore Emerald; Flight 714|Flight 714 to Sydney@Flight 714 to Sydney; Tintin and the Picaros|The Picaros|Picaros; Tintin and Alph-Art|Alph-Art`,
    legendary: ['Tintin and Alph-Art'],
    facts: { 'Tintin and Alph-Art': 'Hergé died in 1983 while still drawing it, leaving it unfinished.' },
  },
  {
    id: 'ent-salman-film',
    category: 'entertainment',
    prompt: 'Name a Salman Khan film',
    strip: ['movie','film'],
    qualifier: 'Hindi feature films with Salman Khan in an acting role (cameos count), 1988 to 2025',
    missingTier: 'deep',
    answers: `
      Biwi Ho To Aisi; Maine Pyar Kiya|MPK; Baaghi@Baaghi (1990 film); Patthar Ke Phool; Sanam Bewafa; Saajan@Saajan (1991 film); Suryavanshi@Suryavanshi (1992 film); Dil Tera Aashiq;
      Hum Aapke Hain Koun..!|HAHK|Hum Aapke Hain Kaun|Hum Aapke Hain Koun; Andaz Apna Apna; Karan Arjun; Judwaa|Judwa; Jeet@Jeet (1996 film); Dushman Duniya Ka; Auzaar; Jab Pyaar Kisise Hota Hai; Pyaar Kiya To Darna Kya@Pyaar Kiya To Darna Kya (1998 film);
      Kuch Kuch Hota Hai; Biwi No.1|Biwi No 1; Hum Dil De Chuke Sanam|HDDCS; Hello Brother@Hello Brother (1999 film); Hum Saath-Saath Hain|HSSH|Hum Saath Saath Hain; Tere Naam; Mujhse Shaadi Karogi; Garv; Baghban@Baghban (2003 film);
      No Entry@No Entry (film); Partner@Partner (2007 film); Salaam-e-Ishq; Wanted@Wanted (2009 film); Dabangg|Dabang|Dabbang; Ready@Ready (2011 film); Bodyguard@Bodyguard (2011 Hindi film); Ek Tha Tiger|ETT;
      Dabangg 2|Dabangg Two; Jai Ho@Jai Ho (film); Kick@Kick (2014 film); Bajrangi Bhaijaan|Bajrangi Bhai Jaan|Bajrangi Bhaijan; Prem Ratan Dhan Payo|PRDP; Sultan@Sultan (2016 film); Tubelight@Tubelight (2017 Hindi film); Tiger Zinda Hai|TZH; Race 3|Race Three;
      Bharat@Bharat (film); Dabangg 3; Radhe@Radhe (2021 film); Antim: The Final Truth|Antim The Final Truth|Antim; Kisi Ka Bhai Kisi Ki Jaan|KKBKKJ; Tiger 3|Tiger Three; Sikandar@Sikandar (2025 film); Veer@Veer (2010 film);
      London Dreams; Yuvvraaj; Main Aur Mrs Khanna; Jaan-E-Mann;
        Veergati; Kahin Pyaar Na Ho Jaaye; Chori Chori Chupke Chupke; Kyon Ki; Phir Milenge@Phir Milenge (2004 film); Tumko Na Bhool Paayenge; Hum Kisise Kum Nahin@Hum Kisise Kum Nahin (2002 film); Lucky: No Time for Love|Lucky No Time for Love; Marigold@Marigold (2007 film); God Tussi Great Ho; Heroes@Heroes (2008 film); Chal Mere Bhai; Har Dil Jo Pyar Karega; Dulhan Hum Le Jayenge; Yeh Hai Jalwa; Bandhan@Bandhan (1998 film)`,
    legendary: ['Biwi Ho To Aisi'],
    facts: { 'Biwi Ho To Aisi': 'His 1988 debut, in a supporting role, a year before Maine Pyar Kiya made him a star.' },
  },
  {
    id: 'ent-toystory-char',
    category: 'entertainment',
    prompt: 'Name a Toy Story character',
    qualifier: 'Named characters from the Toy Story films, shorts and specials, up to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'Woody|Sheriff Woody|Woody Pride; Buzz Lightyear|Buzz Light Year|Buzz; Jessie|Jessie the Yodeling Cowgirl|Jessie the Cowgirl; Mr. Potato Head|Mister Potato Head|Mr Potato Head; Rex; Hamm; Slinky Dog|Slinky; Bo Peep|Little Bo Peep; Andy; Sid Phillips|Sid',
      honours: `Bullseye; Stinky Pete|The Prospector; Emperor Zurg|Evil Emperor Zurg|Zurg; Lotso|Lots-O'-Huggin' Bear; Ken; Barbie; Forky; Duke Caboom|Duke; Gabby Gabby; Ducky; Bunny; Giggle McDimples|Giggle;
        Lenny; Wheezy; Sarge; Al McWhiggin|Al; Mrs. Potato Head|Mrs Potato Head; Little Green Men|Aliens; Bonnie; Molly Davis|Molly; Big Baby; Chuckles; Twitch; Stretch; Chunk; Sparks;
        Trixie; Buttercup; Mr. Pricklepants|Mr Pricklepants; Dolly; Peas-in-a-Pod|Peas in a Pod; Chatter Telephone|Chatter; Rocky Gibraltar|Rocky; RC; Etch|Etch A Sketch; Combat Carl;
        Sox; Izzy Hawthorne|Izzy; Mo Morrison|Mo; Darby Steel|Darby; Babyface; Harmony; Margaret|Margaret the Antique Store Owner`,
      rare: `Hannah Phillips|Hannah; Scud; Roller Bob; Legs; Jack-in-the-Box|Jack in the Box; Mr. Spell|Mr Spell; Dr. Porkchop|Dr Porkchop; Lamb Chop|Lambchop; Mr. Shark|Mr Shark;
        Janet; Carl Reineke|Carl; Aunt Dolores|Dolores; Pat Aloe|Pat;
        Totoro; Reptillus Maximus; Angel Kitty; Alisha Hawthorne; Commander Burnside|Burnside; Buster`,
      deep: 'Mini Buzz; Gabby Gabby\'s Dummies|Dummies; Trashcan Trixie; Mrs. Davis|Andy\'s Mom|Mrs Davis',
      legendary: 'Benson',
    },
    facts: { Benson: 'Gabby Gabby\'s ventriloquist-dummy henchman in the antique shop in Toy Story 4.' },
  },
  {
    id: 'ent-dr-seuss-book',
    category: 'entertainment',
    prompt: 'Name a Dr. Seuss book',
    strip: ['dr seuss','book'],
    qualifier: 'Books written by Theodor Geisel as Dr. Seuss, not those under other pen names',
    missingTier: 'deep',
    answers: `
      And to Think That I Saw It on Mulberry Street|To Think That I Saw It on Mulberry Street|Mulberry Street; The 500 Hats of Bartholomew Cubbins|The 500 Hats; The King's Stilts|The Kings Stilts; Horton Hatches the Egg|Horton Hatches an Egg; McElligot's Pool|McElligots Pool;
      Thidwick the Big-Hearted Moose|Thidwick; Bartholomew and the Oobleck; If I Ran the Zoo; Scrambled Eggs Super!|Scrambled Eggs Super; Horton Hears a Who!|Horton Hears a Who; On Beyond Zebra!|On Beyond Zebra;
      If I Ran the Circus; How the Grinch Stole Christmas!|How the Grinch Stole Christmas|The Grinch; The Cat in the Hat|Cat in Hat; The Cat in the Hat Comes Back; Yertle the Turtle and Other Stories|Yertle the Turtle;
      Green Eggs and Ham|Green Eggs & Ham; One Fish, Two Fish, Red Fish, Blue Fish|One Fish Two Fish|One Fish Two Fish Red Fish Blue Fish; Hop on Pop; Fox in Socks|Fox in Sox; I Had Trouble in Getting to Solla Sollew|Solla Sollew;
      The Sneetches and Other Stories|Sneetches|The Sneetches; Dr. Seuss's Sleep Book|Sleep Book; Dr. Seuss's ABC|Dr Seuss's ABC; I Can Lick 30 Tigers Today! and Other Stories|I Can Lick 30 Tigers Today;
      My Book About Me; I Can Read with My Eyes Shut!|I Can Read with My Eyes Shut; Oh, the Thinks You Can Think!|Oh the Thinks You Can Think; The Lorax; Oh, the Places You'll Go!|Oh the Places Youll Go|Places You'll Go|Oh the Places You'll Go;
      Marvin K. Mooney Will You Please Go Now!|Marvin K. Mooney; Mr. Brown Can Moo! Can You?|Mr Brown Can Moo; The Shape of Me and Other Stuff|The Shape of Me;
      There's a Wocket in My Pocket!|Theres a Wocket in My Pocket; Great Day for Up!|Great Day for Up; Hunches in Bunches; The Butter Battle Book|Butter Battle|Butter Battle Book;
      You're Only Old Once!|Youre Only Old Once; The Cat's Quizzer|The Cats Quizzer; Daisy-Head Mayzie|Daisy Head Mayzie; My Many Colored Days|My Many Coloured Days;
      Oh Say Can You Say?|Oh Say Can You Say;
        The Foot Book|Foot Book; What Pet Should I Get?|What Pet Should I Get; Horton and the Kwuggerbug and More Lost Stories|Horton and the Kwuggerbug; The Bippolo Seed and Other Lost Stories|Bippolo Seed; The Grinch Grinches the Cat in the Hat|Grinch Grinches the Cat in the Hat; I Am Not Going to Get Up Today!|I Am Not Going to Get Up Today; Gerald McBoing-Boing|Gerald McBoing Boing`,
    legendary: ['On Beyond Zebra!'],
    facts: { 'On Beyond Zebra!': 'A 1955 book that invents extra letters of the alphabet for things beyond Z.' },
  },
  {
    id: 'ent-transformers-char',
    category: 'entertainment',
    prompt: 'Name a Transformers character',
    qualifier: 'Autobots, Decepticons and other named Transformers across the cartoons, comics and films, up to 2025',
    missingTier: 'deep',
    groups: {
      textbook: 'Optimus Prime|Orion Pax|Optimus; Bumblebee|Bumble Bee|Bee|B-127; Megatron|D-16|Megatronus; Starscream|Screamer; Soundwave; Ironhide; Ratchet; Jazz; Prowl; Wheeljack',
      honours: `Grimlock|Grim Lock; Hot Rod|Hotrod|Rodimus Prime|Rodimus; Ultra Magnus; Arcee; Blurr; Kup; Springer; Galvatron; Shockwave; Thundercracker; Skywarp; Devastator; Bonecrusher; Barricade; Frenzy; Rumble; Ravage;
        Laserbeak; Jetfire; Sideswipe; Sunstreaker; Mirage; Cliffjumper; Hound; Trailbreaker; Brawn; Gears; Huffer; Windcharger; Bluestreak; Omega Supreme; Metroplex; Trypticon; Scorponok; Unicron;
        Optimus Primal; Rhinox; Rattrap; Cheetor; Dinobot; Blackarachnia; Tigatron; Airazor; Waspinator; Terrorsaur; Tarantulas; Sentinel Prime|Sentinel; Lockdown; Drift; Crosshairs;
        Elita-1|Elita One|Elita; Red Alert; Astrotrain; Ratbat; Windblade; Sam Witwicky|Sam; Motormaster; Strongarm; Heatwave; Chase; Zeta Prime; Fixit; Shatter; Dropkick`,
      rare: `Hardhead; Chromedome; Highbrow; Brainstorm; Perceptor; Blaster; Cosmos; Powerglide; Seaspray; Silverbolt; Superion; Menasor; Bruticus; Defensor; Computron; Predaking; Abominus;
        Thrust; Ramjet; Dirge; Slag; Sludge; Snarl; Swoop; Slug; Cyclonus; Scourge; Kickback; Bombshell; Shrapnel; Hook; Scrapper; Long Haul; Mixmaster; Skids; Mudflap; Wheelie; Jolt;
        Sideways; Lugnut; Blitzwing; Dreadwing; Skyquake; Breakdown; Smokescreen; Bulkhead; Hot Shot|Hotshot;
        Chromia; Moonracer; Inferno; Buzzsaw; Runamuck; Runabout; Beachcomber; Warpath; Sandstorm; Dead End; Drag Strip|Dragstrip; Wildrider; Onslaught; Brawl; Vortex; Swindle; Blast Off|Blastoff; Razorclaw; Rampage; Headstrong; Tantrum; Divebomb; Air Raid; Fireflight; Skydive; Slingshot; Hot Spot|Hotspot; First Aid; Blades; Groove; Scavenger; Rollout; Mikaela Banes|Mikaela; Captain Lennox|William Lennox|Lennox; Simmons|Agent Simmons; Blackout; The Fallen|Fallen; Jack Darby|Jack; Miko Nakadai|Miko; Raf Esquivel|Raf; Agent Fowler|Fowler; Cody Burns|Cody; Underbite; Noah Diaz|Noah; Elena Wallace|Elena; Nightbird; Battletrap; Charlie Watson|Charlie`,
      deep: `Kranix; Nautilator; Rewind; Eject; Ramhorn; Steeljaw; Rotorstorm; Tracks; Streetwise; Alpha Trion; Quark; Roadbuster; Whirl; Guzzle; Junkions|Junkion; Spike Witwicky|Spike; Carly;
        Daniel Witwicky|Daniel; Sparkplug Witwicky|Sparkplug; Verity Carlo|Verity; Sari Sumdac|Sari`,
      legendary: 'Wreck-Gar|Wreck Gar',
    },
    facts: { 'Wreck-Gar': 'The Junkion leader who speaks entirely in catchphrases taken from TV and ads.' },
  },
];
