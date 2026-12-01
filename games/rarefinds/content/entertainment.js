module.exports = [
  {
    id: 'ent-pokemon-gen1',
    category: 'entertainment',
    prompt: 'Name one of the original 151 Pokémon',
    strip: ['pokemon'],
    qualifier: 'Generation I, from Bulbasaur (#1) to Mew (#151)',
    closed: 151,
    groups: {
      textbook: 'Pikachu; Charizard; Bulbasaur; Squirtle; Charmander; Mewtwo|Mew Two|Mew 2; Mew; Eevee; Snorlax; Jigglypuff|Jiggly Puff; Gengar; Psyduck; Meowth; Magikarp; Gyarados',
      honours: `Dragonite; Lapras; Ditto; Blastoise; Venusaur; Raichu; Onix; Geodude; Machamp; Alakazam; Abra; Kadabra; Arcanine; Growlithe;
        Vulpix; Ninetales|Nine Tails; Clefairy; Butterfree; Caterpie; Weedle; Pidgey; Rattata; Zubat; Golbat; Articuno; Zapdos; Moltres; Lickitung;
        Mr. Mime|Mister Mime|Mr Mime; Cubone; Marowak; Slowpoke; Poliwag; Oddish; Bellsprout; Diglett; Dugtrio; Ekans; Arbok; Sandshrew;
        Nidoran (female)|Nidoran girl|Nidoran female|female Nidoran|Nidoran f|Nidoran; Nidoran (male)|Nidoran boy|Nidoran male|male Nidoran|Nidoran m|Nidoran;
        Ponyta; Rapidash; Magnemite; Voltorb; Electrode; Koffing; Weezing; Haunter; Gastly; Hitmonlee|Hitmon Lee; Hitmonchan|Hitmon Chan; Scyther; Jynx;
        Electabuzz; Magmar; Pinsir; Tauros; Kangaskhan|Kangaroo Pokemon; Starmie; Staryu; Horsea; Seadra; Goldeen; Seaking; Krabby; Kingler; Shellder;
        Cloyster; Tentacool; Tentacruel; Aerodactyl; Kabuto; Omanyte; Porygon; Jolteon; Vaporeon; Flareon; Dratini; Dragonair`,
      rare: `Ivysaur; Charmeleon; Wartortle; Metapod; Beedrill; Pidgeot; Raticate; Sandslash; Nidoking; Nidoqueen; Wigglytuff; Golduck;
        Machop; Machoke; Golem; Slowbro; Magneton; Farfetch'd|Farfetched|Far Fetched|Farfetchd; Grimer; Muk; Hypno; Drowzee; Exeggutor; Rhydon; Chansey;
        Seel; Dewgong; Mankey; Primeape; Poliwrath; Victreebel; Vileplume; Kabutops; Omastar; Doduo; Persian`,
      deep: `Kakuna; Pidgeotto; Spearow; Fearow; Nidorina; Nidorino; Clefable; Gloom; Paras; Parasect; Venonat; Venomoth;
        Poliwhirl; Weepinbell; Graveler; Dodrio; Exeggcute; Rhyhorn`,
      legendary: 'Tangela',
    },
    facts: { Tangela: "A tangle of blue vines; nobody has ever seen what's underneath." },
  },
  {
    id: 'ent-minecraft-mob',
    facts: { Illusioner: 'Coded into the game but never spawns naturally; you can only summon it with commands.' },
    category: 'entertainment',
    prompt: 'Name a Minecraft mob',
    strip: ['mob'],
    qualifier: 'Mobs in Java or Bedrock Edition up to version 1.21.6 (June 2025)',
    groups: {
      textbook: 'Zombie; Skeleton; Creeper; Spider; Enderman|Ender man; Pig; Cow; Sheep; Chicken; Villager',
      honours: `Iron Golem; Wolf|dog; Cat; Horse; Slime; Witch; Ghast; Blaze; Wither|Wither Boss; Ender Dragon|EnderDragon|dragon; Zombified Piglin|Zombie Piglin|Zombie Pigman|pigman;
        Piglin; Magma Cube; Wither Skeleton; Cave Spider; Silverfish; Shulker; Guardian; Drowned; Phantom; Pillager; Warden; Axolotl;
        Bee; Fox; Panda; Parrot; Llama; Squid; Wandering Trader; Snow Golem|Snow Man|snowman; Bat; Mooshroom|Red Mooshroom|Brown Mooshroom|mushroom cow; Allay; Frog; Goat; Dolphin; Turtle`,
      rare: `Elder Guardian; Husk; Stray; Vindicator; Evoker; Vex; Ravager; Hoglin; Strider; Endermite; Zombie Villager; Donkey; Mule;
        Ocelot; Rabbit|Killer Bunny|Bunny; Polar Bear; Glow Squid; Cod; Salmon; Pufferfish|Puffer fish|Blowfish; Tropical Fish; Tadpole; Camel; Sniffer; Piglin Brute;
        Skeleton Horse|Horse Skeleton; Armadillo; Breeze; Trader Llama`,
      deep: 'Zoglin; Zombie Horse; Bogged; Creaking; Happy Ghast|ghastling; Giant',
      legendary: 'Illusioner',
    },
  },
  {
    id: 'ent-disney-animated',
    category: 'entertainment',
    prompt: 'Name a Walt Disney Animation Studios feature film',
    strip: ['movie','film'],
    qualifier: 'Released 1937–2024. Pixar films and live-action remakes do not count.',
    closed: 63,
    answers: `
      Snow White and the Seven Dwarfs|Snow White and 7 Dwarfs|Seven Dwarfs|Snow White@Snow White and the Seven Dwarfs (1937 film); Pinocchio@Pinocchio (1940 film); Fantasia@Fantasia (1940 film);
      Dumbo; Bambi; Saludos Amigos; The Three Caballeros|Three Caballeros; Make Mine Music; Fun and Fancy Free; Melody Time;
      The Adventures of Ichabod and Mr. Toad|Ichabod and Mr Toad; Cinderella@Cinderella (1950 film); Alice in Wonderland|Alice@Alice in Wonderland (1951 film);
      Peter Pan@Peter Pan (1953 film); Lady and the Tramp; Sleeping Beauty@Sleeping Beauty (1959 film); One Hundred and One Dalmatians|One Hundred One Dalmatians|Hundred and One Dalmatians|101 Dalmatians;
      The Sword in the Stone@The Sword in the Stone (film); The Jungle Book@The Jungle Book (1967 film); The Aristocats|Aristocats;
      Robin Hood@Robin Hood (1973 film); The Many Adventures of Winnie the Pooh; The Rescuers; The Fox and the Hound|Fox and Hound;
      The Black Cauldron@The Black Cauldron (film); The Great Mouse Detective|Basil of Baker Street; Oliver & Company|Oliver and Company;
      The Little Mermaid@The Little Mermaid (1989 film); The Rescuers Down Under; Beauty and the Beast@Beauty and the Beast (1991 film);
      Aladdin@Aladdin (1992 Disney film); The Lion King|Lion King; Pocahontas@Pocahontas (1995 film); The Hunchback of Notre Dame|Hunchback@The Hunchback of Notre Dame (1996 film);
      Hercules@Hercules (1997 film); Mulan@Mulan (1998 film); Tarzan@Tarzan (1999 film); Fantasia 2000; Dinosaur@Dinosaur (2000 film);
      The Emperor's New Groove|New Groove|Emperors New Groove; Atlantis: The Lost Empire|Atlantis; Lilo & Stitch|Stitch|Lilo and Stitch; Treasure Planet; Brother Bear;
      Home on the Range@Home on the Range (2004 film); Chicken Little@Chicken Little (2005 film); Meet the Robinsons|Robinsons; Bolt@Bolt (2008 film);
      The Princess and the Frog; Tangled|Rapunzel; Winnie the Pooh@Winnie the Pooh (2011 film); Wreck-It Ralph|Wreck It Ralph; Frozen|Frozen 1@Frozen (2013 film);
      Big Hero 6|Big Hero Six@Big Hero 6 (film); Zootopia|Zootopia 1|Zootropolis; Moana@Moana (2016 film); Ralph Breaks the Internet|Ralph Breaks Internet|Wreck-It Ralph 2;
      Frozen II|Frozen 2; Raya and the Last Dragon|Raya and Last Dragon|Raya; Encanto@Encanto (film); Strange World@Strange World (film); Wish@Wish (2023 film); Moana 2|Moana II|Moana Two`,
    tryhard: ['The Black Cauldron'],
    legendary: ['The Three Caballeros'],
    facts: {
      'The Black Cauldron': 'Its box-office failure in 1985 nearly ended Disney feature animation.',
      'The Three Caballeros': 'A 1944 film starring Donald Duck with a parrot from Brazil and a rooster from Mexico.',
    },
  },
  {
    id: 'ent-pixar',
    category: 'entertainment',
    prompt: 'Name a Pixar feature film',
    strip: ['movie','film'],
    qualifier: 'Released 1995–2024',
    closed: 28,
    groups: {
      textbook: 'Toy Story|Toy Story 1|Toy Story One; Finding Nemo|Nemo; Monsters, Inc.|Monsters Incorporated|Monsters|Monsters Inc; Cars|Cars 1@Cars (film); Up@Up (2009 film); Inside Out|Inside Out 1@Inside Out (2015 film)',
      honours: `The Incredibles|Incredibles; Ratatouille; WALL-E|Wall-E|Wally|Wall E; Coco; Toy Story 2|Toy Story II|Toy Story Two; Toy Story 3|Toy Story III|Toy Story Three; Toy Story 4|Toy Story IV|Toy Story Four; Incredibles 2|The Incredibles Two|The Incredibles 2;
        Finding Dory|Dory; Monsters University|Monsters Uni; Brave; Inside Out 2|Inside Out II|Inside Out Two; Cars 2|Cars II; Cars 3|Cars III; Luca`,
      rare: "A Bug's Life|A Bugs life|Bugs Life; Turning Red; Soul; Elemental; Lightyear",
      deep: 'The Good Dinosaur|Good Dino',
      legendary: 'Onward',
    },
  },
  {
    id: 'ent-mcu-film',
    category: 'entertainment',
    prompt: 'Name a Marvel Cinematic Universe film',
    strip: ['movie','film'],
    qualifier: 'Released 2008–2024',
    closed: 34,
    groups: {
      textbook: `Avengers: Endgame|Avengers 4|End Game|Endgame; The Avengers|Avengers 1|Avengers One|Avengers|Avengers Assemble; Avengers: Infinity War|Avengers 3|Infinity War; Iron Man|Iron Man 1;
        Black Panther|Black Panther 1; Spider-Man: No Way Home|Spiderman No Way Home|NWH|No Way Home`,
      honours: `Guardians of the Galaxy|Guardians of the Galaxy 1|Guardians of the Galaxy Vol 1|GOTG; Thor: Ragnarok|Thor 3|Ragnarok; Captain America: Civil War|Captain America 3|Civil War; Avengers: Age of Ultron|Avengers 2|Age of Ultron;
        Captain America: The Winter Soldier|Captain America 2|The Winter Soldier|Winter Soldier; Doctor Strange|Doctor Strange 1|Dr Strange; Spider-Man: Homecoming|Spiderman Homecoming|Homecoming;
        Spider-Man: Far From Home|FFH|Spiderman Far From Home|Far From Home; Deadpool & Wolverine|Deadpool and Wolverine|Deadpool 3; Captain Marvel|Captain Marvel 1; Ant-Man|Ant-Man 1|Ant Man; Thor|Thor 1;
        Iron Man 2|Iron Man II|Iron Man Two; Iron Man 3|Iron Man III|Iron Man Three`,
      rare: `Captain America: The First Avenger|Captain America 1|Captain America|The First Avenger|First Avenger; Guardians of the Galaxy Vol. 2|Guardians of the Galaxy 2|GOTG 2;
        Guardians of the Galaxy Vol. 3|Guardians of the Galaxy 3|GOTG 3; Thor: Love and Thunder|Love and Thunder|Thor 4;
        Doctor Strange in the Multiverse of Madness|Multiverse of Madness|Doctor Strange 2; Black Panther: Wakanda Forever|Wakanda Forever|Black Panther 2;
        Black Widow; Shang-Chi and the Legend of the Ten Rings|Shang-Chi 1|Shang-Chi|Shang Chi; Ant-Man and the Wasp|Ant-Man 2`,
      deep: 'Eternals; Thor: The Dark World|The Dark World|Thor 2; Ant-Man and the Wasp: Quantumania|Quantumania|Ant-Man 3',
      tryhard: 'The Incredible Hulk|Incredible Hulk|Hulk 2008',
      legendary: 'The Marvels|Captain Marvel 2|Marvels',
    },
    facts: {
      'The Incredible Hulk': 'The only MCU film with Edward Norton as Bruce Banner.',
      'The Marvels': 'The lowest-grossing MCU film to date (2023).',
    },
  },
  {
    id: 'ent-hp-spell',
    category: 'entertainment',
    prompt: 'Name a spell from the Harry Potter books or films',
    strip: ['spell','charm','curse'],
    qualifier: 'Incantations as spoken, like "Lumos"',
    groups: {
      textbook: 'Expelliarmus|Disarming Charm; Wingardium Leviosa|Leviosa|Wingardium; Lumos; Avada Kedavra|Killing Curse|Avada; Expecto Patronum|Patronus|Patronus Charm|Expecto; Alohomora|Unlocking Charm|Alohamora; Accio|Summoning Charm',
      honours: `Stupefy|Stunning Spell|Stunner; Crucio|Cruciatus|Cruciatus Curse; Imperio|Imperius|Imperius Curse; Obliviate|Memory Charm; Petrificus Totalus|Petrificus|Full Body Bind; Riddikulus; Sectumsempra; Nox; Reparo; Incendio;
        Protego|Shield Charm; Levicorpus; Aguamenti|Aqua Menti; Morsmordre|Dark Mark Spell; Silencio; Confundo|Confundus Charm; Episkey; Engorgio; Reducto; Rictusempra`,
      rare: `Liberacorpus; Muffliato; Tarantallegra; Serpensortia; Finite Incantatem|Finite; Diffindo; Reducio; Sonorus; Quietus;
        Prior Incantato; Point Me; Densaugeo; Impedimenta; Legilimens; Locomotor Mortis; Scourgify; Tergeo; Anapneo; Avis;
        Oppugno; Relashio; Oculus Reparo; Impervius; Rennervate|Enervate|Ennervate; Homenum Revelio; Salvio Hexia; Protego Totalum; Cave Inimicum;
        Repello Muggletum; Piertotum Locomotor; Colloportus; Expulso; Lumos Maxima; Glisseo; Deprimo; Descendo; Evanesco;
        Flipendo; Ascendio; Aparecium; Bombarda Maxima; Colovaria; Fiendfyre; Fidelius|Fidelius Charm; Alarte Ascendare; Immobulus; Protego Maxima; Protego Horribilis; Lumos Solem; Vipera Evanesca; Vulnera Sanentur; Cistem Aperio; Arania Exumai; Dissendium; Conjunctivitis; Diminuendo; Inflatus; Slugulus Eructo|Eat Slugs; Mimblewimble|Mimble Wimble; Lacarnum Inflamarae`,
      deep: `Obscuro; Orchideous; Portus; Fianto Duri; Duro; Waddiwasi; Specialis Revelio; Furnunculus; Langlock; Mobiliarbus;
        Mobilicorpus; Ferula; Deletrius; Geminio; Brackium Emendo; Pack; Defodio;
        Incarcerous; Confringo; Bombarda; Flagrate;
        Entomorphis; Fumos; Herbivicus; Lapifors; Orbis; Partis Temporus; Peskipiksi Pesternomi|Peskipiksi; Reparifarge; Surgito; Titillando; Verdimillious; Vermillious; Spongify; Ventus; Aqua Eructo; Avifors; Anteoculatia; Capacious Extremis; Cantis; Protego Diabolica; Repello Inimicum; Sonorus Maxima`,
      tryhard: '',
      legendary: 'Meteolojinx Recanto',
    },
    facts: { 'Meteolojinx Recanto': "In Deathly Hallows, Mr Weasley suggests it to Ron (disguised as Reg Cattermole) to stop the rain in Yaxley's Ministry office." },
  },
];
