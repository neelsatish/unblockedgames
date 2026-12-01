// New question specs; see CONTENT-GUIDE.md.
module.exports = [
  // ================================================================ GAMING
  {
    id: 'game-valorant-agent',
    category: 'gaming',
    prompt: 'Name a Valorant agent',
    qualifier: 'Playable agents in Valorant, up to 2025',
    groups: {
      textbook: 'Jett; Phoenix; Sage; Sova; Reyna; Viper; Raze; Brimstone; Omen; Cypher',
      honours: 'Breach; Killjoy; Skye; Yoru; Astra; KAY/O|KAYO|Kay O; Chamber; Neon; Fade; Harbor|Harbour; Gekko; Deadlock; Iso',
      rare: 'Clove; Vyse; Tejo',
      legendary: 'Waylay',
    },
    facts: { Waylay: 'A duelist added in 2025 who moves in bursts of speed and can hit a dash to slip away from fights.' },
  },
  {
    id: 'game-overwatch-hero',
    category: 'gaming',
    prompt: 'Name an Overwatch hero',
    qualifier: 'Playable heroes in Overwatch and Overwatch 2, up to 2025',
    groups: {
      textbook: 'Tracer; Mercy; Winston; Reaper; Genji; Hanzo; Widowmaker; Pharah; Reinhardt; Soldier: 76|Soldier 76|Soldier76',
      honours: `Junkrat; Roadhog; Mei; Torbjörn|Torbjorn; Bastion; Symmetra; Zenyatta; Lúcio|Lucio; D.Va|DVa|D va; Zarya; McCree|Cassidy; Ana; Sombra; Orisa; Doomfist;
        Moira; Brigitte; Wrecking Ball|Hammond; Ashe; Baptiste; Sigma; Echo`,
      rare: 'Sojourn; Junker Queen; Kiriko; Ramattra; Lifeweaver; Illari; Mauga; Venture; Juno',
      deep: 'Freja',
      legendary: 'Hazard',
    },
    facts: { Hazard: 'A 2025 tank hero, a punk rocker who fights with a spiked wall and a guitar-like weapon.' },
  },
  {
    id: 'game-super-mario-game',
    category: 'gaming',
    prompt: 'Name a Super Mario platform game',
    strip: ['super mario', 'mario'],
    qualifier: 'Mario platformers, remakes and compilations (not Mario Kart, Party or sports spin-offs)',
    answers: `
      Super Mario Bros.|Super Mario Bros|Super Mario Brothers|Super Mario 1@Super Mario Bros.; Super Mario Bros. 2|Super Mario 2@Super Mario Bros. 2;
      Super Mario Bros. 3|Super Mario 3@Super Mario Bros. 3; Super Mario Bros.: The Lost Levels|The Lost Levels|Super Mario Bros 2 Japan@Super Mario Bros.: The Lost Levels;
      Super Mario Land@Super Mario Land; Super Mario World|Super Mario 4@Super Mario World; Super Mario Land 2: 6 Golden Coins|Super Mario Land 2|6 Golden Coins@Super Mario Land 2: 6 Golden Coins;
      Super Mario 64@Super Mario 64; Super Mario Sunshine@Super Mario Sunshine; New Super Mario Bros.|New Super Mario Bros@New Super Mario Bros.;
      Super Mario Galaxy@Super Mario Galaxy; Super Mario Galaxy 2@Super Mario Galaxy 2; New Super Mario Bros. Wii|New Super Mario Bros Wii@New Super Mario Bros. Wii;
      Super Mario 3D Land@Super Mario 3D Land; New Super Mario Bros. 2|New Super Mario Bros 2@New Super Mario Bros. 2;
      New Super Mario Bros. U|New Super Mario Bros U@New Super Mario Bros. U; Super Mario 3D World|Super Mario 3D World + Bowser's Fury|Bowser's Fury@Super Mario 3D World;
      Super Mario Maker@Super Mario Maker; Super Mario Run@Super Mario Run; Super Mario Odyssey@Super Mario Odyssey; Super Mario Maker 2@Super Mario Maker 2;
      Super Mario Bros. Wonder|Mario Wonder|Super Mario Wonder@Super Mario Bros. Wonder; Super Mario All-Stars|Super Mario All Stars@Super Mario All-Stars;
      Super Mario 3D All-Stars|Super Mario 3D All Stars@Super Mario 3D All-Stars; 
      Super Mario Advance@Super Mario Advance; Super Mario Advance 2|Super Mario World Super Mario Advance 2@Super Mario World: Super Mario Advance 2;
      Super Mario Advance 3|Yoshi's Island Super Mario Advance 3@Yoshi's Island: Super Mario Advance 3; Super Mario Advance 4|Super Mario Bros. 3 Super Mario Advance 4@Super Mario Advance 4: Super Mario Bros. 3;
      Mario Bros.|Mario Brothers@Mario Bros.; Super Mario Bros. Deluxe|Super Mario Deluxe@Super Mario Bros. Deluxe; Super Mario Bros. 35|Super Mario Bros 35@Super Mario Bros. 35;
      Super Mario Bros.: The Great Mission to Rescue Princess Peach|Great Mission to Rescue Princess Peach@Super Mario Bros.: The Great Mission to Rescue Princess Peach;
      Super Mario Land 3: Wario Land|Wario Land: Super Mario Land 3@Wario Land: Super Mario Land 3; Super Mario Bros. Special@Super Mario Bros. Special;
      Super Mario Bros. & Friends: When I Grow Up|Mario's Time Machine@Mario's Time Machine`,
    legendary: ['Super Mario Bros. Special', 'Super Mario Bros. 35'],
    facts: {
      'Super Mario Bros. Special': 'A 1986 NEC PC-8801 game made by Hudson Soft with side-scrolling that is not the original, and rarely seen outside Japan.',
      'Super Mario Bros. 35': 'A 2020 battle-royale Switch game where 35 players raced through Mario levels at once; it was removed in 2021.',
    },
  },
  {
    id: 'game-pokemon-game',
    category: 'gaming',
    prompt: 'Name a Pokémon video game',
    strip: ['pokemon', 'pokémon'],
    qualifier: 'Main-series games and well-known spin-offs, up to 2025',
    answers: `
      Pokémon Red and Blue|Pokemon Red|Pokemon Blue|Pokémon Red|Pokémon Blue|Red|Blue|Red and Blue@Pokémon Red and Blue; Pokémon Yellow|Pokemon Yellow|Yellow@Pokémon Yellow;
      Pokémon Gold and Silver|Pokemon Gold|Pokemon Silver|Gold|Silver|Gold and Silver@Pokémon Gold and Silver; Pokémon Crystal|Pokemon Crystal|Crystal@Pokémon Crystal;
      Pokémon Ruby and Sapphire|Pokemon Ruby|Pokemon Sapphire|Ruby|Sapphire@Pokémon Ruby and Sapphire; Pokémon FireRed and LeafGreen|Pokemon FireRed|Pokemon LeafGreen|Fire Red|Leaf Green|FireRed|LeafGreen@Pokémon FireRed and LeafGreen;
      Pokémon Emerald|Pokemon Emerald|Emerald@Pokémon Emerald; Pokémon Diamond and Pearl|Pokemon Diamond|Pokemon Pearl|Diamond|Pearl@Pokémon Diamond and Pearl;
      Pokémon Platinum|Pokemon Platinum|Platinum@Pokémon Platinum; Pokémon HeartGold and SoulSilver|Pokemon HeartGold|Pokemon SoulSilver|HeartGold|SoulSilver|Heart Gold|Soul Silver@Pokémon HeartGold and SoulSilver;
      Pokémon Black and White|Pokemon Black|Pokemon White|Black|White@Pokémon Black and White; Pokémon Black 2 and White 2|Pokemon Black 2|Pokemon White 2|Black 2|White 2@Pokémon Black 2 and White 2;
      Pokémon X and Y|Pokemon X|Pokemon Y|X and Y@Pokémon X and Y; Pokémon Omega Ruby and Alpha Sapphire|Omega Ruby|Alpha Sapphire|Omega Ruby and Alpha Sapphire@Pokémon Omega Ruby and Alpha Sapphire;
      Pokémon Sun and Moon|Pokemon Sun|Pokemon Moon|Sun|Moon|Sun and Moon@Pokémon Sun and Moon; Pokémon Ultra Sun and Ultra Moon|Ultra Sun|Ultra Moon@Pokémon Ultra Sun and Ultra Moon;
      Pokémon Let's Go, Pikachu! and Let's Go, Eevee!|Let's Go Pikachu|Let's Go Eevee|Lets Go Pikachu|Lets Go Eevee@Pokémon: Let's Go, Pikachu! and Let's Go, Eevee!;
      Pokémon Sword and Shield|Pokemon Sword|Pokemon Shield|Sword|Shield|Sword and Shield@Pokémon Sword and Shield;
      Pokémon Brilliant Diamond and Shining Pearl|Brilliant Diamond|Shining Pearl@Pokémon Brilliant Diamond and Shining Pearl;
      Pokémon Legends: Arceus|Legends Arceus|Pokemon Arceus@Pokémon Legends: Arceus; Pokémon Scarlet and Violet|Pokemon Scarlet|Pokemon Violet|Scarlet|Violet|Scarlet and Violet@Pokémon Scarlet and Violet;
      Pokémon Legends: Z-A|Legends Z-A|Pokemon Legends ZA@Pokémon Legends: Z-A; Pokémon Go|Pokemon Go|Pokémon GO|Pokemon GO@Pokémon Go;
      Pokémon Snap|Pokemon Snap@Pokémon Snap; New Pokémon Snap|New Pokemon Snap@New Pokémon Snap; Pokémon Stadium|Pokemon Stadium@Pokémon Stadium;
      Pokémon Mystery Dungeon|Pokemon Mystery Dungeon@Pokémon Mystery Dungeon; Pokémon Colosseum|Pokemon Colosseum@Pokémon Colosseum; Pokémon XD: Gale of Darkness|Pokemon XD@Pokémon XD: Gale of Darkness;
      Pokkén Tournament|Pokken Tournament|Pokken@Pokkén Tournament; Pokémon Unite|Pokemon Unite@Pokémon Unite;
      Pokémon Masters EX|Pokemon Masters|Pokémon Masters@Pokémon Masters EX; Pokémon Quest|Pokemon Quest@Pokémon Quest; Pokémon Sleep|Pokemon Sleep@Pokémon Sleep;
      Pokémon Pinball|Pokemon Pinball@Pokémon Pinball; Pokémon Trading Card Game|Pokemon TCG|Pokemon Trading Card Game@Pokémon Trading Card Game (video game);
      Pokémon Puzzle League|Pokemon Puzzle League@Pokémon Puzzle League; Pokémon Channel|Pokemon Channel@Pokémon Channel; Pokémon Conquest|Pokemon Conquest@Pokémon Conquest;
      Pokémon Café Mix|Pokemon Cafe Mix|Pokemon Cafe@Pokémon Café Mix; Pokémon Dash|Pokemon Dash@Pokémon Dash; Hey You, Pikachu!|Hey You Pikachu@Hey You, Pikachu!;
      Pokémon Rumble|Pokemon Rumble@Pokémon Rumble; Detective Pikachu|Pokemon Detective Pikachu@Detective Pikachu (video game);
      Pokémon Bank|Pokemon Bank@Pokémon Bank; Pokémon Picross|Pokemon Picross@Pokémon Picross; Pokémon Shuffle|Pokemon Shuffle@Pokémon Shuffle
    `,
    legendary: ['Hey You, Pikachu!', 'Pokémon Dash'],
    facts: {
      'Hey You, Pikachu!': 'A 1998 Nintendo 64 game where you talked to Pikachu through a microphone.',
      'Pokémon Dash': 'A 2004 Nintendo DS racing game controlled entirely with the stylus.',
    },
  },
  {
    id: 'game-zelda-character',
    category: 'gaming',
    prompt: 'Name a character from The Legend of Zelda',
    qualifier: 'Heroes, allies, villains and helpers from the Zelda games',
    groups: {
      textbook: 'Link; Zelda|Princess Zelda; Ganon|Ganondorf; Navi; Epona; Impa; Sheik|Sheikah; Midna; Tingle; Saria',
      honours: `Great Deku Tree|Deku Tree; Skull Kid; Malon; Ruto|Princess Ruto; Darunia; Nabooru; Rauru; Fi; Ghirahim; Tetra; Zant; Beedle; Kass; Revali; Mipha; Daruk; Urbosa; Sidon;
        Purah; Robbie; Talon; Vaati; Agahnim; Groose; Linebeck; King of Red Lions; Majora|Majora's Mask|Majora's Mask villain; Tulin; Teba; Paya; Hestu; Korok|Koroks`,
      rare: `Twinrova; Koume; Kotake; Ingo; Anju; Kafei; Zelda's Impa; Fierce Deity; Ravio; Hilda; Yuga; Lana; Wizzro; Ganon Pig; Byrne; Midna's Twili; Mido; Kaepora Gaebora|Owl; Biggoron;
        Gorons; Rito|Zora|Gerudo|Hylian; Sheikah Slate; Lord Jabu-Jabu; Dampe; Cia; Skull Kid's fairies Tael|Tatl|Tael; Zelda's father King Rhoam|King Rhoam; Hylia|Goddess Hylia; Demise; Bellum; Fi's sidekick; Oshus; Ciela; Tuft|Linebeck III`,
      deep: 'Mutoh; Zauz; Gonzo; Kaepora; Tatl|Tael',
      legendary: 'Happy Mask Salesman',
    },
    facts: { 'Happy Mask Salesman': 'The creepy mask seller from Ocarina of Time and Majora\'s Mask who gives Link the mask of terrible power.' },
  },
  {
    id: 'game-mario-kart-item',
    category: 'gaming',
    prompt: 'Name an item from Mario Kart',
    qualifier: 'Items you can pick up from item boxes in any Mario Kart game',
    groups: {
      textbook: 'Banana; Green Shell; Red Shell; Mushroom; Star|Super Star|Invincibility Star; Blue Shell|Spiny Shell; Lightning|Thunderbolt; Bob-omb|Bomb|Bobomb; Bullet Bill; Boo',
      honours: `Triple Mushroom; Golden Mushroom; Triple Banana; Triple Green Shells; Triple Red Shells|Triple Shells; Blooper|Squid; Fake Item Box|Fake Item; Fire Flower; Coin; Piranha Plant;
        Super Horn|Horn; Lightning Cloud|Thundercloud; Crazy Eight|Crazy 8; Mega Mushroom; Feather; Boomerang Flower|Boomerang; Spiny Egg|Egg; Giant Banana; Super Leaf|Tanooki Tail; Lucky Seven|Lucky 7;
        Spiny Shell; Banana Bunch; Bob-omb Cannon`,
      rare: `Golden Shell; Bubble; Mini Mushroom; Tail; Cloud; Bullet Bill Cannon; Dash Panel|Mushroom Panel; Gold Mushroom; Boomerang; Dragon Fruit; Pocket Cheep Cheep; Ice Flower; Super Bell;
        Jet Pack; Poison Mushroom; Spiny; Cheep Cheep Cannon; Item Box|Question Mark Box; Coin Box; Magic Mushroom; Dash Mushroom`,
      legendary: 'Poltergust|Poltergust 5000',
    },
    facts: { Poltergust: 'Luigi\'s ghost-sucking vacuum from Luigi\'s Mansion, which appeared as an item in Mario Kart 8.' },
  },
  {
    id: 'game-mario-kart-track',
    category: 'gaming',
    prompt: 'Name a Mario Kart race course',
    qualifier: 'Courses from any Mario Kart game, including retro and DLC tracks',
    groups: {
      textbook: 'Rainbow Road; Mario Circuit; Luigi Circuit; Bowser\'s Castle|Bowser Castle; Moo Moo Meadows; Toad\'s Turnpike; Donut Plains; Sherbet Land; Yoshi Valley; Wario Stadium',
      honours: `Koopa Troopa Beach|Koopa Beach; Choco Mountain; Banshee Boardwalk; Frappe Snowland; Royal Raceway; Kalimari Desert; DK's Jungle Parkway|DK Jungle Parkway|DK Jungle; Big Donut; Ghost Valley;
        Vanilla Lake; Cheese Land; Koopa Cape; Mario Raceway; Peach Beach; Yoshi Circuit; Daisy Cruiser; Waluigi Stadium; Mushroom Bridge; Mushroom City; DK Mountain; Baby Park;
        Dry Dry Desert; Airship Fortress; Mushroom Gorge; Coconut Mall; Maple Treeway; Grumble Volcano; Dry Dry Ruins; Moonview Highway; Toad's Factory; DK Summit; Wario's Gold Mine|Gold Mine;
        Daisy Circuit; Sunshine Airport; Shy Guy Falls; Music Park; Water Park; Thwomp Ruins; Cloudtop Cruise; Bone-Dry Dunes|Bone Dry Dunes; Piranha Plant Slide|Piranha Plant Cove; Twisted Mansion;
        Electrodrome; Mount Wario; Dolphin Shoals; Sweet Sweet Canyon; Mario Kart Stadium`,
      rare: `Neo Bowser City; Ribbon Road; Super Bell Subway; Big Blue; Hyrule Circuit|Hyrule Castle; Yoshi's Island; Rainbow Road N64; Wario Colosseum; Luigi's Mansion|Luigi's Mansion course;
        Tick-Tock Clock; Squeaky Clean Sprint; Tour Paris Promenade|Paris Promenade; Tour New York Minute|New York Minute; Tour Tokyo Blur|Tokyo Blur; Tour London Loop|London Loop; Tour Vancouver Velocity|Vancouver Velocity;
        Tour Los Angeles Laps|Los Angeles Laps; Tour Berlin Byways|Berlin Byways; Tour Singapore Speedway|Singapore Speedway; Tour Sydney Sprint|Sydney Sprint; Tour Bangkok Rush|Bangkok Rush;
        Tour Athens Dash|Athens Dash; Tour Amsterdam Drift|Amsterdam Drift; Tour Rome Avanti|Rome Avanti; Tour Madrid Drive|Madrid Drive; Animal Crossing; Tour Ice Ice Outpost|Ice Ice Outpost;
        Shroom Ridge; Mario Circuit 3; Peach Gardens; Yoshi Falls; Delfino Square; Waluigi Pinball; Desert Hills; Bowser's Castle 3; Tart Top; Rainbow Road SNES; Cheep Cheep Lagoon; Sunset Wilds|Sunset Wilds; Merry Mountain|Merry Mountain`,
      deep: 'Sky Garden; Lakeside Park; Chain Chomp Wheel|Chain Chomp Roulette; Peach Circuit',
      legendary: 'Excitebike Arena',
    },
    facts: { 'Excitebike Arena': 'A Mario Kart 8 DLC course based on Nintendo\'s 1984 dirt-bike game Excitebike.' },
  },
  {
    id: 'game-sonic-game',
    category: 'gaming',
    prompt: 'Name a Sonic the Hedgehog video game',
    strip: ['sonic', 'sonic the hedgehog'],
    qualifier: 'Main-series platformers, spin-offs, racing and party games featuring Sonic, up to 2025',
    answers: `
      Sonic the Hedgehog|Sonic 1|Sonic the Hedgehog 1@Sonic the Hedgehog (1991 video game); Sonic the Hedgehog 2|Sonic 2@Sonic the Hedgehog 2; Sonic the Hedgehog 3|Sonic 3@Sonic the Hedgehog 3;
      Sonic & Knuckles|Sonic and Knuckles@Sonic & Knuckles; Sonic CD|Sonic the Hedgehog CD@Sonic CD; Sonic 3D Blast|Sonic 3D|Sonic 3D Flickies' Island@Sonic 3D Blast;
      Sonic Adventure@Sonic Adventure; Sonic Adventure 2@Sonic Adventure 2; Sonic Heroes@Sonic Heroes; Shadow the Hedgehog@Shadow the Hedgehog (video game); Sonic Rush@Sonic Rush;
      Sonic Colors@Sonic Colors; Sonic Generations@Sonic Generations; Sonic Lost World@Sonic Lost World; Sonic Forces@Sonic Forces; Sonic Mania@Sonic Mania; Sonic Frontiers@Sonic Frontiers;
      Sonic Unleashed|Sonic World Adventure@Sonic Unleashed; Sonic and the Secret Rings|Sonic Secret Rings@Sonic and the Secret Rings; Sonic and the Black Knight|Sonic Black Knight@Sonic and the Black Knight;
      Sonic Riders@Sonic Riders; Sonic Spinball@Sonic Spinball; Sonic Chaos@Sonic Chaos; Sonic Triple Trouble|Sonic Triple Trouble 16-bit@Sonic Triple Trouble; Sonic Boom: Rise of Lyric|Sonic Boom@Sonic Boom: Rise of Lyric;
      Sonic Dash@Sonic Dash; Sonic Runners@Sonic Runners; Sonic Superstars@Sonic Superstars; Sonic X Shadow Generations|Shadow Generations@Sonic X Shadow Generations;
      Sonic Free Riders@Sonic Free Riders; Sonic Jam@Sonic Jam; Sonic R@Sonic R; Knuckles' Chaotix|Knuckles Chaotix@Knuckles' Chaotix; Sonic Drift@Sonic Drift; Sonic Battle@Sonic Battle;
      Sonic Advance@Sonic Advance; Sonic Advance 2@Sonic Advance 2; Sonic Advance 3@Sonic Advance 3; Sonic Rivals@Sonic Rivals; Sonic Rivals 2@Sonic Rivals 2; Sonic the Fighters|Sonic Fighters@Sonic the Fighters;
      Sonic Pinball Party@Sonic Pinball Party; Team Sonic Racing@Team Sonic Racing; Sonic Rush Adventure@Sonic Rush Adventure; Sonic Blast@Sonic Blast;
      Sonic Labyrinth@Sonic Labyrinth; Sonic Shuffle@Sonic Shuffle; Sonic the Hedgehog 4: Episode I|Sonic 4|Sonic the Hedgehog 4@Sonic the Hedgehog 4: Episode I; Sonic Racing: CrossWorlds|Sonic CrossWorlds|Sonic Racing CrossWorlds@Sonic Racing: CrossWorlds;
      Sonic Origins|Sonic Origins Plus@Sonic Origins; Sonic Colors: Ultimate|Sonic Colours Ultimate@Sonic Colors: Ultimate; Sonic & Sega All-Stars Racing|Sega All-Stars Racing@Sonic & Sega All-Stars Racing;
      Sonic the Hedgehog (2006)|Sonic 06|Sonic 2006@Sonic the Hedgehog (2006 video game); Sonic Gems Collection@Sonic Gems Collection; Sonic Classic Collection@Sonic Classic Collection;
      Sonic 2 Pocket Adventure|Sonic Pocket Adventure@Sonic Pocket Adventure; Sonic the Hedgehog Pocket Adventure@Sonic the Hedgehog Pocket Adventure`,
    legendary: ['Knuckles\' Chaotix', 'Sonic Shuffle'],
    facts: {
      'Knuckles\' Chaotix': 'A 1995 Sega 32X game where Knuckles is tied to a partner by a stretchy ring, and Sonic himself does not appear.',
      'Sonic Shuffle': 'A 2000 Dreamcast board game in the style of Mario Party.',
    },
  },
  {
    id: 'game-kirby-game',
    category: 'gaming',
    prompt: 'Name a Kirby video game',
    strip: ['kirby'],
    qualifier: 'Kirby platformers and spin-offs, up to 2025',
    answers: `
      Kirby's Dream Land|Dream Land@Kirby's Dream Land; Kirby's Adventure@Kirby's Adventure; Kirby's Pinball Land@Kirby's Pinball Land; Kirby's Dream Course@Kirby's Dream Course;
      Kirby Super Star|Kirby's Fun Pak@Kirby Super Star; Kirby's Dream Land 2@Kirby's Dream Land 2; Kirby's Dream Land 3@Kirby's Dream Land 3; Kirby's Block Ball@Kirby's Block Ball;
      Kirby's Star Stacker@Kirby's Star Stacker; Kirby 64: The Crystal Shards|Kirby 64|Crystal Shards@Kirby 64: The Crystal Shards; Kirby & the Amazing Mirror|Kirby and the Amazing Mirror|Amazing Mirror@Kirby & the Amazing Mirror;
      Kirby: Nightmare in Dream Land|Nightmare in Dream Land@Kirby: Nightmare in Dream Land; Kirby Air Ride@Kirby Air Ride; Kirby: Canvas Curse|Canvas Curse|Kirby Canvas Curse@Kirby: Canvas Curse;
      Kirby: Squeak Squad|Squeak Squad@Kirby: Squeak Squad; Kirby Super Star Ultra@Kirby Super Star Ultra; Kirby's Epic Yarn|Kirby's Epic Yarn Wii@Kirby's Epic Yarn;
      Kirby's Return to Dream Land|Kirby's Adventure Wii|Return to Dream Land@Kirby's Return to Dream Land; Kirby Mass Attack@Kirby Mass Attack; Kirby: Triple Deluxe|Triple Deluxe@Kirby: Triple Deluxe;
      Kirby and the Rainbow Curse|Rainbow Curse|Kirby and the Rainbow Paintbrush@Kirby and the Rainbow Curse; Kirby: Planet Robobot|Planet Robobot@Kirby: Planet Robobot; Kirby Star Allies|Star Allies@Kirby Star Allies;
      Kirby Fighters Deluxe|Kirby Fighters@Kirby Fighters Deluxe; Kirby's Dream Buffet|Dream Buffet@Kirby's Dream Buffet; Kirby and the Forgotten Land|Forgotten Land@Kirby and the Forgotten Land;
      Kirby's Return to Dream Land Deluxe|Return to Dream Land Deluxe@Kirby's Return to Dream Land Deluxe; Kirby's Extra Epic Yarn|Extra Epic Yarn@Kirby's Extra Epic Yarn;
      Kirby Battle Royale|Battle Royale@Kirby Battle Royale; Kirby's Avalanche|Kirby's Ghost Trap@Kirby's Avalanche; Team Kirby Clash Deluxe|Kirby Clash Deluxe@Team Kirby Clash Deluxe;
      Kirby Air Riders|Air Riders@Kirby Air Riders; Kirby Tilt 'n' Tumble|Tilt n Tumble|Kirby Tilt and Tumble@Kirby Tilt 'n' Tumble`,
    legendary: ['Kirby Tilt \'n\' Tumble', 'Kirby\'s Block Ball'],
    facts: {
      'Kirby Tilt \'n\' Tumble': 'A 2000 Game Boy Color cartridge with a built-in motion sensor, so you tilted the whole console to roll Kirby around.',
      'Kirby\'s Block Ball': 'A 1995 Game Boy breakout game where Kirby is the ball.',
    },
  },
  {
    id: 'game-street-fighter-character',
    category: 'gaming',
    prompt: 'Name a Street Fighter character',
    qualifier: 'Playable fighters from any Street Fighter game, up to Street Fighter 6',
    groups: {
      textbook: 'Ryu; Ken|Ken Masters; Chun-Li|Chun Li; Guile; Blanka; Zangief; Dhalsim; M. Bison|Bison|M Bison|Vega',
      honours: `E. Honda|Honda|E Honda; Balrog|Boxer; Vega|Claw; Sagat; Cammy; Fei Long; Dee Jay|Deejay; T. Hawk|T Hawk; Akuma|Gouki; Sakura; Dan|Dan Hibiki; Rose; Guy; Cody; Sodom; Birdie; Adon; Charlie|Nash;
        Karin; Rolento; Gen; Juri; Abel; Rufus; El Fuerte|Fuerte; Seth; Gouken; Dudley; Elena; Ibuki; Makoto; Alex; Necro; Oro; Urien; Gill; Yun; Yang; Hugo; Q; Sean; Remy; Twelve; C. Viper|Viper`,
      rare: 'Rashid; Laura; Poison; Menat; Zeku; Kolin; Ed; Falke; Kage; Luke; Jamie; Manon; Kimberly; Marisa; JP; Lily; Cammy White; Akira; Eagle; Retsu; Lee; Joe; Mike; Geki; Midler; Birdie Bison; Maki; Hakan; Decapre; Ingrid; Gill Ingrid',
      deep: 'Shin Akuma; Evil Ryu; Violent Ken',
      legendary: 'Oni',
    },
    facts: { Oni: 'A demonic, more powerful form of Akuma who appears in Street Fighter Alpha 3 and later games.' },
  },

  {
    id: 'game-lego-video-game',
    category: 'gaming',
    prompt: 'Name a LEGO video game',
    strip: ['lego'],
    qualifier: 'LEGO video games by their usual title, such as LEGO Star Wars or LEGO Batman',
    answers: `
      Lego Star Wars: The Video Game|Lego Star Wars|Lego Star Wars 1@Lego Star Wars: The Video Game; Lego Star Wars II: The Original Trilogy|Lego Star Wars 2@Lego Star Wars II: The Original Trilogy;
      Lego Star Wars: The Complete Saga|Complete Saga@Lego Star Wars: The Complete Saga; Lego Star Wars III: The Clone Wars|Lego Star Wars 3@Lego Star Wars III: The Clone Wars;
      Lego Star Wars: The Force Awakens|Force Awakens@Lego Star Wars: The Force Awakens; Lego Star Wars: The Skywalker Saga|Skywalker Saga@Lego Star Wars: The Skywalker Saga;
      Lego Batman: The Videogame|Lego Batman|Lego Batman 1@Lego Batman: The Videogame; Lego Batman 2: DC Super Heroes|Lego Batman 2@Lego Batman 2: DC Super Heroes;
      Lego Batman 3: Beyond Gotham|Lego Batman 3@Lego Batman 3: Beyond Gotham; Lego Indiana Jones: The Original Adventures|Lego Indiana Jones@Lego Indiana Jones: The Original Adventures;
      Lego Indiana Jones 2: The Adventure Continues|Lego Indiana Jones 2@Lego Indiana Jones 2: The Adventure Continues; Lego Harry Potter: Years 1–4|Lego Harry Potter|Lego Harry Potter Years 1-4@Lego Harry Potter: Years 1–4;
      Lego Harry Potter: Years 5–7|Lego Harry Potter Years 5-7@Lego Harry Potter: Years 5–7; Lego Marvel Super Heroes|Lego Marvel@Lego Marvel Super Heroes;
      Lego Marvel Super Heroes 2|Lego Marvel 2@Lego Marvel Super Heroes 2; Lego Marvel's Avengers|Lego Avengers@Lego Marvel's Avengers; Lego The Hobbit|Lego Hobbit@Lego The Hobbit;
      Lego The Lord of the Rings|Lego Lord of the Rings|Lego LOTR@Lego The Lord of the Rings (video game); Lego Pirates of the Caribbean|Lego Pirates@Lego Pirates of the Caribbean: The Video Game;
      Lego Jurassic World@Lego Jurassic World; Lego Ninjago: Nindroids|Lego Ninjago@Lego Ninjago: Nindroids; Lego City Undercover@Lego City Undercover; Lego Dimensions@Lego Dimensions;
      Lego Worlds@Lego Worlds; Lego The Incredibles|Lego Incredibles@Lego The Incredibles; Lego DC Super-Villains|Lego DC Villains@Lego DC Super-Villains;
      The Lego Movie Videogame|Lego Movie Videogame|Lego Movie@The Lego Movie Videogame; Lego Rock Band@Lego Rock Band; Lego Legends of Chima: Laval's Journey|Lego Legends of Chima@Lego Legends of Chima: Laval's Journey;
      Lego Racers@Lego Racers; Lego Island@Lego Island; Lego Creator@Lego Creator; Lego Rock Raiders@Lego Rock Raiders; Lego Loco@Lego Loco; Lego Fortnite|Fortnite Lego@Lego Fortnite;
      Lego Builder's Journey|Builder's Journey@Lego Builder's Journey; Lego 2K Drive|Lego Drive@Lego 2K Drive; Lego Horizon Adventures@Lego Horizon Adventures; Lego Bricktales|Bricktales@Lego Bricktales;
      Lego Minifigures Online@Lego Minifigures Online; Lego Universe@Lego Universe; Lego Alpha Team@Lego Alpha Team; Lego Chess@Lego Chess; Lego Soccer Mania@Lego Soccer Mania;
      Lego Bionicle: The Game|Bionicle Heroes@Bionicle Heroes; Lego Battles@Lego Battles;
    `,
    legendary: ['Lego Alpha Team', 'Lego Rock Raiders'],
    facts: {
      'Lego Alpha Team': 'A 2000 puzzle-action game about secret agent minifigures rescuing hostages from the villain Ogel.',
      'Lego Rock Raiders': 'A 1999 real-time strategy game about mining crystals on a distant planet, based on the Rock Raiders toy line.',
    },
  },

  // ================================================================ MUSIC
  {
    id: 'music-rahman-film',
    category: 'music',
    prompt: 'Name a film with music by A. R. Rahman',
    qualifier: 'Films whose score or songs were composed by A. R. Rahman, in any language',
    answers: `
      Roja@Roja (film); Bombay@Bombay (film); Kadhalan@Kadhalan; Indian|Hindustani@Indian (1996 film); Minsara Kanavu|Sapnay@Minsara Kanavu; Jeans@Jeans (film); Iruvar@Iruvar; Dil Se..|Dil Se@Dil Se..;
      Taal@Taal (film); Pukar@Pukar (2000 film); Alaipayuthey|Saathiya@Alaipayuthey; Rangeela@Rangeela (1995 film); Lagaan@Lagaan; Zubeidaa@Zubeidaa; Kandukondain Kandukondain@Kandukondain Kandukondain;
      Swades@Swades; Yuva@Yuva; Guru@Guru (2007 film); Rang De Basanti@Rang De Basanti; Jodhaa Akbar@Jodhaa Akbar; Jaane Tu... Ya Jaane Na|Jaane Tu Ya Jaane Na@Jaane Tu... Ya Jaane Na;
      Ghajini@Ghajini (2008 film); Delhi-6|Delhi 6@Delhi-6; Slumdog Millionaire@Slumdog Millionaire; Raavan|Raavanan@Raavan (2010 film); Enthiran|Robot|Endhiran@Enthiran;
      Vinnaithaandi Varuvaayaa|Ye Maaya Chesave@Vinnaithaandi Varuvaayaa; Rockstar@Rockstar (2011 film); Jab Tak Hai Jaan@Jab Tak Hai Jaan; Kadal@Kadal (2013 film); Raanjhanaa@Raanjhanaa;
      Highway@Highway (2014 Hindi film); Kochadaiiyaan@Kochadaiiyaan; Lingaa@Lingaa; I|Ai@I (2015 film); OK Kanmani|O Kadhal Kanmani@OK Kanmani; Tamasha@Tamasha (2015 film);
      Mohenjo Daro@Mohenjo Daro (film); Mersal@Mersal; Sarkar@Sarkar (2018 film); Sarvam Thaala Mayam@Sarvam Thaala Mayam; 2.0@2.0 (film); Dil Bechara@Dil Bechara; Atrangi Re@Atrangi Re;
      Ponniyin Selvan: I|Ponniyin Selvan 1|Ponniyin Selvan@Ponniyin Selvan: I; Ponniyin Selvan: II|Ponniyin Selvan 2@Ponniyin Selvan: II; Maamannan@Maamannan; Pippa@Pippa (film);
      Amar Singh Chamkila@Amar Singh Chamkila (film); Maidaan@Maidaan; Aadujeevitham|The Goat Life@Aadujeevitham; Raayan@Raayan; Thug Life@Thug Life (2025 film); Chhaava@Chhaava;
      Tere Ishk Mein@Tere Ishk Mein; Muthu@Muthu (film); Padayappa@Padayappa; Sivaji@Sivaji (film); Jhoom Barabar Jhoom@Jhoom Barabar Jhoom;
      127 Hours@127 Hours; Couples Retreat@Couples Retreat; Million Dollar Arm@Million Dollar Arm; The Hundred-Foot Journey|Hundred-Foot Journey@The Hundred-Foot Journey;
      Warriors of Heaven and Earth@Warriors of Heaven and Earth; Kaadhalar Dhinam@Kadhalar Dhinam; Duet@Duet (1994 film); Gentleman@Gentleman (1993 film);
      Thiruda Thiruda@Thiruda Thiruda; Jodi@Jodi (1999 film); Love Birds@Love Birds (1996 film); Sangamam@Sangamam (1999 film); En Swasa Kaatre@En Swasa Kaatre; Pudhiya Mugam@Pudhiya Mugam;
      Mugavari@Mugavari; Star@Star (2001 film); Paarthale Paravasam@Paarthale Paravasam; Boys@Boys (2003 film); Kannathil Muthamittal@Kannathil Muthamittal;
      Anbe Aaruyire@Anbe Aaruyire (2005 film); Azhagiya Tamil Magan@Azhagiya Tamil Magan; Sillunu Oru Kaadhal@Sillunu Oru Kaadhal;
      Kaaviya Thalaivan@Kaaviya Thalaivan (2014 film); Sachin: A Billion Dreams@Sachin: A Billion Dreams; Bigil@Bigil; Mimi@Mimi (2021 Hindi film); Cobra@Cobra (2022 film); Vendhu Thanindhathu Kaadu@Vendhu Thanindhathu Kaadu;
      Ayalaan@Ayalaan; Lal Salaam@Lal Salaam; Mom@Mom (2017 film); Beyond the Clouds@Beyond the Clouds (2017 film); Kaatru Veliyidai@Kaatru Veliyidai; Chekka Chivantha Vaanam@Chekka Chivantha Vaanam`,
    legendary: ['Warriors of Heaven and Earth', 'Million Dollar Arm'],
    facts: {
      'Warriors of Heaven and Earth': 'A 2003 Chinese historical epic, one of Rahman\'s early scores outside India.',
      'Million Dollar Arm': 'A 2014 Disney film about an agent finding baseball pitchers in India, scored by Rahman.',
    },
  },
  {
    id: 'music-indian-music-form',
    category: 'music',
    prompt: 'Name a form or style of Indian music',
    qualifier: 'Classical, devotional, semi-classical and folk styles of India',
    answers: `
      Carnatic music|Carnatic|Karnatak Sangeet@Carnatic music; Hindustani classical music|Hindustani music|Hindustani@Hindustani classical music; Ghazal@Ghazal; Qawwali|Qawali@Qawwali;
      Thumri@Thumri; Dhrupad|Dhrupad@Dhrupad; Khyal|Khayal|Kheyal@Khyal; Bhajan@Bhajan; Kirtan|Keertan|Kirtana@Kirtan; Lavani@Lavani; Baul|Baul music@Baul; Tappa@Tappa;
      Tarana|Tillana@Tarana; Dadra@Dadra (music); Hori@Hori (music); Kajari|Kajri@Kajari; Rabindra Sangeet|Rabindrasangeet|Tagore songs@Rabindra Sangeet; Bhatiyali@Bhatiali;
      Pandavani@Pandavani; Harikatha|Hari Katha@Harikatha; Villu Pattu|Villupattu@Villupattu; Gaana|Gana@Gaana; Sugama Sangeetha|Sugama Sangeeta|Light music@Sugama Sangeetha;
      Bhavageete|Bhavgeet|Bhavageethe@Bhavageete; Haveli Sangeet@Haveli Sangeet; Abhang|Abhanga@Abhanga; Powada|Powade@Powada; Chaiti|Chaita@Chaiti; Sohar@Sohar; Natya Sangeet@Natya Sangeet;
      Kriti|Keerthana@Kriti (music); Varnam@Varnam; Javali@Javali; Ashtapadi|Gita Govinda@Ashtapadi; Dasara Padagalu|Haridasa Sahitya|Dasa Sahitya@Haridasa; Vachana|Vachana Sahitya@Vachana;
      Jugalbandi@Jugalbandi; Bhangra@Bhangra (dance); Sufi music|Sufi@Sufi music; Folk music of India|Folk music|Lok Sangeet@Folk music of India; Film music|Bollywood music|Filmi@Music of Bollywood;
      Mappila Pattu|Mappilappattu@Mappila songs; Yakshagana Music|Yakshagana@Yakshagana; Sopana Sangeetham|Sopanam@Sopana Sangeetham; Thevaram@Tevaram; Indipop|Indi-pop|Indian pop@Indian pop; Rap India|Indian hip hop@Indian hip hop;
      Alap|Alaap@Alap; Dhamar|Dhamaar@Dhamar (music); Chaturang@Chaturang; Ragamalika|Ragamalika@Ragamalika; Bandish|Bandish@Bandish (music)
    `,
    missingTier: 'honours',
    legendary: ['Pandavani', 'Bhatiyali'],
    facts: {
      Pandavani: 'A Chhattisgarh folk art that tells the Mahabharata story in song and acting, with the storyteller holding a tambura.',
      Bhatiyali: 'A folk song of Bengal and Assam, sung by boatmen drifting downstream on the river.',
    },
  },
  {
    id: 'music-classical-form',
    category: 'music',
    prompt: 'Name a type of Western classical composition',
    qualifier: 'Forms and genres of classical music, such as the symphony or the fugue',
    answers: `
      Symphony@Symphony; Concerto@Concerto; Sonata@Sonata; Fugue@Fugue; Opera@Opera; Overture@Overture; Suite@Suite (music); Étude|Etude|Study@Étude; Nocturne@Nocturne; Waltz@Waltz;
      Minuet|Menuet@Minuet; Mass@Mass (music); Requiem@Requiem; Oratorio@Oratorio; Cantata@Cantata; Prelude@Prelude (music); Rondo@Rondo; Scherzo@Scherzo; Serenade@Serenade;
      Rhapsody@Rhapsody (music); Toccata@Toccata; Fantasia|Fantasy@Fantasia (music); Aria@Aria; Lied|Art song@Lied; Madrigal@Madrigal; Motet@Motet; Chorale@Chorale; Canon@Canon (music);
      Concerto grosso@Concerto grosso; Symphonic poem|Tone poem@Symphonic poem; Theme and variations|Variations@Variation (music); Polonaise@Polonaise; Mazurka@Mazurka; Barcarolle@Barcarolle;
      Ballade@Ballade (classical music); Impromptu@Impromptu; Bagatelle@Bagatelle (music); Divertimento@Divertimento; Partita@Partita; Passacaglia@Passacaglia; Chaconne@Chaconne; Gigue|Jig@Gigue;
      Sarabande@Sarabande; Allemande@Allemande; Courante@Courante; Bourrée|Bouree@Bourrée; Gavotte@Gavotte; March@March (music); Elegy@Elegy; Intermezzo@Intermezzo; Capriccio@Capriccio (music);
      Humoresque@Humoresque; Lullaby|Berceuse@Lullaby; Hymn@Hymn; Anthem@Anthem; Carol@Christmas carol; String quartet@String quartet; Piano trio@Piano trio; Recitative@Recitative;
      Sinfonia@Sinfonia; Sinfonietta@Sinfonietta (symphony); Zarzuela@Zarzuela; Operetta@Operetta; Singspiel@Singspiel; Passion@Passion (music); Magnificat@Magnificat; Te Deum@Te Deum;
      Stabat Mater@Stabat Mater; Pastorale@Pastorale; Siciliana@Siciliana; Tarantella@Tarantella; Bolero@Bolero; Ostinato@Ostinato; Cadenza@Cadenza;
      Ground bass|Basso ostinato@Ground bass; Ricercar@Ricercar; Invention@Inventions and Sinfonias; Quodlibet@Quodlibet; Galliard@Galliard; Pavane@Pavane; Chanson@Chanson; Frottola@Frottola; Ballet music|Ballet@Ballet
    `,
    legendary: ['Quodlibet', 'Frottola'],
    facts: {
      Quodlibet: 'A piece that combines several well-known tunes at once, as a joke or a display of skill; the word is Latin for "whatever you please".',
      Frottola: 'A light Italian song form of the late 1400s and early 1500s, a forerunner of the madrigal.',
    },
  },
  {
    id: 'music-scale-mode',
    category: 'music',
    prompt: 'Name a musical scale or mode',
    qualifier: 'Scales and modes from Western and world music theory',
    answers: `
      Major scale|Major|Ionian mode|Ionian@Major scale; Minor scale|Natural minor|Natural minor scale|Aeolian mode|Aeolian|Minor@Minor scale; Harmonic minor scale|Harmonic minor@Harmonic minor scale;
      Melodic minor scale|Melodic minor@Melodic minor scale; Pentatonic scale|Pentatonic|Major pentatonic scale|Major pentatonic|Minor pentatonic scale|Minor pentatonic@Pentatonic scale; 
      Blues scale|Blues|Major blues scale|Major blues@Blues scale; Chromatic scale|Chromatic@Chromatic scale; Whole-tone scale|Whole tone scale|Whole tone@Whole-tone scale; Diatonic scale|Diatonic@Diatonic scale;
      Dorian mode|Dorian@Dorian mode; Phrygian mode|Phrygian@Phrygian mode; Lydian mode|Lydian@Lydian mode; Mixolydian mode|Mixolydian@Mixolydian mode; Locrian mode|Locrian@Locrian mode;
      Octatonic scale|Diminished scale|Octatonic@Octatonic scale; Bebop scale|Bebop@Bebop scale; Hungarian minor scale|Hungarian minor|Gypsy minor|Gypsy scale|Hungarian Gypsy scale@Hungarian minor scale;
      Double harmonic scale|Double harmonic|Byzantine scale|Arabic scale@Double harmonic scale; Phrygian dominant scale|Phrygian dominant@Phrygian dominant scale; Hirajoshi scale|Hirajoshi@Hirajoshi scale;
      Insen scale|In scale@In scale; Acoustic scale|Overtone scale|Lydian dominant@Acoustic scale; Altered scale|Super Locrian@Altered scale; Enigmatic scale|Enigmatic@Enigmatic scale;
      Neapolitan scale|Neapolitan minor@Neapolitan scale; Prometheus scale|Mystic scale@Prometheus scale; Harmonic major scale|Harmonic major@Harmonic major scale; Persian scale@Persian scale;
      Maqam|Arabic maqam@Arabic maqam; Tritone scale@Tritone scale;
      Pelog@Pelog; Slendro@Slendro; Yo scale@Yo scale`,
    legendary: ['Pelog', 'Slendro'],
    facts: {
      Pelog: 'A seven-note scale used in Javanese and Balinese gamelan, tuned differently on every set of instruments.',
      Slendro: 'The other main gamelan scale, with five roughly equal steps, so it does not match any piano key pattern.',
    },
  },
  {
    id: 'music-ensemble',
    category: 'music',
    prompt: 'Name a type of musical group or ensemble',
    qualifier: 'Kinds of groups that play or sing together, by their usual name',
    answers: `
      Orchestra|Symphony orchestra@Orchestra; Chamber orchestra@Chamber orchestra; Choir|Chorus|Chorale@Choir; String quartet@String quartet; Quartet@Quartet; Quintet@Quintet; Trio@Trio (music);
      Duo|Duet@Duet; Septet@Septet; Octet@Octet (music); Nonet@Nonet (music); Sextet@Sextet; Band@Band (rock and pop); Big band@Big band; Jazz band|Jazz combo|Combo@Jazz band; Marching band@Marching band;
      Brass band@Brass band; Concert band|Wind ensemble|Symphonic band@Concert band; Rock band@Rock band; Boy band@Boy band; Girl group@Girl group; Barbershop quartet|Barbershop@Barbershop quartet;
      A cappella group|A cappella|Acapella@A cappella; Gamelan@Gamelan; Pipe band@Pipe band; Military band@Military band; Steel band|Steelpan band@Steelpan; Mariachi@Mariachi;
      Jug band@Jug band; Glee club@Glee club; Gospel choir@Gospel music; Piano trio@Piano trio; Piano quartet@Piano quartet; Piano quintet@Piano quintet; String trio@String trio; String quintet@String quintet;
      Wind quintet|Woodwind quintet@Wind quintet; Brass quintet@Brass quintet; Ensemble@Musical ensemble; Consort|Viol consort@Consort of instruments;
      Pop group|Vocal group@Vocal group; Qawwali party@Qawwali; Naadaswaram ensemble|Periya Melam@Nadaswaram;
      Panchavadyam@Panchavadyam; Chenda melam|Chenda Melam|Melam@Chenda melam; String orchestra|Strings@String orchestra; Salon orchestra@Salon orchestra;
      Fanfare@Fanfare; Rhythm section@Rhythm section; Supergroup@Supergroup (music); Tribute band@Tribute band; Cover band@Cover band; Dixieland band|Dixieland@Dixieland; Klezmer band|Klezmer@Klezmer; Skiffle group|Skiffle@Skiffle
    `,
    legendary: ['Panchavadyam', 'Naadaswaram ensemble'],
    facts: {
      Panchavadyam: 'A Kerala temple ensemble of five instruments, with the timila, maddalam, ilathalam, idakka and kombu.',
      'Naadaswaram ensemble': 'A Tamil Nadu temple ensemble led by the naadaswaram and the thavil, played at weddings and festivals.',
    },
  },
  {
    id: 'music-ballet',
    category: 'music',
    prompt: 'Name a famous ballet',
    qualifier: 'Full-length or well-known ballets, classical or modern',
    answers: `
      Swan Lake@Swan Lake; The Nutcracker|Nutcracker@The Nutcracker; The Sleeping Beauty|Sleeping Beauty@The Sleeping Beauty (ballet); Giselle@Giselle; Coppélia|Coppelia@Coppélia;
      La Bayadère|La Bayadere@La Bayadère; Romeo and Juliet|Romeo & Juliet@Romeo and Juliet (Prokofiev); Don Quixote@Don Quixote (ballet); Cinderella@Cinderella (Prokofiev);
      Spartacus@Spartacus (ballet); The Firebird|Firebird|L'Oiseau de feu@The Firebird; Petrushka|Petrouchka|Petruchka@Petrushka (ballet); The Rite of Spring|Rite of Spring|Le Sacre du printemps@The Rite of Spring;
      La Sylphide@La Sylphide; Le Corsaire|The Corsair@Le Corsaire; Raymonda@Raymonda; Manon@Manon (ballet); Onegin@Onegin (ballet); Sylvia@Sylvia (ballet); Paquita@Paquita;
      Les Sylphides|Chopiniana@Les Sylphides; La fille mal gardée|La Fille mal gardée|La Fille Mal Gardee@La fille mal gardée; Daphnis and Chloé|Daphnis et Chloé@Daphnis et Chloé;
      Appalachian Spring@Appalachian Spring; Fancy Free@Fancy Free (ballet); Rodeo@Rodeo (ballet); Apollo@Apollo (ballet); Jewels@Jewels (ballet); Agon@Agon (ballet); The Four Temperaments|Four Temperaments@The Four Temperaments;
      Mayerling@Mayerling (ballet); Scheherazade@Scheherazade (Rimsky-Korsakov); L'après-midi d'un faune|Afternoon of a Faun|Prelude to the Afternoon of a Faun@Afternoon of a Faun (Nijinsky);
      Gayane|Gayaneh@Gayane (ballet); The Little Humpbacked Horse|Little Humpbacked Horse@The Little Humpbacked Horse (ballet); Pulcinella@Pulcinella; Ondine@Ondine (ballet);
      La Esmeralda|Esmeralda@La Esmeralda (ballet); Alice's Adventures in Wonderland@Alice's Adventures in Wonderland (ballet); Billy the Kid@Billy the Kid (ballet);
      Les Noces@Les noces; Parade@Parade (ballet); The Dying Swan|Dying Swan@The Dying Swan; Le Spectre de la rose@Le Spectre de la rose; Les Biches@Les biches;
      Harlequinade@Harlequinade (ballet); La Source@La source (Saint-Léon); Le Pavillon d'Armide@Le Pavillon d'Armide; The Seasons|Les Saisons@The Seasons (Glazunov);
      A Midsummer Night's Dream@A Midsummer Night's Dream (ballet); Lady of the Camellias|La Dame aux camélias@The Lady of the Camellias (ballet);
      Don Juan@Don Juan (ballet); The Red Poppy|Red Poppy@The Red Poppy; Flames of Paris|The Flames of Paris@Flames of Paris; The Fountain of Bakhchisarai|Bakhchisarai Fountain@The Fountain of Bakhchisarai (ballet);
      Stone Flower|The Stone Flower@The Tale of the Stone Flower (Prokofiev)`,
    legendary: ['The Dying Swan', 'The Red Poppy'],
    facts: {
      'The Dying Swan': 'A solo of about four minutes made for Anna Pavlova in 1905, danced to music by Saint-Saëns.',
      'The Red Poppy': 'A 1927 Soviet ballet about a Chinese dancer and a Soviet ship captain, the first Soviet ballet on a modern theme.',
    },
  },

  // ================================================================ TECH
  {
    id: 'tech-programming-language',
    category: 'tech',
    prompt: 'Name a programming language',
    qualifier: 'Programming, scripting and query languages (SQL, HTML and CSS count)',
    strip: ['language', 'programming'],
    answers: `
      Python@Python (programming language); Java@Java (programming language); JavaScript|JS|Javascript@JavaScript; C@C (programming language); C++|CPP|C plus plus@C++; C#|C sharp|CSharp@C Sharp (programming language);
      Go|Golang@Go (programming language); Rust@Rust (programming language); Swift@Swift (programming language); Kotlin@Kotlin (programming language); PHP@PHP; Ruby@Ruby (programming language);
      Perl@Perl; R@R (programming language); MATLAB|Matlab@MATLAB; Scratch@Scratch (programming language); TypeScript|TS@TypeScript; Dart@Dart (programming language); Scala@Scala (programming language);
      Haskell@Haskell; Lua@Lua; Julia@Julia (programming language); COBOL|Cobol@COBOL; Fortran|FORTRAN@Fortran; BASIC|Basic@BASIC; Pascal@Pascal (programming language);
      Assembly language|Assembly|Assembler|ASM@Assembly language; Lisp|LISP@Lisp (programming language); Prolog@Prolog; Ada@Ada (programming language); Objective-C|Objective C@Objective-C;
      Visual Basic|VB|VB.NET|Visual Basic .NET@Visual Basic (.NET); SQL@SQL; HTML@HTML; CSS@CSS; Bash|Shell|Shell script@Bash (Unix shell); PowerShell|Powershell@PowerShell;
      Erlang@Erlang (programming language); Elixir@Elixir (programming language); Clojure@Clojure; F#|F sharp@F Sharp (programming language); OCaml@OCaml; Groovy|Apache Groovy@Apache Groovy;
      Delphi|Object Pascal@Delphi (software); Smalltalk@Smalltalk; Logo@Logo (programming language); ALGOL|Algol@ALGOL; APL@APL (programming language); Zig@Zig (programming language);
      Nim@Nim (programming language); Crystal@Crystal (programming language); Solidity@Solidity; Racket@Racket (programming language); Scheme@Scheme (programming language);
      Verilog@Verilog; VHDL@VHDL; Hack@Hack (programming language); D|D language|Dlang@D (programming language); AWK|Awk@AWK; Tcl|TCL@Tcl (programming language); Eiffel@Eiffel (programming language);
      Modula-2|Modula 2@Modula-2; Simula@Simula; PL/I|PL1@PL/I; Forth@Forth (programming language); Raku@Raku (programming language); Mojo@Mojo (programming language); Vala@Vala (programming language);
      Haxe@Haxe; ActionScript@ActionScript; CoffeeScript@CoffeeScript; Processing@Processing (programming language); Wolfram Language|Wolfram|Mathematica@Wolfram Language; LabVIEW@LabVIEW;
      WebAssembly|Wasm@WebAssembly; XML@XML; Markdown@Markdown; Blockly@Blockly;
      Dylan@Dylan (programming language); Rexx|REXX@Rexx; Ceylon@Ceylon (programming language); Idris@Idris (programming language);
      Cython@Cython; Pike@Pike (programming language); Squirrel@Squirrel (programming language); GDScript@Godot (game engine); ABAP@ABAP; Apex@Apex (programming language)
    `,
    legendary: ['Racket', 'Wolfram Language'],
    facts: {
      Racket: 'A descendant of Scheme that is widely used for teaching how programming languages work.',
      'Wolfram Language': 'The language behind Mathematica, with thousands of built-in functions.',
    },
  },
  {
    id: 'tech-network-protocol',
    category: 'tech',
    prompt: 'Name an internet or network protocol',
    qualifier: 'Network, internet, email, wireless and web protocols and standards, by their usual short name',
    answers: `
      HTTP@HTTP; HTTPS@HTTPS; FTP|File Transfer Protocol@File Transfer Protocol; SFTP@SSH File Transfer Protocol; SMTP@Simple Mail Transfer Protocol; POP3|POP@Post Office Protocol;
      IMAP@Internet Message Access Protocol; TCP@Transmission Control Protocol; UDP@User Datagram Protocol; IP|Internet Protocol@Internet Protocol; IPv4@IPv4; IPv6@IPv6;
      DNS@Domain Name System; DHCP@Dynamic Host Configuration Protocol; SSH|Secure Shell@Secure Shell; Telnet@Telnet; TLS|SSL|Transport Layer Security@Transport Layer Security;
      ARP@Address Resolution Protocol; ICMP@Internet Control Message Protocol; NTP@Network Time Protocol; SNMP@Simple Network Management Protocol; BGP@Border Gateway Protocol;
      OSPF@Open Shortest Path First; RIP@Routing Information Protocol; Ethernet@Ethernet; Wi-Fi|WiFi|Wifi|IEEE 802.11@Wi-Fi; Bluetooth@Bluetooth; NFC|Near Field Communication@Near-field communication;
      LDAP@Lightweight Directory Access Protocol; MQTT@MQTT; WebSocket|WebSockets@WebSocket; RTP@Real-time Transport Protocol; VoIP|Voice over IP@Voice over IP; SIP@Session Initiation Protocol;
      QUIC@QUIC; HTTP/2|HTTP2@HTTP/2; HTTP/3|HTTP3@HTTP/3; WebRTC@WebRTC; XMPP|Jabber@XMPP; IRC|Internet Relay Chat@Internet Relay Chat; Gopher@Gopher (protocol);
      RDP|Remote Desktop Protocol@Remote Desktop Protocol; VNC@Virtual Network Computing; SMB@Server Message Block; NFS@Network File System; TFTP@Trivial File Transfer Protocol;
      IPsec|IP Security@IPsec; PPP|Point-to-Point Protocol@Point-to-Point Protocol; RTSP@Real-Time Streaming Protocol; CoAP@Constrained Application Protocol; Zigbee|ZigBee@Zigbee;
      RTMP@Real-Time Messaging Protocol; HLS@HTTP Live Streaming; Kerberos@Kerberos (protocol); OAuth@OAuth; RADIUS@RADIUS; Z-Wave|Zwave@Z-Wave; LoRa|LoRaWAN@LoRa; PPPoE@Point-to-Point Protocol over Ethernet; L2TP@Layer 2 Tunneling Protocol; PPTP@Point-to-Point Tunneling Protocol; OpenVPN@OpenVPN; WireGuard@WireGuard;
      LTE|4G@LTE (telecommunication); 5G@5G; GSM@GSM; Wi-Fi Direct|WiFi Direct@Wi-Fi Direct; AirDrop@AirDrop; BitTorrent|Torrent@BitTorrent; NNTP@Network News Transfer Protocol;
      SCTP@Stream Control Transmission Protocol; MPLS@Multiprotocol Label Switching; STP|Spanning Tree Protocol@Spanning Tree Protocol; DKIM@DomainKeys Identified Mail; WebDAV@WebDAV; CalDAV@CalDAV; gRPC@GRPC`,
    legendary: ['Gopher', 'Kerberos'],
    facts: {
      Gopher: 'A 1991 menu-based way of browsing the internet that was popular until the web took over.',
      Kerberos: 'Named after the three-headed dog of Greek myth; it proves who you are on a network without sending your password.',
    },
  },
  {
    id: 'tech-iphone-model',
    category: 'tech',
    prompt: 'Name an iPhone model',
    qualifier: 'Any iPhone released from 2007 to 2025, Pro and Plus versions count with the base model',
    answers: `
      iPhone|iPhone 2G|Original iPhone|iPhone 1|iPhone 1st generation@iPhone (1st generation); iPhone 3G@iPhone 3G; iPhone 3GS@iPhone 3GS; iPhone 4@iPhone 4; iPhone 4S@iPhone 4S;
      iPhone 5@iPhone 5; iPhone 5C|iPhone 5c@iPhone 5C; iPhone 5S|iPhone 5s@iPhone 5S; iPhone 6|iPhone 6 Plus@iPhone 6 and 6 Plus; iPhone 6S|iPhone 6s|iPhone 6S Plus|iPhone 6s Plus@iPhone 6S and 6S Plus;
      iPhone SE|iPhone SE 1|iPhone SE 1st generation@iPhone SE (1st generation); iPhone 7|iPhone 7 Plus@iPhone 7 and 7 Plus; iPhone 8|iPhone 8 Plus@IPhone 8; iPhone X@iPhone X;
      iPhone XR@iPhone XR; iPhone XS|iPhone XS Max@iPhone XS; iPhone 11@iPhone 11; iPhone 11 Pro|iPhone 11 Pro Max@iPhone 11 Pro; iPhone SE 2|iPhone SE 2nd generation|iPhone SE (2020)@iPhone SE (2nd generation);
      iPhone 12|iPhone 12 mini|iPhone 12 Mini@iPhone 12; iPhone 12 Pro|iPhone 12 Pro Max@iPhone 12 Pro; iPhone 13|iPhone 13 mini|iPhone 13 Mini@iPhone 13; iPhone 13 Pro|iPhone 13 Pro Max@iPhone 13 Pro;
      iPhone SE 3|iPhone SE 3rd generation|iPhone SE (2022)@iPhone SE (3rd generation); iPhone 14|iPhone 14 Plus@iPhone 14; iPhone 14 Pro|iPhone 14 Pro Max@iPhone 14 Pro;
      iPhone 15|iPhone 15 Plus@iPhone 15; iPhone 15 Pro|iPhone 15 Pro Max@iPhone 15 Pro; iPhone 16|iPhone 16 Plus@iPhone 16; iPhone 16 Pro|iPhone 16 Pro Max@iPhone 16 Pro;
      iPhone 16e|iPhone 16E@iPhone 16e; iPhone 17@iPhone 17; iPhone 17 Pro|iPhone 17 Pro Max@iPhone 17 Pro; iPhone Air@iPhone Air`,
    legendary: ['iPhone 5C', 'iPhone Air'],
    facts: {
      'iPhone 5C': 'The 2013 "colourful" iPhone with a hard plastic back, essentially an iPhone 5 in a bright shell.',
      'iPhone Air': 'A 2025 phone only about 5.6 mm thick, the thinnest iPhone Apple had made.',
    },
  },
  {
    id: 'tech-data-unit',
    category: 'tech',
    prompt: 'Name a unit of digital data or data speed',
    qualifier: 'Units for storage size and data rates (bit, byte, megabyte, Mbps...), SI or binary',
    groups: {
      textbook: 'Byte; Bit; Kilobyte|KB; Megabyte|MB; Gigabyte|GB; Terabyte|TB; Petabyte|PB; Mbps|Megabits per second',
      honours: `Nibble|Nybble; Kilobit|Kb; Megabit|Mb; Gigabit|Gb; Exabyte|EB; Zettabyte|ZB; Yottabyte|YB; Kbps|Kilobits per second; Gbps|Gigabits per second; bps|Bits per second;
        Bytes per second|B/s; Terabit|Tb; Kibibyte|KiB; Mebibyte|MiB; Gibibyte|GiB; Tebibyte|TiB; Word|Machine word`,
      rare: 'Pebibyte|PiB; Exbibyte|EiB; Zebibyte|ZiB; Yobibyte|YiB; Baud; Tbps|Terabits per second; Ronnabyte|RB; Quettabyte|QB; Petabit|Pb; Exabit; Kilobits; Megabytes per second|MB/s; Gigabytes per second|GB/s; Octet; Block; Sector; Cluster; Page; Frame; Packet',
      deep: 'Quartet; Dibit; Tribit; Hexadecimal digit',
      legendary: 'Crumb',
    },
    facts: { Crumb: 'Two bits, half a nibble: an unofficial but real computing nickname.' },
  },
  {
    id: 'tech-python-keyword',
    category: 'tech',
    prompt: 'Name a Python keyword',
    qualifier: 'Any of the 35 reserved words in Python 3 (True, def, while...)',
    groups: {
      textbook: 'if; else; for; while; def; return; import; class; True; False',
      honours: 'elif; in; and; or; not; None; break; continue; pass; try; except; finally; from; as; with; lambda; global; is; del; raise',
      rare: 'yield; assert; async; await',
      legendary: 'nonlocal',
    },
    closed: 35,
    facts: { nonlocal: 'Lets an inner function change a variable that belongs to the function around it, rather than making a new local one.' },
  },
  {
    id: 'tech-windows-version',
    category: 'tech',
    prompt: 'Name a version of Microsoft Windows',
    strip: ['microsoft', 'windows'],
    qualifier: 'Any release of Windows, desktop or server, from Windows 1.0 to Windows 11',
    answers: `
      Windows 1.0|Windows 1|Windows 1.01@Windows 1.0; Windows 2.0|Windows 2|Windows 2.03@Windows 2.0; Windows 3.0|Windows 3@Windows 3.0; Windows 3.1|Windows 3.11|Windows 3.1x@Windows 3.1x;
      Windows for Workgroups|Windows for Workgroups 3.11@Windows for Workgroups 3.11; Windows 95|Win95|Windows 4.0@Windows 95; Windows 98|Win98|Windows 98 SE@Windows 98;
      Windows Me|Windows ME|Windows Millennium|Windows Millennium Edition@Windows Me; Windows NT|Windows NT 3.1@Windows NT; Windows NT 3.5|Windows NT 3.51@Windows NT 3.5; Windows NT 4.0|NT 4@Windows NT 4.0;
      Windows 2000|Windows NT 5.0|Win2000@Windows 2000; Windows XP|Win XP|XP|Windows Xp@Windows XP; Windows Vista|Vista@Windows Vista; Windows 7|Win7@Windows 7; Windows 8|Win8@Windows 8;
      Windows 8.1@Windows 8.1; Windows 10|Win10@Windows 10; Windows 11|Win11@Windows 11; Windows Server 2003@Windows Server 2003; Windows Server 2008@Windows Server 2008; Windows Server 2012@Windows Server 2012;
      Windows Server 2016@Windows Server 2016; Windows Server 2019@Windows Server 2019; Windows Server 2022@Windows Server 2022; Windows Server@Windows Server; Windows CE@Windows CE;
      Windows Phone|Windows Phone 7|Windows Phone 8@Windows Phone; Windows Mobile@Windows Mobile; Windows RT@Windows RT; Windows 10 Mobile@Windows 10 Mobile; Windows Embedded@Windows Embedded;
      Windows Home Server@Windows Home Server; Windows 10 S|Windows 10 in S mode@Windows 10 S; Windows 11 SE@Windows 11 SE; Windows Fundamentals for Legacy PCs|WinFLP@Windows Fundamentals for Legacy PCs; Windows XP Media Center Edition|Media Center Edition@Windows XP editions`,
    legendary: ['Windows Fundamentals for Legacy PCs', 'Windows for Workgroups'],
    facts: {
      'Windows Fundamentals for Legacy PCs': 'A stripped-down 2006 Windows XP for old computers, meant to give them a second life as thin clients.',
      'Windows for Workgroups': 'The 1992 Windows 3.1 variant that added built-in networking so offices could share files.',
    },
  },
];
