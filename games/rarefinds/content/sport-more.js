module.exports = [
  {
    id: 'sport-ind-test-captain',
    category: 'sport',
    prompt: 'Name someone who has captained India in a Test match',
    qualifier: 'Anyone who led India in at least one men\'s Test, up to the end of 2025',
    answers: `
      C. K. Nayudu|CK Naidu|C. K. Naidu|Colonel C. K. Nayudu|CK Nayudu|Nayudu|Cottari Kanakaiya Nayudu; Iftikhar Ali Khan Pataudi|Nawab of Pataudi senior|Pataudi senior;
      Lala Amarnath|Lala Amar Nath|Amarnath; Vijay Hazare|Vijay Samuel Hazare|Hazare; Vinoo Mankad|Mulvantrai Himmatlal Mankad|Vinoo|Mankad; Ghulam Ahmed@Ghulam Ahmed (cricketer); Polly Umrigar|Pahlan Ratanji Umrigar|P. R. Umrigar|Umrigar;
      Hemu Adhikari|Adhikari; Dattajirao Gaekwad|Datta Gaekwad|Gaekwad; Pankaj Roy|Roy; Nari Contractor|Nariman Contractor|Contractor;
      Mansoor Ali Khan Pataudi|Nawab of Pataudi|Nawab Pataudi|Mansur Ali Khan Pataudi|Pataudi Jr|Mansoor Ali Khan|Tiger Pataudi|MAK Pataudi|Pataudi junior; Chandu Borde|Chandrakant Borde|Borde; Ajit Wadekar|Ajit Laxman Wadekar|Wadekar;
      Srinivas Venkataraghavan|Venkataraghavan S|S. Venkataraghavan|Venkataraghavan|Venkat; Sunil Gavaskar|Sunny|Sunil Manohar Gavaskar|Sunny G|Gavaskar|Sunny Gavaskar; Bishan Singh Bedi|Bishen Bedi|Bishen Singh Bedi|Bishan Singh|Bishan Bedi|Bedi;
      Gundappa Viswanath|G. R. Viswanath|GR Viswanath|Vishy|Viswanath G R|Vishwanath|Viswanath; Kapil Dev|Kapil Dev Nikhanj|Haryana Hurricane|Kapil Dev Ramlal Nikhanj|Kapil; Dilip Vengsarkar|Colonel Vengsarkar|Dilip Balwant Vengsarkar|Vengsarkar; Ravi Shastri|Ravishankar Shastri|Ravi Shankar Shastri|Shastri;
      Krishnamachari Srikkanth|K. Srikkanth|Krishnamachari Srikanth|Cheeka|Kris Srikanth|Srikanth|Kris Srikkanth|Srikkanth; Mohammad Azharuddin|Mohammed Azharuddin|Azharuddin|Azhar; Sachin Tendulkar|Master Blaster|SRT|Sachin Ramesh Tendulkar|God of Cricket|Tendlya|Sachin|Tendulkar;
      Sourav Ganguly|Prince of Kolkata|Prince of Calcutta|Maharaj|Sourav Chandidas Ganguly|Dada Ganguly|Saurav Ganguly|Ganguly|Dada; Rahul Dravid|The Wall|Jammy|Rahul Sharad Dravid|Mr Dependable|Dravid; Anil Kumble|Jumbo|Anil Radhakrishna Kumble|Kumble; Virender Sehwag|Veeru|Nawab of Najafgarh|Virender Sehwag Viru|Sehwag Viru|Sehwag|Viru;
      MS Dhoni|Captain Cool|MSD|Thala|M. S. Dhoni|Mahendra Singh Dhoni|Dhoni|Mahi; Virat Kohli|King Kohli|Chiku|Virat|Cheeku|Kohli; Ajinkya Rahane|Jinks|Ajinkya Madhukar Rahane|Ajinkya|Rahane; Rohit Sharma|Hitman|Rohit Gurunath Sharma|Rohit;
      KL Rahul|K. L. Rahul|Kannur Lokesh Rahul|Lokesh Rahul|Rahul; Jasprit Bumrah|Jasprit Jasbirsingh Bumrah|Boom Boom Bumrah|Boom Boom|Bumrah; Shubman Gill|Shubman|Shubhman Gill|Gill;
      Maharajkumar of Vizianagram|Vizzy|Vijaya Ananda Gajapati Raju|Vijay Anand|Maharajkumar Vizzy|Vizzy Vizianagram@Maharajkumar of Vizianagram`,
    legendary: ['C. K. Nayudu', 'Iftikhar Ali Khan Pataudi'],
    facts: {
      'C. K. Nayudu': 'India\'s first Test captain, at Lord\'s in 1932.',
      'Iftikhar Ali Khan Pataudi': 'Played Test cricket for both England and India, and captained India on the 1946 tour of England.',
    },
  },
  {
    id: 'sport-cricket-field-position',
    category: 'sport',
    prompt: 'Name a fielding position in cricket',
    qualifier: 'Named positions on a cricket field, including wicketkeeper and bowler',
    strip: ['fielder', 'position'],
    groups: {
      textbook: 'Slip|1st slip|first slip|slips; Gully|gully fielder; Point|point fielder; Cover|cover fielder|cover point; Mid-off|midoff|mid off; Mid-on|midon|mid on; Midwicket|midwicket fielder|mid-wicket|mid wicket; Square leg|squareleg; Fine leg; Third man|thirdman; Wicketkeeper|WK|wicket keeper|keeper',
      honours: `Long on|deep mid-on; Long off|deep mid-off; Silly point; Short leg|bat pad; Extra cover; Deep midwicket|deep mid-wicket; Deep square leg|deep square; Long leg; Deep cover;
        Backward point; Cow corner; Bowler; Deep point; Short third man|short third; Leg slip; Silly mid-on; Silly mid-off`,
      rare: `Short midwicket|short mid-wicket; Deep extra cover; Sweeper|sweeper fielder|sweeper boundary|sweeper cover; Short fine leg; Leg gully; Second slip|2nd slip; Third slip|3rd slip;
        Short cover; Short mid-on; Short mid-off; Deep backward square leg|deep backward square; Long stop; Straight hit; Wide long on; Wide long off;
        Fourth slip|4th slip; Deep fine leg|deep fine; Deep third man|deep third; Short square leg|short-square-leg; Deep backward point|deep backward-point; Wide slip|wide-slip; Forward square leg|forward-square-leg; Backward short leg|backward-short-leg; Short extra cover|short extra; Cover slip|cover-slip; Short fine|short-fine; Wide mid-off|wide-mid-off|wide mid off`,
      deep: 'Backward square leg|backward square; Forward short leg; Square cover; Forward point; Sweeper cover point; Deep forward square leg',
      legendary: 'Fly slip|flyslip',
    },
    facts: { 'Fly slip': 'A slip fielder stationed much deeper than normal, to catch edges that carry a long way.' },
  },
  {
    id: 'sport-cricket-dismissal',
    category: 'sport',
    prompt: 'Name a way a batter can be out in cricket',
    qualifier: 'The modes of dismissal in the Laws of Cricket, including ones since merged or renamed',
    closed: 11,
    groups: {
      textbook: 'Bowled|bold|clean bowl|castled|bowled out|bowled him|clean bowled; Caught|caught out|caught behind|caught and bowled|c&b|caught behind the wicket|caught at slip|caught in the deep|catch|catch out; LBW|l.b.w.|leg before the wicket|leg before wicket|leg before; Run out|run out Mankad|Mankad|Mankading|mankaded|runout; Stumped|stump out|stumped out|stumping',
      honours: 'Hit wicket|hitwicket|hit the wicket|hit his own wicket|hit own wicket',
      rare: 'Obstructing the field|obstruction|obstruct the field|obstructed the field|obstructing field|obstructing; Timed out|time out|timeout',
      deep: 'Handled the ball|handle the ball|handled ball|handling the ball; Hit the ball twice|hit twice|hitting the ball twice|hit ball twice|double hit ball|double hit',
      legendary: 'Retired out|retire out',
    },
    facts: { 'Retired out': 'A batter who walks off without the umpire or opposing captain\'s consent and does not return is out, not "retired hurt".' },
  },
  {
    id: 'sport-pl-club',
    category: 'sport',
    prompt: 'Name a club that has played in the English Premier League',
    qualifier: 'Any club to play at least one top-flight Premier League season since 1992, up to the 2025-26 season',
    strip: ['fc', 'football club', 'afc'],
    answers: `
      Arsenal|Gunners|Arsenal FC|AFC Arsenal|Arsenal Football Club|Gooners@Arsenal F.C.; Aston Villa|AVFC|Villans|Villa FC|Aston Villa FC|Villa@Aston Villa F.C.; Barnsley|Tykes@Barnsley F.C.; Birmingham City|Brum|Birmingham FC|Birmingham@Birmingham City F.C.;
      Blackburn Rovers|Blackburn Rovers FC|Blackburn@Blackburn Rovers F.C.; Blackpool|Tangerines|Seasiders@Blackpool F.C.; Bolton Wanderers|Trotters|Bolton@Bolton Wanderers F.C.;
      Bournemouth|Cherries|AFC Bournemouth FC|AFC Bournemouth@AFC Bournemouth; Bradford City|Bantams|Bradford@Bradford City A.F.C.; Brentford|Bees|Brentford FC@Brentford F.C.;
      Brighton & Hove Albion|Seagulls|Brighton FC|Brighton and Hove|Brighton Hove Albion|BHAFC|Brighton|Brighton and Hove Albion@Brighton & Hove Albion F.C.; Burnley|Clarets|Burnley FC@Burnley F.C.;
      Cardiff City|Bluebirds|Cardiff@Cardiff City F.C.; Charlton Athletic|Addicks|Valiants|Charlton@Charlton Athletic F.C.; Chelsea|Blues|CFC|Chelsea FC|Pensioners@Chelsea F.C.;
      Coventry City|Sky Blues|Coventry@Coventry City F.C.; Crystal Palace|Eagles|Crystal Palace FC|CPFC|Palace@Crystal Palace F.C.; Derby County|Rams|Derby@Derby County F.C.;
      Everton|Toffees|Everton FC|EFC@Everton F.C.; Fulham|Cottagers|Fulham FC@Fulham F.C.; Huddersfield Town|Terriers|Huddersfield@Huddersfield Town A.F.C.; Hull City|Tigers|Hull@Hull City A.F.C.;
      Ipswich Town|Tractor Boys|Ipswich FC|Ipswich@Ipswich Town F.C.; Leeds United|Leeds Utd|The Whites|LUFC|Leeds FC|Leeds@Leeds United F.C.; Leicester City|Foxes|LCFC|Leicester FC|Leicester@Leicester City F.C.;
      Liverpool|Reds|LFC|Liverpool FC@Liverpool F.C.; Luton Town|Hatters|Luton FC|Luton@Luton Town F.C.; Manchester City|Citizens|MCFC|Manchester City FC|Man City@Manchester City F.C.;
      Manchester United|Man U|Red Devils|MUFC|Manchester Utd|Man United|Man Utd@Manchester United F.C.; Middlesbrough|Smoggies|Boro@Middlesbrough F.C.;
      Newcastle United|Magpies|NUFC|Toon|Newcastle Utd|Newcastle FC|Newcastle@Newcastle United F.C.; Norwich City|Canaries|Norwich FC|Norwich@Norwich City F.C.;
      Nottingham Forest|Notts Forest|NFFC|Nottm Forest|Nottingham Forest FC|Forest@Nottingham Forest F.C.; Oldham Athletic|Oldham@Oldham Athletic A.F.C.; Portsmouth|Pompey@Portsmouth F.C.;
      Queens Park Rangers|Hoops|QPR@Queens Park Rangers F.C.; Reading|Royals|Reading FC@Reading F.C.; Sheffield United|Blades|Sheffield Utd|Sheff Utd|SUFC@Sheffield United F.C.;
      Sheffield Wednesday|Owls|Sheff Wed|Wednesday|SWFC@Sheffield Wednesday F.C.; Southampton|Saints|Southampton FC|SFC@Southampton F.C.; Stoke City|Potters|Stoke FC|Stoke@Stoke City F.C.;
      Sunderland|Black Cats|Sunderland AFC|SAFC@Sunderland A.F.C.; Swansea City|Swans|Swansea FC|Swansea@Swansea City A.F.C.; Swindon Town|Robins|Swindon@Swindon Town F.C.;
      Tottenham Hotspur|THFC|Lilywhites|Spurs FC|Tottenham FC|Tottenham|Spurs@Tottenham Hotspur F.C.; Watford|Hornets|Watford FC@Watford F.C.; West Bromwich Albion|WBA|Baggies|The Albion|West Brom@West Bromwich Albion F.C.;
      West Ham United|Hammers|Irons|WHUFC|West Ham Utd|West Ham@West Ham United F.C.; Wigan Athletic|Latics|Wigan FC|Wigan@Wigan Athletic F.C.; Wimbledon|Dons|Crazy Gang|Wimbledon FC@Wimbledon F.C.;
      Wolverhampton Wanderers|Wolves FC|Wolves@Wolverhampton Wanderers F.C.`,
    legendary: ['Swindon Town', 'Barnsley'],
    facts: {
      'Swindon Town': 'Spent just the 1993-94 season in the Premier League, conceding 100 goals and going straight back down.',
      Barnsley: 'Played a single Premier League season, 1997-98, and finished bottom.',
    },
  },
  {
    id: 'sport-laliga-club',
    category: 'sport',
    prompt: 'Name a club that has played in Spain\'s top division, La Liga',
    qualifier: 'Any club to play at least one top-flight season since La Liga began in 1929, up to 2025',
    strip: ['fc', 'cf', 'club de futbol'],
    answers: `
      Real Madrid|Los Blancos|Los Merengues|RMA|Real Madrid CF|Madrid CF|Real|Madrid@Real Madrid CF; FC Barcelona|FCB|Blaugrana|Cules|Culers|Barca FC|Futbol Club Barcelona|FC Barca|Barcelona|Barca|Barça@FC Barcelona; Atlético Madrid|Atletico|Los Colchoneros|Athletico Madrid|Atletico Madrid|Atleti|Atlético de Madrid@Atlético Madrid;
      Sevilla|Sevilla FC|Los Nervionenses|Sevilla CF@Sevilla FC; Real Betis|Los Verdiblancos|Real Betis Balompié|Betis FC|Betis@Real Betis; Valencia|Los Che|Valencia FC|Valencia CF@Valencia CF; Villarreal|Yellow Submarine|Villarreal FC|Villarreal CF|Submarino Amarillo@Villarreal CF;
      Athletic Bilbao|Los Leones|Bilbao|Athletic Club Bilbao|Athletic Club|Athletic@Athletic Bilbao; Real Sociedad|La Real|Real Sociedad San Sebastian|San Sebastian|Sociedad@Real Sociedad; Celta Vigo|RC Celta|Real Club Celta|Celta|Celta de Vigo@RC Celta de Vigo;
      Espanyol|RCD Espanyol|Periquitos|Real Club Deportivo Espanyol|Español@RCD Espanyol; Getafe|Getafe FC|Getafe CF@Getafe CF; Osasuna|CA Osasuna|Los Rojillos|Club Atletico Osasuna@CA Osasuna; Mallorca|RCD Mallorca|Los Bermellones|Real Mallorca@RCD Mallorca; Rayo Vallecano|Franjirrojos|Vallecano|Rayo@Rayo Vallecano;
      Alavés|Glorioso|Alaves|Deportivo Alavés@Deportivo Alavés; Girona|Girona FC@Girona FC; Las Palmas|UD Las Palmas@UD Las Palmas; Cádiz|Cadiz CF|Cadiz FC|Cadiz@Cádiz CF;
      Granada|Granada CF@Granada CF; Almería|UD Almeria|Almeria@UD Almería; Elche|Elche CF@Elche CF; Levante|Levante UD|Granotas@Levante UD; Eibar|SD Eibar@SD Eibar; Leganés|CD Leganes|Leganes@CD Leganés;
      Valladolid|Pucela|Real Valladolid CF|Real Valladolid@Real Valladolid; Deportivo La Coruña|RC Deportivo|Deportivo de La Coruna|Deportivo|Depor|La Coruña@Deportivo de La Coruña; Málaga|Malaga CF|Malaga FC|Malaga@Málaga CF;
      Real Zaragoza|Real Zaragoza SAD|Zaragoza@Real Zaragoza; Racing Santander|Racing de Santander|Racing@Racing de Santander;
      Sporting Gijón|Real Sporting|Gijon|Sporting de Gijon|Sporting Gijon|Sporting@Sporting de Gijón; Real Oviedo|Oviedo@Real Oviedo; Tenerife|CD Tenerife@CD Tenerife;
      Hércules|Hercules@Hércules CF; Numancia@CD Numancia; Recreativo Huelva|Recreativo|Recreativo de Huelva@Recreativo de Huelva;
      Xerez@Xerez CD; Real Murcia|Murcia@Real Murcia; Albacete|Albacete Balompie@Albacete Balompié; Salamanca|UD Salamanca@UD Salamanca;
      Compostela|SD Compostela@SD Compostela; Logroñés|Logrones@CD Logroñés; Mérida|Merida@CP Mérida; Lleida@UE Lleida;
      Extremadura@CF Extremadura; Burgos@Burgos CF; Badajoz@CD Badajoz; Córdoba|Cordoba CF|Cordoba@Córdoba CF; Castellón|CD Castellon|Castellon@CD Castellón;
      Huesca|SD Huesca@SD Huesca; Gimnàstic de Tarragona|Gimnastic|Nastic|Gimnastic de Tarragona@Gimnàstic de Tarragona; Real Jaén|Real Jaen|Jaen@Real Jaén; Ourense|CD Ourense@CD Ourense; Sabadell|CE Sabadell@CE Sabadell FC; Real Unión|Real Union@Real Unión; Cultural Leonesa|Cultural y Deportiva Leonesa@Cultural y Deportiva Leonesa; Pontevedra|Pontevedra CF@Pontevedra CF; Terrassa|Terrassa FC@Terrassa FC; Real Avilés|Real Aviles@Real Avilés Industrial CF; Condal|CD Condal@CD Condal; Alcoyano|CD Alcoyano@CD Alcoyano; Arenas Club|Arenas de Getxo@Arenas Club de Getxo; Atlético Tetuán|Atletico Tetuan@Atlético Tetuán; Racing Ferrol|Racing de Ferrol@Racing de Ferrol`,
    legendary: ['Xerez', 'Mérida'],
    facts: {
      Xerez: 'The Andalusian club\'s only top-flight season was 2009-10.',
      Mérida: 'A club from Extremadura that reached La Liga for the 1995-96 season.',
    },
  },
  {
    id: 'sport-wc-host',
    category: 'sport',
    prompt: 'Name a country that has hosted, or been awarded, the men\'s FIFA World Cup',
    qualifier: 'Hosts or co-hosts from 1930 to 2026, plus countries already awarded 2030 and 2034',
    closed: 23,
    answers: `
      Uruguay|Uruguay hosts|Oriental Republic of Uruguay; Italy|Italia; France|Francia; Brazil|Brasil; Switzerland|Swiss|Suisse; Sweden|Sverige; Chile; England|UK|United Kingdom|Britain|Great Britain|English; Mexico|Mexico hosts|Mexique; Germany|Deutschland|FRG|BRD|Federal Republic of Germany|West Germany; Argentina; Spain|Espana;
      United States|United States of America|U.S.|U.S.A.|the States|USA|US|America; South Korea|Republic of Korea|S Korea|Korea Republic|South Korea hosts|Korea; Japan|Nippon; South Africa|RSA|SA|Rainbow Nation; Russia|Russian Federation|Rossiya; Qatar|State of Qatar; Canada|Canada hosts; Portugal; Morocco|Maroc|Kingdom of Morocco; Paraguay; Saudi Arabia|KSA|Saudi|Kingdom of Saudi Arabia`,
    legendary: ['Sweden', 'Chile'],
    facts: {
      Sweden: 'Hosted 1958, where a 17-year-old Pelé helped Brazil win the first of five titles.',
      Chile: 'Hosted 1962 and finished third.',
    },
  },
  {
    id: 'sport-ballon-dor',
    category: 'sport',
    prompt: 'Name a men\'s Ballon d\'Or winner',
    qualifier: 'Men\'s Ballon d\'Or winners from 1956 to 2025',
    answers: `
      Stanley Matthews|Sir Stanley Matthews|Matthews; Alfredo Di Stéfano|Alfredo|Alfredo Stefano Di Stefano|Saeta Rubia|Blond Arrow|Di Stefano|Alfredo Di Stefano; Raymond Kopa|Kopaszewski|Raymond Kopaszewski|Kopa; Omar Sívori|Enrique Omar Sivori|Sivori|Omar Sivori;
      Josef Masopust|Masopust; Lev Yashin|Black Spider|Black Panther|Lev Ivanovich Yashin|Yashin; Denis Law; Eusébio|Eusebio da Silva Ferreira|Black Pearl|Black Panther Eusebio|Eusebio; Flórián Albert|Florian Albert; Bobby Charlton|Sir Bobby Charlton|Robert Charlton|Charlton;
      George Best|Georgie Best|Fifth Beatle|Best; Gianni Rivera|Rivera; Gerd Müller|Gerhard Müller|Der Bomber|Bomber der Nation|Gerd Muller|Muller; Johan Cruyff|Cruijff|Johan Cruijff|Hendrik Johannes Cruijff|Cruyff; Franz Beckenbauer|Der Kaiser|Kaiser Franz|Kaiser|Beckenbauer;
      Oleg Blokhin|Blokhin; Allan Simonsen|Simonsen; Kevin Keegan|Keegan; Karl-Heinz Rummenigge|Rummenigge; Paolo Rossi|Pablito|Paolo Rossi footballer;
      Michel Platini|Le Roi|Platoche|Platini; Igor Belanov|Belanov; Ruud Gullit|Black Tulip|Gullit; Marco van Basten|Basten|Van Basten; Lothar Matthäus|Matthaus|Lothar Matthaus;
      Jean-Pierre Papin|Papin; Roberto Baggio|Roby Baggio|Il Divin Codino|Divine Ponytail|Baggio; Hristo Stoichkov|Hristo Stoitchkov|Stoitchkov|Stoichkov; George Weah|George Opong Weah|Weah; Matthias Sammer|Sammer;
      Ronaldo|Ronaldo Nazário|R9|Ronaldo Luís Nazário de Lima@Ronaldo (Brazilian footballer); Zinedine Zidane|Zidane|Zizou;
      Rivaldo|Rivaldo Vítor Borba Ferreira; Luís Figo|Figo Luis|Luis Filipe Madeira Caeiro Figo|Figo|Luis Figo; Michael Owen|Owen; Pavel Nedvěd|Nedved|Pavel Nedved; Andriy Shevchenko|Andrei Shevchenko|Shevchenko|Sheva;
      Fabio Cannavaro|Il Muro di Berlino|Cannavaro; Kaká|Ricardo Kaká|Ricardo Izecson dos Santos Leite|Kaka; Cristiano Ronaldo|Cristiano|Ronaldo CR7|Cristiano Ronaldo dos Santos Aveiro|Cris Ronaldo|Portugal Ronaldo|CR7; Lionel Messi|Leo Messi|Leo|La Pulga|Lionel Andrés Messi|Messi; Luka Modrić|Modric|Luka Modric;
      Karim Benzema|Karim|Big Benz|Benzema; Rodri|Rodrigo Hernández|Rodrigo Hernandez Cascante; Ousmane Dembélé|Ousmane|Dembele|Ousmane Dembele;
      Ronaldinho|Ronaldinho Gaúcho|Ronaldinho Gaucho|R10|Dinho@Ronaldinho`,
    legendary: ['Igor Belanov', 'Omar Sívori'],
    facts: {
      'Igor Belanov': 'Won the 1986 award after a hat-trick for the Soviet Union against Belgium at the World Cup.',
      'Omar Sívori': 'The 1961 winner, an Argentine-born forward who played for Italy and Juventus.',
    },
  },
  {
    id: 'sport-f1-team',
    category: 'sport',
    prompt: 'Name a team that has entered the Formula One World Championship',
    qualifier: 'Constructors under any of their names, 1950 to 2025',
    strip: ['f1', 'f1 team', 'racing', 'team'],
    answers: `
      Ferrari|Scuderia|Prancing Horse|Ferrari F1|Scuderia Ferrari HP|Scuderia Ferrari@Scuderia Ferrari; McLaren|McLaren Racing|McLaren F1|McLaren Mercedes@McLaren; Williams|Williams F1|Williams Grand Prix Engineering|WGPE|Williams Racing@Williams Racing; Red Bull|RBR|Oracle Red Bull Racing|RB Racing|Red Bull Racing@Red Bull Racing;
      Mercedes|Mercedes-AMG Petronas|Mercedes AMG|Mercedes F1|Silver Arrows|Mercedes GP|Mercedes-Benz@Mercedes-Benz in Formula One; Lotus|Classic Lotus|Team Lotus@Team Lotus; Brabham|Brabham Racing Organisation|Motor Racing Developments|MRD@Brabham; Tyrrell|Tyrrell Racing Organisation|Tyrrell Racing@Tyrrell Racing;
      Benetton|Benetton Formula|Benetton Racing@Benetton Formula; Renault|Renault F1|Renault Sport F1|Renault Sport@Renault in Formula One; Alpine|BWT Alpine|Alpine F1 Team|Alpine Racing|Alpine F1@Alpine F1 Team; Aston Martin|Aston Martin Aramco|AMR|Aston Martin Racing@Aston Martin in Formula One;
      Haas|MoneyGram Haas|Haas F1 Team|Haas Racing|Haas F1@Haas F1 Team; Alfa Romeo|Alfa Romeo Racing|Alfa Romeo Sauber@Alfa Romeo in Formula One; Sauber|Sauber Motorsport|Kick Sauber|Stake F1 Team|Audi F1|Audi@Sauber Motorsport; Toro Rosso|STR|Scuderia Toro Rosso@Scuderia Toro Rosso;
      AlphaTauri|Alpha Tauri|AT|Scuderia AlphaTauri@Scuderia AlphaTauri; Racing Bulls|VCARB|Visa Cash App Racing Bulls|Visa Cash App RB|RB@Racing Bulls; Jordan|Jordan F1|Eddie Jordan Racing|Jordan Grand Prix@Jordan Grand Prix;
      Minardi|Minardi F1|Scuderia Minardi@Minardi; Jaguar|Jaguar F1|Jaguar Racing@Jaguar Racing (Formula One); Stewart|Stewart F1|SGP|Stewart Grand Prix@Stewart Grand Prix; BAR|BAR Honda|BAR F1|British American Racing@British American Racing;
      Honda|Honda F1|Honda Racing F1|Honda Racing@Honda in Formula One; Toyota|Toyota F1|Toyota Racing|Panasonic Toyota Racing@Toyota in Formula One; BMW Sauber|BMW|BMW F1@BMW Sauber; Force India|Sahara Force India|Spyker Force India@Force India; Racing Point|BWT Racing Point|SportPesa Racing Point@Racing Point F1 Team;
      Spyker|Spyker F1@Spyker F1; Midland|MF1|MF1 Racing|Midland F1 Racing@Midland F1 Racing; Super Aguri|SA@Super Aguri F1; Caterham|Caterham F1|Lotus Racing|Caterham F1 Team@Caterham F1; Marussia|Virgin Racing|Virgin|Manor Marussia|Marussia F1|Manor F1|Manor|Manor Racing@Manor Motorsport; 
      HRT|HRT F1|Hispania F1|Hispania Racing|Hispania@Hispania Racing; Arrows|Footwork|Footwork Arrows|Arrows Grand Prix|Arrows F1@Arrows Grand Prix International; Ligier|Equipe Ligier|Ligier F1@Ligier;
      Prost|Prost F1|Prost Grand Prix@Prost Grand Prix; Lotus F1|Lotus Renault|Lotus Renault GP|Lotus F1 Team@Lotus F1; Cooper|Cooper Car Company|Cooper F1|Cooper Racing@Cooper Car Company; BRM|British Racing Motors@British Racing Motors;
      Matra|Matra Sports|Matra F1@Matra; March|March F1|March Engineering@March Engineering; Hesketh|Hesketh Racing@Hesketh Racing; Wolf|Wolf Racing|Walter Wolf Racing@Walter Wolf Racing;
      Shadow|Shadow Racing Cars@Shadow Racing Cars; Surtees|Surtees Racing Organisation|Team Surtees@Surtees Racing Organisation; Vanwall|Vanwall F1@Vanwall; Maserati@Maserati in Formula One;
      Cadillac|Cadillac F1 Team|Cadillac Formula One|Cadillac F1@Cadillac in Formula One; Osella|Osella F1|Osella Squadra Corse@Osella; Zakspeed@Zakspeed; Larrousse|Larrousse F1|Lola Larrousse@Larrousse;
      Brawn|Brawn F1|BrawnGP|Brawn GP@Brawn GP; Ensign|Ensign Racing@Ensign Racing; Fittipaldi|Fittipaldi Automotive|Copersucar|Copersucar Fittipaldi@Fittipaldi Automotive; Penske|Penske Racing|Penske F1@Penske Racing; Lola|Lola Cars|Lola F1|Lola Mastercard@Lola Cars;
      Toleman|Toleman Group Motorsport@Toleman; ATS|ATS Wheels|Team ATS@ATS Wheels; AGS|Automobiles Gonfaronnaises Sportives@Automobiles Gonfaronnaises Sportives; EuroBrun|Euro Brun@EuroBrun; Onyx|Onyx Grand Prix@Onyx Grand Prix; Leyton House|Leyton House Racing|March Leyton House@Leyton House Racing; Andrea Moda|Andrea Moda Formula@Andrea Moda Formula; Simtek|Simtek Grand Prix@Simtek; Pacific|Pacific Grand Prix|Pacific Racing@Pacific Grand Prix; Forti|Forti Corse|Fortis@Forti; Theodore|Theodore Racing@Theodore Racing; RAM|RAM Racing|Skoal Bandit@RAM Racing; Connaught|Connaught Engineering@Connaught Engineering; Gordini|Equipe Gordini@Gordini; Porsche|Porsche F1@Porsche in motorsport; Spirit|Spirit Racing@Spirit Racing; Eagle|Anglo American Racers@All American Racers; Politoys|Frank Williams Racing Cars@Frank Williams Racing Cars; Token|Token Racing@Token Racing; Embassy Hill|Hill|GRD@Embassy Hill`,
    legendary: ['Brawn', 'Vanwall'],
    facts: {
      Brawn: 'Raced for a single season, 2009, and won both the drivers\' and constructors\' titles.',
      Vanwall: 'A British team that won the first Constructors\' Championship, in 1958.',
    },
  },
  {
    id: 'sport-f1-champion',
    category: 'sport',
    prompt: 'Name a Formula One World Drivers\' Champion',
    qualifier: 'Every drivers\' champion from 1950 to 2025',
    answers: `
      Giuseppe Farina|Dr Giuseppe Farina|Giuseppe Nino Farina|Nino Farina|Farina; Juan Manuel Fangio|El Chueco|Maestro|Juan Fangio|Fangio Juan Manuel|Fangio Juan|Manuel Fangio|J. M. Fangio|Fangio; Alberto Ascari|Ciccio|Ascari; Mike Hawthorn|John Michael Hawthorn|Mike Hawthorne|Hawthorne|Hawthorn; Jack Brabham|Sir Jack Brabham|Black Jack|Black Jack Brabham|Brabham;
      Phil Hill|Philip Hill|Philip Toll Hill; Graham Hill|Mr Monaco|Norman Graham Hill; Jim Clark|James Clark|Jimmy Clark|Clark; John Surtees|Big John|Surtees; Denny Hulme|The Bear|Denis Hulme|Denis Clive Hulme|Hulme; Jackie Stewart|Sir Jackie Stewart|Flying Scot|John Young Stewart|Stewart; Jochen Rindt|Karl Jochen Rindt|Rindt;
      Emerson Fittipaldi|Emmo|Emerson|Fittipaldi; Niki Lauda|Nikolaus Andreas Lauda|Andreas Nikolaus Lauda|The Rat|Lauda; James Hunt|Hunt the Shunt|James Simon Wallis Hunt|Hunt; Mario Andretti|Mario Gabriele Andretti|Andretti; Jody Scheckter|Jody|Jody David Scheckter|Scheckter;
      Alan Jones|Alan Stanley Jones@Alan Jones (racing driver); Nelson Piquet|Nelson Piquet Souto Maior|Nelson Piquet Sr|Piquet; Keke Rosberg|Keijo Rosberg|Keijo Erik Rosberg|Flying Finn Keke; Alain Prost|The Professor|Alain Marie Pascal Prost|Prost; Ayrton Senna|Ayrton|Ayrton Senna da Silva|Magic Senna|Magic|Senna; Nigel Mansell|Sir Nigel Mansell|Il Leone|Nigel Ernest James Mansell|Our Nige|Mansell;
      Michael Schumacher|Schumi|Michael|Red Baron|Der Kerpener|Schumacher; Damon Hill|Damon Graham Devereux Hill; Jacques Villeneuve|Villeneuve|Jacques Joseph Charles Villeneuve; Mika Häkkinen|The Flying Finn|Hakkinen Mika|Mika Pauli Häkkinen|Mika Hakkinen|Hakkinen|Häkkinen;
      Fernando Alonso|Nano|El Nano|Fernando Alonso Díaz|Alonso; Kimi Räikkönen|Iceman|Kimi|Raikkonen Kimi|Kimi-Matias Räikkönen|Kimi Raikkonen|Raikkonen|Räikkönen; Lewis Hamilton|Sir Lewis Hamilton|Lewis|Lewis Carl Davidson Hamilton|LH44|Hamilton; Jenson Button|Jenson Alexander Lyons Button|Button;
      Sebastian Vettel|Seb|Seb Vettel|Vettel; Nico Rosberg|Nico|Nicolas Erik Rosberg; Max Verstappen|Max|Mad Max|Max Emilian Verstappen|Verstappen; Lando Norris|Lando|Norris`,
    legendary: ['Giuseppe Farina', 'Mike Hawthorn'],
    facts: {
      'Giuseppe Farina': 'Won the very first Formula One World Championship, in 1950.',
      'Mike Hawthorn': 'Became Britain\'s first F1 champion in 1958 and retired weeks later, dying in a road accident in 1959.',
    },
  },
  {
    id: 'sport-f1-circuit',
    category: 'sport',
    prompt: 'Name a circuit that has hosted a Formula One race',
    qualifier: 'Any track used for a World Championship Grand Prix, 1950 to 2025',
    strip: ['circuit', 'raceway', 'international circuit', 'grand prix'],
    answers: `
      Silverstone|Silverstone Circuit@Silverstone Circuit; Monza|Temple of Speed|Monza Circuit|Autodromo di Monza|Autodromo Nazionale Monza@Monza Circuit; Spa-Francorchamps|Francorchamps|Spa|Circuit de Spa-Francorchamps@Circuit de Spa-Francorchamps;
      Monaco|Circuit de Monaco|Monte Carlo@Circuit de Monaco; Suzuka|Suzuka International Racing Course|Suzuka Circuit@Suzuka International Racing Course;
      Interlagos|Sao Paulo|Autódromo José Carlos Pace|Autodromo Jose Carlos Pace@Autódromo José Carlos Pace; Circuit of the Americas|Austin|Circuit of Americas|Austin circuit|COTA@Circuit of the Americas;
      Red Bull Ring|A1-Ring|Spielberg@Red Bull Ring; Hungaroring|Budapest@Hungaroring; Zandvoort|Circuit Park Zandvoort|Circuit Zandvoort@Circuit Zandvoort; Imola|San Marino|Imola Circuit|Autodromo Internazionale Enzo e Dino Ferrari|Autodromo Enzo e Dino Ferrari@Imola Circuit;
      Albert Park|Albert Park Circuit|Melbourne@Albert Park Circuit; Marina Bay|Marina Bay Street Circuit|Singapore@Marina Bay Street Circuit;
      Bahrain International Circuit|BIC|Sakhir circuit|Sakhir|Bahrain@Bahrain International Circuit; Yas Marina|Yas Island|Yas Marina Circuit|Abu Dhabi@Yas Marina Circuit;
      Jeddah Corniche Circuit|Jeddah Street Circuit|Jeddah@Jeddah Corniche Circuit; Lusail|Qatar|Losail International Circuit|Losail|Lusail International Circuit@Lusail International Circuit;
      Baku City Circuit|Baku@Baku City Circuit; Circuit Gilles Villeneuve|Ile Notre-Dame|Montreal|Montréal@Circuit Gilles Villeneuve;
      Autódromo Hermanos Rodríguez|Mexico City|Hermanos Rodriguez@Autódromo Hermanos Rodríguez; Circuit de Barcelona-Catalunya|Circuit de Catalunya|Barcelona Catalunya|Barcelona|Catalunya|Montmeló@Circuit de Barcelona-Catalunya;
      Shanghai International Circuit|Shanghai@Shanghai International Circuit; Las Vegas Strip Circuit|Vegas|Las Vegas@Las Vegas Strip Circuit;
      Miami International Autodrome|Hard Rock Stadium circuit|Miami@Miami International Autodrome; Nürburgring|Nürburg|Nordschleife|Green Hell|Nuerburgring|Nurburgring@Nürburgring; Hockenheimring|Hockenheim Ring|Hockenheim@Hockenheimring;
      Magny-Cours|Nevers|Circuit de Nevers Magny-Cours@Circuit de Nevers Magny-Cours; Paul Ricard|Le Castellet|Paul Ricard Circuit|Circuit Paul Ricard@Circuit Paul Ricard;
      Sepang|Sepang International Circuit@Sepang International Circuit; Istanbul Park|Istanbul|Intercity Istanbul Park@Istanbul Park; Sochi Autodrom|Sochi Autodrome|Sochi@Sochi Autodrom;
      Mugello|Mugello Circuit|Autodromo del Mugello@Mugello Circuit; Portimão|Algarve|Autodromo Internacional do Algarve|Algarve International Circuit|Portimao@Algarve International Circuit; Kyalami@Kyalami;
      Brands Hatch|Brands|Brands Hatch Circuit@Brands Hatch; Österreichring|Osterreich Ring|Osterreichring|Zeltweg@Österreichring; Watkins Glen|Watkins Glen International@Watkins Glen International;
      Indianapolis Motor Speedway|Indianapolis 500 circuit|Indy 500 track|Brickyard|Indianapolis|Indy@Indianapolis Motor Speedway; Fuji Speedway|Fuji International Speedway|Fuji@Fuji Speedway;
      Buddh International Circuit|BIC Noida|Buddh Circuit|Jaypee Group Circuit|Buddh|Greater Noida@Buddh International Circuit; Valencia Street Circuit|European GP Valencia|Valencia@Valencia Street Circuit;
      Korea International Circuit|KIC|Yeongam@Korea International Circuit; Adelaide Street Circuit|Adelaide@Adelaide Street Circuit;
      Jerez|Circuito de Jerez Angel Nieto|Jerez de la Frontera|Circuito de Jerez@Circuito de Jerez; Estoril|Autódromo do Estoril|Circuito do Estoril@Circuito do Estoril; Jarama|Circuito del Jarama RACE|Circuito del Jarama@Circuito del Jarama;
      Montjuïc|Circuit de Montjuïc|Montjuïc Park|Montjuic@Montjuïc circuit; Dijon-Prenois|Prenois|Circuit de Dijon|Dijon@Dijon-Prenois; Zolder|Circuit Terlaemen|Circuit Zolder@Circuit Zolder;
      Aintree|Aintree Circuit|Aintree Racecourse@Aintree Motor Racing Circuit; Pescara|Pescara Circuit|Circuito di Pescara@Pescara Circuit; Sebring|Sebring International Raceway|Sebring Raceway@Sebring International Raceway; Anderstorp|Scandinavian Raceway|Anderstorp Raceway@Scandinavian Raceway;
      Reims-Gueux|Gueux|Circuit de Reims|Reims@Reims-Gueux; Circuit de Charade|Charade Circuit|Clermont-Ferrand|Charade@Circuit de Charade; Bremgarten|Bremgarten Circuit|Circuit Bremgarten@Circuit Bremgarten;
      Nivelles|Nivelles-Baulers|Circuit Nivelles@Nivelles-Baulers; Detroit Street Circuit|Detroit@Detroit Street Circuit; Long Beach|Long Beach Grand Prix@Long Beach Grand Prix; Donington Park|Donington@Donington Park;
      Mosport|Mosport Park|Mosport International Raceway|Canadian Tire Motorsport Park@Canadian Tire Motorsport Park; Avus|Automobil-Verkehrs- und Übungsstraße@AVUS; Pedralbes|Pedralbes Circuit|Pedralbes Barcelona@Pedralbes Circuit;
      Rouen-Les-Essarts|Rouen|Essarts|Les Essarts@Rouen-Les-Essarts; Mont-Tremblant|Circuit Mont-Tremblant|Mont Tremblant@Circuit Mont-Tremblant; Riverside|Riverside International Raceway@Riverside International Raceway; Jacarepaguá|Jacarepagua|Autódromo Internacional Nelson Piquet|Rio de Janeiro circuit@Autódromo Internacional Nelson Piquet; Buenos Aires|Autódromo Oscar y Juan Gálvez|Autodromo Oscar Alfredo Galvez|Argentine GP circuit@Autódromo Oscar y Juan Gálvez; TI Circuit Aida|Aida|TI Aida|Okayama@Okayama International Circuit; Monsanto|Monsanto Park Circuit|Lisbon@Circuito de Monsanto; Boavista|Porto|Circuito da Boavista|Oporto@Circuito da Boavista; Prince George Circuit|East London|Prince George@Prince George Circuit; Caesars Palace|Caesars Palace Grand Prix|Caesars Palace Las Vegas@Caesars Palace Grand Prix; Phoenix|Phoenix Street Circuit|Phoenix Grand Prix@Phoenix Street Circuit; Dallas|Fair Park Dallas|Dallas Grand Prix@Dallas Grand Prix`,
    legendary: ['Buddh International Circuit', 'Pescara'],
    facts: {
      'Buddh International Circuit': 'India\'s Formula One track near Delhi hosted the Indian Grand Prix from 2011 to 2013.',
      Pescara: 'At about 25 km, the longest circuit ever used for a Formula One race, in 1957.',
    },
  },
  {
    id: 'sport-olympic-host-city',
    category: 'sport',
    prompt: 'Name a city that has hosted the Olympic Games',
    qualifier: 'Summer or Winter Games host cities, 1896 to 2032 (Paris 2024, Los Angeles 2028 and Brisbane 2032 count)',
    answers: `
      Athens|Athína; Paris|Paree; St. Louis|Saint Louis; London|Londinium; Stockholm; Antwerp|Antwerpen|Anvers; Amsterdam; Los Angeles|L.A.|City of Angels|LA; Berlin; Helsinki; Melbourne; Rome|Roma;
      Tokyo|Edo; Mexico City|Mexico|Ciudad de México|Mexico DF|CDMX|Mexico D.F.; Munich|München; Montreal|Montréal; Moscow|Moskva; Seoul; Barcelona|Barca; Atlanta|ATL; Sydney; Beijing|Peking; Rio de Janeiro|Rio Brazil|Rio; Brisbane;
      Chamonix|Chamonix-Mont-Blanc; St. Moritz|Saint Moritz|Sankt Moritz; Lake Placid@Lake Placid, New York; Garmisch-Partenkirchen|Garmisch; Oslo|Christiania; Cortina d'Ampezzo|Cortina d Ampezzo|Cortina Italy|Milano Cortina|Cortina;
      Innsbruck; Grenoble; Sapporo; Sarajevo; Calgary; Albertville; Lillehammer; Nagano@Nagano (city); Salt Lake City|SLC|Salt Lake; Turin|Torino;
      Vancouver; Sochi; Pyeongchang|Pyongchang|Pyeong Chang@Pyeongchang County; Milan|Milan-Cortina|Milano;
      Squaw Valley|Olympic Valley|Palisades Tahoe|Squaw Valley California@Palisades Tahoe`,
    legendary: ['Lake Placid', 'St. Louis'],
    facts: {
      'Lake Placid': 'A small New York village that hosted the Winter Games twice, in 1932 and 1980.',
      'St. Louis': 'Hosted the 1904 Games, the first Olympics held in the United States.',
    },
  },
  {
    id: 'sport-ind-olympic-medallist',
    category: 'sport',
    prompt: 'Name a medallist from India at the Olympics',
    qualifier: 'Indian athletes who have won an Olympic medal, 1900 to Paris 2024',
    answers: `
      Norman Pritchard|Norman Pritchett|Norman Gilbert Pritchard|Norman G. Pritchard|Pritchard; Khashaba Dadasaheb Jadhav|Khashaba|Pocket Dynamo|K. D. Jadhav|Khashaba Jadhav|KD Jadhav|Jadhav@Khashaba Dadasaheb Jadhav;
      Leander Paes|Leander|Leander Adrian Paes|Paes; Karnam Malleswari|Karnam|Iron Lady of Indian weightlifting|Malleswari; Rajyavardhan Singh Rathore|Col Rajyavardhan Singh Rathore|Colonel Rathore|Rajyavardhan|Rajyavardan Singh Rathore|RVS Rathore|Rathore|Rajyavardhan Rathore;
      Abhinav Bindra|Abhinav|Bindra; Sushil Kumar|Sushil; Vijender Singh|Vijender Beniwal|Vijendra Singh|Vijender; Mary Kom|Mary|Mangte Chungneijang Mary Kom|Magnificent Mary|MC Mary Kom; Saina Nehwal|Nehwal|Saina; Gagan Narang|Narang;
      Vijay Kumar|Subedar Vijay Kumar@Vijay Kumar (sport shooter); Yogeshwar Dutt|Yogeshwar; P. V. Sindhu|Pusarla Venkata Sindhu|Pusarla Sindhu|Sindhu PV|PV|PV Sindhu|Sindhu; Sakshi Malik|Sakshi;
      Mirabai Chanu|Mirabai|Saikhom Mirabai|Mirabai Saikhom|Saikhom Mirabai Chanu|Chanu; Lovlina Borgohain|Lovlina; Ravi Kumar Dahiya|Dahiya Ravi|Ravi Dahiya|Dahiya; Bajrang Punia|Punia|Bajrang;
      Neeraj Chopra|Golden Boy|Javelin Neeraj|Neeraj; Manu Bhaker|Bhaker|Manu Bhakar|Manu; Sarabjot Singh|Sarabjot; Swapnil Kusale|Kusale|Swapnil; Aman Sehrawat|Sehrawat|Aman;
      P. R. Sreejesh|Parattu Raveendran Sreejesh|Sreejesh Parattu Raveendran|The Wall of Indian Hockey|PR Sreejesh|Sreejesh; Dhyan Chand|Hockey Wizard|The Wizard|Dhyan Singh|Dhian Chand|Dhyanchand|Major Dhyan Chand; Balbir Singh Sr.|Balbir Singh Dosanjh|Balbir Singh|Balbir Singh Senior;
      Leslie Claudius|Leslie Walter Claudius|Claudius; Harmanpreet Singh|Harman|Harmanpreet; Vasudevan Baskaran|V. Baskaran|Vasudevan Bhaskaran|Baskaran; Ashok Kumar@Ashok Kumar (field hockey);
      Udham Singh@Udham Singh (field hockey); Charanjit Singh@Charanjit Singh (field hockey);
      Jaipal Singh Munda|Jaipal Singh@Jaipal Singh Munda; Mohammed Shahid|Mohammad Shahid|Md Shahid|Shahid hockey@Mohammed Shahid; Manpreet Singh|Manpreet@Manpreet Singh (field hockey); Rupinder Pal Singh|Rupinder@Rupinder Pal Singh; Birendra Lakra|Lakra@Birendra Lakra; Amit Rohidas|Rohidas@Amit Rohidas; Vivek Sagar Prasad|Vivek Prasad@Vivek Prasad; Lalit Upadhyay|Lalit Kumar Upadhyay@Lalit Upadhyay; Jarmanpreet Singh|Jarmanpreet@Jarmanpreet Singh; Gurjant Singh|Gurjant@Gurjant Singh; Mandeep Singh|Mandeep@Mandeep Singh (field hockey); Hardik Singh|Hardik@Hardik Singh; Kishan Lal|Kishen Lal@Kishan Lal; Keshav Dutt|Keshav Datt@Keshav Dutt; Randhir Singh Gentle|Randhir Singh@Randhir Singh Gentle; Shankar Laxman|Laxman@Shankar Lakshman; Prithipal Singh|Prithipal@Prithipal Singh; Joseph Galibardy|Galibardy@Joseph Galibardy; Ajit Pal Singh|Ajitpal Singh|Ajit Pal@Ajit Pal Singh; Surjit Singh|Surjit Singh Randhawa@Surjit Singh Randhawa; Merwyn Fernandes|Merwyn@Mervyn Fernandis`,
    legendary: ['Norman Pritchard', 'Khashaba Dadasaheb Jadhav'],
    facts: {
      'Norman Pritchard': 'Won two athletics silver medals at the 1900 Paris Games, representing India.',
      'Khashaba Dadasaheb Jadhav': 'India\'s first individual Olympic medallist after independence, with wrestling bronze at Helsinki 1952.',
    },
  },
  {
    id: 'sport-ind-badminton-player',
    category: 'sport',
    prompt: 'Name an Indian badminton player',
    qualifier: 'Indian players, past or present, who have a Wikipedia article, up to 2025',
    answers: `
      Prakash Padukone|Prakash|Padukone; Pullela Gopichand|Gopi|P. Gopichand|Pullela Gopi Chand|Gopi Chand|Gopichand; Saina Nehwal|Nehwal|Saina; P. V. Sindhu|Pusarla Venkata Sindhu|Pusarla Sindhu|PV|PV Sindhu|Sindhu;
      Kidambi Srikanth|K. Srikanth|Kidambi|Srikanth; Lakshya Sen|Lakshya; H. S. Prannoy|Prannoy H S|Prannoy Kumar|HS Prannoy|Prannoy; B. Sai Praneeth|Bhamidipati Sai Praneeth|Praneeth|Sai Praneeth;
      Parupalli Kashyap|P. Kashyap|Kashyap; Satwiksairaj Rankireddy|Satwik Rankireddy|Rankireddy|Satwik|Satwiksairaj; Chirag Shetty|Chirag Chandrasekhar Shetty|Chirag; Jwala Gutta|Jwala;
      Ashwini Ponnappa|Ashwini|Ashwini Ponappa|Ponnappa; Ajay Jayaram|Jayaram; Sameer Verma|Sameer; Treesa Jolly|Treesa; Gayatri Gopichand|Gayatri;
      Aparna Popat|Popat; Nandu Natekar|Natekar; Dinesh Khanna|Khanna; Manu Attri|Attri; B. Sumeeth Reddy|Sumeeth|Sumeeth Reddy;
      Sikki Reddy|Sikki|N. Sikki Reddy; Pranav Chopra|Pranav Jerry|Pranav|Pranav Jerry Chopra; Unnati Hooda|Unnati; Malvika Bansod|Malvika;
      Kiran George|Kiran; Priyanshu Rajawat|Priyanshu; Ashmita Chaliha|Ashmita; Rituparna Das; Tasnim Mir; Tanvi Sharma;
      Sourabh Verma; Anupama Upadhyaya; Arundhati Pantawane; Trupti Murgunde;
      Anmol Kharb|Anmol@Anmol Kharb; Tanisha Crasto|Tanisha@Tanisha Crasto; Dhruv Kapila|Dhruv@Dhruv Kapila; V. Diju|Diju|V Diju@Valiyaveetil Diju`,
    legendary: ['Nandu Natekar', 'Dinesh Khanna'],
    facts: {
      'Nandu Natekar': 'Won India\'s first international badminton titles in the 1950s and was a pioneer of the sport in the country.',
      'Dinesh Khanna': 'The only Indian man to win the Asian Games singles gold, in 1962.',
    },
  },
  {
    id: 'sport-ind-football-club',
    category: 'sport',
    prompt: 'Name an Indian football club',
    qualifier: 'Clubs that have played in the ISL, I-League or old National Football League, up to 2025',
    strip: ['fc', 'football club', 'sc'],
    answers: `
      Bengaluru FC|Blues|Bangalore FC|Bengaluru Football Club|Bengaluru|BFC@Bengaluru FC; Kerala Blasters|Blasters|Manjappada|Kochi Blasters|Kerala Blasters FC|KBFC@Kerala Blasters FC; Mumbai City FC|MCFC|Islanders|Mumbai City@Mumbai City FC;
      Mohun Bagan Super Giant|ATKMB|Mariners|MBSG|Green and Maroon|ATK Mohun Bagan|ATK|Mohun Bagan SG@Mohun Bagan Super Giant; East Bengal|SCEB|Red and Gold|Torch Bearers|East Bengal Club|Quess East Bengal|EBFC|East Bengal FC|SC East Bengal@East Bengal Club;
      FC Goa|Gaurs|FC Goa Gaurs|Goa@FC Goa; Chennaiyin FC|CFC|Marina Machans|Chennai FC|Chennai|Chennaiyin@Chennaiyin FC; NorthEast United|NEUFC|Highlanders|North East United|NE United|NorthEast United FC@NorthEast United FC;
      Hyderabad FC|HFC|Nizams|Hyderabad@Hyderabad FC; Odisha FC|OFC|Juggernauts|Odisha|Delhi Dynamos@Odisha FC; Jamshedpur FC|JFC|Men of Steel|Jamshedpur@Jamshedpur FC;
      Punjab FC|PFC|Shers|Minerva Punjab FC|Minerva|RoundGlass Punjab|Minerva Punjab@Punjab FC; Mohammedan SC|Black Panthers|Mohammedan Sporting Club|MSC|Mohammedan Sporting|Mohammedan@Mohammedan SC (Kolkata);
      FC Pune City|Pune City FC|Pune City@FC Pune City; Mohun Bagan AC|Mohun Bagan|Mohun Bagan Athletic Club@Mohun Bagan AC; Churchill Brothers|Churchill|Churchill Brothers Goa|Churchill Brothers SC@Churchill Brothers S.C.;
      Salgaocar|Salgaocar Sports Club|Salgaocar SC|Salgaocar FC@Salgaocar FC; Dempo|Dempo Sports Club|Dempo Goa|Dempo Sports|Dempo SC@Dempo S.C.; Sporting Clube de Goa|Sporting Clube Goa|Sporting Club de Goa|Sporting Goa FC|Sporting Goa@Sporting Clube de Goa;
      Gokulam Kerala|Gokulam|Gokulam FC|Malabarians|Gokulam Kerala FC@Gokulam Kerala FC; Aizawl FC|AFC Aizawl|Aizawl@Aizawl FC; Shillong Lajong|Lajong FC|Shillong Lajong FC|Lajong@Shillong Lajong FC;
      Real Kashmir|RKFC|Snow Leopards|Real Kashmir FC@Real Kashmir FC; Rajasthan United|RUFC|Rajasthan United FC@Rajasthan United FC;
      Sreenidi Deccan|Sreenidi|SDFC|Sreenidi Deccan FC@Sreenidi Deccan FC; TRAU|Tiddim Road Athletic Union|TRAU FC@TRAU FC; NEROCA|Manipur Neroca|NEROCA FC|Neroca@NEROCA FC;
      Inter Kashi|IKFC|Kashi|Inter Kashi FC@Inter Kashi FC; Mahindra United|Mahindra United FC@Mahindra United; Mumbai FC|Mumbai FC (old)@Mumbai FC;
      Pune FC|Pune@Pune FC; Vasco|Vasco SC|Vasco Sports Club@Vasco SC; Chennai City|CCFC|Chennai City Football Club|Chennai City FC@Chennai City FC;
      Kerala Police|KP FC|Kerala Police FC@Kerala Police FC; Bengal Mumbai FC@Bengal Mumbai FC; Air India FC|Air India Football Club|Air India@Air India FC;
      JCT Mills|JCT FC|JCT Mills Phagwara|JCT|JCT Phagwara@JCT FC; Tollygunge Agragami|Tollygunge@Tollygunge Agragami FC;
      Diamond Harbour|Diamond Harbour FC@Diamond Harbour FC; Kenkre|Kenkre FC@Kenkre FC;
      United SC|United Sports Club@United SC; ONGC|ONGC FC@ONGC FC;
      FC Kochin|FC Kochi|Kochin FC@FC Kochin; Indian Arrows|Pailan Arrows|AIFF Arrows|Arrows|India Arrows@Indian Arrows; Tata Football Academy|TFA@Tata Football Academy; Bhawanipore|Bhawanipore FC|Bhowanipore@Bhawanipore Club; Kalighat Milan Sangha|Kalighat MS@Kalighat Milan Sangha FC; Peerless|Peerless SC@Peerless SC; Ozone FC|Ozone@Ozone FC; ARA FC|ARA@ARA FC; Sesa Football Academy|Sesa FA|Sesa@Sesa Football Academy; Southern Samity|Southern Samity FC@Southern Samity`,
    legendary: ['JCT Mills', 'Sporting Clube de Goa'],
    facts: {
      'JCT Mills': 'A Punjab mill team that won the first National Football League in 1996-97.',
      'Sporting Clube de Goa': 'A club from Goa that played in India\'s national top flight in the 2000s.',
    },
  },
  {
    id: 'sport-pkl-team',
    category: 'sport',
    prompt: 'Name a team in the Pro Kabaddi League',
    qualifier: 'The 12 franchises in the league as of 2025',
    closed: 12,
    answers: `
      Bengal Warriors|Warriors|Bengal|Bengal Warriorz@Bengal Warriorz; Bengaluru Bulls|Bangalore Bulls|BLR Bulls|Bengaluru|Bangalore|Bulls@Bengaluru Bulls; Dabang Delhi K.C.|Dabangg Delhi|DDKC|Delhi KC|Dabang|Delhi Dabang|Dabang Delhi|Dabang Delhi KC|Delhi@Dabang Delhi K.C.;
      Gujarat Giants|Gujarat Fortune Giants|Fortunegiants|Gujarat Fortunegiants|Gujarat@Gujarat Giants (kabaddi); Haryana Steelers|Steelers|Haryana@Haryana Steelers;
      Jaipur Pink Panthers|Pink Panthers|Panthers|JPP|Jaipur@Jaipur Pink Panthers; Patna Pirates|Pirates|PP|Patna@Patna Pirates; Puneri Paltan|Paltan|Pune Paltan|Puneri|Pune@Puneri Paltan;
      Tamil Thalaivas|Thalaivas|Tamil@Tamil Thalaivas; Telugu Titans|Titans|Telugu@Telugu Titans; U Mumba|Mumbai|Mumba@U Mumba; UP Yoddhas|UP Yodhas|Yodhas|UP|UP Yoddha|Yoddhas|Uttar Pradesh@UP Yoddhas`,
    legendary: ['Puneri Paltan'],
    facts: { 'Puneri Paltan': '"Paltan" is Marathi for platoon or battalion.' },
  },
  {
    id: 'sport-nba-team',
    category: 'sport',
    prompt: 'Name a team in the NBA',
    qualifier: 'The 30 current franchises of the National Basketball Association, by city or nickname',
    closed: 30,
    answers: `
      Atlanta Hawks|ATL|Hawks; Boston Celtics|BOS|Celts|Boston|Celtics; Brooklyn Nets|BKN|Brooklyn|New Jersey Nets|NJ Nets|Nets; Charlotte Hornets|CHA|Charlotte|Buzz City|Hornets; Chicago Bulls|CHI|Chicago|Bulls;
      Cleveland Cavaliers|CLE|Cleveland|Cavaliers|Cavs; Dallas Mavericks|DAL|Dallas|Mavericks|Mavs; Denver Nuggets|DEN|Denver|Nuggets; Detroit Pistons|DET|Detroit|Pistons;
      Golden State Warriors|GSW|Golden State|Dubs|Dub Nation|GS Warriors|Warriors; Houston Rockets|HOU|Houston|Rockets; Indiana Pacers|IND|Indiana|Pacers; Los Angeles Clippers|LAC|Clips|LA Clips|LA Clippers|Clippers;
      Los Angeles Lakers|LAL|Lake Show|Showtime|LA Lakers|Lakers; Memphis Grizzlies|MEM|Memphis|Grizz|Grizzlies; Miami Heat|MIA|Miami|Heat; Milwaukee Bucks|MIL|Milwaukee|Bucks;
      Minnesota Timberwolves|MIN|Minnesota|Twolves|Timber wolves|Timberwolves|Wolves|T-Wolves; New Orleans Pelicans|NOP|NOLA|Pels|New Orleans|Pelicans; New York Knicks|NYK|Knickerbockers|New York|Knick|NY Knicks|Knicks;
      Oklahoma City Thunder|Oklahoma City|Oklahoma|OKC Thunder|Thunder|OKC; Orlando Magic|ORL|Orlando|Magic; Philadelphia 76ers|PHI|Philadelphia|Philly|76ers|Sixers; Phoenix Suns|PHX|Phoenix|Suns;
      Portland Trail Blazers|POR|Portland|Rip City|Trailblazers|Trail Blazers|Blazers; Sacramento Kings|SAC|Sacramento|Kings; San Antonio Spurs|SAS|San Antonio|Spurs; Toronto Raptors|TOR|Toronto|Raps|Dinos|We The North|Raptors;
      Utah Jazz|UTA|Utah|Jazz; Washington Wizards|WAS|Washington|Wiz|Bullets|Wizards`,
    legendary: ['Utah Jazz', 'Toronto Raptors'],
    facts: {
      'Utah Jazz': 'The name dates from when the franchise began in New Orleans, a city famous for jazz.',
      'Toronto Raptors': 'The only NBA team based in Canada, and 2019 champions.',
    },
  },
  {
    id: 'sport-nfl-team',
    category: 'sport',
    prompt: 'Name a team in the NFL',
    qualifier: 'The 32 current franchises of the National Football League, by city or nickname',
    closed: 32,
    answers: `
      Arizona Cardinals|ARI|Arizona|Cards|Redbirds|Red Birds|Cardinals; Atlanta Falcons|ATL|Atlanta|Dirty Birds|Falcons; Baltimore Ravens|BAL|Baltimore|Ravens; Buffalo Bills|BUF|Buffalo|Bills Mafia|Bills; Carolina Panthers|CAR|Carolina|Cats|Panthers;
      Chicago Bears|CHI|Chicago|Da Bears|Bears; Cincinnati Bengals|CIN|Cincinnati|Bengals; Cleveland Browns|CLE|Cleveland|Dawgs|Browns; Dallas Cowboys|DAL|Dallas|America\'s Team|Boys|Cowboys; Denver Broncos|DEN|Denver|Donkeys|Broncos;
      Detroit Lions|DET|Detroit|Lions; Green Bay Packers|GB|GBP|Green Bay|Cheeseheads|Packers; Houston Texans|HOU|Houston|Texans; Indianapolis Colts|IND|Indianapolis|Colts; Jacksonville Jaguars|JAX|JAC|Jacksonville|Jaguars|Jags;
      Kansas City Chiefs|KC|KCC|Kansas City|Chiefs Kingdom|Chiefs; Las Vegas Raiders|LV|LVR|Las Vegas|Los Angeles Raiders|LA Raiders|Raider Nation|Raiders|Oakland Raiders; Los Angeles Chargers|LAC|LA Chargers|Bolts|San Diego Chargers|Chargers; Los Angeles Rams|LAR|LA Rams|St. Louis Rams|Rams;
      Miami Dolphins|MIA|Miami|Fins|Dolphins; Minnesota Vikings|MIN|Minnesota|Vikes|Vikings; New England Patriots|NE|NEP|New England|Patriots|Pats; New Orleans Saints|NO|New Orleans|Who Dat Nation|Saints;
      New York Giants|NYG|NY Giants|G-Men|Big Blue|Giants; New York Jets|NYJ|NY Jets|Gang Green|Jets; Philadelphia Eagles|PHI|Philadelphia|Philly|Birds|Iggles|Eagles; Pittsburgh Steelers|PIT|Pittsburgh|Steel Curtain|Steelers;
      San Francisco 49ers|SF|SF 49ers|San Francisco|Forty Niners|49ers|Niners; Seattle Seahawks|SEA|Seattle|12s|Seahawks; Tampa Bay Buccaneers|TB|Tampa|Buccaneer|Buccaneers|Bucs;
      Tennessee Titans|TEN|Tennessee|Titans; Washington Commanders|WAS|WSH|Washington|Washington Football Team|Football Team|Redskins|Commanders|Washington Redskins`,
    legendary: ['Green Bay Packers', 'Houston Texans'],
    facts: {
      'Green Bay Packers': 'The only major US pro team owned by its fans, not a private owner.',
      'Houston Texans': 'The newest NFL franchise, playing since 2002.',
    },
  },
  {
    id: 'sport-ind-street-game',
    category: 'sport',
    prompt: 'Name a traditional playground game played in India',
    qualifier: 'Street, school or village games, with or without equipment',
    strip: ['game'],
    groups: {
      textbook: 'Kho-kho|khokho|kho-kho game|kokko|kho kho; Kabaddi|kabbadi|hu tu tu|hututu|chedugudu|hadudu|sadugudu|kabadi|kaudi; Gilli-danda|gili danda|chinni dandu|kitti pullu|viti dandu|golli danda|gillidanda|gilli danda|gulli danda|danda gooli; Hide and seek|chupan chupai|chhupa chhupi|lukochuri|hide n seek|hide-and-seek|chhupan chhupai; Lagori|lagori seven stones|pitthu|pithoo|Lagori game|seven stones|pittu|satoliya; Marbles|goti|golis|gotti|goli game|marble game|kanchey|guli|goli|kanche|kancha; Carrom|carrom board|carom|carrom game|carrom board game; Ludo|Ludo board game|ludo game; Snakes and ladders|snake and ladder|snakes ladders|moksha patam|paramapada sopana|sap sidi|saap seedhi; Hopscotch|kunte bille|kuntebille|langdi kooda|stapu|stappu|ekka dukka; Tag|tag game|pakda pakdi|dhapa|thappa|chase|chain chain|pakdam pakdai|catch; Gully cricket|street cricket|gali cricket|galli cricket|tape ball cricket|box cricket|tennis ball cricket|road cricket|lane cricket|gully|cricket|backyard cricket',
      honours: `Spinning top|bugri|bugari|top|lattoo|pamparam|bambara|lattu|bambaram|bhaunra; Kite flying|kite|kites|flying kites|kite fight|kite fighting|patang|patangbazi; Langdi|langdi tang|hopping tag; Blind man's buff|blind mans bluff|blindman\'s buff|blindfold game|andha dhund|blindfold|aankh micholi|aankh michauli;
        Antakshari|antaksari|antakshari game|anthakshari; Dumb charades|charades|dumb sharades|dumb sharad|dumb charade; Chor police|chor sipahi|chor police game|raja rani chor police|cops and robbers|cops and robber|police and thief|thief and police|raja mantri chor sipahi|chor-police|police chor; Skipping|rope skipping|rope jumping|jumping rope|skip rope|skipping game|skipping rope|jump rope; Pachisi|chowsar|chausar|chaupat|pachesi|chaupar|chaupad;
        Statue|freeze|statues|statue game|stand still|stop and go; Dodgeball|dodgeball game|dodge ball|ball tag; Cycle tyre race|tyre race|tyre rolling|rolling tyre; Dog and the bone|rumal chor|kerchief game;
        Sack race|potato sack race|gunny sack race; Lock and key|lock n key|taala chaabi|lock-and-key; Memory game|memory cards|concentration|pairs|memory; Throwball|throw ball|throwball game; Musical chairs|musical chair|chair game; Pass the parcel|pass-the-parcel|parcel passing; Chinese whispers|telephone game|chinese whisper|broken telephone|whisper game; Simon says|simon say; Treasure hunt|scavenger hunt; Leapfrog|leap frog|frog jump|frog leap|ghoda kudi|khade khade kudi; Name Place Animal Thing|name place animal thing|NPAT|name place animal thing game|naam sthaan janwar cheez|name place animal; Book cricket|book cricket game|page cricket|pen cricket; Rock paper scissors|stone paper scissors|rock-paper-scissors|RPS|stone paper scissor|paper scissors stone|chi chi mi|jan ken pon; Tic-tac-toe|tic tac toe|noughts and crosses|naughts and crosses|zero kata|zero katta|OX game|xs and os|x and o; Three-legged race|3-legged race|three legged race; Relay race|relay|baton race; Hangman|hangman game; Dots and boxes|dot game|dot and box|dots & boxes|dot game boxes; Arm wrestling|armwrestling|panja|thumb wrestling|thumb war; Pen fight|pen fighting|pen battle|pencil fight|pencil fighting|pen fight game; Lemon and spoon race|lemon spoon race|spoon and lemon race|lemon and spoon; Word chain|shiritori|word game|word association`,
      rare: `Aadu puli attam|aadu huli aata|aadu huli|aadu puli aattam|tiger and goat|goat and tiger|lambs and tigers|goats and tigers|bagh chal; Ashta chamma|chowka bhara|ashtachamma|ashta chemma|chauka bhara|ashta chamma board|ashta-chamma|chowka bara; Vamana guntalu; Four corners|chaar kona|four corner|char kona; Kancha-goli;
        Mallakhamb|mallkhamb|mallakhamb game|mallakhamba; Pittoo; Chain-chain; Seven tiles; Lukka chuppi|luka chuppi; Dhappa|dabba dabba; Kokla chhapaki|kokla chappaki|kokla chhapaki game|kokla|kokla chapaki|kokla chhapi;
        Mooknayak; Nondi|nondi aattam; Kuruvi|crow game; Ghar ghar|house house; Shop shop|dukaan dukaan; Pulijudam; Bhatukli|bhatukli game;
        Pitthu garam|pitthu garam game; Pooja Kalash; Atya patya|aatya paatya|atya-patya; Pancha kallu|five stones|panch patthar|gutte; Sankali|sankli`,
      deep: `Ghoda-Ghoda|ghoda game; Chhi chhi; Kabutar|kabutar uda; Tikli mar|tikli maar; Rassa kasi|rassa kashi|tug of war|tug-of-war;
        Seer game|seer; Aale|aale game; Lambi kood|lambi koodh; Dhaap|dhaap kheval; Vish amrit|vish-amrit|vish amrit game`,
      legendary: 'Pallanguzhi|pallankuzhi|pallanguli|chenne|alli guli mane|ali guli mane|chenne mane|pallanguzhi game|mancala game|mancala',
    },
    facts: { Pallanguzhi: 'A South Indian board game of seeds and pits, played for centuries, related to mancala.' },
  },
  {
    id: 'sport-ball-type',
    category: 'sport',
    prompt: 'Name a type of ball used in a sport',
    qualifier: 'A ball for a recognised sport or game, like a cricket ball',
    strip: ['ball'],
    groups: {
      textbook: 'Cricket ball|leather ball|red ball|white ball|pink ball|SG ball|Kookaburra|Dukes ball|Duke ball|SG Test ball|cricket leather ball|hard ball|cork ball cricket|cricket; Football|football (soccer)|futbol|association football ball|soccer ball|soccer; Basketball|basket ball|basket; Tennis ball|lawn tennis ball|tennis balls|tennis; Golf ball|golf balls|golf; Volleyball|volley ball; Rugby ball|rugby union ball|rugby league ball|rugby; Baseball|baseball ball|base ball; Hockey ball|field hockey ball|astro turf ball|hockey',
      honours: `Table tennis ball|TT ball|celluloid ball|ping pong balls|ping pong ball|ping-pong ball|table tennis|ping pong; Squash ball|squash balls|dot squash ball|squash; Bowling ball|tenpin bowling ball|ten-pin bowling ball|bowling balls|bowling|ten pin ball; Billiard ball|snooker|billiards|pool|snooker balls|billiards ball|pool ball|snooker ball|cue ball;
        Handball|handball ball|team handball ball|hand ball; Water polo ball|waterpolo ball|water polo; Softball|softball ball|soft ball; Netball|net ball|netball ball; Lacrosse ball|lacrosse balls|lacrosse; Beach ball|inflatable ball|beach balls|beach volleyball ball; Medicine ball|exercise ball medicine|slam ball|medicine balls|med ball;
        Dodgeball|dodgeballs|rubber dodgeball|dodge ball; American football|rugby-shaped ball|pigskin|american football ball|gridiron ball|NFL ball; Throwball|throwball ball|throw ball; Pickleball|pickleballs|pickleball ball|pickle ball; Tennis ball (rubber)|rubber ball|tennis cricket ball; Futsal ball|futsal|futsal football; Foam ball|sponge ball|sponge rubber ball|soft ball foam; Football (rubber)|rubber football|plastic football|street football|plastic ball football`,
      rare: `Polo ball|polo balls|polo; Croquet ball|croquet balls|croquet; Bocce ball|petanque|boule|boules ball|bocce|boules|petanque ball|pétanque ball; Gaelic football|Gaelic ball; Australian rules football|Aussie rules football|footy|Sherrin|aussie rules ball|AFL ball; Sepak takraw ball|sepak takraw|rattan ball;
        Korfball; Gym ball|yoga ball|fitness ball|physio ball|birth ball|balance ball|Swiss ball|exercise ball|stability ball; Kickball; Hurling sliotar|hurling ball|hurling|sliotar; Cork ball|cork cricket ball; Stress ball|squeeze ball|stress balls;
        Bouncy ball|rubber bouncy ball|bounce ball|super ball|superball; Padel ball|padel balls|padel; Racquetball|racquetball ball; Cricket tennis ball; Bat and ball|rounders ball|rounders; Fives ball|eton fives`,
      deep: `Bowls|lawn bowls jack|jack|lawn bowls; Real tennis ball|real tennis; Cage ball|kin-ball|kin ball; Tchoukball; Pesäpallo ball|pesapallo; Shinty ball|shinty; Camogie ball|camogie; Bossaball; Hornussen; Pelota|pelota ball|basque pelota; Jai alai|jai alai ball|pelota (jai alai); Goalball|goal ball; Bandy ball|bandy; Floorball|floor ball; Skittles|skittle ball; Handball (team)|team handball; Tamburello`,
      legendary: 'Wiffle ball|wiffle|whiffle|whiffle ball',
    },
    facts: { 'Wiffle ball': 'A hollow plastic ball with holes, so it curves wildly when thrown; invented in Connecticut in 1953.' },
  },
  {
    id: 'sport-equipment',
    category: 'sport',
    prompt: 'Name a piece of sports equipment',
    qualifier: 'Gear used in playing a sport, other than balls, like a cricket bat',
    groups: {
      textbook: 'Bat|willow|willow bat|baseball bat|cricket willow|softball bat|cricket bat; Racket|squash racket|squash racquet|tennis racquet|badminton racquet|table tennis bat|ping pong bat|TT bat|paddle bat|racket sport|racquet|tennis racket|badminton racket; Helmet|cricket helmet|bike helmet|cycling helmet|safety helmet|batting helmet|hockey helmet|riding helmet|skating helmet|climbing helmet; Net|goal net|nets|tennis net|volleyball net|badminton net|basketball net|football net|cricket net|practice net|net practice|nets cricket; Goalpost|goal posts|goalposts|goal frame|football goal|hockey goal|goal post|goals; Hockey stick|field hockey stick|ice hockey stick|hockey sticks|stick; Gloves|keeping gloves|wicketkeeping gloves|keepers gloves|wicket keeper gloves|goalie gloves|baseball glove|cricket gloves|inner gloves|gloves (sports)|catching gloves|batting gloves|goalkeeper gloves|boxing gloves; Shuttlecock|shuttle cock|badminton shuttle|feather shuttle|shuttlecocks|shuttle|birdie; Stumps|cricket stumps|stump|three stumps|wickets|wicket',
      honours: `Bails|cricket bails|bail; Pads|keeper pads|wicketkeeping pads|leg pads|batting leg guards|batting pads|leg guards; Shin guards|shinpads|shin protectors|shin guard|shinguards|shin pads; Boxing gloves|boxing glove|sparring gloves; Punching bag|speed bag|sandbag boxing|punch bag|punching bags|boxing bag|heavy bag; Skipping rope|skip rope|jumping rope|speed rope|jump rope;
        Dumbbells|dumb bell|dumb bells|weights dumbbell|hand weights|free weights|dumbbell; Barbell|barbells|olympic barbell|weightlifting bar|bar bell; Whistle|referee whistle|umpire whistle|coach whistle|pea whistle|whistles; Stopwatch|timer|stopwatches|sports timer|stop watch; Scoreboard|score board|electronic scoreboard; Trophy|trophies|medals|winner\'s cup|winners trophy|cup|medal; Hurdles|track hurdles|athletic hurdles|hurdle; Javelin|javelin spear|javelin throw spear; Discus|discus disc|discus throw disc; Shot put|shot put ball|shot ball|iron shot|shot|shotput;
        Baton|relay stick|relay batons|relay baton; Starting blocks|sprint blocks|starting block|blocks|block; Pole vault pole|fibreglass pole|pole vault|vaulting pole|pole; Goggles|swim goggles|googles|swimming goggles; Swim cap|swim hat|bathing cap|swimming hat|swimming cap; Kickboard|kick board; Oar|rowing oar|paddle oar|oars;
        Paddle|paddles|kayak paddle|canoe paddle|paddleboard paddle; Bow|recurve bow|compound bow|bows|archery bow; Arrow|archery arrow|archery arrows|arrows; Target|bullseye|target board|archery boss|dartboard target|archery target; Basketball hoop|basketball ring|basketball net hoop|basketball goal|ring|hoop|basket; Backboard|back board|basketball backboard; Cones|training cones|agility cones|traffic cones sports|marker cone|cone|marker cones; Gym mat|exercise mat|fitness mat|wrestling mat|judo mat|tatami|floor mat|mat|yoga mat;
        Cricket pads|thigh guard|chest pad|forearm guard|groin guard|thigh pad|arm guard|box|abdominal guard|abdo guard|cup; Jersey|team jersey|sports jersey|shirt|team kit|playing kit|sports kit|team shirt|tracksuit|track suit|sportswear|kit|uniform; Studs|studded boots|football studs|football shoes|soccer cleats|cricket spikes|spiked shoes|boots|football boots|cleats|spikes|running spikes; Sports shoes|shoes|running shoes|trainers|sneakers|footwear|sports footwear|athletic shoes|gym shoes|jogging shoes|PT shoes|canvas shoes|tennis shoes; Water bottle|bottle|sipper|squeeze bottle|flask|sports bottle; Towel|sports towel|gym towel; Sports bag|kit bag|gym bag|duffel bag|duffle bag|cricket kit bag|kitbag|sports kit bag; Knee cap|knee guard|knee brace|knee support|knee pad|knee protector|knee pads; Elbow guard|elbow pad|elbow support|elbow brace|elbow guards; Ankle support|ankle guard|ankle brace|ankle band|ankle protector; Sunglasses|sports sunglasses|shades|sun glasses; Cap|cricket cap|baggy cap|sun hat|sports cap|hat|baseball cap|peaked cap; Chest guard|chest protector; Visor|face guard|face shield|helmet visor; Wristguard|wrist guard|wrist support|wrist brace`,
      rare: `Foil|fencing foil|rapier; Épée|fencing épée|epee; Sabre|fencing sabre|fencing saber|saber; Fencing mask|fencing helmet|fencing face mask|mask; Chalk|climbing chalk|magnesium chalk|chalk bag|talc|gym chalk; Rosin bag|rosin; Crampons|climbing crampons|ice crampons; Ice axe; Harness|safety harness|climbing belt|climbing harness; Carabiner|climbing carabiner|snap link|karabiner|carabiners;
        Hockey puck|ice hockey puck|pucks|puck; Curling stone|curling rock|granite stone|rock curling|stone|rock; Broom|sweeping broom|curling brush|curling broom; Snowboard|snow board|snowboards; Skis|pair of skis|alpine skis|cross-country skis|ski set|ski; Ski poles|ski pole|skiing poles|ski sticks|poles; Ice skates|figure skates|ice skate|hockey skates|speed skates|skates|skate; Roller skates|roller blades|quad skates|inline roller skates|roller skate|rollerblades|inline skates;
        Skateboard|skate board|longboard|skateboards|board; Surfboard|surfboards|longboard surf|shortboard|surf board; Wetsuit|diving suit|neoprene suit|dry suit|wet suit; Snorkel|snorkel mask|scuba mask|snorkel tube|diving goggles|snorkelling mask|snorkeling mask|diving mask; Flippers|swim fins|diving fins|swimming fins|scuba fins|fins; Life jacket|life vest|life belt|PFD|life preserver|float jacket|lifejacket|buoy;
        Pommel horse|pommel; Parallel bars|parallels|P bars|gymnastic parallel bars; Balance beam|gym beam|gymnastics beam|beam; Springboard|spring board|trampoline board|vault board|diving board; Vaulting box|vaulting horse|vaulting table|gym horse|buck|vault box|wooden horse|box horse|vault; Trampoline|gym trampoline|trampette|bouncing trampoline|rebounder; Swiss ball|exercise ball|stability ball|gym ball; Resistance band|TheraBand|loop band|elastic band|workout band|fitness band|power band|resistance bands|exercise band;
        Kettlebell|kettlebells|girya|kettle bell; Weight plates|barbell plates|bumper plates|weight plate|iron plates|plates|weights; Treadmill|running machine|tread mill|treadmills|jogging machine; Exercise bike|stationary bike|exercise cycle|stationary cycle|spinning bike|cycle machine|gym cycle|static bike|spin bike; Rowing machine|rower|concept2|indoor rower|row machine|erg|ergometer; Pull-up bar|chinning bar|doorway bar|chin-up bar|pullup bar; Cricket sight screen|sight screen|sightscreen;
        Bowling machine|bowl machine|bowling robot|bowling bot|ball machine; Speed gun|speedgun|speed radar|pace gun|radar gun; Hawk-Eye|ball tracking|ball tracker|hawkeye; Third umpire monitor|decision review system|third umpire screen|TV umpire|third umpire|umpire review system|DRS; Stump mic|stump mike|stumps mic|stump camera|stump microphone; Pitch roller|pitch rollers|heavy roller|cricket roller|ground roller|roller; Boundary rope|boundary markers|boundary line|boundary cushions|boundary cushion;
        Line marker|chalk marker|touchline marker|pitch marker|line marking|line marking machine|marker; Corner flag|corner post|corner flagpole|corner flags; Offside flag|linesman\'s flag|flag|assistant referee flag|lineman flag|assistant\'s flag|linesman's flag|flag; Penalty spot; Referee card|referee cards|green card|penalty card|yellow card|red card|cards; Linesman|line judge|rafter; Bicycle|cycle|bike|racing bike|road bike|mountain bike|BMX bike|cycling bike; Kayak|canoe|boat|rowing boat|shell|racing shell|scull; Golf club|golf clubs|putter|driver|iron|wedge|club; Golf tee|tee; Cue stick|cue|snooker cue|pool cue|billiard cue|cue sticks; Dartboard|darts|dart|dart board; Bowling pins|pins|ten pins|skittles|bowling pin; Polo mallet|mallet|polo stick; Lacrosse stick|crosse|lacrosse sticks; Croquet mallet|croquet hoop|wicket croquet; Starting gun|starter pistol|starting pistol|pistol start|starting pistol shot; Finishing tape|finish tape|finish line tape|tape|finish ribbon|finish line; Lane ropes|lane rope|lane divider|lane dividers|pool lane rope; Sand pit|sandpit|landing pit|jump pit|long jump pit`,
      deep: `Hackey sack|footbag; Mouthguard|mouth guard|mouth protector|teeth guard|mouthpiece|gumshield|gum shield; Cricket box|abdo|cup guard|protector|abdominal protector|box protector|box guard; Sweatband|wrist band|head band|sweat band|armband|wristband|headband; Compression sleeves|arm sleeve|calf sleeve|compression socks|compression sleeve; Cycling shoes|cleats (cycling); Clipless pedals; Tri-bars|aero bars;
        Bo staff; Nunchaku|nunchakus|nunchuks|nunchucks; Sai|sai (martial art); Katana|bamboo sword|wooden sword|samurai sword|bokken|shinai; Chakram; Mace|gada; Dhal|dhal and talwar; Talwar|sword|Indian sword|talwar sword; Gada|mace|wrestling mace|Bhim gada|mudgar|mace (wrestling); Mallakhamb pole|mallakhamb`,
      legendary: 'Snickometer',
    },
    facts: { Snickometer: 'Uses sound and video to show whether the ball clipped the bat before reaching the keeper.' },
  },
  {
    id: 'sport-martial-art',
    category: 'sport',
    prompt: 'Name a martial art or combat sport',
    qualifier: 'Named fighting styles or combat sports, by their usual name',
    strip: ['martial art', 'martial arts'],
    answers: `
      Karate|karate-do|karatedo|Okinawan karate|karate kid; Judo|Kodokan judo|judo sport|judoka; Taekwondo|ITF taekwondo|tae kwon do|TKD; Kung fu|wushu kung fu|Chinese martial arts|gongfu@Chinese martial arts; Aikido|Aikido martial art; Jujutsu|jiujitsu|jujutsu martial art|japanese jiu-jitsu|ju-jitsu|jiu-jitsu|jujitsu@Jujutsu;
      Kendo|Kendo sword|kenjutsu; Muay Thai|Muay|Thaiboxing|Muay Thai boxing|Thai kickboxing|Art of Eight Limbs|Thai boxing@Muay Thai; Capoeira|Capoeira dance|Capoeira Angola; Krav Maga|Israeli martial art; Kalaripayattu|kalaripayat|kalarippayat|kalaripayattu martial art|kalari payat|Kerala martial art|kalarippayattu kerala|kalari|kalarippayattu; Sumo|sumo wrestler|Japanese wrestling|sumo martial art|sumo wrestling@Sumo;
      Brazilian jiu-jitsu|Gracie jiu-jitsu|BJJ martial art|BJJ|Brazilian jiu jitsu@Brazilian jiu-jitsu; Wing Chun|Wing Tsun|Yong Chun|Ving Tsun@Wing Chun; Tai chi|taijiquan|tai ji|taichi|tai chi chuan@Tai chi;
      Kickboxing|K-1|kickbox|kick boxing@Kickboxing; Sambo|Russian martial art|combat sambo|sambo wrestling@Sambo (martial art); Pencak silat|pencak|Indonesian martial art|silat@Pencak silat; Kenpo|Kenpo karate|kempo karate|kenpō|Kempo@Kenpō;
      Savate|Boxe française|savate boxing|French kickboxing|French boxing@Savate; Hapkido|Hap Ki Do|hapkido martial art@Hapkido; Jeet Kune Do|Bruce Lee martial art|jeet kune do martial art|JKD@Jeet Kune Do; Filipino martial arts|Escrima Filipino|Kali martial art|Eskrima|Escrima|Arnis|Kali@Filipino martial arts;
      Lethwei|Myanmar boxing|Burmese boxing@Lethwei; Wushu|Chinese wushu|wushu sport|Wushu Sanda@Wushu (sport); Gatka|gatka sikh|Sikh martial art|Punjab martial art|Nihang gatka|gatka@Gatka; Thang-ta|Manipur martial art|Thang Ta|Huyen Langlon@Thang-ta; Silambam|silambaattam|silambam stick|Tamil martial art|silambam martial art|Tamil stick fighting|silambattam@Silambam;
      Kushti|mallayuddha|kusti|dangal|pehalwani|pahalwani|kushti wrestling|akhara wrestling|pehlwani|Indian wrestling|Malla-yuddha@Kushti; Mixed martial arts|UFC|cage fighting|ultimate fighting|MMA@Mixed martial arts; Shotokan|Shotokan karate|Shotokan-ryu@Shotokan; Ninjutsu|ninja martial art|ninpo|Ninjutsu ninja|ninja@Ninjutsu;
      Iaido|Iaijutsu|Iai|iaido sword@Iaido; Kyudo|Kyudo archery|kyudo martial art|Japanese archery@Kyūdō; Taekkyon|Taekkyon martial art|Korean folk martial art|Taekkyeon@Taekkyon; Systema|Russian Systema@Systema; Bokator|Khmer martial art|Cambodian martial art|Kun Khmer@Bokator; Vovinam|Viet Vo Dao|Vovinam Viet Vo Dao@Vovinam;
      Boxing|pugilism|boxing sport|fistfighting|prize fighting; Wrestling|folk wrestling|amateur wrestling|Olympic wrestling|Graeco-Roman|freestyle wrestling|Greco-Roman wrestling@Wrestling; Fencing|sword fencing|sword fighting|epee fencing|foil fencing|sabre fencing|modern fencing; Sanshou|Sanshou kickboxing|Chinese kickboxing|Sanda@Sanshou; Shaolin kung fu|Shaolin martial arts|Shaolin boxing|Shaolin@Shaolin Kung Fu;
      Aiki-jujutsu|Daito-ryu@Daitō-ryū Aiki-jūjutsu; Kyokushin|Kyokushinkai|Kyokushin Kaikan|Kyokushin kai|Kyokushin karate@Kyokushin; Bartitsu|Bartitsu martial art@Bartitsu; Glima|Icelandic wrestling|Glima wrestling@Glima; Lutte traditionnelle|Laamb wrestling|Lutte|Senegal wrestling|Senegalese wrestling|Laamb@Laamb;
      Kalarippayattu fighting|Varma Kalai|Varma kalai@Varma kalai;
      Pankration|Pankratiast@Pankration; Naginatajutsu|Naginata@Naginatajutsu; Bōjutsu|Bojutsu|bo staff fighting|Bo-jutsu@Bōjutsu; Gōjū-ryū|Goju-ryu|Goju Ryu|Goju ryu karate@Gōjū-ryū; Wadō-ryū|Wado-ryu|Wado Ryu@Wadō-ryū; Shitō-ryū|Shito-ryu|Shito Ryu@Shitō-ryū; Kobudō|Kobudo|Okinawan kobudo@Kobudō; Baguazhang|Bagua|Pa Kua|Bagua Zhang@Baguazhang; Xingyiquan|Xing Yi|Hsing-I|Xingyi@Xingyiquan; Hung Ga|Hung Gar|Hung Kuen|Hung Gar Kung Fu@Hung Ga; Choy Li Fut|Choi Lee Fut@Choy Li Fut; Tang Soo Do|Tangsudo@Tang Soo Do; Kuk Sool Won|Kuk Sool@Kuk Sool Won; Krabi krabong|Krabi-krabong|Thai sword fighting@Krabi–krabong; Muay Boran|Muay Thai Boran|Boran@Muay boran; Dambe|Hausa boxing|Nigerian boxing@Dambe; Mardani khel|Mardani Khel|Maharashtra weapons martial art|mardani@Mardani khel`,
    legendary: ['Kalaripayattu', 'Bokator'],
    facts: {
      Kalaripayattu: 'A martial art from Kerala, often called one of the oldest fighting systems in the world.',
      Bokator: 'An ancient Cambodian martial art, said to be the root of Khmer fighting styles.',
    },
  },
  {
    id: 'sport-water-sport',
    category: 'sport',
    prompt: 'Name a water sport or watersport activity',
    qualifier: 'Sports or activities done in, on or under water',
    groups: {
      textbook: 'Swimming|freestyle swimming|lap swimming|swimming sport|swimming race|swim racing|pool swimming|front crawl swimming|swim; Diving|diving sport|high board diving|diving board|platform diving|springboard diving; Water polo|waterpolo; Surfing|wave riding|surf riding|surfboarding|surf boarding|surf; Sailing|sail boating|sailboat racing|sailing boat|yachting; Rowing|rowing sport|row boat racing|boat rowing|crew|sculling; Kayaking|river kayaking|kayaking sport|kayak; Canoeing|canoe sprint|slalom canoeing|canoe racing|canadian canoeing|canoe; Scuba diving|scuba dive|diving with tank|scuba tank diving|deep sea diving|scuba',
      honours: `Snorkelling|snorkel|snorkelling tour|snorkeling; Water skiing|waterski|water ski|waterskiing; Wakeboarding|wakeboard|wake boarding; Windsurfing|wind surfing|sailboarding|board sailing|windsurf; Kitesurfing|kite boarding|kiteboarding|kite surfing; Paddleboarding|paddleboard|stand up paddle|stand up paddle boarding|stand-up paddleboarding|SUP|paddle boarding;
        Jet skiing|jet skiing ride|personal watercraft|PWC|jet skis|jet ski|jetski; White water rafting|whitewater rafting|rafting river|river raft|rafting|river rafting; Parasailing|para sailing|parasail|parasailing ride; Banana boat ride|banana ride|banana boat water ride|banana boat; Synchronised swimming|water ballet|syncro|synchro swimming|synchronized swimming|artistic swimming;
        Freediving|apnea|apnoea|breath-hold diving|free diving; Bodyboarding|boogie board|bodyboard|body boarding|boogie boarding; Dragon boat racing|dragon boating|dragonboat|dragon boat; Cliff diving|cliff jumping|cliff dive|high dive|high diving; Triathlon (swim)|triathlon; Water volleyball|water volley|pool volleyball;
        Fishing|fish catching|sport fishing|recreational fishing|angling sport|fly fishing|rod fishing|angling; Rowing (sculls)|skiff; Speedboat racing|powerboat racing|hydroplane racing; Pedalo|pedal boat|pedal boats|swan boat|paddle boating|pedal boating|paddle boat; Boating|boat ride|motorboating|motor boating|speedboat ride|boat riding|boat trip|speed boating|motor boat; Backstroke|back stroke|back-stroke|backstroke swimming; Breaststroke|breast stroke|breast-stroke|breaststroke swimming; Butterfly stroke|butterfly|butterfly swimming|fly stroke; Front crawl|crawl|freestyle stroke|free style|front-crawl; Skimboarding|skim boarding|skim board|skimboard`,
      rare: `Underwater hockey|underwater hockey sport|underwater hockey game|octopush; Kneeboarding|kneeboard|knee boarding; Flyboarding|fly boarding|water jetpack|jetpack water|hydro flight|flyboard; Sea kayaking|sea kayak|ocean kayaking; Canoe polo|kayak polo; Water basketball; Tubing|water tubing|tube rafting|tubing river|tube ride|river tubing|inner tubing;
        Coasteering; Hydrofoiling|hydrofoil boarding|e-foil|efoil|foiling|hydrofoil; Wing foiling|wing foil|wing foiling sport|wing-foiling|wingfoil; Bodysurfing|bodysurf|body surfing; Aquathlon; Swimrun; Open water swimming|ocean swimming|sea swimming|lake swimming|wild swimming|channel swimming|marathon swimming; Ice swimming|ice bathing|cold water swimming|polar bear swim|winter swimming;
        Spearfishing|spearfish|spear fishing; Wreck diving|wreck dive|shipwreck diving; Cave diving|cave dive|cavern diving; Technical diving|tech diving|technical dive|tech dive|tec diving; Shark diving|shark cage diving|shark dive|cage diving; Canyoning|canyoning sport|kloofing|canyoneering; Sea scooter|underwater scooter; Zorbing|water zorbing|zorb ball|water walking ball|aqua zorb|water ball; Sea walking|sea walk|helmet diving|underwater walk|seawalk|sea-walking|sea trek; Jet boating|jet boat|jet boat ride|jetboat; Canoe slalom|slalom (canoe)|whitewater slalom; Water gun fight|water fight|water balloon fight|water battle; Cannonball diving|pool jumping|cannonball`,
      deep: `Underwater photography; Aqua aerobics|aqua fit|aquaerobics|water aerobics|aquafit; Dragon boat; Water jousting|jousting; Tube sliding|water slide; Boat racing|boat race|boat regatta|regatta; Aquabike|aqua cycling|water cycling|aqua bike|aquacycling; Fin swimming|finswimming; Underwater target shooting; Aquathlon (run swim)`,
      legendary: 'Underwater rugby|UWR|underwater rugby sport',
    },
    facts: { 'Underwater rugby': 'Played at the bottom of a pool with a salt-water-filled ball, goals in sunken baskets and breath-hold tactics.' },
  },
  {
    id: 'sport-winter-sport',
    category: 'sport',
    prompt: 'Name a winter sport',
    qualifier: 'Sports played on snow or ice, in or beyond the Winter Olympics',
    groups: {
      textbook: 'Skiing|snow skiing|downhill skiing sport|skis|ski sport|skiing sport|ski; Snowboarding|snowboard|snowboarding sport|snow boarding; Ice hockey|NHL hockey|hockey on ice; Figure skating|ice figure skating|artistic skating|ice skate dance|ice skating|skating; Speed skating|speedskating|long track speed skating|long track|ice speed skating; Curling|curling sport|stone curling; Bobsleigh|bobsleighing|bob sleigh|bobsledding|bob sled|bobsled|bobsleds|bobsled',
      honours: `Luge|luge sledding|luge sport|street luge; Skeleton|skeleton sled|skeleton sledding|skeleton sport; Biathlon|biathlon sport|ski shooting; Ski jumping|skijumping|ski jump|ski jumps; Cross-country skiing|cross-country ski|xc ski|cross country skiing|nordic skiing|XC skiing; Alpine skiing|super-G|alpine ski|downhill ski|Alpine|downhill skiing|slalom|giant slalom|downhill;
        Nordic combined|ski jumping and cross-country; Freestyle skiing|freestyle|free skiing|freeskiing|freestyle snow|freestyle ski; Short track speed skating|short track skating|short track; Ice dancing|ice dancing sport|ice dance; Sledding|sledge|sleighing|tobogganning|sleigh|toboggan|sleds|sledding fun|tobogganing|sledging|sleigh riding; Snowshoeing|snowshoe|snowshoe walking|snow shoeing;
        Ice climbing|ice climb; Ski mountaineering|ski touring|alpine touring|backcountry skiing|skimo; Snowmobiling|snow-mobiling|snow scooter|snowmobiles|snowmobile|snow mobile; Snow tubing|snow tubes|snowtubing|snow tube; Snowball fight|snowball fighting|snowball|snow fight|snowball war|snow ball fight; Building a snowman|snowman building|snowman|build a snowman|snowmen|snow man`,
      rare: `Bandy|bandy sport|Russian hockey; Ice fishing|ice fishing sport; Ski cross|skier cross|skicross; Moguls|mogul|moguls skiing|mogul skiing; Slopestyle|slopestyle snowboard|slope style; Big air|bigair; Halfpipe|superpipe|half-pipe snowboarding|half-pipe|half pipe; Telemark skiing|tele skiing|telemark; Snowkiting|snowkite|snow kite|snow kiting;
        Ringette; Broomball; Ice stock sport|ice stock|eisstock; Para ice hockey|sledge hockey|sled hockey; Aerials|aerial ski|ski aerials|aerial skiing; Ski ballet|ski acro; Speed skiing|speed ski|speedskiing; Snowboard cross|boarder cross|snowboardcross|SBX|boardercross|snowboard cross;
        Parallel giant slalom|parallel slalom; Wheelchair curling; Ice cross|ice cross downhill|red bull crashed ice; Dog sledding|sled dog|sledding dogs|dog sleds|Iditarod|dog sled|dogsled|dog sled racing|mushing|sled dog racing; Ice sailing|ice boat|ice boating|iceboating; Ski flying|ski-flying|skiflying; Heli-skiing|heliskiing|heli skiing|helicopter skiing; Fat biking|snow biking|fat bike|snow bike|fat-biking|fatbike; Ice diving|under ice diving|ice dive; Winter hiking|snow hiking|winter walking|snow trekking; Cat skiing|snowcat skiing|cat-skiing`,
      deep: 'Ice yachting; Snow polo; Bandy (rink)|rink bandy; Snow rugby|snow volleyball|snow soccer; Winter triathlon; Skibob|ski bob|skibobbing; Ice speedway|ice racing; Spring skiing; Hut-to-hut skiing',
      legendary: 'Skijoring|ski-joring',
    },
    facts: { Skijoring: 'A person on skis is pulled across snow by a horse, dog or vehicle.' },
  },
  {
    id: 'sport-athletics-event',
    category: 'sport',
    prompt: 'Name a track and field or athletics event',
    qualifier: 'Standard events in athletics, including road and combined events',
    strip: ['metres', 'meters', 'm'],
    groups: {
      textbook: '100 metres|100m|100 meters|hundred metres|100 meter dash|100 dash; 200 metres|200m|200 meters; 400 metres|400m|400 meters; 800 metres|800m|800 meters; 1500 metres|1500m|1500 meters; Marathon|full marathon|42.195 km|42k|42 km|26.2 miles|marathon run|marathon race|marathon running|42km; Long jump|broad jump|longjump; High jump|highjump|Fosbury flop|fosbury; Javelin throw|javelin throwing|javelins|javelin event|javelin; Shot put|shot|shot putt|putting the shot|put the shot|shotput; Discus throw|discus throwing|discuss throw|discus; Relay|4 x 100|4x100 relay|4 by 100|relay race|4x100m|4×100 relay|4x100 metres relay|4x100 meters relay|sprint relay|baton relay|4 x 100m relay|4x100|4x100m relay; 100 metres hurdles(women)? no',
      honours: `Triple jump|triple jumping; Pole vault|pole vaulting|pole jump|vaulting; Hammer throw|hammer throwing|hammer; 110 metres hurdles|110m hurdles|110 hurdles; 100 metres hurdles|100m hurdles|100 hurdles; 400 metres hurdles|400m hurdles|400 hurdles;
        3000 metres steeplechase|steeplechase|3000m steeplechase; 5000 metres|5000m|5k; 10000 metres|10000m|10,000 metres|10k; Decathlon|10 events|ten-event|decathalon|decathlete; Heptathlon|7 events|seven-event|heptathalon;
        4x400 metres relay|4 x 400|4x400m|4x400 meters relay|4x400 metre relay|4 by 400|mile relay|4x400m relay|4x400 relay|4x400; Half marathon|21k|21 km|21.1 km|21.0975 km|HM; 20 km walk|20 km racewalk|20km race walk|racewalk|20 kilometre walk|20km walk|walking; Cross country|XC running|XC|crosscountry|cross-country running; Walking race|race walking event; Sprint relay (4x100)|sprint relay 4x100; Road race|road running|10 km road race|street running|road racing run|10K road race|5K run|marathon road race; Triathlon (running)|running leg`,
      rare: `Pentathlon|pentathlon athletics|athletics pentathlon; 50 km race walk|50 km walk|50km walk; 3000 metres|3000m; 60 metres|60m|60 metres indoor; 60 metres hurdles|60m hurdles; 300 metres|300m;
        Mile|1 mile|mile race|mile run|one mile; 2000 metres steeplechase|2000m steeplechase; Mixed 4x400 relay|mixed 4x400m relay|mixed relay|mixed relay 4x400m; Ultramarathon|ultra running|ultrarunning|100k run|50k ultra|ultra marathon|ultra; Trail running|off-road running|trail run;
        Mountain running|fell running|hill running; Weight throw|weight throwing|weight for distance; Standing long jump|standing broad jump|standing jump; Standing high jump; Standing triple jump; Medley relay|distance medley relay|sprint medley relay;
        Hurdles|hurdle race|hurdle|hurdles race|hurdle event|hurdling; Sprint|sprint race|sprints|short sprint|sprint running|sprinting; Middle distance|middle-distance running; Long distance|distance running|long-distance running; 1000 metres|1000m; 1 mile relay; 20 km|20 kilometres; 200 metres hurdles|200m hurdles; 400 metres relay|medley relay 800|swedish relay|Swedish relay|Ekiden|ekiden relay|Hakone Ekiden; Roller race`,
      deep: `Cross country relay; Tug of war (athletics)|tug of war; Obstacle race|OCR|obstacle course|obstacle running|obstacle course race; Three-legged race|three-legged|3-legged race; Sack race|potato sack race; Egg and spoon race|egg spoon race|egg and spoon; Wheelbarrow race|wheel barrow race|wheelbarrow;
        Hop step and jump|HSJ|hop-step-jump|hop, step and jump; Hep; Throwing the discus; Octathlon|octathlon decathlon|octathlon; Tetrathlon|tetrathlon pony club|tetrathlon; Decastar; Backward running|reverse running|backwards running|running backwards|retro running`,
      legendary: 'Race walk|race-walking|racewalking',
    },
    facts: { 'Race walk': 'One foot must always touch the ground, and a straight knee is required at contact; judges disqualify walkers who break the rules.' },
  },
  {
    id: 'sport-gymnastics-apparatus',
    category: 'sport',
    prompt: 'Name a gymnastics apparatus or piece of equipment',
    qualifier: 'Apparatus in artistic, rhythmic and trampoline gymnastics, plus mallakhamb, and training equipment',
    groups: {
      textbook: 'Floor|floor routine|floor exercises|FX|floor event|tumbling floor|gymnastics floor|floor apparatus|floor gymnastics|floor exercise|floor mat; Pommel horse|horse|pommel horse apparatus|pommels|pommel event|pommel; Rings|gymnastic rings|gymnastics rings|ring apparatus|rings event|rings gymnastics|still rings; Vault|vaulting horse|horse vault|vaulting|vault apparatus|vault event|vault board|vaulting table|vault table; Parallel bars|P bars|parallel bars event|parallel bar|PB|parallels; High bar|high bar apparatus|HB|horizontal bar event|horizontal bar|high bar; Uneven bars|uneven parallel bars|UB|asymmetric parallel bars|asymmetrical parallel bars|uneven bar|women\'s bars|asymmetric bars|asymmetrical bars; Balance beam|gym beam|gymnastics beam|BB|beam apparatus|beam event|beam',
      honours: `Trampoline|trampolines|gym trampoline|trampoline apparatus|trampoline gymnastics; Hoop|rhythmic hoop|gymnastic hoop|rhythmic gymnastics hoop|hula hoop|rhythmic hoops; Ball|rhythmic ball|gymnastic ball|rhythmic gymnastics ball|rhythmic balls; Clubs|rhythmic clubs|Indian clubs|gymnastic clubs|rhythmic gymnastics clubs|club; Ribbon|rhythmic ribbon|gymnastic ribbon|rhythmic gymnastics ribbon|ribbons; Rope|rhythmic rope|gymnastic rope|jump rope|rhythmic gymnastics rope|ropes|skipping rope; Springboard|vault springboard|beat board|beatboard|Reuther board|reuther|spring board; Mini trampoline|minitrampoline|mini tramp gymnastics|mini-tramp|minitramp|trampette; Tumble track|tumble trak|tumbl track|tumbling strip|air track tumbling|tumbling track|tumbling; Spring floor|sprung gym floor|spring gymnastics floor|sprung floor;
        Foam pit|foam pits|foam landing pit|sponge pit|foam block pit|pit; Crash mat|crash mats|gymnastics mat|landing mats|tumbling mat|gym mat|safety mats|landing mat|safety mat|mat; Chalk|magnesium carbonate|chalk powder|chalk bowl|chalk bucket|gymnastic chalk|liquid chalk|talc|gym chalk; Grips|palm grips|hand guards|grip guards|wrist grips|bar grips|bar gloves|gym grips|dowel grips|leather grips|hand grips|gymnastics grips; Air track|inflatable air track|airfloor|air tumbling track|airtrack|air floor; Wall bars|stall bars|wall bar|ribstall|swedish ladder|Swedish ladder|gymnastic ladder|stallbars|wall-bars|climbing wall bars; Gym ball|Swiss ball|exercise ball|stability ball|fitness ball|physio ball; Balance bench|Swedish bench|gymnastic bench|gym bench|bench gymnastics|bench balance|long bench; Buck|gym buck|vaulting buck|buck vault|gymnastics buck; Medicine ball (gym)|gym medicine ball`,
      rare: `Parallettes|paralettes|mini parallel bars|parallette bars|P-bars small|parallette; Mushroom|pommel trainer; Balance board|wobble board; Rope climb|rope climbing|gym rope|rope ladder|climbing rope; Cheese mat|cheese wedge|wedge; Resi pit|resilite pit|resilite|resi pits|resi; Loop bar|bar; Vault runway|runway;
        Landing mat|dismount mat; Rhythmic carpet|rhythmic floor; Gymnastics ring|gym ring|rings (training); Giant swing bar|giant; Beam cover|beam mat; Tumble trak; Double mini trampoline|double mini tramp|double mini trampoline gymnastics|double mini|DMT; Aerial hoop|aerial ring|aerial lyra|aerial hoop apparatus|lyra hoop|lyra`,
      deep: 'Mallakhamb pole|mallakhamb pole apparatus|mallakamb|mallakhamb gymnastics|mallkhamb|mallakhamba|mallakhamb; Rope mallakhamb|hanging mallakhamba|rope mallakamb|rope mallkhamb|rope mallakhamba|hanging mallakhamb; Cane mallakhamba; Tumbling rail; Fly springs',
      legendary: 'Rhönrad|gym wheel|wheel gymnastics|rhonrad wheel|Rhoenrad|cyr wheel|gymwheel|German wheel|Rhonrad',
    },
    facts: { 'Rhönrad': 'A large steel wheel the gymnast stands inside and rolls, invented in Germany in the 1920s.' },
  },
  {
    id: 'sport-yoga-pose',
    category: 'sport',
    prompt: 'Name a yoga pose or asana',
    qualifier: 'Named asanas, by their Sanskrit or common English name',
    strip: ['pose', 'asana'],
    groups: {
      textbook: 'Tadasana|Tadasana (mountain pose)|mountain pose|mountain|samasthiti; Vrikshasana|vrksasana|tree pose|tree; Trikonasana|utthita trikonasana|triangle pose|triangle; Bhujangasana|cobra pose|cobra; Padmasana|padma asana|Lotus position|lotus pose|lotus; Sukhasana|easy seat|simple seat|easy pose|easy; Shavasana|savasan|final relaxation|shava asana|savasana|corpse pose|corpse; Surya Namaskar|surya namaskaram|surya namaskar sequence|suryanamaskara|sun salutation|sun salutations|surya namaskara; Adho Mukha Svanasana|down dog|downdog|adhomukhasvanasana|downward dog|downward facing dog|downward-facing dog|downward dog pose; Balasana|child pose yoga|child pose|child\'s pose|childs pose',
      honours: `Vajrasana|thunderbolt|diamond|vajra asana|thunderbolt pose|diamond pose; Dhanurasana|bow pose|bow; Virabhadrasana|veerabhadrasana|virabhadra asana|warrior I|warrior one|warrior pose|warrior; Paschimottanasana|paschimottasana|west stretch|seated forward bend|seated forward fold;
        Halasana|plough|hala asana|plough pose|plow pose|plow; Sarvangasana|salamba sarvangasana|shoulder stand|shoulderstand|supported shoulder stand; Matsyasana|matsya asana|fish pose|fish; Ardha Matsyendrasana|half spinal twist|half lord of the fishes|seated twist;
        Chakrasana|full wheel|chakra asana|backbend|wheel pose|wheel|urdhva dhanurasana|upward bow; Garudasana|garuda asana|eagle pose|eagle; Naukasana|nauka asana|boat pose|boat|navasana; Setu Bandhasana|setu bandha sarvangasana|setu bandha asana|bridge pose|bridge;
        Shirshasana|sirsasana|king of asanas|headstand|head stand; Uttanasana|forward-bend|standing forward bend|standing forward fold|forward fold; Utkatasana|utkata asana|chair pose|chair|fierce pose; Natarajasana|nataraja asana|dancer pose|dancer|lord of the dance;
        Ustrasana|ustra asana|camel pose|camel; Gomukhasana|cow face pose|cow-face pose|cow face; Marjaryasana|marjari asana|cat stretch|cat pose|cat|cat-cow|cat cow; Bitilasana|bitila asana|cow pose|cow; Bakasana|baka asana|crow pose|crow|crane pose|crane; Ardha Chakrasana|half wheel|standing backbend; Padahastasana|hastapadasana|hasta padasana; Katichakrasana|standing spinal twist|waist rotation|standing twist; Urdhva Hastasana|upward salute|tadasana arms up|urdhva hasta asana; Pranamasana|prayer position; Chakki Chalanasana|churning the mill|grinding mill; Vakrasana|vakra asana|simple spinal twist|spinal twist|simple twist|seated spinal twist; Pawanmuktasana|pavanamuktasana|pavan muktasana|apanasana; Ananda Balasana|happy baby; Dandasana|staff|danda asana; Parsvottanasana|intense side stretch|pyramid; Prasarita Padottanasana|wide-legged forward bend|wide legged forward fold|standing straddle|wide leg forward bend; Utthita Parsvakonasana|side angle|extended side angle|parsvakonasana; Supta Matsyendrasana|reclining twist|supine twist|reclined twist|reclining spinal twist|jathara parivartanasana; Sasangasana|rabbit|shashankasana; Kurmasana|tortoise|turtle|kurma asana|koormasana; Tittibhasana|firefly|tittibha asana; Purvottanasana|upward plank|reverse plank|poorvottanasana|east stretch; Malasana|garland|yogi squat|yogic squat|mala asana|deep squat|Malasana squat`,
      rare: `Mayurasana|mayura asana|peacock pose|peacock; Hanumanasana|full splits|splits|monkey pose|front splits; Vrischikasana|vrishchika asana|scorpion pose|scorpion; Shalabhasana|locust pose|locust; Makarasana|makara asana|crocodile pose|crocodile;
        Janu Sirsasana|janu shirshasana|head to knee forward bend|head to knee pose|head-to-knee; Baddha Konasana|bound angle|cobbler|butterfly pose|butterfly|bound angle pose|cobbler pose; Upavistha Konasana|wide-angle seated forward bend|seated straddle;
        Ardha Chandrasana|half moon pose|half moon; Parivrtta Trikonasana|revolved triangle pose|revolved triangle; Anjaneyasana|low lunge|crescent lunge|lunge pose; Ashtanga Namaskara|eight-limbed pose|knees chest chin;
        Phalakasana|phalaka asana|high plank|plank pose|plank; Chaturanga Dandasana|four-limbed staff pose|low plank|chaturanga; Urdhva Mukha Svanasana|up dog|updog|upward dog|upward facing dog|upward-facing dog;
        Pincha Mayurasana|forearm stand|feathered peacock pose|peacock feather pose; Adho Mukha Vrksasana|handstand|handstand pose; Salamba Sirsasana|supported headstand; Supta Virasana|reclined hero pose;
        Virasana|vira asana|hero pose|hero; Siddhasana|siddha asana|accomplished pose|perfect pose; Ardha Padmasana|half lotus|half lotus pose; Bhadrasana|gracious pose; Mandukasana|manduka asana|frog pose|frog; Simhasana|simha asana|lion pose|lion; Utthan Pristhasana|lizard|lizard lunge; Vasisthasana|side plank|vasistha asana; Bharadvajasana|Bharadvaja's twist|sage twist|bharadvaja twist|bharadwaja's twist; Marichyasana|marichi asana; Lolasana; Karnapidasana; Supta Vajrasana|sleeping thunderbolt|reclining thunderbolt|supine thunderbolt; Ardha Uttanasana|half forward bend|halfway lift|half standing forward fold|half forward fold|flat back|half-lift; Uttana Shishosana|extended puppy|anahatasana; Yoga Mudra|Yogamudrasana|yoga mudra asana|Yoga mudrasana; Samakonasana|side splits|middle splits|side split|center splits|centre splits|straddle splits|upavistha konasana splits; Svarga Dvijasana|bird of paradise; Eka Pada Bakasana|one legged crow|flying pigeon|flying crow; Parsva Bakasana|side crow|side crane; Ardha Halasana|half plough|half-plow; Ardha Shalabhasana|half locust; Garbha Pindasana|garbhasana; Kukkutasana (variant)|rooster variant`,
      deep: `Yoganidrasana|yogic sleep pose|yoga nidra pose|sleeping yogi; Tolasana|scale pose|scale; Eka Pada Rajakapotasana|king pigeon pose|pigeon pose|pigeon; Kapotasana|pigeon pose (deep)|dove pose; Astavakrasana|eight-angle pose|eight angle pose;
        Durvasasana|durvasa pose; Viparita Karani|legs up the wall|legs-up-the-wall; Dwi Pada Sirsasana|feet behind head|two feet behind head|behind the head pose; Padangusthasana|big toe pose;
        Gorakshasana|cowherd pose|gorakshasana pose; Bhairavasana|fierce pose (hamstring)|bhairava pose`,
      legendary: 'Kukkutasana|rooster pose|rooster|cock pose',
    },
    facts: { Kukkutasana: 'A tough arm balance sitting in lotus: the hands press down while the folded legs lift clear of the floor.' },
  },
  {
    id: 'sport-ind-cricket-stadium',
    category: 'sport',
    prompt: 'Name a cricket stadium in India',
    qualifier: 'Grounds that have hosted men\'s international cricket in India, up to 2025',
    strip: ['stadium', 'cricket stadium', 'cricket ground', 'ground'],
    answers: `
      Eden Gardens|Kolkata|Calcutta|Eden Garden|Edens|Eden Gardens Kolkata|Ranji Stadium|Eden@Eden Gardens; Wankhede Stadium|Mumbai|Wankhede Mumbai|Bombay|Wankhede@Wankhede Stadium; M. A. Chidambaram Stadium|MA Chidambaram|Chennai|MAC Stadium|Chepauk Stadium|Madras|Chidambaram Stadium Chennai|MA Chidambaram Stadium Chennai|Chepauk|MA Chidambaram Stadium|Chidambaram@M. A. Chidambaram Stadium;
      M. Chinnaswamy Stadium|Bengaluru|Bangalore|M Chinnaswamy|Chinnaswamy Bangalore|Bangalore stadium|KSCA|KSCA Stadium|Chinnaswamy Bengaluru|Chinnaswamy Stadium Bengaluru|Chinnaswamy|Chinnaswamy Stadium@M. Chinnaswamy Stadium; Arun Jaitley Stadium|Delhi|Ferozshah Kotla|New Delhi|Delhi stadium|Arun Jaitley|DDCA Stadium|DDCA|Jaitley Stadium|Firozshah Kotla|Feroz Shah Kotla|Kotla|Firoz Shah Kotla@Arun Jaitley Stadium;
      Narendra Modi Stadium|Modi Stadium|Narendra Modi|Narendra Modi Stadium Ahmedabad|Motera Stadium|Ahmedabad stadium|Gujarat Stadium|Motera|Sardar Patel Stadium|Ahmedabad@Narendra Modi Stadium; Rajiv Gandhi International Cricket Stadium|Rajiv Gandhi|RGICS|Rajiv Gandhi Stadium Hyderabad|Hyderabad stadium|Rajiv Gandhi Uppal|Uppal Hyderabad|Uppal Stadium|Uppal|Hyderabad@Rajiv Gandhi International Cricket Stadium;
      Punjab Cricket Association IS Bindra Stadium|PCA Mohali|PCA IS Bindra|IS Bindra|Mohali Stadium|Punjab Cricket Association|Mohali PCA|Bindra|Mohali|PCA Stadium|IS Bindra Stadium|Bindra Stadium@Punjab Cricket Association IS Bindra Stadium;
      Himachal Pradesh Cricket Association Stadium|Dharamshala|HPCA Dharamsala|Dharamshala Stadium|Dharamsala Stadium|HPCA Dharamshala|Himachal Pradesh Cricket Association|Himachal Stadium|Dharamsala|HPCA Stadium|HPCA@Himachal Pradesh Cricket Association Stadium; Green Park Stadium|Green Park Kanpur|Kanpur Green Park|Kanpur stadium|Green Park|Kanpur@Green Park Stadium;
      Brabourne Stadium|Brabourne Stadium Mumbai|CCI Brabourne|Cricket Club of India|CCI|Brabourne CCI|Brabourne@Brabourne Stadium; Sawai Mansingh Stadium|SMS Stadium|Sawai Mansingh|Jaipur Stadium|Sawai Mansingh Stadium Jaipur|SMS|Jaipur@Sawai Mansingh Stadium; Holkar Cricket Stadium|Holkar Indore|Indore stadium|Indore Holkar|Holkar Stadium Indore|Holkar Stadium|Indore|Holkar@Holkar Cricket Stadium;
      JSCA International Stadium Complex|JSCA Ranchi|Ranchi stadium|Jharkhand Stadium|JSCA Stadium|Ranchi|JSCA@JSCA International Stadium Complex; Vidarbha Cricket Association Stadium|VCA|VCA Jamtha|Nagpur stadium|Vidarbha Cricket Association|Jamtha Stadium|VCA Nagpur|Vidarbha Stadium|Jamtha|VCA Stadium|Nagpur@Vidarbha Cricket Association Stadium;
      Barabati Stadium|Barabati Cuttack|Cuttack stadium|Barbati Stadium|Barabati Stadium Cuttack|Cuttack|Barabati@Barabati Stadium; Greenfield International Stadium|Karyavattom Stadium|Greenfield Stadium|Thiruvananthapuram stadium|Trivandrum stadium|Greenfield Trivandrum|Greenfield Thiruvananthapuram|Karyavattom Sports Hub|Kerala stadium|Greenfield|Thiruvananthapuram|Trivandrum|Karyavattom@Greenfield International Stadium;
      Dr. Y.S. Rajasekhara Reddy ACA–VDCA Cricket Stadium|ACA-VDCA Stadium|ACA VDCA|Visakhapatnam|Vizag|YSR Stadium@ACA–VDCA Cricket Stadium;
      Niranjan Shah Stadium|Rajkot stadium|Niranjan Shah|Khandheri Stadium|Khandheri|Saurashtra Stadium|SCA Rajkot|Niranjan Shah Stadium Rajkot|SCA|Rajkot Khandheri|Saurashtra Cricket Association Stadium|Rajkot|SCA Stadium@Niranjan Shah Stadium; Maharashtra Cricket Association Stadium|MCA Pune|Pune stadium|Gahunje Stadium|Maharashtra Cricket Association|Gahunje Pune|MCA Gahunje|Sahara Stadium|Pune MCA|MCA Stadium|Gahunje|Pune|Subrata Roy Sahara Stadium@Maharashtra Cricket Association Stadium;
      BRSABV Ekana Cricket Stadium|Ekana Lucknow|Lucknow stadium|BRSABV|Lucknow Ekana|Ekana Stadium|Ekana|Lucknow@BRSABV Ekana Cricket Stadium; Barsapara Cricket Stadium|Barsapara Guwahati|Guwahati stadium|Barsapara Stadium|Assam Stadium|ACA Barsapara|Barsapara Cricket Stadium Guwahati|Guwahati Barsapara|ACA Guwahati|Barsapara|Guwahati|ACA Stadium@Barsapara Cricket Stadium;
      Shaheed Veer Narayan Singh International Cricket Stadium|Raipur stadium|Raipur SVNS|Chhattisgarh Stadium|SVNS|Raipur|Nava Raipur|SVNS Stadium@Shaheed Veer Narayan Singh International Cricket Stadium;
      Maharaja Yadavindra Singh International Cricket Stadium|Mullanpur Stadium|Mullanpur Mohali|MYSICS|Mullanpur Chandigarh|MYS Stadium|Mullanpur|New Chandigarh|New PCA Stadium@Maharaja Yadavindra Singh International Cricket Stadium;
      Keenan Stadium|Keenan Jamshedpur|Jamshedpur stadium|Keenan Stadium Jamshedpur|Jamshedpur|Keenan@Keenan Stadium; Lal Bahadur Shastri Stadium|LB Stadium Hyderabad|Shastri Stadium Hyderabad|LB Stadium|Fateh Maidan|Hyderabad LB Stadium@Lal Bahadur Shastri Stadium, Hyderabad;
      Nehru Stadium, Chennai|Jawaharlal Nehru Stadium Chennai|Nehru Stadium Madras|JN Stadium Chennai|Nehru Stadium Chennai@Jawaharlal Nehru Stadium, Chennai; Nehru Stadium, Pune|JN Stadium Pune|Nehru Stadium Pune@Nehru Stadium, Pune; 
      Moti Bagh Stadium|Moti Bagh Vadodara|Moti Baug|Moti Bagh Baroda|Baroda stadium|Vadodara stadium|Motibaug Stadium|Moti Bagh|Baroda|Vadodara@Moti Bagh Stadium; Sector 16 Stadium|Chandigarh stadium|Sector 16 Chandigarh|Chandigarh Sector 16|Sector 16 Stadium Chandigarh|Sector 16|Chandigarh@Sector 16 Stadium; Madhavrao Scindia Cricket Ground|Madhavrao Scindia|Rajkot (old)@Madhavrao Scindia Cricket Ground;
      
      Nahar Singh Stadium|Nahar Singh Faridabad|Faridabad stadium|Nahar Singh Stadium Faridabad|Faridabad|Nahar Singh@Nahar Singh Stadium; Captain Roop Singh Stadium|Roop Singh Gwalior|Gwalior stadium|Roop Singh Stadium|Gwalior|Roop Singh@Captain Roop Singh Stadium;
      Gandhi Sports Complex Ground|Amritsar stadium|Gandhi Ground Amritsar|Gandhi Sports Complex Amritsar|Amritsar|Gandhi Sports Complex@Gandhi Sports Complex Ground; Barkatullah Khan Stadium|Jodhpur stadium|Barkatullah Jodhpur|Barkatullah Khan|Barkatullah Stadium|Jodhpur|Barkatullah@Barkatullah Khan Stadium;
      Reliance Stadium|IPCL Stadium|IPCL Sports Complex|Reliance Stadium Baroda|Vadodara Reliance|Reliance Stadium Vadodara|Vadodara Cricket@Reliance Stadium;
      Jawaharlal Nehru Stadium, Kochi|Nehru Stadium Kochi|Kochi|Kochi stadium|Kaloor Stadium|JLN Stadium Kochi|Kochi Nehru Stadium|Jawaharlal Nehru International Stadium Kochi@Jawaharlal Nehru Stadium (Kochi); Nehru Stadium, Indore|Nehru Stadium Indore|Indore Nehru Stadium@Nehru Stadium, Indore; Nehru Stadium, Guwahati|Nehru Stadium Guwahati|Guwahati Nehru Stadium|Old Guwahati stadium@Nehru Stadium, Guwahati`,
    legendary: ['Keenan Stadium', 'Barabati Stadium'],
    facts: {
      'Keenan Stadium': 'A Jamshedpur ground owned by Tata Steel that hosted several ODIs in the 1980s and 90s.',
      'Barabati Stadium': 'A riverside ground in Cuttack, Odisha, built on land beside an old fort.',
    },
  },
  {
    id: 'sport-world-cricket-ground',
    category: 'sport',
    prompt: 'Name a cricket ground outside India',
    qualifier: 'Test or international grounds around the world, excluding India, up to 2025',
    strip: ['stadium', 'cricket ground', 'ground', 'oval', 'cricket stadium', 'cricket club ground'],
    answers: `
      Lord's|Home of Cricket|HQ of Cricket|Lord\'s Cricket Ground London|MCC Lord\'s|Lord\'s London|Lords|Lord's Cricket Ground|Home of Cricket@Lord's; The Oval|Oval London|Kennington|Brit Oval|Surrey Oval|AMP Oval|Foster\'s Oval|Kia Oval|Oval|Kennington Oval@The Oval; Old Trafford|Emirates Old Trafford|Old Trafford Manchester|Manchester|Old Trafford Cricket|Lancashire ground|Lancashire Old Trafford|Manchester Old Trafford|Old Trafford Cricket Ground@Old Trafford Cricket Ground;
      Headingley|Leeds|Headingley Leeds|Emerald Headingley|Headingley Carnegie|Yorkshire ground|Leeds Headingley|Headingly|Headingley Stadium@Headingley Cricket Ground; Edgbaston|Birmingham|Edgbaston Birmingham|Edgbaston Stadium|Warwickshire ground|Birmingham Edgbaston|Edgebaston|Edgbastan|Edgbaston Cricket Ground@Edgbaston Cricket Ground; Trent Bridge|Trent Bridge Nottingham|Nottingham|Nottinghamshire ground|Trent Bridge Notts|Notts ground|Trentbridge|Nottingham Trent Bridge@Trent Bridge;
      Rose Bowl|Southampton|Rose Bowl Southampton|Hampshire ground|Ageas Bowl Southampton|Utilita Bowl Southampton|Southampton Bowl|Rosebowl|Utilita Bowl|Ageas Bowl|Hampshire Bowl@Rose Bowl (stadium); Sophia Gardens|Sophia Gardens Cardiff|Glamorgan ground|Swalec Stadium|Cardiff Sophia Gardens|Cardiff@Sophia Gardens; Riverside Ground|Durham|Emirates Riverside|Riverside Durham|Durham Riverside|Emirates Durham ICG|Durham ground|Riverside Chester-le-Street|Durham ICG|Chester-le-Street|Riverside@Riverside Ground;
      Melbourne Cricket Ground|The G|Melbourne|MCG Melbourne|Melbourne ground|MCG Stadium|Melbourne Stadium|MCG@Melbourne Cricket Ground; Sydney Cricket Ground|Sydney|Sydney ground|SCG Sydney|Sydney Stadium|SCG@Sydney Cricket Ground; Adelaide Oval|Adelaide|Adelaide ground@Adelaide Oval;
      The Gabba|Brisbane|Woolloongabba|The Gabba Brisbane|Brisbane Gabba|Gabba Stadium|Brisbane ground|Gabba|Brisbane Cricket Ground@The Gabba; WACA Ground|Perth|WACA Perth|WACA Stadium|Perth ground|WACA|Perth Waca@WACA Ground; Optus Stadium|Burswood|Optus Perth|Burswood Stadium|Optus Stadium Perth|Optus Oval|Perth Stadium@Optus Stadium;
      Bellerive Oval|Bellerive Oval Hobart|Hobart ground|Hobart Bellerive|Bellerive|Hobart Blundstone Arena|Blundstone|Bellerive Oval Tasmania|Tasmania ground|Blundstone Arena|Hobart@Bellerive Oval; Manuka Oval|Manuka|Manuka Oval Canberra|Canberra ground|Manuka Stadium|Canberra Oval|Canberra@Manuka Oval; Newlands Cricket Ground|Newlands Cape Town|Newlands Stadium|Cape Town Newlands|Newlands|Cape Town@Newlands Cricket Ground;
      Wanderers Stadium|Wanderers Johannesburg|Johannesburg Wanderers|Wanderers cricket|Wanderers Joburg|Joburg|Imperial Wanderers|Joburg Wanderers|New Wanderers|The Wanderers|Johannesburg|Bullring@Wanderers Stadium; SuperSport Park|SuperSport Park Centurion|Centurion SuperSport|Pretoria|Centurion ground|Supersport|Centurion Stadium|SuperSport Centurion|Centurion|Centurion Park@SuperSport Park;
      Kingsmead Cricket Ground|Kingsmead Durban|Durban Kingsmead|Durban ground|Kingsmead Stadium|Kingsmead cricket|Durban Stadium|Kingsmead Ground|Kingsmead|Durban@Kingsmead Cricket Ground; St George's Park Cricket Ground|St George\'s Park|Port Elizabeth|Gqeberha|PE|Gqeberha ground|St George\'s Park Gqeberha|PE ground|St George's Park|Port Elizabeth|Gqeberha@St George's Park Cricket Ground;
      Eden Park|Eden Park Auckland|Auckland Eden Park|Eden Park cricket|Auckland ground|Auckland Stadium|Auckland@Eden Park; Basin Reserve|Basin Reserve Wellington|Wellington Basin Reserve|Wellington ground|Basin|Wellington@Basin Reserve; Hagley Oval|Hagley Oval Christchurch|Hagley|Hagley Park|Christchurch ground|Christchurch Oval|Christchurch@Hagley Oval; Seddon Park|Seddon Park Hamilton|Hamilton Seddon Park|Westpac Park|Seddon|Hamilton ground|Seddon Park cricket|Hamilton@Seddon Park;
      Galle International Stadium|Galle Stadium|Galle ground|Galle International|Galle@Galle International Stadium; R. Premadasa Stadium|Premadasa Colombo|Colombo Premadasa|Colombo Khettarama|Premadasa Stadium|Premadasa Stadium Colombo|RPS|Khettarama Stadium|Premadasa Khettarama|Premadasa|Khettarama|Colombo@R. Premadasa Stadium;
      Pallekele International Cricket Stadium|Pallekele Stadium|Pallekele Kandy|Kandy Pallekele|Pallekele cricket|Pallekele ground|Kandy ground|Pallekele|Kandy@Pallekele International Cricket Stadium; Sharjah Cricket Stadium|Sharjah Stadium|Sharjah UAE|Sharjah ground|Sharjah Cricket|Sharjah@Sharjah Cricket Stadium;
      Dubai International Cricket Stadium|Dubai Stadium|Dubai ground|Dubai UAE|Dubai Sports City|Dubai@Dubai International Cricket Stadium; Sheikh Zayed Stadium|Zayed Stadium|Abu Dhabi Zayed|Sheikh Zayed Abu Dhabi|Abu Dhabi|Zayed Cricket Stadium@Sheikh Zayed Cricket Stadium;
      Gaddafi Stadium|Gaddafi|Gaddafi Lahore|Lahore Gaddafi|Gaddafi Stadium Lahore|Lahore stadium|Lahore ground|Gadaffi Stadium|Gadafi Stadium|Qaddafi Stadium|Lahore@Gaddafi Stadium; National Stadium, Karachi|Karachi ground|Karachi stadium|National Bank Cricket Arena|NBS Karachi|National Stadium|Karachi@National Stadium, Karachi;
      Rawalpindi Cricket Stadium|Rawalpindi Stadium|Pindi Stadium|Pindi ground|Rawalpindi ground|Pindi|Rawalpindi@Rawalpindi Cricket Stadium; Sher-e-Bangla National Cricket Stadium|Sher-e-Bangla Stadium|Sher e Bangla|Mirpur Stadium|Mirpur Dhaka|Dhaka Mirpur|Shere-e-Bangla|Mirpur ground|Dhaka ground|Dhaka stadium|SBNCS|Mirpur|Shere Bangla|Dhaka@Sher-e-Bangla National Cricket Stadium;
      Kensington Oval|Kensington Oval Bridgetown|Barbados ground|Kensington|Bridgetown ground|Kensington Oval Barbados cricket|Bridgetown|Barbados@Kensington Oval; Sabina Park|Sabina Park Kingston|Kingston ground|Jamaica ground|Kingston Sabina Park|Sabina|Sabina Park Jamaica cricket|Kingston|Jamaica@Sabina Park; Queen's Park Oval|Trinidad ground|Queen\'s Park|QPO|Port of Spain|Trinidad@Queen's Park Oval;
      Bourda|Bourda Georgetown|Georgetown ground|Georgetown Bourda|Bourda Guyana|Bourda Stadium|Guyana Bourda|Georgetown|Bourda Oval@Bourda; Providence Stadium|Guyana National Stadium|Providence@Guyana National Stadium; Antigua Recreation Ground|St John\'s|Antigua Recreation|Antigua ground|ARG Antigua|Recreation Ground St John\'s|Recreation Ground|ARG|St John's@Antigua Recreation Ground;
      Sir Vivian Richards Stadium|Antigua North Sound|Vivian Richards Stadium|North Sound|Antigua Stadium@Sir Vivian Richards Stadium; Harare Sports Club|HSC|Harare ground|Harare Stadium|Harare@Harare Sports Club;
      Queens Sports Club|Queens Sports Club Bulawayo|Bulawayo ground|Bulawayo Queens Sports Club|Bulawayo Stadium|Queens Club Bulawayo|Bulawayo|Queens@Queens Sports Club; Malahide Cricket Club Ground|Malahide Cricket Club|Malahide Dublin|The Village Malahide|Malahide Ireland|Malahide Stadium|Malahide Ground|The Village Dublin|Malahide Cricket Club Dublin|Malahide|The Village@Malahide Cricket Club Ground; Grace Road|Grace Road Leicester|Leicestershire ground|Grace Road Leicestershire|Leicester Grace Road|Leicester@Grace Road;
      County Ground, Bristol|Gloucestershire ground|Bristol ground|Bristol Stadium|Ashley Down Road|Brightside Ground|Bristol@County Ground, Bristol; Taunton|Somerset ground|Taunton Somerset|Taunton ground|Taunton Stadium|Cooper Associates County Ground|County Ground Taunton@County Ground, Taunton; Scarborough|Scarborough Yorkshire|Scarborough Cricket Club|Scarborough North Marine Road|North Marine Road Scarborough|North Marine Road@North Marine Road Ground;
      Arnos Vale Ground|Arnos Vale St Vincent|Arnos Vale Kingstown|Kingstown|Arnos Vale Playing Field|Arnos Vale Sports Complex|Arnos Vale|St Vincent@Arnos Vale Ground; Warner Park|Warner Park St Kitts|St Kitts|Warner Park Basseterre|Basseterre ground|Warner Park Sports Complex|Basseterre|Warner Park Sporting Complex@Warner Park Sporting Complex; Beausejour Stadium|Daren Sammy Cricket Ground|St Lucia|Gros Islet@Daren Sammy Cricket Ground;
      Grenada National Stadium|St George\'s|Grenada Stadium|Queen\'s Park Grenada|St George\'s Grenada|Grenada ground|National Stadium Grenada|St George\'s Stadium Grenada|Grenada|St George's@Grenada National Stadium; Kabul International Cricket Stadium|Kabul Stadium|Kabul ground|Afghanistan National Stadium Kabul|Afghan stadium|Kabul|Afghanistan Stadium@Kabul International Cricket Stadium;
      Kinrara Oval|Kuala Lumpur Kinrara|Kinrara Oval Kuala Lumpur|Kinrara Stadium|Kuala Lumpur|Kinrara@Kinrara Oval;
      Bready|Bready Cricket Club@Bready Cricket Club;
      Zohur Ahmed Chowdhury Stadium|Chittagong|Chattogram|Chittagong Stadium|MA Aziz Stadium|Chattogram Stadium|Zohur Chowdhury Stadium|Chittagong ground|Chattogram ground|Zahur Ahmed Chowdhury Stadium@Bir Shrestho Flight Lieutenant Matiur Rahman Cricket Stadium; Sheikh Abu Naser Stadium|Khulna|Khulna Stadium|Abu Naser Stadium|Sheikh Abu Naser Stadium Khulna|Khulna ground|Khulna Cricket Stadium@Khulna Divisional Stadium; Khan Shaheb Osman Ali Stadium|Fatullah|Fatullah Stadium|Osman Ali Stadium|Fatullah ground|Khan Sahib Osman Ali Stadium@Shaheed Ria Gope Cricket Stadium; Sylhet International Cricket Stadium|Sylhet|Sylhet Stadium|Sylhet ground|Sylhet Cricket Stadium|Sylhet International Stadium@Sylhet International Cricket Stadium; Multan Cricket Stadium|Multan|Multan Stadium|Multan ground|Multan Cricket Ground|Multan International Cricket Stadium@Multan Cricket Stadium; Arbab Niaz Stadium|Peshawar|Arbab Niaz|Peshawar Stadium|Peshawar ground|Arbab Niaz Stadium Peshawar|Peshawar Arbab Niaz Stadium@Arbab Niaz Cricket Stadium; Niaz Stadium|Hyderabad Pakistan|Hyderabad Sindh|Niaz Stadium Hyderabad|Pakistan Hyderabad stadium@Niaz Stadium; Jinnah Stadium|Sialkot|Jinnah Stadium Sialkot|Sialkot Stadium|Sialkot ground|Sialkot Jinnah Stadium|Sialkot Cricket Stadium@Jinnah Stadium, Sialkot; Sinhalese Sports Club Ground|SSC|SSC Colombo|Sinhalese Sports Club|SSC Ground|Colombo SSC|Sinhalese Sports Club Colombo|SSC Stadium@Sinhalese Sports Club Cricket Ground; P. Sara Oval|P Sara Oval|Paikiasothy Saravanamuttu Stadium|Sara Oval|PSS|P Saravanamuttu Stadium|Saravanamuttu Stadium|P. Saravanamuttu Stadium@Paikiasothy Saravanamuttu Stadium; Rangiri Dambulla International Stadium|Dambulla|Dambulla Stadium|Rangiri Dambulla|Dambulla ground|Dambulla International Stadium|Dambulla Cricket Stadium|Rangiri Dambulla Stadium@Rangiri Dambulla International Stadium; Mahinda Rajapaksa International Cricket Stadium|Hambantota|Sooriyawewa|Hambantota Stadium|Sooriyawewa Stadium|Mahinda Rajapaksa Stadium|Hambantota ground|Sooriyawewa ground|Hambantota International Stadium@Mahinda Rajapaksa International Cricket Stadium; Asgiriya Stadium|Kandy Asgiriya|Asgiriya Kandy|Asgiriya|Asgiriya Cricket Stadium|Asgiriya Ground|Asgiriya Stadium Kandy|Kandy Asgiriya Stadium@Asgiriya Stadium; Bay Oval|Mount Maunganui|Mount Stadium|Bay Oval Mount Maunganui|Mount Maunganui ground|Bay Oval Tauranga|Tauranga|Bay Oval Stadium|Tauranga ground|Bay Oval NZ@Bay Oval; McLean Park|Napier|McLean Park Napier|McLean Park NZ|Napier ground|McLean Park Stadium|McLean Park Cricket Ground|Napier McLean Park|Napier Stadium@McLean Park; University Oval|Dunedin|University Oval Dunedin|Dunedin ground|University Oval NZ|Dunedin University Oval|University Oval Stadium|Dunedin Oval|University of Otago Oval|Dunedin Stadium@University of Otago Oval; Carisbrook|Carisbrook Dunedin|Dunedin Carisbrook|Carisbrook Stadium|Carisbrook Ground|Carisbrook NZ|Dunedin old ground@Carisbrook; Lancaster Park|AMI Stadium|Jade Stadium|Lancaster Park Christchurch|Christchurch Lancaster Park|Lancaster Park NZ|Lancaster Park Stadium|Christchurch old ground|Christchurch AMI Stadium|Jade Stadium Christchurch|Christchurch Jade Stadium|Christchurch Lancaster Park Stadium@Lancaster Park; Marvel Stadium|Docklands|Docklands Stadium|Etihad Stadium|Telstra Dome|Melbourne Docklands|Docklands Melbourne|Marvel Stadium Melbourne|Melbourne Marvel Stadium|Melbourne Docklands Stadium|Colonial Stadium|Docklands Marvel Stadium|Melbourne Telstra Dome|Melbourne Etihad Stadium@Docklands Stadium; Carrara Stadium|Metricon Stadium|Heritage Bank Stadium|Gold Coast|People First Stadium|Carrara Gold Coast|Gold Coast Carrara|Gold Coast Stadium|Carrara Metricon|Metricon Carrara|Carrara Heritage Bank Stadium|Gold Coast ground|Carrara Oval|Carrara Stadium Gold Coast|Gold Coast Metricon Stadium|Gold Coast Heritage Bank Stadium@Carrara Stadium; Cazaly's Stadium|Cairns|Cazalys Stadium|Cazaly's Stadium Cairns|Cairns ground|Cairns Cazaly's Stadium|Cairns Stadium|Cazalys Cairns|Cazaly's Cairns@Cazalys Stadium; Traeger Park|Alice Springs|Traeger Park Alice Springs|Alice Springs ground|Alice Springs Traeger Park|Traeger Park Stadium|Traeger Park NT|Traeger Park Oval@Traeger Park; Marrara Cricket Ground|Darwin|Marrara Oval|Marrara Darwin|Darwin Marrara|Marrara Cricket Ground Darwin|Darwin ground|Marrara|Marrara Stadium|TIO Stadium Darwin|Darwin Marrara Oval|Darwin Marrara Cricket Ground@Marrara Cricket Ground; Coolidge Cricket Ground|Coolidge|Coolidge Antigua|Coolidge Cricket Ground Antigua|Antigua Coolidge|Coolidge Ground|Coolidge Stadium|Coolidge Cricket Stadium@Coolidge Cricket Ground; Brian Lara Cricket Academy|Tarouba|Brian Lara Stadium|Brian Lara Cricket Academy Trinidad|Brian Lara Academy|Brian Lara Stadium Tarouba|Tarouba Stadium|Trinidad Brian Lara Stadium|San Fernando Brian Lara|Brian Lara Cricket Academy Tarouba|Brian Lara Cricket Stadium|San Fernando|Brian Lara Cricket Academy Stadium|Tarouba ground@Brian Lara Cricket Academy; Tribhuvan University International Cricket Ground|Kirtipur|TU Ground|Tribhuvan University Ground|TU Cricket Ground|Kirtipur Stadium|TU Kirtipur|Kathmandu|Nepal ground|Tribhuvan University Stadium|TU International Cricket Ground|Tribhuvan University Cricket Ground|Kathmandu ground|Kathmandu stadium|Kathmandu Kirtipur@Tribhuvan University International Cricket Ground; VRA Cricket Ground|Amstelveen|VRA Ground|Amstelveen Stadium|VRA Amstelveen|Amstelveen ground|VRA Stadium|VRA Cricket Ground Amstelveen|Amsterdam VRA|Amstelveen VRA|VRA Cricket Club Ground|Netherlands ground|Netherlands VRA|VRA Netherlands|VRA Cricket Stadium@VRA Amsterdam Cricket Ground; Hazelaarweg|Hazelaarweg Rotterdam|Rotterdam|VOC Rotterdam|Hazelaarweg Stadium|Rotterdam Hazelaarweg|Hazelaarweg Cricket Ground|VOC Hazelaarweg|Rotterdam ground|Hazelaarweg Netherlands|Hazelaarweg Rotterdam VOC@Hazelaarweg Stadion; The Grange|Grange Club|Raeburn Place|Edinburgh|The Grange Club|Grange Cricket Club|The Grange Edinburgh|Grange Edinburgh|Edinburgh Grange|The Grange Cricket Club Edinburgh|Edinburgh ground|The Grange Cricket Club@The Grange Club; Stormont|Civil Service Cricket Club|Belfast|Stormont Belfast|Stormont Cricket Ground|Belfast ground|Belfast Stormont|Civil Service North|Stormont Civil Service|Stormont Stadium|Civil Service Cricket Club Stormont|Belfast Stormont Cricket Ground@Stormont Cricket Ground; Gymkhana Club Ground|Nairobi|Nairobi Gymkhana|Nairobi Gymkhana Club|Gymkhana Nairobi|Nairobi ground|Nairobi Gymkhana Ground|Gymkhana Club Nairobi|Gymkhana Club Ground Nairobi|Gymkhana Club Kenya|Kenya ground|Nairobi Gymkhana Club Ground@Gymkhana Club Ground; Willowmoore Park|Benoni|Willowmoore|Willowmoore Park Benoni|Benoni ground|Benoni Willowmoore Park|Willowmoore Park South Africa|Willowmoore Park Stadium|Willowmoore Cricket Ground|Benoni Stadium@Willowmoore Park; Mangaung Oval|Bloemfontein|Mangaung|Bloemfontein ground|Mangaung Oval Bloemfontein|Bloemfontein Mangaung Oval|Mangaung Oval Stadium|OFS Stadium|Free State Stadium|Springbok Park|Bloemfontein Oval|Mangaung Cricket Oval|Goodyear Park@Mangaung Oval; Buffalo Park|East London|Buffalo Park East London|East London ground|East London Buffalo Park|Buffalo Park Stadium|Buffalo Park Cricket Ground|Buffalo Park South Africa|Buffalo Park Cricket Stadium|Buffalo Park EL|EL Buffalo Park|Buffalo Park Cricket@Buffalo Park; Boland Park|Paarl|Boland Park Paarl|Paarl ground|Paarl Boland Park|Boland Park Stadium|Boland Park Cricket Ground|Boland Park South Africa|Boland Cricket Ground|Boland Stadium|Boland Bank Park|Paarl Stadium|Paarl Cricket Ground@Boland Park; Diamond Oval|Kimberley|De Beers Diamond Oval|Kimberley ground|Diamond Oval Kimberley|Kimberley Diamond Oval|De Beers Diamond Oval Kimberley|Kimberley Oval|Diamond Oval Stadium|Kimberley Stadium|Kimberley Cricket Ground|De Beers Oval|Diamond Oval South Africa|De Beers Diamond Oval Cricket Ground@De Beers Diamond Oval`,
    legendary: ['Bourda', 'Pallekele International Cricket Stadium'],
    facts: {
      Bourda: 'A Georgetown, Guyana ground below sea level, hemmed in by walls to keep the water out.',
      'Pallekele International Cricket Stadium': 'A hill-country Sri Lankan ground near Kandy, opened in 2009.',
    },
  },
  {
    id: 'sport-team-sport',
    category: 'sport',
    prompt: 'Name a team sport',
    qualifier: 'Sports played by teams, whether or not they are in the Olympics',
    groups: {
      textbook: 'Cricket|Cricket game|Gully cricket|Test cricket|T20|One day cricket; Football|association football|football (soccer)|futbol|soccer; Hockey|hockey (field)|Hockey India|astro hockey|field hockey; Basketball|basket ball|basketball team|streetball|3x3|3x3 basketball; Volleyball|volley ball|volleyball team|indoor volleyball|power volleyball; Kabaddi|kabbadi|kabadi|hu tu tu|Pro Kabaddi|PKL|Kabaddi game|circle style kabaddi|standard kabaddi; Kho-kho|khokho|Kho Kho Indian sport|ultimate kho kho|kho kho; Handball|handball team|court handball|European handball|Olympic handball|team handball; Rugby|rugby football|Rugby 15s|rugby fifteens|rugby 15|rugby union; Baseball|base ball|baseball sport|MLB|American baseball|Baseball game',
      honours: `Netball|net ball|netball game; Water polo|waterpolo|water polo team; Softball|soft ball|softball game|fast pitch softball|slowpitch softball; Lacrosse|la crosse|lacrosse sport|field lacrosse; Ultimate frisbee|ultimate disc|ultimate flying disc|flying disc|disc golf team|ultimate|frisbee; Polo|horse polo|polo on horseback|Polo sport|polo horse; Tug of war|tug of war team|rope pull|rassa kasi|tug-of-war; Dragon boat racing|dragonboat racing|dragon boat|dragon boating; Dodgeball|dodgeball game|dodge ball;
        Throwball|throwball game|throw ball; American football|gridiron football|NFL|football (American)|US football|gridiron; Ice hockey|NHL|hockey on ice|ice hockey game; Rugby league|rugby 13s|Rugby 13|Rugby League 13s|NRL|Rugby league football|league; Rugby sevens|7s|rugby seven|Rugby Sevens Olympic|rugby 7s|sevens; Futsal|five a side|indoor football|indoor soccer|small-sided football|futsal game|five-a-side football|5-a-side; Beach volleyball|beach vball|beach volley|sand volleyball|beach volleyball game; Beach soccer|beach football game|beach soccer game|beach football;
        Relay running|relay race|track relay|baton relay|4x100 relay|relay|relays; Rowing|crew rowing|rowing eights|eight rowing|team rowing|coxed eight|coxless four|coxed four|eights; Gaelic football|Gaelic|GAA football|Gaelic football game|Gaelic Athletic Association football|Gaelic football GAA; Hurling|hurling game|Irish hurling|hurley|camogie; Australian rules football|Aussie rules football|Australian Rules|AFL football|Aussie rules|AFL|footy|Australian football; Bandy|bandy sport|bandy ice hockey|Russian hockey|bandy game; Roller hockey|inline roller hockey|roller hockey game|roller skating hockey|inline hockey|roller derby; Sepak takraw|takraw|sepaktakraw|sepak takraw game|rattan ball volleyball|kick volleyball; Box cricket|box cricket game; Ball badminton|ball bad|ballbadminton|Ball Badminton; Cheerleading|cheer|cheer team|competitive cheerleading|cheerleading squad|cheer squad; Synchronised swimming|artistic swimming|water ballet|synchronized swimming|synchro; Indoor cricket|indoor cricket game; Stoolball|stool ball; Fistball|fist ball|faustball`,
      rare: `Korfball|korf ball|korfball game; Sepak raga|sepakraga; Floorball|floor ball|floorball game; Pesäpallo|pesäpallo game|pesapallo baseball|pesapallo|Finnish baseball; Rounders|rounders game|British baseball|rounders sport; Tchoukball|chouk ball|tchouk ball|tchoukball game; Underwater hockey|underwater hockey game|UWH|octopush; Broomball|broom ball|broomball game; Shinty|shinty game|Scottish hurling|camanachd; Ringette|ringette game|ringette sport; Curling|curling sport|team curling|stone curling; Bobsleigh|bobsled|bobsleigh team|bobsledding|two-man bobsleigh|4-man bobsleigh|bobsleigh sport|four-man bobsleigh;
        Goalball|goal ball|goalball game|goalball Paralympic|Paralympic goalball; Wheelchair basketball|wheelchair basketball team|Paralympic basketball|wheelchair hoops; Wheelchair rugby|Paralympic rugby|murder ball|murderball|quad rugby; Sitting volleyball|Paralympic volleyball; Paintball|paint ball|paintball game|paintball sport|paintball team; Airsoft|airsoft game|airsoft sport|air soft|airsoft team; Quidditch|Muggle quidditch|real-life quidditch|quidditch sport|quadball; Cycle polo|bike polo|cycle polo game|bicycle polo; Elephant polo|elephant polo game|elephant polo sport; Horseball|horseball game|horse ball; Water basketball|water basketball game;
        Canoe polo|canoe polo game|kayak polo; Handball (beach)|beach handball; Footvolley|footvolley game|foot volleyball|futevôlei|foot volley; Teqball team|teqball; Kin-ball|kinball|kin-ball game|kin ball; Speedball|speedball game|speed ball; Gaga ball|gaga ball game|Israeli dodgeball|gaga pit|gaga|ga-ga; Four square|4 square|four square game|4square; Capture the flag|CTF|capture flag|capture the flag game|capture-the-flag; Kickball|kickball game|kickball sport|kick ball; Slapball|slap ball|slapball game`,
      deep: 'Lacrosse (box)|box lacrosse; Roller hockey (quad)|rink hockey|quad hockey; Hornussen; Calcio storico|calcio storico fiorentino|Florentine football|historical football|Florence football|calcio fiorentino; Sipa; Pelota team|frontenis team; Bossaball|bossa ball|bossaball game; Pickle|pickle team; Hurling (women)|camogie (women); Ulama|Mesoamerican ball game|ulama de cadera|ulama game|ullamaliztli|Mesoamerican ballgame|Aztec ball game|Mayan ball game; Kemari|kemari game|Japanese football|kemari kickball|kemari ball; Pato; Mob football|mob soccer|folk football|Shrove Tuesday football|Ashbourne football|Shrovetide|Ashbourne Royal Shrovetide Football|shrovetide football|Atherstone Ball Game|Royal Shrovetide Football; Tamburello|tamburello game|tambourine ball|tamburello (team)',
      legendary: 'Buzkashi|buzkashi Afghanistan|Buzkashi game|goat grabbing|Kok-boru|ulak tartysh|Kokboru|Afghan buzkashi|buz kashi|Buzkashi Central Asia|goat dragging|kazakh buzkashi|Kyrgyz buzkashi|Buzkashi Afghan polo|Afghan polo|Goat polo|kokpar',
    },
    facts: { Buzkashi: 'A Central Asian game in which riders on horseback fight over a goat or calf carcass; considered the national sport of Afghanistan.' },
  },
  {
    id: 'sport-ind-chess-player',
    category: 'sport',
    prompt: 'Name an Indian chess player',
    qualifier: 'Indian chess grandmasters and other title-holders with a Wikipedia article, up to 2025',
    answers: `
      Viswanathan Anand|Tiger of Madras|Madras Tiger|Vishwanathan Anand|Viswanathan Vishy Anand|Visvanathan Anand|Vishwanath Anand|Chess Anand|VA|Vishy Anand|Anand|Vishy; Dommaraju Gukesh|Gukesh D|World Champion Gukesh|GD|D. Gukesh|Gukesh|D Gukesh; Rameshbabu Praggnanandhaa|Pragnanandhaa|Pragnananda|Praggnananda|Praggu|Pragnanandha|Rameshbabu Pragnanandhaa|Praggnanandhaa R|Praggnanandhaa Ramesh Babu|Ramesh Babu Praggnanandhaa|Praggnanandhaa|Pragg|R Praggnanandhaa|Praggnanandha;
      Arjun Erigaisi|Arjun|Arjun E|Erigaisi; Koneru Humpy|Koneru|Humpy; Dronavalli Harika|Dronavalli|D Harika|Harika D|Harika Dronavalli|Harika; Vidit Gujrathi|Gujrathi|Vidit Santosh Gujrathi|Vidit Gujarathi|Vidit Santosh|Vidit Gujrati|Vidit S Gujrathi|Vidit; Pentala Harikrishna|Hari|Pentala Hari|Harikrishna|P. Harikrishna;
      Nihal Sarin|Sarin|Nihal S|Nihal; Rameshbabu Vaishali|Vaishali Ramesh Babu|Vaishali|R Vaishali; Divya Deshmukh|Divya D|GM Divya|Divya; Krishnan Sasikiran|K. Sasikiran|Sasi|Sasikiran;
      Surya Shekhar Ganguly|S. S. Ganguly|SS Ganguly|Surya Shekhar|Surya Sekhar|Surya Ganguly|Surya Sekhar Ganguly; Dibyendu Barua|D. Barua|Dibyendu|Barua; Manuel Aaron|M. Aaron|Aaron; Baskaran Adhiban|Adhiban B|Adhiban|B. Adhiban;
      S. P. Sethuraman|Sethuraman SP|Sethuraman|SP Sethuraman; Abhijeet Gupta|Abhijeet|Abhijit Gupta|Abhijit; Parimarjan Negi|Parimarjan|Negi; Raunak Sadhwani|Sadhwani|Raunak; Aravindh Chithambaram|Aravindh C|Chithambaram|Aravindh Chidambaram|Aravind Chithambaram|Aravind Chidambaram|Chidambaram Aravindh|Aravindh;
      Murali Karthikeyan|M Karthikeyan|Karthikeyan; Leon Luke Mendonca|Mendonca Leon|Leon Luke|Leon Mendonca|Mendonca; Sahaj Grover|Sahaj|Grover; Deep Sengupta|Sengupta|Deep S; Neelotpal Das|Neelotpal;
      Tania Sachdev|Sachdev|WGM Tania Sachdev|Tania; Mary Ann Gomes|Gomes Mary Ann|Gomes|Mary Gomes; R. B. Ramesh|Ramesh RB|Ramesh R B|Rameshbabu Ramesh|RB Ramesh|Ramesh; Sandipan Chanda|Sandipan|S Chanda|Chanda; Diptayan Ghosh|Diptayan|D Ghosh;
      Harsha Bharathakoti|Bharathakoti|Harsha B|Harsha; Pranav Anand|Pranav V Anand|Pranav; Mitrabha Guha|Mitrabha|Mitrabha G; Karthik Venkataraman|Karthik|Venkataraman|V Karthik;
      Ashwin Jayaram|Ashwin|Ashwin J; G. N. Gopal|Gopal GN|Gopal G N|Gopal|GN Gopal; Abhimanyu Puranik|Abhimanyu|Abhimanyu P|Puranik; Bhakti Kulkarni|Bhakti|WGM Bhakti Kulkarni|Kulkarni;
      Padmini Rout|Padmini|WGM Padmini Rout|Rout; Soumya Swaminathan|Soumya|WGM Soumya Swaminathan|Swaminathan; Eesha Karavade|Eesha|WGM Eesha Karavade|Karavade;
      Vishnu Prasanna|Vishnu Prasanna V|V. Vishnu Prasanna|V Vishnu Prasanna@Vishnu Prasanna V.; Swati Ghate|Ghate|Swati Ghate chess|Ghate Swati@Swati Ghate; Vantika Agrawal|Vantika|Vantika Agrawal chess|Agrawal Vantika@Vantika Agrawal; Rakshitta Ravi|Rakshitta|Rakshitta Ravi chess|Ravi Rakshitta@Rakshitta Ravi; Pratyusha Bodda|Pratyusha|Bodda|Pratyusha Bodda chess@Bodda Pratyusha`,
    legendary: ['Manuel Aaron', 'Mary Ann Gomes'],
    facts: {
      'Manuel Aaron': 'India\'s first International Master, a title he won in 1961.',
      'Mary Ann Gomes': 'India\'s first woman to earn a Woman Grandmaster-level title.',
    },
  },
  {
    id: 'sport-tennis-gs-man',
    category: 'sport',
    prompt: 'Name a man who has won a tennis Grand Slam singles title in the Open Era',
    qualifier: 'Men\'s singles major champions from 1968 to the end of 2025',
    answers: `
      Rod Laver|Rocket|Rocket Rod|Rodney George Laver|Laver; Ken Rosewall|Muscles|Kenneth Robert Rosewall|Muscles Rosewall|Little Wonder|Rosewall; John Newcombe|Newk|John David Newcombe|Newcombe Newk|Newcombe; Arthur Ashe|Arthur Robert Ashe|Arthur Ashe Jr|Ashe; Stan Smith|Stanley Roger Smith|Stan Smith adidas@Stan Smith; Ilie Năstase|Nasty|Nastase Ilie|Nastase|Ilie Nastase;
      Jan Kodeš|Kodes Jan|Jan Kodes|Kodes; Andrés Gimeno|Gimeno Andres|Andres Gimeno|Gimeno; Manuel Orantes|Manolo Orantes|Orantes; Jimmy Connors|Jimbo|James Scott Connors|Jim Connors|Jimmy|Jimmy C|Connors; Björn Borg|Iceborg|Ice Borg|Borg Bjorn|Björn Rune Borg|The Ice Man|Ice Man Borg|Bjorn Borg|Borg;
      Guillermo Vilas|Willy Vilas|Vilas; Johan Kriek|Kriek; Brian Teacher|Teacher; Mats Wilander|Wilander; John McEnroe|Mac|Johnny Mac|John Patrick McEnroe|Johnny Mac McEnroe|Superbrat|Super Brat|McEnroe superbrat|You cannot be serious McEnroe|McEnroe; Ivan Lendl|Ivan the Terrible|Lendl;
      Yannick Noah|Noah; Boris Becker|Boom Boom|Boom Boom Becker|Boris Franz Becker|Becker; Stefan Edberg|Stefan Bengt Edberg|Edberg; Pat Cash|Patrick Cash|Cash; Andre Agassi|Andre Kirk Agassi|The Punisher|Agassi The Punisher|Agassi; Pete Sampras|Pistol Pete|Peter Sampras|Sampras; Jim Courier|James Spencer Courier|Courier;
      Michael Stich|Stich; Thomas Muster|Thomas Muster clay|Muster; Sergi Bruguera|Sergi Bruguera Torres|Bruguera; Michael Chang|Michael Te-Pei Chang|Chang; Richard Krajicek|Krajicek; Yevgeny Kafelnikov|Yevgeni Kafelnikov|Evgeny Kafelnikov|Kafelnikov;
      Petr Korda|Korda; Carlos Moyà|Moya Carlos|Carlos Moya|Moya; Gustavo Kuerten|Gustavo Kuertens|Kuerten|Guga; Patrick Rafter|Pat Rafter|Rafter; Marat Safin|Marat Mikhailovich Safin|Safin; Goran Ivanišević|Goran|Ivanisevic Goran|Goran Ivanisevic|Ivanisevic;
      Lleyton Hewitt|Rusty|Hewitt; Thomas Johansson|Johansson; Juan Carlos Ferrero|Juan Carlos|JC Ferrero|Ferrero Juan Carlos|Mosquito|Ferrero; Albert Costa|Costa; Gastón Gaudio|Gaudio Gaston|Gaston Gaudio|Gaudio;
      Andy Roddick|Andrew Roddick|A-Rod|Roddick; Roger Federer|Fed|Roger|FedEx|Maestro|Swiss Maestro|Swiss Express|Federer; Rafael Nadal|Rafa|Rafael|King of Clay|Rafa Nadal|Rafael Nadal Parera|Spanish Bull|Raffa|Rafa Nadal Parera|Nadal; Novak Djokovic|Novak|Djoker|Nole|Joker|Djokovic; Andy Murray|Andy|Sir Andy Murray|Andrew Murray|Muzza|Sir Andy|Murray; Juan Martín del Potro|Potro|Juan Martin|Del Potro Juan Martin|Tower of Tandil|Del Potro|Delpo;
      Marin Čilić|Cilic Marin|Marin Cilic|Cilic; Stan Wawrinka|Stan|Stanislas Wawrinka|Stanimal|Stanislas Stan Wawrinka|Stanislas|Wawrinka; Dominic Thiem|Dominic|Dom Thiem|Dominator|Thiem; Daniil Medvedev|Daniil|Danya|Daniil Sergeyevich Medvedev|Medvedev; Carlos Alcaraz|Carlitos|Carlos|Carlos Alcaraz Garfia|Carlitos Alcaraz|Alcaraz Garfia|Alcaraz; Jannik Sinner|Jannik|Sinner;
      Mark Edmondson|Edmondson@Mark Edmondson; Vitas Gerulaitis|Gerulaitis@Vitas Gerulaitis; Adriano Panatta|Panatta@Adriano Panatta`,
    legendary: ['Brian Teacher', 'Gastón Gaudio'],
    facts: {
      'Brian Teacher': 'Won the 1980 Australian Open, beating Kim Warwick in the final.',
      'Gastón Gaudio': 'Won the 2004 French Open in an all-Argentine final against Guillermo Coria.',
    },
  },
  {
    id: 'sport-wimbledon-woman',
    category: 'sport',
    prompt: 'Name a woman who has won the Wimbledon singles title in the Open Era',
    qualifier: 'Ladies\' singles champions from 1968 to the end of 2025',
    answers: `
      Ann Haydon-Jones|Ann Haydon|Jones Ann|Ann Jones|Haydon-Jones; Margaret Court|Margaret Smith Court|Margaret Smith|Margaret Jean Court|Court; Billie Jean King|BJK|Billie Jean|Billie Jean Moffitt King|King Billie Jean|Billie Jean Moffitt|King; Evonne Goolagong Cawley|Evonne Cawley|Goolagong Cawley|Evonne|Evonne Goolagong|Goolagong;
      Virginia Wade|Virginia|Sarah Virginia Wade|Wade; Chris Evert|Chrissie Evert|Chrissie|Christine Evert|Ice Maiden|Ice Princess|Chris Evert Lloyd|Evert Lloyd|Evert; Martina Navratilova|Martina|Martina Subertova|Navratilova; Steffi Graf|Steffi|Stefanie Graf|Stefanie Maria Graf|Fräulein Forehand|Graf; Conchita Martínez|Conchita|Martinez Conchita|Conchita Martinez|Martinez;
      Martina Hingis|Swiss Miss|Martina Hingisova|Hingis; Lindsay Davenport|Lindsay Ann Davenport|Lindsay|Davenport; Jana Novotná|Jana|Novotna Jana|Jana Novotna|Novotna; Venus Williams|Venus Ebony Starr Williams|Venus Starr Williams|Venus Ebony Williams|Venus; Serena Williams|Serena Jameka Williams|Serena Jameka|Queen Serena|Serena;
      Amélie Mauresmo|Amélie|Mauresmo Amelie|Amélie Simone Mauresmo|Amelie Mauresmo|Mauresmo; Maria Sharapova|Masha|Maria|Maria Yuryevna Sharapova|Masha Sharapova|Sharapova; Petra Kvitová|Petra|Kvitova Petra|Petra Kvitova|Kvitova; Marion Bartoli|Marion|Bartoli;
      Angelique Kerber|Angie Kerber|Angie|Kerber; Garbiñe Muguruza|Garbiñe|Muguruza Garbine|Garbiñe Muguruza Blanco|Garbine Muguruza|Muguruza; Simona Halep|Simona|Halep; Ashleigh Barty|Ash Barty|Ashleigh|Ash|Ashleigh Barty Queensland|Barty; Elena Rybakina|Elena|Rybakina;
      Markéta Vondroušová|Markéta|Vondrousova Marketa|Marketa Vondrousova|Vondrousova; Barbora Krejčíková|Barbora|Krejcikova Barbora|Barbora Krejcikova|Krejcikova; Iga Świątek|Iga|Swiatek Iga|Iga Swiatek|Swiatek`,
    legendary: ['Ann Haydon-Jones', 'Marion Bartoli'],
    facts: {
      'Ann Haydon-Jones': 'Won the 1969 Wimbledon title and was also a world table tennis champion.',
      'Marion Bartoli': 'Won Wimbledon in 2013 without dropping a set, then retired weeks later.',
    },
  },
];
