module.exports = [
  {
    id: 'game-nintendo-hardware',
    category: 'gaming',
    prompt: 'Name a Nintendo console or handheld',
    strip: ['nintendo'],
    qualifier: 'Any Nintendo game system or its official revisions, up to the Switch 2 (2025)',
    groups: {
      textbook: 'Nintendo Switch|Switch 1|Nintendo Switch 1|Switch; Wii; Nintendo DS|NDS|DS; Game Boy|GB|Original Game Boy|Gameboy; Nintendo 64|Ultra 64|N64; GameCube|GCN|Game Cube|NGC; NES|Nintendo Entertainment System|Famicom; SNES|Super Nintendo|Super NES|Super Famicom; Nintendo 3DS|3DS; Game Boy Advance|GBA; Wii U|WiiU',
      honours: `Switch Lite|Nintendo Switch Lite; Switch OLED|Nintendo Switch OLED; Switch 2|Nintendo Switch 2; Game Boy Color|GBC; Nintendo DSi|DSi; DS Lite|Nintendo DS Lite;
        Game Boy Advance SP|GBA SP; Game Boy Pocket; Virtual Boy; Game & Watch|Game and Watch; New Nintendo 3DS; Nintendo 2DS|2DS; Wii Mini; Game Boy Micro`,
      rare: `New Nintendo 3DS XL|3DS XL; DSi XL; New Nintendo 2DS XL|Nintendo 2DS XL|2DS XL; Game Boy Light; Pokemon Mini|Pokémon Mini; Nintendo 64DD|64DD; Super Game Boy;
        Family Computer Disk System|Famicom Disk System; Satellaview; NES Classic Edition|Nintendo Classic Mini|NES Classic|NES Mini; Super NES Classic Edition|SNES Classic|SNES Mini;
        Wii Family Edition|Wii Family`,
      deep: 'Famicom Network System; iQue Player|iQue',
      legendary: 'Color TV-Game',
    },
    facts: { 'Color TV-Game': 'Nintendo\'s first home video game consoles, sold in Japan from 1977, years before the Famicom.' },
  },
  {
    id: 'game-console',
    category: 'gaming',
    prompt: 'Name a video game console',
    strip: ['console','sony','microsoft','nintendo','sega'],
    qualifier: 'Home or handheld game consoles from any maker (not PCs or phones)',
    groups: {
      textbook: 'PlayStation|PS One|PSone|PlayStation 1|PlayStation One|PS1|PSX; PlayStation 2|PlayStation Two|PS2; PlayStation 3|PS3; PlayStation 4|PS4; PlayStation 5|PS5; Xbox|Original Xbox|Xbox Original; Xbox 360|X360|Xbox360; Xbox One|Xbox One X|Xbox One S|XB1; Xbox Series X|Xbox Series S|Series X; Nintendo Switch|Switch; Wii; Nintendo DS; Game Boy|Gameboy Color|Game Boy Color|GBC; Nintendo 64|N64; GameCube; NES; SNES; Sega Genesis|Mega Drive|Genesis; Atari 2600|Atari VCS 2600',
      honours: `Sega Saturn|Saturn; Sega Dreamcast|Dreamcast; Sega Master System|Master System; PSP|PlayStation Portable; PlayStation Vita|PS Vita|Vita; Game Boy Advance; Nintendo 3DS|3DS; Wii U; Steam Deck; Sega Game Gear|Game Gear;
        Atari 7800; Atari Jaguar|Jaguar; Atari Lynx|Lynx; 3DO; Neo Geo; TurboGrafx-16|PC Engine|TurboGrafx; Intellivision; ColecoVision; Magnavox Odyssey|Odyssey; Virtual Boy; Ouya;
        PlayStation 5 Pro|PS5 Pro; PlayStation 4 Pro|PS4 Pro; Nintendo Switch 2|Switch 2; PlayStation Classic|PS Classic; Atari VCS; Lenovo Legion Go|Legion Go; PlayStation Portal|PS Portal; Neo Geo CD; Sega SG-1000|SG-1000; Sega Pico|Pico; Sega Nomad|Nomad; Nintendo Switch Lite|Switch Lite; Nintendo Switch OLED|Switch OLED`,
      rare: `Neo Geo Pocket|Neo Geo Pocket Color; WonderSwan; N-Gage|Nokia N-Gage; Sega CD|Mega-CD; Sega 32X|32X; Atari 5200; Fairchild Channel F; Amiga CD32|CD32; Philips CD-i|CD-i;
        Analogue Pocket; ROG Ally; Nvidia Shield|Shield Portable; GP32; Gizmondo; Apple Pippin|Pippin; Evercade;
        Amstrad GX4000|GX4000; Bally Astrocade|Astrocade; PC-FX; Pioneer LaserActive|LaserActive; Super Cassette Vision; Tapwave Zodiac|Zodiac; GameStick; FM Towns Marty; Atari XEGS|XEGS; Sega Genesis Mini|Mega Drive Mini; Intellivision Amico|Amico`,
      deep: 'Bandai Playdia|Playdia; Casio Loopy|Loopy; Epoch Cassette Vision|Cassette Vision; Magnavox Odyssey 2|Odyssey 2; Entex Adventure Vision|Adventure Vision; Tiger Game.com|Game.com; RDI Halcyon|Halcyon; Atari Panther|Panther; Zeebo; Mega Duck|Cougar Boy; Watara Supervision|Supervision; Coleco Telstar|Telstar',
      legendary: 'Vectrex; Playdate',
    },
    facts: {
      Vectrex: 'A 1982 home console with its own built-in vector-graphics monitor instead of plugging into a TV.',
      Playdate: 'A tiny yellow black-and-white handheld with a hand crank, released in 2022.',
    },
  },
  {
    id: 'game-mario-character',
    category: 'gaming',
    prompt: 'Name a character from the Mario franchise',
    qualifier: 'Heroes, villains, helpers and enemies from the Mario series and its spin-offs (including Wario and Donkey Kong)',
    groups: {
      textbook: 'Mario|Super Mario|Jumpman|Mario Mario; Luigi|Weegee; Princess Peach|Princess Toadstool|Toadstool|Peach; Bowser|King Koopa|King Bowser; Toad|Mushroom Retainer; Yoshi; Wario; Donkey Kong|DK; Bowser Jr.|Bowser Junior; Koopa Troopa|Koopa Trooper|Koopa Paratroopa Troopa|Koopa',
      honours: `Princess Daisy|Daisy; Waluigi; Rosalina; Toadette; Goomba; Boo; King Boo; Birdo; Shy Guy; Piranha Plant; Bob-omb|Bomb-omb; Lakitu; Diddy Kong; Kamek; Bullet Bill; Chain Chomp; Cappy;
        Pauline; Dry Bones; Hammer Bro|Hammer Brothers; Koopalings|Koopaling; Wiggler; Cheep Cheep; Blooper; Thwomp; Spiny; Buzzy Beetle; Monty Mole; Toadsworth;
        King K. Rool|K. Rool|King K Rool|K Rool; Dixie Kong; Cranky Kong; Funky Kong; Candy Kong; Donkey Kong Jr.|Donkey Kong Junior|DK Jr; Poochy; Gooigi; FLUDD; Shadow Mario; Mallow; Geno; Metal Mario; Koopa Paratroopa|Paratroopa; Banzai Bill; Rex; Chargin' Chuck|Charging Chuck; King Bob-omb|King Bomb-omb; King Whomp; Mips`,
      rare: `Larry Koopa; Morton Koopa Jr.|Morton Koopa; Wendy O. Koopa|Wendy Koopa|Wendy; Iggy Koopa|Iggy; Roy Koopa|Roy; Lemmy Koopa|Lemmy; Ludwig von Koopa|Ludwig; Captain Toad; Luma; Nabbit; Fawful; Petey Piranha;
        Tatanga; Magikoopa; Fire Bro; Boomerang Bro; Pokey; Podoboo; Giga Bowser; Dry Bowser; Baby Mario; Baby Luigi; Baby Peach; Professor E. Gadd|E. Gadd;
        Cackletta; Cataquack; Fuzzy; Boom Boom; Pom Pom; Spike;
        Lanky Kong; Tiny Kong; Chunky Kong; Captain Syrup; Mona; Jimmy T.|Jimmy T; 9-Volt|9 Volt; 18-Volt|18 Volt; Kat and Ana|Kat; Ana; Pianta; Noki; Yellow Toad; Blue Toad; Reznor; Polterpup; Kooper; Bombette; Parakarry; Goombella; Admiral Bobbery|Bobbery; Vivian; Watt; Sushie; Ms. Mowz|Mowz; Lakilester; Flurrie; Starlow; Smithy; Booster; Culex; Prince Florian|Florian; Gooper Blooper; Lubba; Baby Luma|Hungry Luma; Mini Mario; Peachette; Dino Rhino|Dino-Rhino; Topper; Hariet; Spewart; Rango`,
      deep: 'Madame Broode; Lady Bow; Goombario; Clawgrip; Shroob|Shroobs; Princess Shroob|Elder Princess Shroob; Cheep Chomp',
      legendary: 'Mouser; Wart',
    },
    facts: {
      Mouser: 'A bomb-throwing mouse boss from Super Mario Bros. 2.',
      Wart: 'The frog king and final boss of Super Mario Bros. 2, who is defeated by vegetables.',
    },
  },
  {
    id: 'game-sonic-character',
    category: 'gaming',
    prompt: 'Name a character from the Sonic the Hedgehog series',
    qualifier: 'Heroes, rivals and villains from Sonic games, comics or the films',
    groups: {
      textbook: 'Sonic|Super Sonic|Classic Sonic|Modern Sonic|Sonic the Hedgehog; Tails|Miles Prower|Miles "Tails" Prower; Knuckles|Knuckles the Echidna; Dr. Eggman|Ivo Robotnik|Dr Ivo Robotnik|Doctor Ivo Robotnik|Eggman|Dr. Robotnik|Robotnik|Doctor Eggman; Amy Rose|Amy; Shadow|Ultimate Lifeform|Shadow the Hedgehog',
      honours: `Rouge|Rouge the Bat; Cream|Cream the Rabbit; Cheese; Silver|Silver the Hedgehog; Blaze|Blaze the Cat; Metal Sonic|Metal; Big the Cat|Big; Vector|Vector the Crocodile; Espio|Espio the Chameleon; Charmy|Charmy Bee;
        Omega|E-123 Omega; Jet the Hawk|Jet; Wave the Swallow|Wave; Storm the Albatross|Storm; Chaos; Mighty the Armadillo|Mighty; Ray the Flying Squirrel|Ray; Orbot; Cubot; Infinite; Sticks the Badger|Sticks;
        Chao; Omochao; Sonia the Hedgehog|Sonia; Manic the Hedgehog|Manic; Princess Elise|Elise; Antoine D'Coolette|Antoine|Ant; Bunnie Rabbot|Bunnie; Rotor the Walrus|Rotor; NICOLE|Nicole the Holo-Lynx|Nicole; Tom Wachowski|Tom; E-102 Gamma|Gamma; Sage; Rosy the Rascal|Rosy; Shade the Echidna|Shade; Dr. Starline|Starline; Black Doom; Biolizard; Flicky|Flickies`,
      rare: `Tikal; Gerald Robotnik|Professor Gerald; Maria Robotnik|Maria; Fang the Sniper|Fang; Nack the Weasel|Nack; Bean the Dynamite|Bean; Bark the Polar Bear|Bark; Metal Knuckles; Mecha Sonic; Emerl; Chip|Light Gaia; Dark Gaia; Eggman Nega; Marine the Raccoon|Marine;
        Zavok; Zazz; Master Zik|Zik; Zeena; Zomom; Zor; Sally Acorn|Princess Sally; Lyric the Last Ancient|Lyric;
        Queen Aleena|Aleena; Maddie Wachowski|Maddie; Wade Whipple|Wade; Agent Stone|Stone; Decoe and Bocoe|Decoe; Bocoe; Egg Pawn|Egg Pawns; Badnik|Badniks; Eggrobo; Neo Metal Sonic|Neo Metal`,
      deep: 'Scourge the Hedgehog|Scourge; Tails Doll; Vanilla the Rabbit|Vanilla; Chris Thorndyke|Chris; Cosmo the Seedrian|Cosmo; Mephiles the Dark|Mephiles; Iblis; Solaris; Merlina; Perfect Chaos; Uncle Chuck|Chuck Thorndyke',
      legendary: 'Tangle; Whisper',
    },
    facts: {
      Tangle: 'An orange lemur with a prehensile tail from the IDW Sonic comics, who debuted in 2018.',
      Whisper: 'A white wolf with a big gun, Tangle\'s best friend in the IDW Sonic comics.',
    },
  },
  {
    id: 'game-zelda-game',
    category: 'gaming',
    prompt: 'Name a game in The Legend of Zelda series',
    strip: ['legend of zelda','zelda'],
    qualifier: 'Official Zelda games and spin-offs, up to 2025 (without the words "The Legend of Zelda:")',
    groups: {
      textbook: 'Breath of the Wild|Breath of Wild|BotW; Tears of the Kingdom|Tears of Kingdom|Breath of the Wild 2|BotW 2|TotK; Ocarina of Time|Zelda 64|OoT; Majora\'s Mask|Majoras Mask; The Wind Waker|Windwaker|Wind Waker|WW; Twilight Princess|TP; A Link to the Past|Zelda 3|Zelda III|ALttP|Link to the Past; Link\'s Awakening|Links Awakening DX|Links Awakening Switch; Skyward Sword|SS; The Legend of Zelda|Hyrule Fantasy|First Zelda|NES Zelda|Zelda 1|Legend of Zelda',
      honours: `The Minish Cap|Minish Cap; Phantom Hourglass|PH; Spirit Tracks|ST; A Link Between Worlds|Link Between Worlds; Oracle of Ages; Oracle of Seasons; Four Swords Adventures; Four Swords; Tri Force Heroes|Triforce Heroes;
        Echoes of Wisdom; Zelda II: The Adventure of Link|The Adventure of Link|Zelda II|Zelda 2|Adventure of Link; Hyrule Warriors; Age of Calamity|Hyrule Warriors Age of Calamity; Cadence of Hyrule`,
      rare: `Four Swords Anniversary Edition; Wand of Gamelon|The Wand of Gamelon; Faces of Evil|Link: The Faces of Evil; Zelda's Adventure; Hyrule Warriors Legends; Hyrule Warriors Definitive Edition;
        Ocarina of Time 3D; Majora's Mask 3D; The Wind Waker HD; Twilight Princess HD; Skyward Sword HD; Age of Imprisonment|Hyrule Warriors Age of Imprisonment; BS Zelda|BS The Legend of Zelda; Game & Watch Zelda|Game and Watch Zelda;
        Master Quest|Ocarina of Time Master Quest`,
      deep: `Freshly-Picked Tingle's Rosy Rupeeland|Rosy Rupeeland|Tingle's Rosy Rupeeland;
        Ancient Stone Tablets|BS Zelda Ancient Stone Tablets`,
      legendary: `Link's Crossbow Training|Crossbow Training; Tingle's Balloon Fight|Balloon Fight DS`,
    },
    facts: {
      'Link\'s Crossbow Training': 'A 2007 Wii shooting game bundled with the Wii Zapper, set in Hyrule.',
      'Tingle\'s Balloon Fight': 'A 2007 Japan-only Nintendo DS download game where Tingle pops balloons.',
    },
  },
  {
    id: 'game-pokemon-type',
    category: 'gaming',
    prompt: 'Name a Pokémon type',
    strip: ['type'],
    qualifier: 'The 18 elemental types (not Stellar, which is only a Tera type)',
    closed: 18,
    groups: {
      textbook: 'Fire; Water; Grass; Electric|Electricity; Normal; Psychic|Psy; Ghost; Dragon',
      honours: 'Fighting|Fight|Fighter; Flying; Poison; Ground; Rock; Bug',
      rare: 'Ice; Steel; Dark',
      legendary: 'Fairy',
    },
    facts: { Fairy: 'The newest type, added in 2013 (Generation VI) mainly to weaken Dragon-type Pokémon.' },
  },
  {
    id: 'game-pokemon-starter',
    category: 'gaming',
    prompt: 'Name a Pokémon starter',
    strip: ['pokemon','pokémon','starter'],
    qualifier: 'The first-stage Grass, Fire or Water starters from the main games (Generations I to IX), plus Pikachu and Eevee',
    groups: {
      textbook: 'Bulbasaur; Charmander|Charmandar; Squirtle; Pikachu; Eevee',
      honours: 'Chikorita; Cyndaquil|Cindaquil|Cyndequil; Totodile; Treecko|Treeko|Trecko; Torchic|Torchick; Mudkip; Turtwig; Chimchar; Piplup|Pipplup; Snivy; Tepig; Oshawott|Oshawot|Oshawatt',
      rare: 'Chespin; Fennekin; Froakie|Froaki; Rowlet|Rowlett; Litten; Popplio|Poplio; Grookey|Grookie; Scorbunny|Scorbunni; Sprigatito|Sprigattito; Fuecoco|Fuecoko; Quaxly',
      legendary: 'Sobble|Soble',
    },
    facts: { Sobble: 'A timid water lizard that turns invisible and cries when it gets nervous.' },
  },
  {
    id: 'game-among-us-colour',
    category: 'gaming',
    prompt: 'Name an Among Us crewmate colour',
    strip: ['colour','color','crewmate'],
    qualifier: 'The 18 standard colours in the colour picker',
    closed: 18,
    groups: {
      textbook: 'Red; Blue; Green; Pink; Orange; Yellow; Black; White; Purple; Brown; Cyan|Light blue|Aqua; Lime|Light green',
      honours: 'Maroon|Burgundy|Dark red; Rose|Light pink; Gray|Silver|Grey; Tan; Coral',
      legendary: 'Banana',
    },
    facts: { Banana: 'A pale yellow crewmate colour, one of the six added after launch.' },
  },
  {
    id: 'game-minecraft-biome',
    category: 'gaming',
    prompt: 'Name a Minecraft biome',
    strip: ['biome'],
    qualifier: 'Overworld, Nether or End biomes in Java or Bedrock up to 1.21.6 (June 2025)',
    groups: {
      textbook: 'Plains|Plain; Forest; Desert; Jungle|Jungle Biome; Ocean; Swamp; Taiga; Savanna; Badlands|Mesa; Snowy Plains|Snowy Tundra|Snow Plains|Ice Plains|Tundra; Mountains|Mountain',
      honours: `Mushroom Fields|Mushroom Island; Dark Forest|Roofed Forest; Birch Forest; Cherry Grove; Mangrove Swamp; Lush Caves; Dripstone Caves; Deep Dark; Beach; River; Deep Ocean; Frozen Ocean; Warm Ocean; Lukewarm Ocean;
        Cold Ocean; Nether Wastes|Nether Wasteland|Nether; Soul Sand Valley; Crimson Forest; Warped Forest; Basalt Deltas; The End|End Biome|End; Windswept Hills|Extreme Hills; Meadow; Grove; Snowy Slopes; Jagged Peaks; Frozen Peaks; Stony Peaks`,
      rare: `Sunflower Plains; Flower Forest; Old Growth Pine Taiga|Giant Tree Taiga; Old Growth Spruce Taiga|Giant Spruce Taiga; Snowy Taiga|Cold Taiga; Snowy Beach|Cold Beach; Stony Shore|Stone Beach; Windswept Savanna; Windswept Forest;
        Windswept Gravelly Hills; Bamboo Jungle; Sparse Jungle; Eroded Badlands; Wooded Badlands; Ice Spikes; Frozen River; Savanna Plateau; Small End Islands; End Highlands; End Midlands; End Barrens; Old Growth Birch Forest|Tall Birch Forest; The Void|Void`,
      deep: 'Deep Lukewarm Ocean; Deep Cold Ocean; Deep Frozen Ocean; Modified Jungle; Shattered Savanna; Jungle Edge; Desert Hills|Desert Lakes; Jungle Hills; Taiga Hills; Swamp Hills; Forest Hills; Birch Forest Hills; Mountain Edge; Ice Mountains; Mushroom Island Shore|Mushroom Fields Shore; Bamboo Jungle Hills; Dark Forest Hills; Bryce|Mesa Bryce; Badlands Plateau; Wooded Mountains|Wooded Hills; Gravelly Mountains; Snowy Mountains',
      legendary: 'Pale Garden',
    },
    facts: { 'Pale Garden': 'A creepy grey forest added in 1.21.2 that holds the Creaking and the Pale Oak tree.' },
  },
  {
    id: 'game-minecraft-block',
    category: 'gaming',
    prompt: 'Name a Minecraft block or item',
    strip: ['block','item'],
    qualifier: 'Blocks and items that exist in Java or Bedrock Edition up to 1.21.6 (June 2025)',
    groups: {
      textbook: 'Dirt; Stone; Cobblestone; Diamond; Iron ingot|Iron; Gold ingot|Gold; Coal; Wood|Wooden planks|Planks|Oak planks; Sand; Gravel; Crafting table; Furnace; Chest; Torch; TNT; Pickaxe|Iron pickaxe|Stone pickaxe|Wooden pickaxe|Golden pickaxe|Netherite pickaxe|Pick|Diamond pickaxe; Sword|Iron sword|Stone sword|Wooden sword|Golden sword|Netherite sword|Diamond sword; Bed; Obsidian',
      honours: `Redstone; Emerald; Lapis lazuli|Lapis; Netherite ingot|Netherite; Bookshelf; Anvil; Enchanting table; Brewing stand; Ender pearl; Eye of Ender|Ender eye; Elytra; Totem of Undying|Totem; Trident; Bow; Arrow; Shield;
        Golden apple; Enchanted golden apple|Notch apple; Bucket; Water bucket; Lava bucket; Flint and steel; Glass|Glass panes; Wool; Cactus; Pumpkin; Melon; Hay bale|Hay block; Slime block; Piston; Sticky piston; Hopper; Dispenser; Dropper; Observer; Comparator; Repeater;
        Lever; Button; Pressure plate; Rail|Minecart; Ladder; Door|Wooden door|Iron door; Fence|Fence gate; Sign|Hanging sign; Saddle; Name tag; Spyglass; Compass; Clock; Map; Fishing rod; Beacon; Nether star; Dragon egg; Shulker box; Bone meal|Bonemeal; Wheat; Carrot; Potato; Bread; Cake;
        Axe|Diamond axe|Iron axe; Shovel|Diamond shovel|Iron shovel; Hoe|Diamond hoe|Iron hoe; Armor|Armour|Diamond armor|Iron armor|Chestplate|Helmet|Leggings|Boots; Boat|Raft; Apple; Steak|Cooked beef|Cooked porkchop|Porkchop; Raw beef; Egg; Feather; Leather; Paper; Book; Enchanted book; Ink sac; String; Slimeball; Gunpowder; Blaze rod; Blaze powder; Ghast tear; Spider eye; Fermented spider eye; Magma cream; Potion; Splash potion; Lingering potion; Experience bottle|Bottle o' Enchanting|XP bottle; Snowball; Ice; Packed ice; Blue ice; Snow block|Snow; Clay|Clay ball; Brick|Bricks; Stone bricks; Mossy cobblestone; Ender chest; Jukebox; Note block; Music disc|Record; Cauldron; Flower pot; Painting; Item frame; Armor stand; Lead|Leash; Sugar cane|Sugarcane; Sugar; Bamboo; Kelp; Sweet berries; Cocoa beans|Cocoa; Nether wart; Mushroom|Red mushroom|Brown mushroom; Lily pad; Dandelion; Poppy; Sapling; Leaves; Log|Oak log|Wood log; Stick; Quartz|Nether quartz; Raw iron; Raw gold; Raw copper; Iron block; Gold block; Diamond block; Emerald block; Lapis block; Redstone block; Redstone torch; Redstone lamp; Redstone dust|Redstone wire; Daylight sensor; Tripwire hook; Trapdoor; Iron bars; Carpet; Banner; Shears; Flint; Fire charge; Bone; Rotten flesh; Cooked chicken; Raw chicken; Pumpkin pie; Cookie; Mushroom stew; Honey bottle; Milk bucket; Sandstone; Smooth stone; Andesite; Diorite; Granite; Basalt; Blackstone; Nether bricks; Quartz block; Cobweb|Web`,
      rare: `Netherrack; Soul sand; Glowstone; Magma block; Bedrock; End stone; Purpur block; Chorus fruit; Prismarine; Sea lantern; Sponge; Terracotta|Hardened clay; Concrete; Concrete powder; Honey block; Honeycomb; Amethyst shard;
        Tinted glass; Copper ingot|Copper; Lightning rod; Sculk sensor; Sculk shrieker; Sculk catalyst; Calibrated sculk sensor; Deepslate; Tuff; Calcite; Dripstone block; Pointed dripstone; Moss block; Azalea; Glow lichen; Glow berries; Goat horn; Lodestone;
        Respawn anchor; Crying obsidian; Ancient debris; Netherite scrap; Blast furnace; Smoker; Grindstone; Stonecutter; Loom; Cartography table; Fletching table; Smithing table; Lectern; Composter; Barrel; Campfire; Soul campfire; Lantern; Bell; Scaffolding; Target; Crossbow; Firework rocket|Firework;
        Glass pane; Vine|Vines; Red sand; Red sandstone; Polished blackstone; Gilded blackstone; Red nether bricks; Chiseled stone bricks; Cracked stone bricks; Mud; Mud bricks; Packed mud; Mangrove roots; Muddy mangrove roots; Frogspawn; Froglight|Ochre froglight; Sculk; Sculk vein; Bamboo mosaic; Cherry planks; Chiseled bookshelf; Crafter; Tuff bricks; Pale oak; Resin; Creaking heart; Eyeblossom; Dried ghast; Harness; Heart of the sea; Nautilus shell; Conduit; Turtle shell; Phantom membrane; Rabbit's foot|Rabbits foot; Rabbit hide; Spawn egg; Wither rose; Firework star; Carrot on a stick; Warped fungus on a stick; TNT minecart|Chest minecart|Hopper minecart; Rabbit stew; Beetroot soup; Beetroot; Dried kelp; Powder snow bucket; Axolotl bucket; Bucket of tropical fish; Shulker shell; Dragon head; Skull|Wither skeleton skull|Zombie head; Copper block; Raw copper block; Amethyst block; Budding amethyst; Waxed copper; Exposed copper; Weathered copper; Oxidized copper; Copper bulb; Copper door`,
      deep: 'Barrier; Structure block; Jigsaw block; Command block; Light block; Debug stick; Knowledge book; Suspicious stew; Suspicious sand; Trial key; Ominous bottle; Mace; Wind charge; Breeze rod; Heavy core; Vault; Trial spawner; Decorated pot; Brush; Pitcher plant; Torchflower; Sniffer egg; Pottery sherd|Pottery shard; Armor trim|Smithing template; Recovery compass; Echo shard; Disc fragment',
      legendary: 'Reinforced deepslate',
    },
    facts: { 'Reinforced deepslate': 'The tough block of the Ancient City vault; it cannot be mined or obtained in normal survival.' },
  },
  {
    id: 'game-chess-champion',
    category: 'gaming',
    prompt: 'Name a World Chess Champion',
    strip: ['gm','grandmaster','world champion'],
    qualifier: 'The 18 undisputed world champions from Steinitz (1886) to Gukesh (2024)',
    closed: 18,
    answers: `
      Wilhelm Steinitz|Steinitz; Emanuel Lasker|Emmanuel Lasker|Lasker; José Raúl Capablanca|Capa|Raul Capablanca|Jose Raul Capablanca|Capablanca; Alexander Alekhine|Alexandre Alekhine|Alekhine; Max Euwe|Machgielis Euwe|Euwe; Mikhail Botvinnik|Mikhail Botvinik|Botvinnik;
      Vasily Smyslov|Vassily Smyslov|Smislov|Smyslov; Mikhail Tal|Misha Tal|Tal; Tigran Petrosian|Tigran Petrosyan|Petrosyan|Petrosian; Boris Spassky|Spasky|Spassky; Bobby Fischer|Robert James Fischer|Robert Fischer|Fischer@Bobby Fischer; Anatoly Karpov|Anatoli Karpov|Karpov;
      Garry Kasparov|Gary Kasparov|Garri Kasparov|Kasparov; Vladimir Kramnik|Kramnik; Viswanathan Anand|Vishwanathan Anand|Vishwanath Anand|Vishy|Vishy Anand|Anand; Magnus Carlsen|Magnus|Carlsen; Ding Liren|Liren Ding|Ding; Gukesh Dommaraju|Dommaraju Gukesh|D Gukesh|Gukesh D|Gukesh`,
    legendary: ['Max Euwe'],
    facts: { 'Max Euwe': 'A Dutch mathematics teacher who beat Alekhine in 1935 and held the title for two years.' },
  },
  {
    id: 'game-chess-term',
    category: 'gaming',
    prompt: 'Name a chess term',
    strip: ['chess'],
    qualifier: 'Chess pieces, rules, tactics, board words and ranks',
    groups: {
      textbook: 'King; Queen; Rook|castle; Bishop; Knight; Pawn; Checkmate|check mate|mate in one|mate; Check; Stalemate; Castling; En passant|in passing; Board|chessboard',
      honours: `Fork; Pin; Skewer; Gambit; Opening; Middlegame|middle game; Endgame|end game; Promotion|pawn promotion|underpromotion|promote|queening; Resign|resignation; Draw|Draw offer|Agreed draw; Rank; File; Diagonal; Sacrifice|sac; Blunder; Grandmaster|Grand master|GM; Tempo; Blitz|blitz chess; Bullet; Rapid;
        Fianchetto; Zugzwang; Discovered check|discovered attack; Perpetual check; Elo|Elo rating; FIDE; Fool's mate; Scholar's mate; Back rank mate|back-rank mate; Square; Move; Capture|take; Time control|clock; Tournament; Notation;
        Sicilian Defence|Sicilian Defense|Sicilian; Queen's Gambit|Queens Gambit; King's Gambit|Kings Gambit; Ruy Lopez|Spanish Opening; French Defence|French Defense; Caro-Kann Defence|Caro-Kann|Caro Kann; London System; Italian Game; English Opening; Material; Development; Center|Centre; Exchange|Trade; Trap; Variation; Kingside castling|Short castling; Queenside castling|Long castling`,
      rare: `Zwischenzug|intermezzo; Prophylaxis; Battery; Outpost; Passed pawn; Isolated pawn; Doubled pawns; Backward pawn; Pawn structure; Pawn storm; Open file; Half-open file; Weak square; Fortress; Tablebase; Swindle; Desperado; Decoy; Deflection; Overloading;
        Interference; X-ray attack|x-ray; Windmill; Smothered mate; Opposition; Triangulation; Insufficient material; Fifty-move rule; Threefold repetition; Touch-move rule|touch move; Adjournment; Sealed move; Simultaneous exhibition|simul; Candidate master|CM; International master|IM; Woman grandmaster|WGM; Arbiter; Opposite-coloured bishops|opposite colored bishops;
        Time trouble|Zeitnot; Pawn chain; Chess engine|Engine; Stockfish; Rating; FIDE Master|FM; Round robin; Swiss system; Bye; Pawn majority; Space; Control; Mating attack; Scandinavian Defence|Scandinavian Defense; Pirc Defence|Pirc Defense; Najdorf; Dragon Variation; Nimzo-Indian Defence|Nimzo-Indian; King's Indian Defence|Kings Indian Defense|King's Indian; Queen's Indian Defence|Queens Indian; Grunfeld Defence|Grunfeld; Slav Defence|Slav; Vienna Game; Scotch Game; Petroff Defence|Petrov Defense|Petroff; Alekhine's Defence|Alekhines Defense; Sokolsky Opening|Orangutan; Bongcloud`,
      deep: 'Mating net; Corresponding squares; Minority attack; Exchange sacrifice; Greek gift; Zwischenschach; Compensation; Initiative; Bind; Rook lift; Pawn break; Passed pawn majority|majority; Queenside; Kingside; Hanging piece|hanging; Skittles; Flag|flagging; Armageddon; Chess clock',
      legendary: 'Lucena position; Philidor position',
    },
    facts: {
      'Lucena position': 'The most famous rook endgame, where the side with the extra pawn builds a bridge to win.',
      'Philidor position': 'A rook endgame drawing technique named after a 1700s French master.',
    },
  },
  {
    id: 'game-board-game',
    category: 'gaming',
    prompt: 'Name a board game',
    strip: ['board game'],
    qualifier: 'Any board game played with a board, from classic to modern (not video games or card-only games)',
    groups: {
      textbook: 'Chess; Monopoly; Ludo; Snakes and Ladders|Chutes and Ladders|Saanp Seedhi|Sap Seedhi|Paramapadam|Snakes & Ladders; Scrabble; Carrom|Carom|Karom|Carrom Board; Checkers|Draught|Draughts; Jenga; Connect Four|Four in a Row|Connect 4; Battleship|Battleships; Clue|Cluedo; Risk; Pictionary; Catan|Settlers of Catan; Life|The Game of Life',
      honours: `Backgammon; Go|Baduk|Weiqi; Othello|Reversi; Mancala|Kalah|Oware|Congkak; Parcheesi|Parchisi|Pachisi; Sorry!|Sorry; Trouble|Pop-O-Matic; Trivial Pursuit; Taboo; Boggle; Twister; Operation; Mouse Trap|Mousetrap; Candy Land; Chinese checkers|Chinese Chequers|Sternhalma; Ticket to Ride; Carcassonne; Pandemic; Dominion;
        Azul; Codenames; Cranium; Stratego; Diplomacy; Mahjong|Mah-jong|Mahjongg; Shogi; Xiangqi|Chinese chess; Yahtzee; Rummikub; Hotel; Hungry Hungry Hippos; Guess Who|Guess Who?; Tic-tac-toe|Naughts and Crosses|Xs and Os|XOX|noughts and crosses; Dominoes|Dominos; Chaupar|Chausar; Pass the Pigs;
        Business; Vyapar; Sequence; Halma; Scattergories; Balderdash; Bananagrams; Telestrations; Game of the Goose|Goose game|Game of Goose; Don't Break the Ice|Dont Break the Ice; Hi Ho! Cherry-O|Hi Ho Cherry-O|Cherry-O; Careers; Payday; Labyrinth; King of Tokyo; HeroQuest; Talisman; Aggravation; Perfection; Chaturanga; Shatranj`,
      rare: `Wingspan; Terraforming Mars; Gloomhaven; Agricola; 7 Wonders|Seven Wonders; Splendor; Dixit; Scotland Yard; Nine men's morris|Morris; Hex; Hive; Blokus; Quoridor; Santorini; Kingdomino; Root; Everdell; Scythe; Cascadia; Patchwork; Betrayal at House on the Hill;
        Arkham Horror; Forbidden Island; Dungeons & Dragons|D&D|Dungeons and Dragons; Warhammer; Axis & Allies; Battleship Galaxies; Kerplunk|KerPlunk; Buckaroo; Pop-up Pirate|Pop Up Pirate; Downfall; Rush Hour; Mastermind; Abalone; Pente; Gomoku; Tak; Lost Cities; Sagrada;
        Small World; Puerto Rico; Concordia; Power Grid; Brass; Cosmic Encounter; Twilight Imperium; Twilight Struggle; Space Hulk; Cootie; Catan Junior|Catan Jr; Monopoly Junior`,
      deep: 'Senet; Royal Game of Ur|Game of Ur|Ur; Pallanguzhi; Aadu puli attam|Goats and Tigers|Bagh-Chal|Baghchal; Alquerque; Fox and geese; Tablut; Ashta chamma|Chowka bara; Dayakattam|Dayam; Gyan Chauper|Gyan Chaupar|Moksha Patam',
      legendary: 'Hnefatafl|Tafl',
    },
    facts: { Hnefatafl: 'A Viking strategy game where one side defends a king and the other tries to capture him.' },
  },
  {
    id: 'game-card-game',
    category: 'gaming',
    prompt: 'Name a card game',
    qualifier: 'Games played with a deck of playing cards or a dedicated card set (including trading card games)',
    groups: {
      textbook: 'Poker; Rummy|Rummy 500|Indian Rummy|13 Card Rummy|Rami; Bridge; Solitaire|Patience; Uno; Blackjack|Twenty-one|21; Go Fish|Fish; Snap; Old Maid; War|Battle; Teen Patti|Tin Patti|Teen Pati|3 Patti|Three Card Poker; Hearts; Spades',
      honours: `Court Piece|Rang|Rung; Twenty-Nine|29|28; Bluff|Cheat|BS|I Doubt It; Crazy Eights|Crazy 8s; Gin rummy|Gin; Canasta; Cribbage|Crib; Pinochle; Whist; Euchre; Baccarat; Pontoon; Speed; Spit; Spoons;
        President|Scum|Asshole; Mau Mau; Skat; Memory|Concentration|Pairs; Magic: The Gathering|Magic Cards|Magic|Magic the Gathering|MTG; Pokémon Trading Card Game|Pokemon cards|Pokémon TCG|Pokemon TCG; Yu-Gi-Oh!|Yu-Gi-Oh|Yugioh; Top Trumps; Happy Families; Donkey; Hanafuda|Hanafuda cards;
        Mendikot|Mindi Koot|Mendi Kot|Mendicot; Bhabhi; Gadha Ladan; Flush|Flush game; Skip-Bo|Skipbo|Skip Bo; Phase 10; Cards Against Humanity|CAH; Uno Flip; Lorcana|Disney Lorcana; Duel Masters; Hanabi; Love Letter; Munchkin; Coup; Fluxx; Set|SET; Egyptian Ratscrew|Egyptian Rat Screw|ERS; Kalooki|Kaluki|Kalookie; Golf; Scat|Thirty-one|31; Seven-card stud|Seven card stud|Stud; Five-card draw|Draw poker|Five card draw`,
      rare: `Sevens|Fan Tan; Satte Pe Satta|Sat Pe Sat; Oh Hell|Contract Whist; Pitch; Napoleon|Nap; Ombre; Piquet; Bezique; Klondike; Spider solitaire|Spider; FreeCell|Free Cell; Pyramid solitaire|Pyramid; Golf solitaire; Texas Hold'em|Texas Holdem|Hold'em; Omaha;
        Three-card brag|Brag; Faro; Pai gow; Sheepshead; Schafkopf; Durak; Tarot|French tarot; Belote; Briscola; Scopa; Tressette; Cassino|Casino; Slapjack; Beggar My Neighbour|Beggar-my-neighbour; Rook; Dominion|Dominion card game; Exploding Kittens; Dobble|Spot It; Sushi Go!|Sushi Go;
        The Mind; Werewolf|Mafia; Bohnanza; Nertz|Pounce; Cardfight!! Vanguard|Vanguard; One Piece Card Game; Hand and Foot; Dutch Blitz; Razz; Uno Attack|Uno Attack!; Uno Show 'em No Mercy|Uno No Mercy`,
      deep: 'Mus; Tichu; Dashavatara Ganjifa; Zheng Shangyou|Shangyou; Doudizhu|Dou Dizhu|Fight the Landlord; Tarneeb; Jass; Ulti; Preferans|Preference; Cuarenta; Truco; Tien Len; Big Two|Deuces; Chinese Poker',
      legendary: 'Ganjifa',
    },
    facts: { Ganjifa: 'Traditional circular hand-painted playing cards from India and Persia, once used by Mughal courts.' },
  },
  {
    id: 'game-brawler',
    category: 'gaming',
    prompt: 'Name a Brawl Stars brawler',
    strip: ['brawler'],
    qualifier: 'Playable brawlers in Brawl Stars up to 2025 (the brawler\'s own name)',
    groups: {
      textbook: 'Shelly; Colt; Nita; Bull; Spike; Crow; Leon; El Primo|Elprimo|Primo; Mortis|Mortes; Poco; Jessie; Brock; Dynamike|Dyna Mike|Dynamite|Dyna',
      honours: `Bo; Barley; Rico; Darryl; Penny; Carl; Piper; Pam; Frank; Tara; Gene; Max; Sprout; Byron; Squeak|Squek; Rosa; Jacky; Bibi; 8-Bit|Eight Bit|8bit|8 Bit; Emz; Edgar; Stu; Surge; Colette; Amber; Lou; Gus; Bea; Nani; Belle; Griff; Grom; Bonnie; Gale;
        Ash; Lola; Sam; Mandy; Maisie; Hank; Pearl; Chester; Buster; Otis; Janet; Eve; Fang; Meg; Buzz; Sandy; R-T|RT; Willow; Doug; Mico; Charlie; Chuck; Melodie; Lily; Clancy; Moe; Kenji; Juju; Ollie; Lumi; Finx; Jae-yong|Jae Yong; Draco; Cordelius; Mr. P|Mister P|Mr P; Angelo; Berry; Shade; Larry & Lawrie|Larry and Lawrie|Larry|Lawrie; Ruffs|Colonel Ruffs`,
      rare: 'Kaze; Alli; Mina; Najia; Glowbert',
      legendary: 'Gray; Kit',
    },
    facts: {
      Gray: 'A mythic brawler who can use a portal to pull friends and foes together.',
      Kit: 'A cat brawler who hops onto teammates and can hug enemies off the field.',
    },
  },
  {
    id: 'music-instrument',
    category: 'music',
    prompt: 'Name a musical instrument',
    qualifier: 'Any instrument played by hand, mouth or bow, from any country (not software or the human voice)',
    groups: {
      textbook: 'Piano|Grand piano|Upright piano; Guitar|Acoustic guitar|Classical guitar|Spanish guitar; Violin|Violins; Drums|drum kit|drum set; Flute; Trumpet; Saxophone|Alto saxophone|Tenor saxophone|Soprano saxophone|Baritone saxophone|sax; Keyboard; Harmonium|Reed organ; Tabla; Sitar; Clarinet; Cello; Harp; Xylophone; Ukulele|Uke|Ukelele; Recorder; Harmonica|mouth organ; Bass guitar|Electric bass|bass',
      honours: `Trombone; Tuba; French horn|horn; Oboe; Bassoon; Piccolo; Double bass|contrabass|upright bass; Viola; Banjo; Mandolin; Accordion; Bagpipes|bagpipe; Cymbals|cymbal; Triangle; Tambourine; Bongos|bongo; Congas|conga; Maracas; Dholak; Mridangam|mridanga;
        Veena; Santoor; Sarod; Bansuri; Shehnai; Tanpura|tambura; Organ; Synthesizer|synth; Electric guitar; Castanets; Glockenspiel; Marimba; Vibraphone; Timpani|kettle drums; Cornet; Bugle; Didgeridoo; Kazoo; Melodica; Steel drums|steel pan;
        Snare drum|snare; Bass drum|kick drum; Electric piano|Rhodes; Pipe organ; Hammond organ; Baritone horn|Baritone; Bass clarinet; Drum machine; Shankh|Conch|Conch shell|Shankha; Manjira|Taal; Khartal|Kartal; Chimta; Duff|Daf; Jal tarang|Jaltarang; Pungi|Been; Shruti box|Surpeti; Jew's harp|Jaw harp|Jews harp|Morchang; Bell|Bells|Handbells|Hand bell; Chimes|Tubular bells; Whistle; Calliope; Carillon; Musical saw|Singing saw; Washtub bass|Tub bass; Fife; Mellophone; Singing bowl|Tibetan singing bowl; Toy piano; Keytar; Electric violin; Woodblock|Wood block; Claves; Guiro|Güiro`,
      rare: `Dhol; Damru; Ektara; Dotara; Sarangi; Esraj; Dilruba; Nadaswaram; Ghatam; Kanjira; Morsing; Pakhawaj; Rudra veena; Celtic harp; Lute; Oud; Zither; Dulcimer; Hurdy-gurdy|hurdy gurdy; Balalaika; Bouzouki; Erhu; Pipa; Guzheng; Koto; Shamisen; Shakuhachi; Taiko; Gong; Cowbell|cow bell;
        Washboard; Cajón|Cajon; Djembe; Bodhrán|Bodhran; Panpipes|pan flute; Ocarina; Tin whistle|penny whistle; Concertina; Bandoneon; Theremin; Ondes Martenot; Clavichord; Harpsichord; Celesta; Vuvuzela; Alphorn|alpenhorn; Sousaphone; Euphonium; Flugelhorn; English horn|cor anglais; Contrabassoon|double bassoon;
        Mellotron; Moog|Moog synthesizer; Sampler; Hammered dulcimer; Slide guitar; Pedal steel guitar|Steel guitar; Dobro; Lap steel guitar|Lap steel; Charango; Cuatro; Requinto; Vihuela; Cavaquinho; Tres; Tiple; Bandurria; Lyre|Lyra; Kithara; Aulos; Sackbut; Shawm; Crumhorn; Cornett; Rackett; Viola da gamba|Viol; Rebec; Psaltery; Jug; Spoons; Bones; Post horn; Hunting horn; Bullroarer; Rainstick|Rain stick; Turntable|Turntables|DJ decks; Gubgubi|Khamak; Thavil|Tavil; Mohan veena; Taus|Mayuri; Surbahar; Vichitra veena; Sursingar; Kinnari veena; Rabab|Rubab; Algoza|Alghoza; Pambai; Udukku; Thimila; Elathalam|Ilathalam; Edakka|Idakka; Chenda; Maddalam; Panchavadyam; Karnal; Tutari|Turi; Surnai`,
      deep: 'Nyckelharpa; Hardanger fiddle; Kora; Mbira|thumb piano|kalimba; Balafon; Talharpa; Serpent; Ophicleide; Glass harmonica|glass armonica; Hang drum|handpan|hang; Waterphone; Igil; Morin khuur|horsehead fiddle; Gamelan; Santur; Ney; Duduk; Kemenche|kemençe; Qanun|kanun; Rebab',
      legendary: 'Ravanahatha',
    },
    facts: { Ravanahatha: 'A bowed fiddle from Rajasthan, said in legend to have been made by the demon king Ravana.' },
  },
  {
    id: 'music-indian-instrument',
    category: 'music',
    prompt: 'Name an Indian musical instrument',
    qualifier: 'Traditional Indian classical or folk instruments (not Western instruments adopted in India)',
    groups: {
      textbook: 'Sitar|Setar|Sithar; Tabla|Dayan|Bayan|Dayan and Bayan|Tabla set; Harmonium; Veena|vina|saraswati veena; Flute|Bansuri flute|bansuri; Sarod; Dholak|Dholki; Mridangam|mridanga; Tanpura|tambura',
      honours: `Santoor|Santur; Shehnai|Shahnai|Shenai; Sarangi; Dhol; Nadaswaram|nagaswaram; Thavil|tavil; Ghatam; Kanjira|kanjeera; Pakhawaj; Ektara; Dotara; Damru; Dilruba; Esraj; Tumbi; Algoza|alghoza; Manjira|manjeera|jhanjh; Chimta; Duff|daf; Nagara|nagada|kettle drum;
         Rudra veena|rudra vina; Vichitra veena|vichitra vina; Bulbul tarang; Jal tarang|jaltarang; Pungi|been; Tutari|turi|turhi;
        Violin|Carnatic violin|Indian violin; Sankhu|Shankh|Conch|Shankha|Conch shell; Pambai; Udukku|Udukai; Thimila; Elathalam|Ilathalam; Karnal; Sundari; Rabab|Rubab; Gopichand|Gopiyantra|Gopi Yantra|Gopi yantra; Khamak|Gubgubi|Gubguba; Tar shehnai|Taar shehnai; Naal; Ghanta|Bell; Tasha|Tasa; Dandiya sticks|Dandiya; Pullanguzhal; Murali; Satara; Tamak|Tamte; Mukhavina; Chikara; Banam; Tumdak`,
      rare: `Morsing|morchang; Kartal|khartal; Ghungroo|ghungru; Surbahar; Swarmandal|surmandal; Gottuvadhyam|chitravina|gotuvadyam; Mohan veena; Sursingar; Taus|mayuri; Venu|venu flute; Kombu|komb; Idakka|edakka; Chenda; Maddalam; Panchavadyam; Ananda lahari|anandalahari; Kinnari veena|kinnari; Shruti box|srutibox|sruti box;
        Dhimsa; Kansi; Panchamukha Vadyam|Panchamukhavadyam; Violin Carnatic; Kuzhal; Kolu; Ravanahatha|Ravanhatta|Ravanastron; Mridang; Dhaphli|Dafli; Naubat; Nakkara|Naubat drum`,
      deep: 'Pepa; Tiriyo|tiryo; Bhapang|bhapang; Nagphani; Singha|sringa|ranasringa; Ghumot|ghumat; Sambal|sambal; Pamba; Urumi|urumi melam; Dhak; Khol|khol drum; Sarinda; Gogona',
      legendary: 'Kamaicha',
    },
    facts: { Kamaicha: 'A bowed folk fiddle with a goatskin face, played by the Manganiyar musicians of Rajasthan.' },
  },
  {
    id: 'music-percussion',
    category: 'music',
    prompt: 'Name a percussion instrument',
    qualifier: 'Instruments you strike, shake or scrape, from any country (drums, bells, tuned percussion)',
    groups: {
      textbook: 'Drum|drums; Tabla; Snare drum|snare; Bass drum|Pedal bass drum|Kick|kick drum; Cymbals|Crash cymbal|Ride cymbal|Splash cymbal|China cymbal|Crash|Ride|cymbal; Hi-hat|hi hat|high hat; Tambourine; Xylophone; Triangle; Maracas|maraca; Bongos|bongo; Congas|conga; Cowbell|cow bell; Dholak; Drum kit|Electronic drum kit|Electronic drums|Drumset|drum set|drums set',
      honours: `Timpani|kettle drums|kettledrums; Marimba; Glockenspiel; Vibraphone|vibes; Castanets; Djembe; Cajón|Cajon; Gong; Tom-tom|tom tom|toms; Mridangam; Dhol; Damru; Ghatam; Kanjira; Pakhawaj; Chenda; Taiko; Steel drums|steel pan|steelpan;
        Tubular bells|chimes|tubular chimes; Claves; Güiro|Guiro; Woodblock|wood block; Shaker; Rainstick|rain stick; Sleigh bells|jingle bells; Washboard; Tabor;
        Shekere|Chekere|Shekeré; Floor tom|Rack tom; Drum pad|Pad|Practice pad; Bell|Bells|Handbells|Hand bell; Ghanta; Tasha|Tasa; Udukku|Udukai; Pambai; Thimila; Elathalam|Ilathalam; Edakka|Idakka; Maddalam; Dandiya sticks|Dandiya; Ocean drum; Frame drum|Bendir|Riq|Riqq; Darbuka|Doumbek|Goblet drum|Dumbek; Repinique|Repique; Caixa; Berimbau; Sistrum; Finger cymbals|Zills; Metallophone; Lithophone; Slit drum|Log drum; Tongue drum; Ganza`,
      rare: `Khartal|kartal; Manjira|manjeera; Morsing|morchang; Duff|daf; Dhak; Khol; Nagara|nagada; Tumbi; Bodhrán|Bodhran; Tam-tam|tam tam; Timbales|timbale; Agogô|agogo|agogo bells; Cabasa; Bell tree; Flexatone; Ratchet|rattle; Whip|slapstick; Anvil;
        Wind chimes; Kalimba|mbira|thumb piano; Talking drum; Bata drum|batá; Surdo; Tamborim; Pandeiro; Cuica|cuíca; Udu; Hang drum|handpan; Crotales; Celesta; Glass harmonica; Thunder sheet|thunder tube;
        Hi-hat cymbal; Rototom; Octoban; Tabla Tarang|Tabla tarang; Dholki|Dholki drum; Dafli|Dhapli; Tumbak|Tumbaknari; Zarb|Tombak; Tonbak; Ago-go; Mark tree|Bar chimes; Bell plates; Temple blocks; Kettle gong; Singing bowl|Tibetan singing bowl; Gamelan`,
      deep: 'Waterphone; Spoons; Bones|rhythm bones; Bonang; Gender; Kendang|kendhang; Odaiko; Kakko; Shime-daiko|shime daiko; Thavil|tavil; Urumi; Tappu; Parai|thappu',
      legendary: 'Vibraslap',
    },
    facts: { Vibraslap: 'A jawbone-shaped rattle that is struck so its loose teeth buzz, invented in the 1960s.' },
  },
  {
    id: 'music-string-instrument',
    category: 'music',
    prompt: 'Name a string instrument',
    qualifier: 'Instruments whose sound comes from vibrating strings: plucked, bowed or struck (piano and harpsichord count)',
    groups: {
      textbook: 'Guitar|Acoustic guitar|Classical guitar|Spanish guitar|Twelve-string guitar|12-string guitar; Violin|Electric violin|Fiddle violin|fiddle; Cello|violoncello; Piano|Grand piano|Upright piano; Sitar; Harp|Celtic harp|Concert harp|Pedal harp; Ukulele; Veena|vina; Viola; Double bass|String bass|Upright bass|contrabass|bass; Banjo; Mandolin; Electric guitar; Bass guitar',
      honours: `Sarod; Santoor; Tanpura|tambura; Sarangi; Esraj; Dilruba; Ektara; Dotara; Lute; Oud; Zither; Dulcimer; Hurdy-gurdy|hurdy gurdy; Balalaika; Bouzouki; Erhu; Pipa; Guzheng; Koto; Shamisen; Harpsichord; Clavichord; Autoharp; Lyre; Cavaquinho; Charango;
        Gottuvadhyam|chitravina; Mohan veena; Rudra veena; Vichitra veena; Swarmandal|surmandal; Surbahar; Sursingar; Taus|mayuri; Kora; Rebab; Viol|viola da gamba; Theorbo; Cittern; Psaltery; Kantele; Biwa; Gayageum|kayagum; Sanxian; Gusle|gusli;
        Slide guitar; Mandola|Octave mandolin; Bandurria; Vihuela; Requinto; Tres; Cuatro; Tiple; Timple; Bajo sexto; Guitarrón|Guitarron; Banjolele|Banjo ukulele; Tenor guitar; Baritone guitar; Guitalele; Saraswati veena; Gopichand|Gopi Yantra|Gopiyantra; Khamak|Gubgubi; Chikara; Banam; Gaohu; Guqin; Geomungo; Dan bau|Đàn bầu|Dan Bau; Dan tranh|Đàn tranh; Sapeh; Kacapi; Krar; Masenqo|Masinko; Begena; Archlute; Cimbalom|Cimbalom; Fortepiano; Clavinet; Electric piano|Rhodes piano|Wurlitzer; Spinet; Virginal; Cigar box guitar; Diddley bow; Washtub bass|Tub bass; Musical bow; Berimbau; Tamburica|Tamburitza; Warr guitar|Touch guitar; Electric bass`,
      rare: `Nyckelharpa; Hardanger fiddle|Hardingfele; Talharpa; Rebec; Baglama|saz|bağlama; Tanbur; Setar; Santur; Qanun|kanun; Rubab; Dutar; Morin khuur|horsehead fiddle; Igil; Gadulka; Kokyū|kokyu; Haegeum; Yangqin; Zhongruan|ruan; Ravanahatha|ravanhatta; Kamaicha; Tumbi;
        Ukelin; Appalachian dulcimer|mountain dulcimer; Pedal steel guitar|steel guitar; Dobro|resonator guitar; Lap steel; Sarinda; Kemenche|kemençe; Tar`,
      deep: 'Cristal Baschet; Chapman Stick|Stick; Harp guitar; Bowed psaltery; Aeolian harp|wind harp; Kithara|cithara; Ngoni|n goni; Valiha; Inanga;',
      legendary: 'Marxophone',
    },
    facts: { Marxophone: 'A fretless zither with spring-hammers that strike its strings, popular in homes in the early 1900s.' },
  },
  {
    id: 'music-orchestra-instrument',
    category: 'music',
    prompt: 'Name an instrument in a symphony orchestra',
    qualifier: 'Instruments in a standard or enlarged Western symphony orchestra (including occasional visitors like the piano and organ)',
    groups: {
      textbook: 'Violin; Viola; Cello; Double bass|String bass|contrabass; Flute|Concert flute; Clarinet; Oboe; Bassoon; Trumpet; Trombone; French horn|horn; Tuba; Timpani|Timp|kettle drums; Harp; Piano; Cymbals|Crash cymbals|Suspended cymbal|cymbal; Triangle',
      honours: `Piccolo; English horn|cor anglais; Bass clarinet; Contrabassoon|double bassoon; Bass trombone; Snare drum; Bass drum; Xylophone; Glockenspiel; Tubular bells|chimes; Celesta; Tam-tam|gong; Tambourine; Castanets; Organ; Saxophone|sax; Cornet;
        Euphonium; Marimba; Vibraphone; Harpsichord; Alto flute; E-flat clarinet|Eb clarinet|small clarinet; Piccolo trumpet; Flugelhorn; Wood block|woodblock;
        Bass trumpet; Alto trombone; Temple blocks; Claves; Cowbell; Bongos; Congas; Flexatone; Cabasa; Mark tree|Bar chimes; Finger cymbals; Bell plates; Bass tuba; Baritone; Electric guitar; Bass guitar; Drum kit|Drum set; Synthesizer|Synth; Whistle; Bird whistle|Cuckoo|Nightingale|Cuckoo call`,
      rare: `Bass flute; Alto saxophone; Contrabass clarinet; Basset horn; Wagner tuba; Cimbasso; Sarrusophone; Oboe d'amore; Crotales|antique cymbals; Whip|slapstick; Ratchet; Anvil; Sleigh bells; Bell tree; Maracas; Guiro|güiro; Tom-tom; Mandolin; Guitar; Banjo; Accordion; Sousaphone; Ondes Martenot; Theremin;
        Hammer; Rute|Birch twigs; Cuckoo whistle; Gramophone; Anvils; Tuned bells|Bells|Orchestral bells; Handbells|Hand bells; Tin whistle; Recorder; Bass saxophone; Soprano saxophone; Tenor saxophone; Baritone saxophone`,
      deep: 'Glass harmonica; Thunder sheet; Typewriter; Siren; Cannon; Rain stick; Vibraslap; Heckelphone; Serpent; Ophicleide; Tenor tuba; Contraforte; Octobass',
      legendary: 'Wind machine|aeoliphone',
    },
    facts: { 'Wind machine': 'A drum covered in cloth that is cranked to make a howling wind, written into scores by Strauss and Ravel.' },
  },
  {
    id: 'music-indian-dance',
    category: 'music',
    prompt: 'Name a dance form of India',
    strip: ['dance','nritya','natyam'],
    qualifier: 'Classical or folk dance traditions of India, named by their usual name',
    groups: {
      textbook: 'Bharatanatyam|Sadir|Dasi Attam|Bharathanatyam|Bharatha Natyam|Bharata Nattiyam|Bharata Natyam|Bharatnatyam; Kathak|Kathak Nritya; Garba; Bhangra; Kuchipudi|Kuchipudi Natyam; Odissi|Odishi|Orissi; Kathakali; Mohiniyattam|Mohiniattam|Mohini Attam; Manipuri|Manipuri Raas Leela|Manipuri dance; Dandiya Raas|Dandiya|Raas; Giddha|Gidda',
      honours: `Sattriya|Satriya|Sattriya Dance|Sattriya Nritya; Lavani|Lawani; Ghoomar|Ghumar; Bihu|Bihu dance; Yakshagana|Yakshagaana|Yakshagana Bayalata; Chhau|Seraikella Chhau|Purulia Chhau|Mayurbhanj Chhau|Chau; Kalbelia|Kalbeliya; Koli|Koli dance; Dollu Kunitha|Dholu Kunitha|Dollu Kunithaa|Dollu Kunita; Theyyam|Theyyattam|Theyyam Thira; Kummi; Karagattam|Karagam|Karakam|Karaga Attam|Karakattam; Bhavai; Dhamal; Jhumar; Rouf; Dumhal; Lezim|Lezium;
        Veeragase|Veeragaase|Veera Gase; Pulikali; Kolattam; Perini Thandavam|Perini; Padayani; Thirayattam; Raut Nacha; Cheraw|Bamboo dance; Hojagiri; Bagurumba; Mayilattam|Peacock dance; Oyilattam; Poikkal Kudirai Aattam|Poikkal Kuthirai; Kuthu; Nati;
        Kamsale|Beesu Kamsale; Puja Kunitha|Pooja Kunitha; Suggi Kunitha|Suggi Kunita; Patada Kunitha; Somana Kunitha; Goravara Kunitha; Bhuta Kola|Bhootha Kola|Buta Kola; Nagamandala; Bayalata; Lambani|Lambadi|Banjara; Tamasha; Dindi; Fugdi; Dhalo; Ghode Modni; Dekhni; Kavadi Attam|Kavadi; Therukoothu|Koothu|Terukoothu; Devarattam; Paraiattam; Thappattam; Thiruvathira|Thiruvathirakali; Oppana; Duffmuttu|Dafmuttu; Margamkali; Krishnanattam; Kutiyattam|Koodiyattam; Thang-Ta|Thang Ta; Thabal Chongba; Lai Haraoba; Ras Lila|Raslila|Rasleela; Nautanki; Gambhira; Jhumur; Deodhani; Ojapali; Luddi; Sammi; Phag; Chholiya|Chhaliya; Jhora; Charkula; Jat-Jatin; Jhijhiya; Santhali; Dalkhai; Paika; Raibenshe; Maruni; Singhi Chham|Snow Lion Dance; Khuallam; Garia; Shad Suk Mynsiem; Padhar|Gher; Dhangari Gaja; Veeranatyam; Butta Bommalu; Dhimsa; Bathukamma; Kuravanji; Gair|Geindad; Kachhi Ghodi; Chari`,
      rare: `Dappu; Gotipua; Ghumura; Jawara; Kathi Samu; Sambalpuri dance|Sambalpuri; Chakri; Matki; Terah Tali; Bhand Pather; Dhunuchi dance|Dhunuchi; Baul dance|Baul; Gaudiya Nritya|Gaudiya; Pung Cholom|Pung Cholom dance; Nongkrem; Wangala; Cham dance|Cham; Siddi Dhamal;
        Bhutia dance; Kajari; Hafiza; Kud; Bachha Nagma; Mardani Khel; Dashavatara; Pung; Burrakatha`,
      deep: 'Kikli; Dandi Nritya; Ramman; Tippani; Gaur Maria; Karma; Pandavani; Bidesia; Alkap; Kolkali; Chavittu Nadakam',
      legendary: 'Ottamthullal|Ottan Thullal',
    },
    facts: { Ottamthullal: 'A satirical Kerala solo dance-poetry performance created by the poet Kunchan Nambiar.' },
  },
  {
    id: 'music-world-dance',
    category: 'music',
    prompt: 'Name a style of dance',
    strip: ['dance','dancing'],
    qualifier: 'Dance styles or ballroom dances from anywhere in the world (not specific routines)',
    groups: {
      textbook: 'Ballet|Classical ballet; Hip hop|Hiphop|Street dance|hip-hop; Salsa; Tango; Waltz|English waltz; Breakdance|Bboying|breakdancing|breaking|b-boying; Bharatanatyam; Bhangra; Contemporary; Jazz; Tap|tap dance; Folk dance|folk',
      honours: `Flamenco; Samba; Cha-cha|Chacha|cha-cha-cha|cha cha; Rumba; Jive; Foxtrot; Quickstep; Paso doble|pasodoble; Bachata; Merengue; Lyrical; Belly dance|Oriental dance|belly dancing|raqs sharqi; Polka; Square dance; Line dance|line dancing; Morris dance; Hula; Haka; Capoeira;
        Kizomba; Lindy Hop|lindy; Swing|swing dance; Charleston; Mambo; Bolero; Fandango; Polonaise; Mazurka; Minuet; Can-can|cancan; Twist; Krumping; Popping; Locking; Voguing|vogue; Disco; Ballroom; Garba; Kathak; Kuchipudi; Odissi;
        Bollywood|Bollywood dance; Zumba; Modern|Modern dance; Latin|Latin dance; Freestyle; Semi-classical|Semi classical; Classical|Classical dance; K-pop dance|Kpop dance; Lion dance; Dragon dance; Twerking|Twerk; Moonwalk; Macarena; Robot|Robot dance; Waacking|Whacking; Tutting; House dance|House; Jig|Irish jig; Reel; Hornpipe; Barn dance; Limbo; Viennese waltz|Viennese Waltz`,
      rare: `Zouk; Lambada; Forró|Forro; Cumbia; Reggaeton|perreo; Dancehall; Afrobeat dance|Afro dance; Gumboot dance|gumboot; Pantsula; Tinikling; Kathakali; Irish dance|Irish step dance|Riverdance; Ceilidh; Highland dance|Highland fling; Clogging; Sevillanas; Jota; Sardana; Tarantella;
        Hora; Kolo; Czardas|csardas; Hopak; Kazachok|kazatsky; Lezginka; Contra dance|contradance; Cakewalk; Shag; Balboa; Boogie-woogie|boogie woogie; Jitterbug; Hustle; Mashed potato; Watusi; Funky chicken; Jerk; Floss; Dab;
        Argentine tango; Milonga; Chacarera; Zamba; Danzón|Danzon; Casino|Rueda de casino; Pachanga; Plena; Bomba; Punta; Frevo; Azonto; Kwassa Kwassa; Coupé-décalé|Coupe decale; Ndombolo; Adumu|Maasai jumping dance; Zeybek; Halay; Horon; Kalamatianos; Syrtos; Hasapiko; Krakowiak; Oberek; Ländler|Landler; Schuhplattler; Muiñeira|Muneira; Saltarello; Gavotte; Galliard; Pavane; Bourrée|Bourree; Sarabande; Cotillion; Quadrille; Galop|Gallop; Schottische; Trepak; Siva Samoa|Samoan slap dance; Tamure; Poi; Fan dance; Ribbon dance; Hoop dance; Rain dance; Kagura; Ramwong; Apsara dance|Apsara; Pendet; Saman; Tari Piring|Plate dance; Jaipongan; Cariñosa|Carinosa; Singkil; Pandanggo; Harlem Shake; Dougie; Melbourne Shuffle|Shuffle`,
      deep: ' Dabke|debka; Khon; Legong; Kecak; Barong dance|barong; Tanoura|tanoura dance; Whirling dervish|sema; Bon Odori|Bon dance; Butoh; Kabuki dance|nihon buyo|Buyo; Hakka; Maypole dance|maypole; Sword dance; Cueca; Joropo; Huayno; Marinera; Candombe; Maculelê|maculele',
      legendary: 'Sirtaki|syrtaki',
    },
    facts: { Sirtaki: 'A Greek-style line dance created for the 1964 film Zorba the Greek.' },
  },
  {
    id: 'music-genre',
    category: 'music',
    prompt: 'Name a genre of music',
    qualifier: 'Music genres and styles from anywhere in the world (not individual bands or songs)',
    strip: ['music'],
    groups: {
      textbook: 'Pop; Rock; Hip hop|Hiphop|hip-hop|rap; Jazz; Blues; Country; Classical; Folk; Reggae; Heavy metal|Hard Metal|metal; Punk|punk rock; EDM|Dance music|Electronic Dance|electronic|electronic dance music; R&B|rhythm and blues|rnb; Soul; Disco; Bollywood|Filmi|Hindi film music|Film songs|Bollywood music|film music; K-pop|Korean pop|kpop; Indie|Independent|Indie music',
      honours: `Funk; House; Techno; Ska; Ghazal; Qawwali; Bhajan; Carnatic|Karnatic|Karnatak|Carnatic classical|Carnatic music; Hindustani|Hindustani classical; Opera; Gospel; Latin; Alternative|alternative rock; Grunge; Trap; Lo-fi|Lofi hip hop|Lo-fi beats|Lofi beats|lofi; Dubstep; Drum and bass|DnB; Trance; Ambient; Synthwave;
        Reggaeton; Bossa nova; Flamenco; Fado; Afrobeat; Bhangra; Hard rock; Progressive rock|prog rock; Psychedelic rock; Garage rock; New wave; Emo; Hardcore; Thrash metal; Death metal; Black metal; J-pop|jpop; Swing; Bebop; Dixieland|Dixieland jazz;
        Rockabilly; Bluegrass; Motown; Electro|electro music; Garage|UK garage; Grime; Drill; Dancehall; Calypso; Soca; Salsa; Tango; Cumbia; Samba; Merengue; Bachata; Tejano; Mariachi; Polka; Lavani; Sufi|Sufi rock|Sufiana|Sufi music; Folk rock; Soft rock; Pop rock; Pop punk; Britpop; Shoegaze; Industrial; Post-rock; Math rock;
        Rock and roll|Rock n roll|Rock 'n' roll|Rock & roll; Indian classical|Classical Indian|Indian classical music; Devotional|Bhakti|Bhakti music; Indian folk|Folk Indian; Light classical|Semi-classical; Doo-wop; Surf rock; Glam rock; Art rock; Southern rock; Stoner rock; Nu metal; Metalcore; Power metal; Doom metal; Glam metal; Speed metal; Symphonic metal; Folk metal; Alternative metal; Screamo; Post-punk; Ska punk; Dub; Rocksteady; Zouk; Mambo; Latin pop; Latin jazz; Vallenato; Ranchera; Norteño|Norteno; Banda; Pagode; Forró|Forro; Andean music|Andean; Celtic|Celtic music; Irish folk; Americana; Honky-tonk; Blues rock; Delta blues; Chicago blues; Boogie-woogie|Boogie woogie; Ragtime; Big band; Cool jazz; Free jazz; Jazz fusion|Fusion; Smooth jazz; Acid jazz; Neo soul; New jack swing; Northern soul; Eurobeat; Europop; Indie pop; Indie rock; Indie folk; Singer-songwriter|Singer songwriter; Yacht rock; Adult contemporary; Easy listening; Lounge; Bubblegum pop; Teen pop; Dance-pop|Dance pop; Mumble rap; Gangsta rap; Boom bap; Crunk; Afropop; Kuduro; Gnawa; Cajun; Schlager; Chanson; Operetta; Musical theatre|Show tunes|Musical theater; Film score|Soundtrack|Score; Video game music|Game soundtrack; Chiptune; Anime music|Anisong; J-rock|Jrock; C-pop|Cpop; Dangdut; V-pop|Vpop; Punjabi pop; Bhojpuri; Janapada|Janapada Geethe|Janapada Geete; Devaranama`,
      rare: `Dream pop; Synth-pop|synthpop; Electropop; Italo disco; Eurodance; Hi-NRG; Big beat; Breakbeat; Jungle; Hardstyle; Gabber; Happy hardcore; Chillwave; Vaporwave; Future bass; Phonk; Hyperpop; Bedroom pop; City pop; Mandopop; Cantopop; Enka; Gamelan;
        Dhrupad; Khayal|khyal; Thumri; Tappa; Dadra; Kirtan; Abhang; Natya Sangeet; Rabindra Sangeet|Tagore songs; Baul; Bhavageethe|Sugama Sangeetha|Bhavageete; Sopana Sangeetham; Harikatha; Villu Pattu; Carnatic fusion|Indian fusion; Hindi pop|Indipop|Indi-pop; Dappankuthu|Gaana; Kuthu;
        Math pop; Neo-psychedelia; Britfunk; Sophisti-pop; Trip hop; Downtempo; IDM; Glitch; Noise; Drone; Dark ambient; Witch house; Darkwave; Coldwave; Goth rock|Gothic rock; Industrial metal; Rap rock; Rap metal; Funk metal; Pub rock; Jangle pop; Power pop; Baroque pop; Chamber pop; Slowcore; Sadcore; Lowercase; Minimal techno; Tech house; Deep house; Acid house; Progressive house; Electro house; Future house; Tropical house; Hardcore techno; Psytrance; Goa trance; Uplifting trance; Liquid drum and bass|Liquid DnB; Neurofunk; Jump up; Grindcore; Deathcore; Djent; Sludge metal; Viking metal; Pirate metal; Gothic metal; Kawaii metal; Idol pop; Visual kei; Shibuya-kei; Trot|Trot music; Luk thung; Rajasthani folk; Haryanvi; Kajari; Chaiti; Sohar; Nirguni; Pandvani; Powada; Gondhal; Abhangavani`,
      deep: 'Juke; Footwork; Baile funk|funk carioca; Highlife; Juju; Mbalax; Soukous; Rai|raï; Chaabi; Rebetiko; Klezmer; Gypsy jazz|Manouche; Throat singing|Tuvan throat singing; Kwaito; Gqom; Amapiano; Sea shanty|shanty; Gregorian chant|plainsong; Madrigal; Barbershop',
      legendary: 'Zydeco',
    },
    facts: { Zydeco: 'Accordion and rubboard dance music from the Creole communities of southwest Louisiana.' },
  },
  {
    id: 'music-western-composer',
    category: 'music',
    prompt: 'Name a Western classical composer',
    qualifier: 'Composers of European or American classical music, from the Middle Ages to today',
    groups: {
      textbook: 'Mozart|W A Mozart|WA Mozart|Wolfgang Amadeus Mozart; Beethoven|Beethovan|Ludwig van Beethoven; Bach|JS Bach|Sebastian Bach|Johann Sebastian Bach|J.S. Bach; Chopin|Frédéric Chopin|Frederic Chopin; Tchaikovsky|Tchaikowsky|Chaikovsky|Tschaikowsky|Pyotr Ilyich Tchaikovsky|Tchaikovski; Vivaldi|Antonio Vivaldi; Handel|Haendel|Georg Friedrich Handel|George Frideric Handel; Haydn|Joseph Haydn; Schubert|Franz Schubert; Brahms|Johannes Brahms',
      honours: `Liszt|Franz Liszt; Debussy|Claude Debussy; Ravel|Maurice Ravel; Wagner|Richard Wagner; Verdi|Giuseppe Verdi; Puccini|Giacomo Puccini; Rossini|Gioachino Rossini; Mendelssohn|Felix Mendelssohn; Schumann|Robert Schumann; Dvořák|Dvorak|Antonín Dvořák;
        Grieg|Edvard Grieg; Sibelius|Jean Sibelius; Stravinsky|Strawinsky|Igor Stravinsky; Prokofiev|Prokofieff|Prokofyev|Sergei Prokofiev; Shostakovich|Shostakovitch|Schostakowitsch|Dmitri Shostakovich; Rachmaninoff|Rachmaninov|Sergei Rachmaninoff; Mahler|Gustav Mahler; Johann Strauss|Johann Strauss II|Strauss II|Johann Strauss Jr|Strauss; Bizet|Georges Bizet;
        Saint-Saëns|Saint-Saens|Camille Saint-Saëns; Satie|Erik Satie; Berlioz|Hector Berlioz; Elgar|Edward Elgar; Holst|Gustav Holst; Gershwin|George Gershwin; Bernstein|Leonard Bernstein; Pachelbel|Johann Pachelbel; Paganini|Niccolò Paganini; Mussorgsky|Moussorgsky|Musorgsky|Modest Mussorgsky; Rimsky-Korsakov|Nikolai Rimsky-Korsakov;
        Gounod|Charles Gounod; Massenet|Jules Massenet; Delibes|Léo Delibes|Leo Delibes; Poulenc|Francis Poulenc; Weber|Carl Maria von Weber; Donizetti|Gaetano Donizetti; Bellini|Vincenzo Bellini; Mascagni|Pietro Mascagni; Leoncavallo|Ruggero Leoncavallo; Respighi|Ottorino Respighi; Nielsen|Carl Nielsen; Albéniz|Albeniz|Isaac Albéniz; Granados|Enrique Granados; de Falla|Manuel de Falla|Falla; Rodrigo|Joaquín Rodrigo|Joaquin Rodrigo; Villa-Lobos|Heitor Villa-Lobos|Villa Lobos; Piazzolla|Astor Piazzolla; Adams|John Adams; Joplin|Scott Joplin; Sousa|John Philip Sousa; Sullivan|Arthur Sullivan; Delius|Frederick Delius; Tippett|Michael Tippett; Einaudi|Ludovico Einaudi; Yiruma; Humperdinck|Engelbert Humperdinck; Lehár|Lehar|Franz Lehár; Suppé|Suppe|Franz von Suppé`,
      rare: `Copland|Aaron Copland; Barber|Samuel Barber; Bartók|Bartok|Béla Bartók; Kodály|Kodaly|Zoltán Kodály; Janáček|Janacek|Leoš Janáček; Smetana|Bedřich Smetana; Borodin|Alexander Borodin; Glinka|Mikhail Glinka; Monteverdi|Claudio Monteverdi; Purcell|Henry Purcell; Telemann|Georg Philipp Telemann; Scarlatti|Domenico Scarlatti;
        Palestrina|Giovanni Pierluigi da Palestrina; Gluck|Christoph Willibald Gluck; Offenbach|Jacques Offenbach; Fauré|Faure|Gabriel Fauré; Franck|César Franck|Cesar Franck; Messiaen|Olivier Messiaen; Cage|John Cage; Philip Glass|Glass; Steve Reich|Reich; Britten|Benjamin Britten;
        Walton|William Walton; Vaughan Williams|Ralph Vaughan Williams; Schoenberg|Arnold Schoenberg; Berg|Alban Berg; Webern|Anton Webern; Orff|Carl Orff; Hindemith|Paul Hindemith; Weill|Kurt Weill; Albinoni|Tomaso Albinoni; Corelli|Arcangelo Corelli; Rameau|Jean-Philippe Rameau; Couperin|François Couperin;
        Bruckner|Anton Bruckner; Richard Strauss; Ives|Charles Ives; Ligeti|György Ligeti; Penderecki|Krzysztof Penderecki; Pärt|Part|Arvo Pärt; Górecki|Gorecki|Henryk Górecki; Boulez|Pierre Boulez; Stockhausen|Karlheinz Stockhausen;
        Kabalevsky|Dmitry Kabalevsky; Balakirev|Mily Balakirev; Taneyev|Sergei Taneyev; Lyadov|Anatoly Lyadov; Glière|Gliere|Reinhold Glière; Schnittke|Alfred Schnittke; Gubaidulina|Sofia Gubaidulina; Weinberg|Mieczysław Weinberg; Szymanowski|Karol Szymanowski; Lutosławski|Lutoslawski|Witold Lutosławski; Paderewski|Ignacy Paderewski; Moniuszko|Stanisław Moniuszko; Martinů|Martinu|Bohuslav Martinů; Enescu|George Enescu; Dohnányi|Dohnanyi|Ernő Dohnányi; Hummel|Johann Nepomuk Hummel; Czerny|Carl Czerny; Clementi|Muzio Clementi; John Field|Field; Tartini|Giuseppe Tartini; Pergolesi|Giovanni Battista Pergolesi; Gabrieli|Giovanni Gabrieli; Frescobaldi|Girolamo Frescobaldi; Allegri|Gregorio Allegri; Charpentier|Marc-Antoine Charpentier; C. P. E. Bach|Carl Philipp Emanuel Bach|CPE Bach; J. C. Bach|Johann Christian Bach|JC Bach; Reger|Max Reger; Zemlinsky|Alexander Zemlinsky; Korngold|Erich Wolfgang Korngold; Henze|Hans Werner Henze; Parry|Hubert Parry; Stanford|Charles Villiers Stanford; Arne|Thomas Arne; Gibbons|Orlando Gibbons; Rutter|John Rutter; Karl Jenkins|Jenkins; Tavener|John Tavener; Nyman|Michael Nyman; Rautavaara|Einojuhani Rautavaara; Saariaho|Kaija Saariaho; Sarasate|Pablo de Sarasate; Ginastera|Alberto Ginastera; Terry Riley|Riley; Takemitsu|Toru Takemitsu; Tan Dun; Varèse|Varese|Edgard Varèse; Milhaud|Darius Milhaud; Honegger|Arthur Honegger; Ibert|Jacques Ibert; Chabrier|Emmanuel Chabrier; Dukas|Paul Dukas; Tailleferre|Germaine Tailleferre; Farrenc|Louise Farrenc; Rebecca Clarke; Barbara Strozzi|Strozzi; Alma Mahler`,
      deep: 'Tallis|Thomas Tallis; Byrd|William Byrd; Dowland|John Dowland; Josquin des Prez|Josquin; Machaut|Guillaume de Machaut; Dufay|Guillaume Dufay; Ockeghem|Johannes Ockeghem; Gesualdo|Carlo Gesualdo; Lully|Jean-Baptiste Lully; Buxtehude|Dietrich Buxtehude; Biber|Heinrich Ignaz Franz Biber; Zelenka|Jan Dismas Zelenka; Boccherini|Luigi Boccherini; Salieri|Antonio Salieri; Clara Schumann; Fanny Mendelssohn|Fanny Hensel; Amy Beach; Florence Price; Lili Boulanger; Nadia Boulanger; Ethel Smyth; Cécile Chaminade|Cecile Chaminade; Erwin Schulhoff|Schulhoff; Alkan|Charles-Valentin Alkan; Medtner|Nikolai Medtner; Scriabin|Alexander Scriabin; Glazunov|Alexander Glazunov; Khachaturian|Aram Khachaturian; Pérotin|Perotin; Léonin|Leonin; Landini|Francesco Landini; Dunstable|John Dunstable; Lassus|Orlando di Lasso|Orlande de Lassus; Victoria|Tomás Luis de Victoria; Praetorius|Michael Praetorius; Schütz|Schutz|Heinrich Schütz; Sweelinck|Jan Pieterszoon Sweelinck; Fux|Johann Joseph Fux; Cimarosa|Domenico Cimarosa; Wieniawski|Henryk Wieniawski; Kreisler|Fritz Kreisler; Arensky|Anton Arensky',
      legendary: 'Hildegard von Bingen|Hildegard of Bingen|Hildegard',
    },
    facts: { 'Hildegard von Bingen': 'A 12th-century German abbess whose chants are some of the oldest music we can credit to a named woman.' },
  },
  {
    id: 'music-playback-singer',
    category: 'music',
    prompt: 'Name an Indian playback singer',
    qualifier: 'Singers who have sung in Indian films, in any language',
    groups: {
      textbook: 'Lata Mangeshkar|Lata Didi|Nightingale of India|Lata; Arijit Singh|Arjit Singh|Arijeet Singh|Arijit; Shreya Ghoshal|Shreya Goshal|Shreya; Sonu Nigam|Sonu Nigaam|Sonu; Kishore Kumar|Kishore Da|Kishor Kumar|Kishore; Mohammed Rafi|Mohd Rafi|Mohammad Rafi|Mohamed Rafi|Rafi|Md Rafi; Asha Bhosle|Asha Bhonsle|Asha Didi|Asha; A. R. Rahman|AR Rehman|Allah Rakha Rahman|AR Rahman|Rahman; Neha Kakkar|Neha Kakker|Neha; Sunidhi Chauhan|Sunidhi Chouhan|Sunidhi; Udit Narayan|Udit Narain|Udit',
      honours: `Alka Yagnik|Alka Yagnic|Alka; Kumar Sanu; Mukesh; K. J. Yesudas|Jesudas|Yesudas|KJ Yesudas; S. P. Balasubrahmanyam|SP Balasubramaniam|Balu|S P Balasubramanyam|SPB|Balasubrahmanyam|S P Balasubramaniam; K. S. Chithra|Chithra|KS Chithra; Hariharan; Shankar Mahadevan; Sukhwinder Singh; Mika Singh; Shaan; KK|Krishnakumar Kunnath; Armaan Malik; Jubin Nautiyal; Badshah;
        Yo Yo Honey Singh|Hirdesh Singh|Honey Singh; Darshan Raval; B Praak; Anirudh Ravichander|Anirudh; Sid Sriram; Chinmayi|Chinmayi Sripaada; Vijay Prakash; Haricharan; Karthik; Palak Muchhal; Shilpa Rao; Neeti Mohan; Harshdeep Kaur; Sadhana Sargam; Anuradha Paudwal; Kavita Krishnamurthy; Usha Uthup; Kailash Kher; Mohit Chauhan; Papon; Benny Dayal; Javed Ali;
        Rahat Fateh Ali Khan|Rahat Fateh Ali; Atif Aslam|Atif; Diljit Dosanjh|Diljit; Guru Randhawa|Guru; Daler Mehndi; Kunal Ganjawala|Kunal; Abhijeet Bhattacharya|Abhijeet; Amit Kumar; Sonu Kakkar; Tony Kakkar; Shalmali Kholgade|Shalmali; Aastha Gill; Kanika Kapoor|Kanika; Raftaar; Divine; Dr. Rajkumar|Dr Rajkumar|Rajkumar|Dr. Rajkumar; Puneeth Rajkumar|Puneeth`,
      rare: `Manna Dey; Hemant Kumar; Talat Mahmood; Geeta Dutt|Geeta Roy; Suman Kalyanpur; Sulakshana Pandit; Alisha Chinai; Tulsi Kumar; Jonita Gandhi; Dhvani Bhanushali; Asees Kaur; Payal Dev; Monali Thakur; Vishal Mishra; S. Janaki|Janaki; P. Susheela|Susheela; Vani Jairam; Jayachandran|P. Jayachandran;
        Mano; Unni Menon; Srinivas; Ranjith; Sujatha Mohan|Sujatha; Swarnalatha; Shweta Mohan; Madhu Balakrishnan; G. Venugopal|Venugopal; M. G. Sreekumar|Sreekumar; Vijay Yesudas; Rajesh Krishnan; Vasundhara Das; Sanjeev Abhyankar; Bhupinder Singh; Pankaj Udhas; Jagjit Singh; Chitra Singh;
        Sona Mohapatra; Rekha Bhardwaj; Richa Sharma; Mahalakshmi Iyer; Vinod Rathod; Sudesh Bhosle; Shabbir Kumar; Mohammed Aziz|Mohammad Aziz; Suresh Wadkar; Nitin Mukesh; Ghulam Ali; Anup Jalota; Malgudi Subha; Minmini; Harini; Shakthisree Gopalan|Shakthisree; Naresh Iyer; Sanjith Hegde; Hans Raj Hans; Gurdas Maan; Sukhbir; Master Saleem; Babul Supriyo|Babul; Zubeen Garg|Zubeen; P. B. Sreenivas|PB Sreenivas|P B Sreenivas; C. Ashwath|Ashwath; Chaitra H. G.|Chaitra HG|Chaitra; Anuradha Bhat; Ananya Bhat; Hemanth Kumar|Hemanth; Prakriti Kakar; Akriti Kakar; Ankit Tiwari; Dhee; Yuvan Shankar Raja|Yuvan`,
      deep: 'Zohrabai Ambalewali|Zohrabai; Amirbai Karnataki; Surendranath; K. L. Saigal|Saigal|Kundan Lal Saigal; Pankaj Mullick; Parul Ghosh; Rajkumari Dubey; Noor Jehan; Surraiya|Suraiyya; Mubarak Begum; Sudha Malhotra; Mahendra Kapoor; Jaspinder Narula; Sharda Sinha; Kavita Seth; Mamta Sharma',
      legendary: 'Shamshad Begum',
    },
    facts: { 'Shamshad Begum': 'One of the first major female playback singers of Hindi cinema, a star of the 1940s with a deep, folk-tinged voice.' },
  },
  {
    id: 'music-bollywood-composer',
    category: 'music',
    prompt: 'Name a Hindi film music composer',
    qualifier: 'Composers or composer duos who have scored Hindi (Bollywood) films',
    groups: {
      textbook: 'A. R. Rahman|AR Rehman|Allah Rakha Rahman|AR Rahman|Rahman; R. D. Burman|Rahul Dev Burman|RD Burman|Pancham; S. D. Burman|SD Burman|Sachin Dev Burman; Pritam|Pritam Chakraborty; Laxmikant-Pyarelal|Laxmikant Shantaram Kudalkar|Laxmikant Pyarelal|LP; Shankar-Ehsaan-Loy|SEL; Vishal-Shekhar|Vishal Shekhar; Amit Trivedi; Anu Malik; Himesh Reshammiya',
      honours: `Shankar-Jaikishan|Shankar Jaikishan; Kalyanji-Anandji|Kalyanji Anandji; Naushad; Madan Mohan; O. P. Nayyar|OP Nayyar; Khayyam; Roshan; Salil Chowdhury|Salil Choudhury; C. Ramchandra|Ramchandra; Nadeem-Shravan|Nadeem Shravan; Jatin-Lalit|Jatin Lalit;
        Anand-Milind|Anand Milind; Bappi Lahiri|Bappi Da; Rajesh Roshan; Ravindra Jain; Sajid-Wajid|Sajid Wajid; Vishal Bhardwaj; Salim-Sulaiman|Salim Sulaiman; Ismail Darbar; Anand Raj Anand; Sachin-Jigar|Sachin Jigar; Mithoon; Tanishk Bagchi; Amaal Mallik; Ajay-Atul|Ajay Atul;
        Sandesh Shandilya; Shantanu Moitra; Sneha Khanwalkar; Ravi|Ravi Shankar Sharma; Hemant Kumar; Jaidev; Ghulam Mohammed; Sudhir Phadke; Vasant Desai; Anil Biswas; Sardar Malik; Chitragupta; Hansraj Behl;
        Ilaiyaraaja|Ilayaraja|Ilaiyaraja; Harris Jayaraj|Harris Jayaraaj; Devi Sri Prasad|DSP; M. M. Keeravani|MM Keeravani|Keeravani|M M Kreem|M. M. Kreem; Sandeep Chowta; Vishal Mishra; Arko Pravo Mukherjee|Arko; Jasleen Royal; Shamir Tandon; Raju Singh`,
      rare: `Ram Sampath; Monty Sharma; Mithun; Sohail Sen; Meet Bros|Meet Brothers; Rochak Kohli; Jeet Gannguli|Jeet Ganguly; Pranaay; Kaushik-Guddu|Kaushik Guddu; Shiv-Hari|Shiv Hari; Bhappi Sonu; Uttam Singh; Dilip Sen-Sameer Sen|Dilip Sen; Roop Kumar Rathod; Bhupen Hazarika; Raamlaxman|Ram Laxman;
        N. Dutta|Datta Naik; Clinton Cerejo; Vishal Dadlani; Ankit Tiwari; Daboo Malik; Aadesh Shrivastava; Amar-Utpal|Amar Utpal; Vanraj Bhatia;
        Khemchand Prakash; R. C. Boral|RC Boral; Sajjad Hussain`,
      deep: 'Kanu Roy; Sapan-Jagmohan|Sapan Jagmohan; Bipin-Babul|Bipin Babul; Hridaynath Mangeshkar; Ghulam Haider; Husnlal-Bhagatram|Husnlal Bhagatram',
      legendary: 'Usha Khanna',
    },
    facts: { 'Usha Khanna': 'One of the first and few women composers in Hindi cinema, active from the late 1950s.' },
  },
  {
    id: 'music-indian-classical-musician',
    category: 'music',
    prompt: 'Name an Indian classical musician',
    qualifier: 'Famous Hindustani or Carnatic vocalists and instrumentalists (not dancers or film singers)',
    groups: {
      textbook: 'Ravi Shankar|Pandit Ravi Shankar|Pt. Ravi Shankar; Zakir Hussain|Zakir Husain|Ustad Zakir Hussain; M. S. Subbulakshmi|MS Subbulakshmi|M.S. Subbulakshmi|MS Amma; Bismillah Khan|Bismillah Kahn|Ustad Bismillah Khan; Hariprasad Chaurasia|Pandit Hariprasad Chaurasia; Bhimsen Joshi|Pt Bhimsen Joshi|Bhimsen Josi|Pandit Bhimsen Joshi; Tansen|Miyan Tansen|Mian Tansen|Tan Sen; Amjad Ali Khan|Ustad Amjad Ali Khan; Shivkumar Sharma|Shiv Kumar Sharma|Shivkumar Shama|Pandit Shivkumar Sharma',
      honours: `Ali Akbar Khan|Ustad Ali Akbar Khan; Kishori Amonkar; Pandit Jasraj|Jasraj; Vilayat Khan|Ustad Vilayat Khan; Allah Rakha|Ustad Allah Rakha; Rashid Khan|Ustad Rashid Khan; Girija Devi; Begum Akhtar; Mallikarjun Mansur; Gangubai Hangal; Bade Ghulam Ali Khan|Ustad Bade Ghulam Ali Khan;
        Amir Khan|Ustad Amir Khan; Anoushka Shankar; Shujaat Khan|Ustad Shujaat Khan; Nikhil Banerjee|Pandit Nikhil Banerjee; Kishan Maharaj; Ajoy Chakraborty; Balamuralikrishna|M. Balamuralikrishna|Dr. M. Balamuralikrishna; Lalgudi Jayaraman; T. N. Krishnan|TN Krishnan; Semmangudi Srinivasa Iyer|Semmangudi;
        D. K. Pattammal|DK Pattammal; M. L. Vasanthakumari|ML Vasanthakumari; T. M. Krishna|TM Krishna; Sudha Ragunathan; Bombay Jayashri|Jayashri; Sanjay Subrahmanyan|Sanjay Subramanyan; Kadri Gopalnath; U. Srinivas|Mandolin Srinivas|Mandolin U. Srinivas|Mandolin Shrinivas; Palghat Mani Iyer|Mani Iyer;
        Ronu Majumdar; Rajendra Prasanna; Pravin Godkhindi; Debashish Bhattacharya; Vishwa Mohan Bhatt; Purbayan Chatterjee; Niladri Kumar; Rajeev Taranath; Aashish Khan; Alam Khan; Swapan Chaudhuri; Anindo Chatterjee; Basavaraj Rajguru; Sawai Gandharva; Rahul Deshpande; Mahesh Kale; Malini Rajurkar; Kaushiki Chakraborty|Kaushiki; Zia Mohiuddin Dagar; Rahul Sharma; Tarun Bhattacharya; Bhajan Sopori; G. N. Balasubramaniam|GN Balasubramaniam|GNB; Madurai Mani Iyer; Maharajapuram Santhanam; D. K. Jayaraman|DK Jayaraman; T. N. Seshagopalan|Madurai T. N. Seshagopalan; O. S. Arun|OS Arun; P. Unnikrishnan|Unnikrishnan; Vijay Siva; Abhishek Raghuram; Ranjani and Gayatri|Ranjani-Gayatri; Priya Sisters; Malladi Brothers; Hyderabad Brothers; Neyveli Santhanagopalan; M. S. Gopalakrishnan|MS Gopalakrishnan; Kunnakudi Vaidyanathan; M. Chandrasekharan; A. Kanyakumari|Kanyakumari; Akkarai Subhalakshmi; Chitti Babu; Veena Gayathri|Gayathri; Rajhesh Vaidhya; Trichy Sankaran; Vikku Vinayakram|T. H. Vinayakram|Vinayakram; Karaikudi Mani; Sukanya Ramgopal; Giridhar Udupa`,
      rare: `Imrat Khan|Ustad Imrat Khan; Debu Chaudhuri; Budhaditya Mukherjee; Sultan Khan|Ustad Sultan Khan; Shahid Parvez; Venkatesh Kumar; Ulhas Kashalkar; Rakesh Chaurasia; Rajan and Sajan Mishra|Rajan Mishra|Sajan Mishra; Chhannulal Mishra; Prabha Atre; Veena Sahasrabuddhe; Parveen Sultana; Shubha Mudgal;
        Chembai Vaidyanatha Bhagavatar|Chembai; K. V. Narayanaswamy|KV Narayanaswamy; Umayalpuram Sivaraman; Ravikiran|N. Ravikiran; Nithyashree Mahadevan|Nithyasree Mahadevan; Shashank Subramanyam|Shashank; Mysore Manjunath; Mysore Nagaraj; Emani Sankara Sastry; Doreswamy Iyengar; R. K. Srikantan|RK Srikantan;
        Annapurna Devi; Ustad Faiyaz Khan|Faiyaz Khan; Abdul Karim Khan|Ustad Abdul Karim Khan; Omkarnath Thakur|Pandit Omkarnath Thakur; Vishnu Digambar Paluskar|Paluskar; Vinayak Rao Patwardhan; Pannalal Ghosh|Pandit Pannalal Ghosh; Kumar Gandharva;
        Irshad Khan; Brij Bhushan Kabra; Nityanand Haldipur; Amaan Ali Bangash|Amaan Ali Khan; Ayaan Ali Bangash|Ayaan Ali Khan; Puttaraj Gavai|Panchakshari Gavai; Nasir Aminuddin Dagar|Dagar Brothers; Ustad Imdad Khan|Imdad Khan; Hafiz Ali Khan; Ustad Ahmedjan Thirakwa|Ahmedjan Thirakwa; Sheikh Chinna Moulana|Chinna Moulana`,
      deep: 'Pandit Ramnarayan|Ramnarayan; Pandit V. G. Jog|V. G. Jog; Pandit Samta Prasad|Samta Prasad; Ustad Vilayat Hussain Khan; Ustad Ghulam Mustafa Khan|Ghulam Mustafa Khan; T. R. Mahalingam|Mali; N. Ramani; Mudicondan Venkatarama Iyer; Ariyakudi Ramanuja Iyengar|Ariyakudi; Veena Dhanammal|Dhanammal',
      legendary: 'Mysore Vasudevacharya',
    },
    facts: { 'Mysore Vasudevacharya': 'A Carnatic composer and court musician of Mysore who wrote in Telugu and Kannada as well as Sanskrit.' },
  },
  {
    id: 'music-term',
    category: 'music',
    prompt: 'Name a musical term',
    qualifier: 'Terms used to read or describe music: tempo, dynamics, technique and theory words (not instrument names)',
    groups: {
      textbook: 'Tempo; Crescendo; Forte; Piano; Allegro; Adagio; Octave; Scale; Chord; Melody; Harmony; Rhythm; Beat; Pitch; Note; Staccato; Legato',
      honours: `Diminuendo|decrescendo; Mezzo forte|mf; Mezzo piano|mp; Fortissimo|ff; Pianissimo|pp; Andante; Presto; Largo; Lento; Moderato; Vivace; Pizzicato; Arpeggio; Cadenza; Coda; Da capo|DC; Dal segno|DS; Fine; Fermata; Glissando; Ritardando|rit|ritard; Accelerando|accel; Rubato;
        Sforzando|sfz; Tremolo; Vibrato; Trill; Interval; Key; Bar|measure; Time signature; Clef; Sharp; Flat; Natural; Semitone|half step; Tone|whole step; Major; Minor; Tonic; Dominant; Syncopation; Counterpoint; Dolce; A cappella|acappella; Solo; Tutti; Ostinato; Modulation; Cantabile; Marcato; Tenuto;
        Allegretto; Andantino; Adagietto; Larghetto; Grave; Prestissimo; Rallentando|rall; Poco; Molto; Assai; Fortepiano|fp; Mezzo; Pianississimo|ppp; Fortississimo|fff; Espressivo|espress; Portato; Turn; Triad; Seventh chord|7th chord; Unison; Perfect fifth; Major third; Minor third; Tritone; Major scale; Minor scale; Natural minor; Harmonic minor; Melodic minor; Mode|Modes; Dorian; Phrygian; Lydian; Mixolydian; Aeolian; Locrian; Ionian; Key signature; Metronome; BPM|Beats per minute; Downbeat; Offbeat|Off-beat; Polyrhythm; Hemiola; Swing; A tempo; Segno; Repeat; Riff; Lick; Hook; Bridge; Chorus; Verse; Refrain; Intro|Introduction; Outro; Interlude; Perfect cadence|Authentic cadence; Plagal cadence; Imperfect cadence|Half cadence; Interrupted cadence|Deceptive cadence; Texture; Monophony|Monophonic; Homophony|Homophonic; Polyphony|Polyphonic; Round; Imitation; Retrograde; Augmentation; Diminution; Development; Exposition; Recapitulation; Sonata form|Sonata; Rondo; Ternary form|ABA; Binary form|AB; Strophic; Through-composed|Through composed; Duration; Range; Register; Falsetto; Soprano; Alto; Tenor; Bass; Baritone; Mezzo-soprano|Mezzo soprano; Contralto; Treble; Descant; Overtone|Overtones; Fundamental; Tuning; Intonation; Temperament; A440|Concert pitch; Accidental; Staff|Stave; Ledger line; Dotted; Tie; Slur; Raga|Raag; Tala|Taal; Swara|Swar; Sargam|Sa Re Ga Ma|Saptak; Shruti; Alap|Alaap; Jor; Jhala; Gat; Bandish; Tihai; Sam; Matra; Theka; Laya`,
      rare: `Subdominant; Mediant; Leading note|leading tone; Supertonic; Submediant; Consonance; Dissonance; Cadence; Resolution; Inversion; Transposition|transpose; Sotto voce; Con brio; Maestoso; Scherzando; Grazioso; Agitato; Smorzando; Morendo; Subito; Divisi; Arco; Con sordino|muted|mute; Senza sordino; Volti subito;
        Loco; Ottava|8va; Mordent; Appoggiatura; Acciaccatura|grace note; Portamento; Fugue; Canon; Motif|motive; Theme; Variation; Sequence; Pedal point|pedal note; Drone; Chromatic; Diatonic; Pentatonic; Enharmonic; Tessitura; Timbre; Dynamics; Articulation; Phrase; Cresc.|cresc; Dim.|dim; Tacet; Attacca; Segue; Alla breve|cut time; Largamente; Allargando; Stringendo; Giocoso; Con fuoco; Con moto; Poco a poco; Meno mosso; Più mosso|piu mosso;
        Pallavi; Anupallavi; Charanam; Kriti; Varnam; Tillana; Kalpanaswaram; Niraval; Gamaka; Meend; Murki; Khatka; Taan; Thaat|That; Melakarta; Aarohana|Arohan|Arohana; Avarohana|Avarohan|Avarohana; Vadi; Samvadi; Pakad; Khali; Heterophony; Pedal; Anthem; Aria; Recitative; Overture; Prelude; Etude|Study; Nocturne; Symphony; Concerto; Suite; Waltz; March; Scherzo; Minuet; Cantata; Oratorio; Opera; Libretto; Lied|Lieder; Serenade; Berceuse|Lullaby; Barcarolle; Ballade; Rhapsody; Fantasia; Toccata; Partita; Passacaglia; Chaconne; Invention; Impromptu; Bagatelle; Humoresque; Capriccio`,
      deep: 'Sul ponticello; Sul tasto; Flautando; Spiccato; Ricochet; Martelé|martele; Détaché|detache; Tranquillo; Misterioso; Pesante; Sostenuto; Sempre; Niente; Perdendosi; Calando; Rinforzando|rfz; Quasi; Ad libitum|ad lib; Ritenuto; Tempo primo|Tempo I; Colla voce; Alla marcia; Anacrusis|upbeat|pickup',
      legendary: 'Col legno',
    },
    facts: { 'Col legno': 'A string technique where players tap or draw the wood of the bow, not the hair, across the strings.' },
  },
  {
    id: 'music-guitar-part',
    category: 'music',
    prompt: 'Name a part of a guitar',
    strip: ['guitar'],
    qualifier: 'Parts of an acoustic, classical or electric guitar (not accessories like picks or capos)',
    groups: {
      textbook: 'Body; Neck; Strings|string; Fretboard|fingerboard; Frets|fret; Headstock|head; Tuning pegs|tuning machines|machine heads|tuners|pegs; Bridge; Soundhole|sound hole; Pickups|pickup',
      honours: `Nut; Saddle; Pickguard|scratchplate|scratch plate; Volume knob|volume control|volume; Tone knob|tone control|tone; Pickup selector|selector switch|pickup switch; Whammy bar|tremolo arm|vibrato arm|tremolo bar; Output jack|jack|input jack; Strap button|strap pin|strap peg;
        Truss rod; Fret markers|position markers|inlays|inlay|dots; Binding; Heel; Rosette; Bracing|braces; Top|soundboard; Back; Sides|ribs; Waist; Bout|upper bout|lower bout; Cutaway; Tailpiece; Bridge pins|bridge pin; Humbucker; Single-coil|single coil;
        Knobs|Knob|Control knobs; Horn|Cutaway horn; Pole pieces|Polepieces|Pole piece; Coil|Coils; Magnet|Magnets; Battery compartment|Battery box; Bridge plate; String ferrules|Ferrules; Cavity cover|Back plate|Cover plate`,
      rare: `Neck joint; Neck pickup; Bridge pickup; Middle pickup; Control cavity|control plate; Trem block|tremolo block; Tremolo springs|trem springs; Spring claw; String tree|string retainer|string guide; Locking nut; Floyd Rose; Fret wire|fretwire; Fret end; Fretboard radius; Scale length; Neck relief;
        Truss rod cover; Headstock logo|logo; Tuner buttons; Tuner bushings; Neck plate; Neck heel; Body binding; Purfling; Tone bars; X-bracing|X bracing; Lining; End pin|endpin; Armrest|arm contour|forearm bevel|belly cut; Thumb rest;
        Zero fret; Volute; Scarf joint; Sound port; Heelcap|Heel cap; Tone ring; Switch tip; Selector; Capo; Pick; Plectrum; Strap; Tuning key|Tuning keys; String winder; Bridge saddle; Saddle compensation|Compensated saddle; Nut width; Body wood|Tonewood`,
      deep: 'Piezo pickup|piezo; Preamp|pre-amp; Coil split; Blend knob; Phase switch; Fret slot; Nut slot; Bone saddle|saddle slot; Scoop|scooped cutaway; Pickup cover; Pickup ring; Neck block|tail block; Dot inlay|block inlay; Abalone inlay; Side dots',
      legendary: 'Kerfing',
    },
    facts: { Kerfing: 'Notched wooden strips glued inside an acoustic guitar to join the sides to the top and back.' },
  },
  {
    id: 'music-notation-symbol',
    category: 'music',
    prompt: 'Name a symbol or element of written music',
    qualifier: 'Things you can see on a printed music score: clefs, notes, rests, signs and markings',
    groups: {
      textbook: 'Treble clef|G clef; Bass clef|F clef; Staff|stave|staves; Note; Rest; Sharp; Flat; Natural; Bar line|barline|bar; Time signature; Key signature; Clef; Whole note|semibreve; Half note|minim; Quarter note|crotchet; Eighth note|quaver',
      honours: `Alto clef|C clef; Ledger line|leger line; Double bar line|double barline|double bar; Repeat sign|repeat; Accidental; Note head|notehead; Stem; Flag|tail; Beam; Dot|dotted note; Tie; Slur; Sixteenth note|semiquaver; Thirty-second note|demisemiquaver; Sixty-fourth note|hemidemisemiquaver;
        Breve; Fermata|pause; Accent; Staccato dot|staccato; Tenuto; Trill; Segno; Coda sign|coda; Crescendo hairpin|hairpin|crescendo; Decrescendo|diminuendo; Brace; Bracket; Triplet|tuplet; Grace note; Double sharp; Double flat; Tempo marking|metronome mark|metronome marking; Dynamic marking|dynamics;
        Common time|C time|Common time signature; Cut time|Alla breve sign; Sixteenth rest|Semiquaver rest; Bar number|Measure number; Tremolo; Double dot|Double-dotted; Final barline|End barline|Final bar line; Up bow|Down bow; Phrase mark; Instrument name; Dynamic hairpin`,
      rare: `Tenor clef; Mezzo-soprano clef; Soprano clef; Baritone clef; Percussion clef|neutral clef; Octave clef|8va clef; Whole rest|semibreve rest; Half rest|minim rest; Quarter rest|crotchet rest; Eighth rest|quaver rest; Multi-measure rest|multi-bar rest|multibar rest; Courtesy accidental|cautionary accidental;
        Volta bracket|first and second endings|volta; Repeat bar|repeat bars|repeat dots; Da capo marking|D.C.; Dal segno marking|D.S.; Mordent; Turn; Appoggiatura; Acciaccatura; Arpeggio sign|rolled chord|wavy line; Glissando line|gliss; Harmonic symbol|harmonic; Pedal marking|pedal; Marcato accent|marcato; Sforzando sign;
        Staccatissimo|wedge; Caesura|railroad tracks|breath mark; Octave sign|ottava|8va; Cue note|cue-size note; Lyrics; Chord symbol|chord name; Fingering|finger numbers; Bowing marks|bowing; Tablature|tab;
        Time signature numbers|Numerator; Una corda; Tre corde; Sostenuto pedal; Sustain pedal|Damper pedal; Soft pedal; Pedal up; Pedal down; Tenuto line; Wedge accent; Marcato sign; D.C. al Fine|DC al Fine; D.S. al Coda|DS al Coda; To Coda|Toward the Coda; Tempo change; Rit.|Rit; Accel.|Accel`,
      deep: 'Comma|breath comma; Slash notation|rhythm slashes; Neume; Tuplet bracket; Grand staff|great stave; System; Rehearsal mark|rehearsal letter; Tremolo slashes|tremolo strokes; Fall; Doit; Scoop sign; Shake; Plop',
      legendary: 'Ossia',
    },
    facts: { Ossia: 'A small extra staff printed above the main one to offer an easier or alternative way to play a passage.' },
  },
];
