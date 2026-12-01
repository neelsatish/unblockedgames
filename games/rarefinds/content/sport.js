module.exports = [
  {
    id: 'sport-test-nation',
    category: 'sport',
    prompt: 'Name a country or team that plays Test cricket',
    qualifier: 'The 12 full members of the International Cricket Council',
    strip: ['cricket team', 'national cricket team', 'cricket'],
    closed: 12,
    answers: `
      Australia|Aus|AUS|Aussies|Aussie|Baggy Greens|Kangaroos@Australia national cricket team; England|ENG|Three Lions|English@England cricket team; South Africa|SA|RSA|Proteas|Saffers@South Africa national cricket team;
      West Indies|WI|West Indian|Windies@West Indies cricket team; New Zealand|NZ|Kiwis|Kiwi|Black Caps|Blackcaps@New Zealand national cricket team;
      India|IND|Team India|Men in Blue|Bharat@India national cricket team; Pakistan|PAK|Men in Green|Shaheens@Pakistan national cricket team; Sri Lanka|SL|Lanka|Lions|Ceylon@Sri Lanka national cricket team;
      Zimbabwe|ZIM|Chevrons@Zimbabwe national cricket team; Bangladesh|BAN|Bangla Tigers|Tigers@Bangladesh national cricket team; Ireland|IRE|Ireland cricket@Ireland cricket team;
      Afghanistan|AFG|Afghan@Afghanistan national cricket team`,
    legendary: ['Zimbabwe'],
  },
  {
    id: 'sport-ipl-team',
    category: 'sport',
    prompt: 'Name a team that has played in the Indian Premier League',
    qualifier: 'Current or former IPL franchises, by any name they played under',
    closed: 15,
    answers: `
      Chennai Super Kings|Chennai|Super Kings|Yellow Army|Yellove|Chennai Kings|CSK; Mumbai Indians|Mumbai|Paltan|Mumbai Indian|MI; Royal Challengers Bengaluru|Bengaluru|Bangalore|Royal Challengers|Challengers|RCB|Royal Challengers Bangalore;
      Kolkata Knight Riders|Kolkata|Knight Riders|Kolkata Knights|Calcutta Knight Riders|KKR; Sunrisers Hyderabad|Sunrisers|Hyderabad Sunrisers|SRH; Rajasthan Royals|Rajasthan|Royals|RR; Delhi Capitals|Delhi|Daredevils|Delhi Dare Devils|DC|Delhi Daredevils;
      Punjab Kings|Punjab|Kings XI|Kings 11|PBKS|Kings XI Punjab|KXIP; Lucknow Super Giants|Lucknow|Super Giants|LSG team|LSG; Gujarat Titans|GT team|Titans|GT; Deccan Chargers|DCH|Hyderabad Deccan Chargers|Chargers;
      Kochi Tuskers Kerala|Kochi|Kochi Tuskers|KTK|Kerala Tuskers|Kochi Tuskers; Pune Warriors India|PWI|Sahara Pune Warriors|Pune Warrior|Pune Warriors; Rising Pune Supergiant|Rising Pune|Pune Supergiant|RPSG|Pune Super Giants|Rising Pune Supergiants|RPS;
      Gujarat Lions|GL|Lions`,
    legendary: ['Kochi Tuskers Kerala'],
    facts: { 'Kochi Tuskers Kerala': 'Played only one IPL season, in 2011, before being expelled.' },
  },
  {
    id: 'sport-olympic',
    category: 'sport',
    prompt: 'Name a sport or discipline at the Paris 2024 Summer Olympics',
    qualifier: 'Sports and their disciplines, like beach volleyball',
    groups: {
      textbook: 'Athletics|athletics track|running track|track|marathon|race walking|hurdles|long jump|high jump|pole vault|shot put|discus|hammer throw|track and field|running|javelin|javelin throw|sprinting; Swimming|swim|freestyle|backstroke|breaststroke|butterfly|swimming race; Football|association football|football (soccer)|soccer; Basketball|basket ball; Gymnastics|gym; Tennis; Boxing|boxing sport; Badminton|shuttle; Hockey|hockey (field)|field hockey',
      honours: `Archery; Cycling|bike racing|road bike|cycle racing|cycling sport; Diving|springboard|platform diving|high diving; Fencing|sword fighting|epee|foil|sabre; Volleyball|indoor volleyball; Wrestling|freestyle wrestling|greco-roman|Greco Roman wrestling|kushti; Weightlifting|weight lifting|weight-lifting; Judo|judo sport;
        Table tennis|ping-pong|ping pong; Rowing|rowing sport; Shooting|rifle shooting|pistol shooting|shotgun|skeet|trap shooting|air rifle|air pistol; Golf; Rugby sevens|sevens|7s|rugby|rugby 7s; Taekwondo|tae kwon do|tae-kwon-do; Skateboarding; Surfing|surf; Beach volleyball;
        Water polo; Handball|team handball`,
      rare: `Canoeing|canoe sprint|canoe slalom|slalom canoeing|kayak|canoe|kayaking|canoe sprint|canoe slalom; Equestrian|horse riding|horseback riding|dressage|eventing|show jumping|horse riding|dressage|show jumping|eventing; Sailing|yachting|boating; Triathlon;
        Sport climbing|speed climbing|lead climbing|bouldering|rock climbing|climbing|rock climbing; Artistic swimming|water ballet|synchronised swimming|synchronized swimming; Trampoline|trampolining|trampolining;
        Rhythmic gymnastics|rhythmic gym; BMX|BMX racing|BMX freestyle|bmx|BMX racing|BMX freestyle; Mountain biking|mountain bike|MTB|cross-country cycling|mountain bike; 3x3 basketball|3 on 3 basketball; Marathon swimming|open water swimming|open-water swimming|10 km swim|open water swimming`,
      deep: 'Track cycling|velodrome|track racing|keirin|madison; Road cycling|road race|time trial; Artistic gymnastics; Kitefoiling|kite foiling|formula kite; Windsurfing|iQFoil',
      tryhard: 'Breaking|breakdance|break dance|b-boying|b-girling|breakdancing|bboy|breakdancing|break dancing',
      legendary: 'Modern pentathlon|pentathlon|pentathlon',
    },
    facts: {
      Breaking: 'Made its Olympic debut in Paris 2024.',
      'Modern pentathlon': 'Fencing, swimming, riding, and a combined running-and-shooting finale in one day.',
    },
  },
];
