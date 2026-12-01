module.exports = [
  {
    id: 'food-vegetable',
    category: 'food',
    prompt: 'Name a vegetable',
    qualifier: 'Anything cooked or eaten as a vegetable (tomato, cucumber and mushroom count)',
    missingTier: 'honours',
    answers: `
      Potato|batata|alu|aloogadde|urulaikizhangu|potatoes|aloo; Onion|pyaaz|eerulli|ullipaya|vengayam|onions|pyaz|kanda; Tomato|tamatar; Carrot|carrots|gajjari|gajar; Cabbage|patta gobi|band gobi|bandh gobhi|kosu|muttaikose|cabbages|patta gobhi; Cauliflower|gobhi|hoovu kosu|phulkopi|cauliflowers|gobi|phool gobhi; Spinach|keerai|palak keerai|basale|palakura|palak; Brinjal|badanekai|vankaya|kathirikai|kathirikkai|begun|ringna|vange|brinjals|aubergines|eggplants|eggplant|aubergine|baingan@Eggplant;
      Okra|lady's finger|ladys finger|ladies fingers|bendekai|vendakkai|bendakaya|bhendi|okras|gumbo|ladies finger|lady finger|ladyfinger|bhindi; Cucumber|southekayi|vellarikka|dosakaya|kakadi|cucumbers|kheera|kakdi; Capsicum|capsicums|bell peppers|green capsicum|red capsicum|yellow capsicum|dodda menasinakayi|bell pepper|sweet pepper|shimla mirch@Bell pepper; Peas|batani|hasiru batani|pattani|green pea|green peas|pea|matar@Pea;
      Pumpkin|kumbalakai|mathan|parangikai|gummadikaya|pumpkins|red pumpkin|kaddu; Broccoli; Beetroot|beets|beetroots|beet root|beet|chukandar; Radish|mulangi|mullangi|muli|radishes|mooli; Garlic|lahsun; Ginger|inji|allam|adrak; Green beans|haricot vert|beans palya|French beans|string beans|beans@Green bean; Lettuce|iceberg lettuce|romaine|romaine lettuce; Celery;
      Corn|sweet corn|sweetcorn|bhutta@Sweet corn; Sweet potato|shakarkandi; Zucchini|zucchinis|courgettes|courgette; Bottle gourd|sorekayi|sorakaya|churakkai|sorakkai|anapakaya|lauki|dudhi|calabash@Calabash;
      Bitter gourd|pavakka|pavakkai|kakarakaya|kerela|karele|karela|bitter melon|hagalakai@Momordica charantia; Ridge gourd|heerekayi|peerkangai|beerakaya|peerkkanga|turai|tori|luffa@Luffa; Snake gourd|padavalakayi|pudalangai|potlakaya|padavalanga|chichinda|padwal@Trichosanthes cucumerina;
      Ash gourd|budagumbalakai|boodida gummadi|kumbalanga|pooshanikai|safed kaddu|winter melon|wax gourd|petha@Wax gourd; Ivy gourd|tondekayi|kovakka|dondakaya|tendli|tindora|tondli|kundru|kovakkai@Coccinia grandis; Pointed gourd|potol|patal|parwal|parval@Trichosanthes dioica;
      Drumstick|sahjan|sajjan|sevga|munaga|moringa pods|drumsticks|moringa|murungakkai|nuggekai@Moringa oleifera; Cluster beans|gorikayi|kothavarangai|goruchikkudu|gavar|gawar phali|guar|gawar@Guar; Yam|yams|ratalu|karunai kizhangu@Yam (vegetable); Elephant foot yam|senai kizhangu|chena|suvarna gadde|kanda gadde|suran|jimikand@Amorphophallus paeoniifolius;
      Taro|kesu|kesavina gadde|chembu|seppankizhangu|chamadumpa|taro root|arbi|colocasia; Cassava|manioc|yuca|maravalli kizhangu|mogeri|tapioca|kappa; Plantain|vazhakkai|bale kai|balekayi|aratikaya|green banana|raw banana|cooking banana@Cooking banana; Kale; Leek; Asparagus; Artichoke|globe artichoke;
      Brussels sprouts|brussel sprouts|brussels sprout@Brussels sprout; Turnip|shalgam; Parsnip; Spring onion|onion greens|hara pyaz|eerulli soppu|spring onions|scallions|scallion|green onion@Scallion; Shallot; Mushroom|mushrooms|button mushroom|dingri|kukurmutta;
      Methi|menthya soppu|venthaya keerai|menthi kura|methi leaves|fenugreek leaves|fenugreek@Fenugreek; Amaranth leaves|dantina soppu|thotakura|araikeerai|cheera|lal saag|thotakoora|chaulai|harive|thotakura|rajgira leaves@Amaranth; Mustard greens|sarson|sarson ka saag@Brassica juncea;
      Chilli|hasi menasinakayi|pachai milagai|pacha mirapakaya|hirvi mirchi|chillies|chilies|green chilies|dried chilli|green chilli|chili|chili pepper|hari mirch@Chili pepper; Lotus stem|bhein|kamal kakri|lotus stalk|lotus root|kamal kakdi|nadru@Nelumbo nucifera; Kohlrabi|navilkosu|nol kol|kohl rabi|navilu kosu|knol khol|ganth gobhi;
      Bok choy|bok choi|Chinese white cabbage|pak choi|pak choy; Chinese cabbage|Chinese leaf|wombok|napa cabbage@Napa cabbage; Red cabbage|purple cabbage; Rhubarb; Fennel|Florence fennel|florence fennel|fennel bulb; Swiss chard|silverbeet|rainbow chard|chard; Watercress|water cress;
      Arugula|rocket|rucola@Eruca vesicaria; Endive; Radicchio; Jerusalem artichoke|sunchoke; Celeriac; Rutabaga|swede; Edamame;
      Water chestnut|Chinese water chestnut@Eleocharis dulcis; Water caltrop|singhara|singhada@Water caltrop; Broad beans|fava beans|fava bean|broad bean@Vicia faba;
      Chayote|chow chow|Bangalore brinjal|seeme badanekai@Chayote; Bamboo shoot|bamboo shoots@Bamboo shoot; Purple yam|ube@Dioscorea alata; Snow peas|mangetout|snow pea@Snow pea;
      Butternut squash; Romanesco|Romanesco broccoli@Romanesco broccoli; Baby corn|baby sweet corn; Raw papaya|green papaya|papita|kaccha papita|pappali kayi; Banana flower|banana blossom|vazhaipoo|vazhaipu|bale hoovu|kela phool|banana heart;
      Banana stem|vazhaithandu|bale dindu|kela dandi|banana stalk; Raw jackfruit|young jackfruit|tender jackfruit|kathal sabzi|halasina kayi|idichakka;
      Flat beans|papdi|sem|avarekai|avarakkai|chikkudukaya|sem ki phali; Yardlong bean|long beans|bora|alasande kayi|karamani|barbati|lobia pods@Vigna unguiculata subsp. sesquipedalis;
      
      Collard greens|collards; Gongura|roselle leaves|ambadi|pundi palya|pulicha keerai|sorrel leaves|pulichakeerai@Hibiscus sabdariffa;
      Tinda|apple gourd|Indian round gourd|round gourd@Praecitrullus fistulosus; Spiny gourd|kantola|teasel gourd|kakrol|madhurkarela|kartoli@Momordica dioica; Daikon|white radish|Japanese radish@Daikon; Jicama|yam bean|Mexican turnip@Jicama;
      Squash|summer squash|yellow squash|crookneck squash@Squash (plant); Acorn squash; Spaghetti squash; Pattypan squash|patty pan; Fiddlehead|fiddleheads|fiddlehead fern@Fiddlehead fern; Burdock|gobo@Arctium; Salsify@Tragopogon porrifolius;
      Colocasia leaves|arbi ke patte|patra|alu vadi|taro leaves|kesuvina soppu|chembila; Colocasia stem|taro stem|arbi stem|kesuvina dantu|chembin thandu; Pumpkin flower|kaddu ke phool|kumro phool|pumpkin blossom;
      Green tomato|raw tomato|green tomatoes; Cherry tomato|cherry tomatoes; Bean sprouts|moong sprouts|sprouted moong|mulaikattiya payaru; Alfalfa sprouts|alfalfa; Beet greens|beetroot leaves|chukandar ke patte; Radish greens|mooli ke patte|radish leaves|muli soppu;
      Garden cress|halim seeds; Microgreens|mustard microgreens; Gai lan|Chinese broccoli|kai-lan; Rapini|broccoli rabe|raab; Sorrel|sour dock|chukka kura|chukka keerai|chukkakura@Rumex acetosa; Dill leaves|sabbasige soppu|sowa|shepu bhaji|soa saag@Dill;
      Lamb's quarters|bathua|bathua saag|chakvit|wild spinach@Chenopodium album; Purslane|kulfa|kulfa saag|golibaji|pasalai keerai@Portulaca oleracea; Water spinach|kangkong|kalmi saag|vallaikeerai|water convolvulus|ong choy|morning glory vegetable@Ipomoea aquatica;
      Winged bean|goa bean|dragon bean|four-angled bean|psophocarpus@Psophocarpus tetragonolobus; Sword bean|sword beans; Vegetable marrow|marrow@Cucurbita pepo; Jackfruit seeds|halasina beeja|chakkakuru; Celery stalk|celery stalks`,
    tryhard: ['Tomato'],
    legendary: ['Romanesco'],
    facts: {
      Tomato: 'Botanically a fruit, but cooked and eaten as a vegetable.',
      Romanesco: 'A lime-green cabbage relative whose spiky florets grow in a natural spiral pattern.',
    },
  },
  {
    id: 'food-indian-bread',
    category: 'food',
    prompt: 'Name an Indian bread',
    qualifier: 'Rotis, flatbreads and other breads from Indian cuisine',
    missingTier: 'honours',
    answers: `
      Roti|chapathi|chappathi|chappati|rotli|rotti|poli|tawa roti|wheat roti|chapatis|rotis|chapati|chapatti|phulka|fulka@Chapati; Naan|butter naan|garlic naan|cheese naan|keema naan|amritsari naan|tandoori naan|peshawari naan|naans|naan bread|nan; Paratha|aloo paratha|gobi paratha|paneer paratha|methi paratha|stuffed paratha|lachha paratha|laccha paratha|plain paratha|mooli paratha|pudina paratha|onion paratha|egg paratha|parathas|parantha|parotha; Parotta|veechu parotta|veechu porotta|Madurai parotta|parottas|layered parotta|Kerala parotta|Malabar parotta|porotta|barotta@Parotta; Puri|puris|pooris|aloo puri|poori bhaji|puri bhaji|poori@Puri (food);
      Bhatura|bhature|bhaturas|fluffy bhatura|bhature|batura; Kulcha|amritsari kulcha|aloo kulcha|butter kulcha|paneer kulcha|onion kulcha|kulche|kulchas; Rumali roti|roomali|handkerchief bread|rumali|handkerchief roti|roomali roti; Missi roti|besan roti|besan ki roti|missi; Makki di roti|makki roti|makke di roti|maize roti|corn roti|makai roti|makki ki roti; Thepla|dudhi thepla|gujarati thepla|theplas|methi thepla; Bhakri|bhakar|bhakris|bajri bhakri; Jolada rotti|jolada rotte|jonna rotte|jowar rotti|jowar chapati|jawar roti|jowar roti|jolada roti|jowar bhakri@Jolada rotti;
      Akki rotti|akki rotte|rice roti|rice rotti|akki roti; Thalipeeth|thalipith|multigrain thalipeeth|thalipeeth bhajani; Luchi|loochi|luchis; Pav|pau|bun pav|pavs|paav|pao|ladi pav@Pav (bread); Bakarkhani|bakar khani; Sheermal|sheermal bread|sheer mal|shirmal; Taftan@Taftan (bread); Puran poli|holige|obbattu|bobbatlu;
      Litti|litti chokha@Litti (dish); Baati|dal baati churma|baatis|batti|bafla|dal bafla|bati|dal baati@Dal baati; Pathiri|nool pathiri|kerala pathiri|rice pathiri|pathiris|ari pathiri; Sel roti; Khakhra|khakhara|khakras|methi khakhra; Kachori|khasta kachori|dal kachori|pyaz kachori|hing kachori|kachoris|moong dal kachori|kachauri; Appam|vellayappam|aapam|hoppers|lacy appam|kallappam|palappam; Tandoori roti|tandoori rotis|tandoori chapati|tandoor roti|roti tandoori; Ragi rotti|ragi rotte|finger millet roti|ragi chapati|nachni roti|nachni bhakri|ragi roti; Bajra roti|bajre ki roti|bajri roti|sajje rotti|sajje roti|kambu roti|rotla|bajra rotla|bajra bhakri; Dhebra|bajra dhebra@Dhebra; Chilla|cheela|besan chilla|besan cheela|moong dal chilla|pudla|puda@Chilla (pancake); Bedmi|bedmi puri|bedmi poori|vedmi|bedvi;
      Warqi paratha|warqi|waraqi paratha; Malabar paratha|Kerala paratha; Sattu paratha|sattu ki roti|sattu roti|sattu ka paratha;
      Kal dosa|kal dosai; Sadda roti; Maida roti|maida chapati|maida paratha; Wheat paratha|whole wheat paratha|atta paratha; Jowar roti|jowari roti|jonna roti; Ghee roti|butter roti|ghee chapati|buttered roti|ghee phulka; Roti canai|roti prata|prata|canai@Roti canai;
      Bhatoora; Tava naan|tawa naan|tawa kulcha; Sheer roti|sheermal roti; Goan poi|poi bread@Poi (bread)`,
    legendary: ['Bakarkhani'],
    tiers: { Pav: 'honours', 'Missi roti': 'rare' },
    facts: { Bakarkhani: 'A thick, layered, biscuit-like bread, famous in Hyderabad and Old Dhaka.' },
  },
  {
    id: 'food-south-indian',
    category: 'food',
    prompt: 'Name a South Indian dish',
    qualifier: 'Dishes, snacks and sweets from Karnataka, Kerala, Tamil Nadu, Andhra Pradesh or Telangana',
    missingTier: 'honours',
    answers: `
      Kodubale|kodbale@Kodubale (snack); Ambode|ambade@Ambode (snack); Tambuli|tambli@Tambuli (dish);
      Dosa|plain dosa|sada dosa|dosey|dosas|dosai|dose@Dosa (food); Masala dosa|masala dosai|masala dosey|mysore masala dosa|masala dosas|masale dose; Idli|idlis|idlies|idlee|idly|iddli; Vada|vadas|wada|vadai|vade@Vada (food); Medu vada|medhu vadai|uddina vade; Sambar|sambaar|tiffin sambar|sambhar|sambhar|huli@Sambar (dish); Rasam|pepper rasam|lemon rasam|tomato rasam|jeera rasam|milagu rasam|charu|saaru|chaaru@Rasam (dish);
      Upma|uppumavu|rava upma|semolina upma|rava uppittu|khara bath|kharabath|khara bhath|uppittu|uppuma; Pongal|huggi|ghee pongal|pongal rice|ven pongal|khara pongal@Pongal (dish); Uttapam|uthapam|uttappa|oothappa|utthapam|uthappa|onion uttapam|tomato uttapam|uttappam|uthappam|oothappam; Appam|aappam|palappam; Puttu|puttu kadala|kerala puttu|puttu and kadala curry; Idiyappam|string hoppers|idiappam|nool puttu|shavige;
      Bisi bele bath|bisibele bath|bisi bele huliyanna|bisibelebhaat|bisi bele huli anna|bisi bele bhaath|bisibelebath|bisi bele bhath; Pesarattu|pesara attu|moong dosa|green gram dosa; Avial|aviyal curry|aviyal; Thoran|thoren|cabbage thoran|beans thoran; Kootu|koottu|kootu curry; Poriyal|usili|poduthuval|palya; Kuzhambu|vatha kuzhambu|puli kuzhambu|more kuzhambu|kara kuzhambu|vathal kuzhambu|kulambu; Neer dosa|neer dose; Rava idli|rave idli|rava idly|rave idly|semolina idli;
      Ragi mudde|ragi sangati|sangati|ragi kali|ragi mudda|finger millet ball|ragi ball|mudde; Curd rice|perugu annam|mosaranna|dahi chawal|dahi bhaat|thair sadam|bagala bath|bagalabath|thayir sadam|mosaru anna|daddojanam; Puliyogare|puliyodharai|puliodharai|puliyodarai|puliyogare rice|puliyogare bath|tamarind rice|puliodarai|pulihora; Lemon rice|elumichai sadam|nimmakaya pulihora|nimbe anna|lemon bath|nimbe bath|chitranna;
      Chettinad chicken|chettinad kozhi|kozhi chettinad|chicken chettinad curry|chicken chettinad@Chicken Chettinad; Hyderabadi biryani|dum biryani|hyderabadi dum biryani|kacchi biryani|hyderabad biryani|hyderabadi chicken biryani; Haleem|harees|haleem hyderabad|Hyderabadi haleem; Paniyaram|ponganalu|gunta ponganalu|gunta punukulu|appe|paddu|paniyarams|kuzhi paniyaram|guliyappa|paddu;
      Pazham pori|ethakka appam|banana fritters; Kozhukattai|kolukattai|kozhakattai|kozhukattai|modak kozhukattai|kozhukkattai|kozhukatta@Kozhukkatta; Murukku|muruku|chakkuli|murukkus|rice murukku|chakli|chakli; Banana chips|nendran chips|kaya varuthathu|upperi|plantain chips|banana wafers|ethakka upperi|kerala banana chips|raw banana chips; Mysore pak; Dharwad peda; Chiroti; Pootharekulu|putharekulu;
      Payasam|payasa|kheer@Kheer; Unniyappam|unni appam|unniappam; Ada pradhaman|ada payasam; Mirchi ka salan|mirchi salan|mirch ka salan|mirchi ka saalan; Double ka meetha|shahi tukda; Kothu parotta|kothu porotta|kothu paratha|koththu parotta|kothu|kottu|kottu parotta; Parotta|Kerala parotta|porotta;
      Chicken 65|chicken sixty five|chicken65; Maddur vada|maddur vade; Goli baje|golibaje|mangalore bonda|Mangalore bajji|goli bajji|goli bajje@Mangalore bajji; Mangalore buns|banana buns; Bonda|Mysore bonda@Bonda (snack);
      Sadya|sadhya|onasadya; Kesari bath|kesari|rava kesari|kesari bhath@Kesari bat; Akki rotti|akki roti; Benne dosa|butter dosa|benne dosey|benne dose|Davangere benne dose; Sevai|semiya upma|shavige bath|semiya bath|idiyappam sevai|sevai rice|santhakai; Set dosa|set dose|sponge dosa|set dosai; Rava dosa|rava dose|rawa dosa|rava dosai; Adai|adai dosa|adai avial|adai dosai@Adai (food); Ghee roast|ghee roast dosa|ghee roast dosai; Paper dosa|paper dose|paper roast|paper masala dosa; Onion dosa|onion dosai|onion dose; Podi dosa|podi dosai|podi idli|idli podi|gunpowder|gun powder|milagai podi|chutney pudi|molaga podi|gunpowder chutney;
      Thatte idli|thatte idly|plate idli; Kanchipuram idli|kancheepuram idli|kanchipuram idly; Idli vada|idly vadai|idli wada|idli vada sambar; Nippattu|nippat|thattai|thattai murukku|rice nippattu|chekkalu|chekkalu|ricer; Thenkuzhal|thenkuzhal murukku|thenguzhal; Ribbon pakoda|ribbon pakodi|ottu pakoda|ribbon murukku;
      Vangi bath|vangibath|vangi baath|brinjal rice|vangi bhath; Tomato bath|tomato rice|thakkali sadam|tomato bhath|thakkali sadham; Chow chow bath|chow chow bhath|chowchow bath; Pudina rice|mint rice|pudina sadam|pudina pulao; Coconut rice|thengai sadam|kobbari anna|coconut bath|thenga saadam|kobbari annam|thengai saadam; Sambar rice|sambar sadam|sambar saadam|sambhar bhat|sambar bhat; Rasam rice|rasam sadam|saaru anna|rasam saadam; Ghee rice|neychoru|ghee rice kerala|ney choru;
      Kadubu|kadabu|idli kadubu; Kosambari|kosumalli|kosambri|kosamalli|kosambari salad; Gojju|menthe gojju|gojjavalakki|avalakki gojju|gojju avalakki; Majjige huli|majjige huli curry|mor kuzhambu|mor kulambu; Ennegai|ennegayi|yennegai|stuffed brinjal curry|ennegai masala|gutti vankaya|gutti vankaya curry; Palya|palya curry|vegetable palya|beans palya|cabbage palya|carrot palya;
      Obbattu|holige|bobbattu|bakshalu|boli|boorelu|poli@Puran poli; Tambittu|tambittu; Rave unde|rava laddu|rava ladoo; Avalakki|avalakki bath|menasinakai avalakki|poha south indian|avalakki uppittu|kanda poha; Mosaru bajji|mosaru bajje|curd bajji; Majjige|neer mor|buttermilk|chaas|moru|mor|spiced buttermilk|more; Panakam|paanakam|panaka|panagam|jaggery drink|bellada panaka;
 Pappadam|appalam|papad|pappad|papadum|happala|appadam|appalam pappadam|papadams|appalams; Kerala parotta beef fry|beef roast|beef ularthiyathu|beef fry|beef ularthu; Appam stew|ishtu|vegetable stew|stew appam|chicken stew|ishtew; Karimeen pollichathu|pollichathu|karimeen|karimeen fry|pearl spot fish fry|pearl spot; Meen curry|meen kuzhambu|kerala fish curry|meen vevichathu|meen mulakittathu|nadan meen curry;
      Egg roast|mutta roast|kerala egg roast|nadan mutta roast|egg masala; Parippu curry|parippu|dal curry kerala|sambar parippu; Pachadi|pineapple pachadi|beetroot pachadi|vellarikka pachadi|kichadi|pachadi onam; Pulissery|mango pulissery|manga pulissery|moru curry; Erissery|mathanga erissery|pumpkin erissery; Olan|olan kerala|ash gourd olan|kumbalanga olan@Olan (dish); Kaalan|kalan; Kappa|kappa puzhukku|kappa and meen curry|kappa and fish curry|tapioca kerala|kerala tapioca|kappa biryani|kappa kizhangu|tapioca puzhukku; Kozhikode biryani|Thalassery biryani|Malabar biryani|Kerala biryani|Kozhikodan biryani|malabari biryani|kerala chicken biryani;
      Ambur biryani|Ambur star biryani|Ambur mutton biryani; Dindigul biryani|Dindigul thalappakatti|Thalappakatti biryani; Donne biryani|military hotel biryani|Bangalore biryani|Bangalore style biryani|Bangalore donne biryani|Bangalore donne|star biryani; Mutton chukka|chukka|mutton sukka|mutton chukka varuval|mutton varuval|mutton pepper fry; Chicken sukka|kori sukka|chicken chukka; Pepper chicken|chicken pepper fry|pepper chicken fry|chicken pepper masala; Chilli chicken|chicken chilli|chilly chicken|chilli chicken dry|andhra chilli chicken; Kori rotti|kori gassi|chicken ghee roast|kundapur chicken|chicken gassi;
      Pundi|pundi gatti|rice dumplings; Bangude pulimunchi|pulimunchi|mackerel curry|bangude fry|mackerel fry; Kane fry|kane rava fry|ladyfish fry|lady fish fry|kane rava; Anjal fry|surmai fry|king fish fry|kingfish fry|fish tawa fry|surmai tawa fry; Fish fry|mangalorean fish fry|fish tava fry`,
    legendary: ['Maddur vada'],
    facts: { 'Maddur vada': 'A crisp onion vada named after Maddur, a town between Bangalore and Mysore.' },
  },
  {
    id: 'food-indian-street',
    category: 'food',
    prompt: 'Name an Indian street food',
    qualifier: 'Chaats and snacks sold by street vendors and stalls in India',
    missingTier: 'honours',
    answers: `
      Pani puri|golgappe|gol gappe|golgappay|pani patasha|phulki|water balls|pani batasha|padaka|pani ke patashe|golgappa|golgappa|gol gappa|puchka|phuchka|gupchup|pani poori|panipuri@Panipuri; Bhel puri|bhel chaat|mumbai bhel|kolkata bhelpuri|puffed rice chaat|bhelpuri|bhel|churumuri|churmuri; Sev puri|sev poori|sev puri chaat|dahi sev puri|sevpuri|dahi puri;
      Pav bhaji|pav bhajji|paav bhaji|pav bhaaji|pao bhaji; Vada pav|vada paav|bombay burger|mumbai burger|vadapav|vada pao|wada pav|wada pao; Samosa|samosas|singara|aloo samosa|punjabi samosa|shingara|samose; Aloo tikki|tikki chaat|aloo tikki chat|aloo tikia|aloo tikki chaat|tikki|aloo tikki chaat; Chole bhature|chole bhatura|chana bhatura|bhature chole|chhole bhature|chole bhatura|chhole bhature; Dabeli|dabeli kutchi|kachchhi dabeli|kutchi dabeli;
      Kachori|khasta kachori|pyaz kachori|dal kachori|hing kachori|kachori chaat|kachoris|kachauri|raj kachori; Pakora|pakoras|bhajia|bhajiya|pakodi|vegetable pakora|paneer pakora|aloo pakora|gobi pakora|bajjis|bhajjis|pakoda|bhajji|bhaji|bajji|pakode|kanda bhaji|onion pakoda@Pakora; Momo|steamed momos|fried momos|veg momos|chicken momos|momo dumplings|momos@Momo (food); Kathi roll|kathi rolls|paneer roll|chicken roll|kolkata roll|mutton roll|egg chicken roll|kati roll|frankie|egg roll@Kati roll; Jalebi|jilebi;
      Papdi chaat|papdi chat|dahi papdi chaat|papri chat|papri chaat; Dahi vada|dahi wada|dahi bada|dahi bhalle|curd vada|perugu vada|mosaru vade|dahi vadai|bhalla|bhalle|dahi bhalla|dahi vade|thayir vadai; Ragda pattice|ragda patis|ragda pattis|ragda patty|ragda pattice chaat|ragda patties|ragda; Misal pav|usal pav|kolhapuri misal|puneri misal|sev usal|misal pao|misal paav|misal; Aloo chaat|aloo chat|aloo ki chaat|potato chaat|alu chaat;
      Sabudana vada|sabudana wada|sago vada|sabudana vadai|sabbakki vada|sabakki vade; Batata vada|aloo bonda; Mirchi bajji|mirchi bajjii|milagai bajji|molaga bajji|chilli bajji|chilli bhajji|green chilli bajji|mirapakaya bajji|menasinakayi bajji|mirchi pakora|mirch pakoda|stuffed mirchi bajji|mirchi bhajji|mirchi vada; Gobi manchurian|cauliflower manchurian|gobi manchuria|dry gobi manchurian|gobi manchurian dry|gobi manchurian gravy|gobi manchuri|gobhi manchurian; Litti chokha|litti|littis|baati chokha|litti chokha bihar; Jhalmuri|jhalmoori|jhal moori|jhalmuri masala|jhal muri;
      Ghugni|ghugni chaat|ghugni curry|ghughni|yellow pea ghugni; Dhokla|khaman|khaman dhokla|dhoklas|khatta dhokla|nylon khaman|rava dhokla|idada; Khandvi|khandavi|patuli|suralichi vadi@Khandvi (food); Fafda|fafda jalebi|fafda-jalebi|fafda gathiya|fafdas; Bread pakora|bread pakoda|bread bhajji|bread bajji|bread pakode|stuffed bread pakora; Masala puri|masala poori|masala puri chaat|masale puri|bangalore masala puri; Goli baje|Mangalore bajji|goli bajji|goli bajje@Mangalore bajji; Bun maska|maska bun|bun butter|iranian bun maska|maska pav; Keema pav|kheema pav|keema pao|kheema pao|keema paav|mutton keema pav; Seekh kebab|sheekh kabab|seekh kebabs|sheekh kebab|seekh kebab roll|seekh kabab; Galouti kebab|galouti kabab|galawat ke kabab|galawat kabab|galauti kebab|galawati kebab;
      Kulfi|matka kulfi|kulfi stick|kulfi on stick|pista kulfi|kesar kulfi|mango kulfi; Falooda|rose falooda|falooda ice cream|royal falooda|faluda; Shawarma|shawarmas|chicken shawarma|shawarma roll|shwarma|shawerma|shawarama; Bombay sandwich|grilled sandwich|Mumbai sandwich|bombay veg sandwich|grill sandwich|veg grilled sandwich|veg sandwich|Mumbai masala sandwich|Bombay masala sandwich|masala sandwich; Egg bhurji|egg burji|anda burji|egg bhurjee|egg bhurji pav|anda bhurji pav|scrambled egg masala|egg podimas|muttai podimas|anda bhurji|akuri@Egg bhurji; Medu vada|medu vadai|medhu vada|uddina vada|ulundu vadai|uzhunnu vada|garelu|minapa garelu|medu wada; Bonda|Mysore bonda@Bonda (snack); Ram ladoo|ram ladu|ram ke ladoo|ramladoo|ram laddoo|ram laddu;
      Chana jor garam|chana jor|chanajor garam|chana chur|chana chur garam|chanachur|jor garam|chor garam; Chaat|chaats; Samosa chaat|samosa chat|samosa chole; Palak patta chaat|palak chaat|patta chaat|crispy spinach chaat; Tamatar chaat|tamatar ki chaat|tamatar chat|banarasi tamatar chaat; Chole kulche|chole kulcha|kulcha chole|amritsari kulcha chole|chana kulcha|chhole kulche; Aloo puri|puri sabzi|poori sabzi|puri aloo|poori aloo|aloo poori|puri bhaji|poori bhaji|bedmi aloo|bedmi puri aloo|kachori sabzi|kachori aloo;
      Bhutta|roasted corn|roasted bhutta|masala corn|butter corn|corn on the cob|corn on cob|sweet corn cup|masala sweet corn|corn chaat|corn masala|cup corn|roasted corn cob|bhutta roasted@Corn on the cob; Gola|kala khatta gola|barf ka gola|ice gola|ice candy|chuski|golas|snow cone|ice golas|kala khatta chuski@Ice gola; Sugarcane juice|ganne ka ras|karumbu juice|ganna juice|sugar cane juice|kabbina haalu; Tender coconut|elaneer|ilaneer|coconut water|tender coconut water|nariyal pani|bondam;
      Roasted peanuts|masala peanuts|masala shengdana|masala groundnuts|boiled peanuts|boiled groundnuts|kadlekai|kadlekayi|kadlekai parishe|spicy peanuts|peanut masala|moongphali|shenga|verkadalai|peanut chaat|groundnut chaat; Masala papad|masala papadam|roasted papad|papad masala|masala papad chaat|papad chaat; Paan|meetha paan|banarasi paan|sweet paan; Omelette|egg omelette|anda omelette|masala omelette|bread omelette|omelette pav|omelet|bread omelet|omlette|bread omlette|omelette sandwich|egg omelette pav|egg bread;
      Boiled egg|boiled eggs|hard boiled egg|anda boiled; Chicken lollipop|lollipop chicken|chicken lollypop|chicken lollipops; Tandoori chicken|chicken tandoori|tandoori murgh; Chicken tikka|tikka chicken|chicken tikka roll|chicken tikka kebab|chicken tikka masala roll; Paneer tikka|paneer tikka roll|paneer tikka kebab|paneer tikka masala roll; Hakka noodles|street noodles|Chinese bhel|chinese noodles|veg hakka noodles|hakka noodle|schezwan noodles|veg noodles; Chilli paneer|paneer chilli|chilli paneer dry|chilly paneer; Chow mein|chowmein|veg chowmein|chicken chowmein|street chowmein|egg chowmein|chow mein street; Veg Manchurian|vegetable manchurian|veg manchuria|manchurian dry|manchurian gravy|veg manchurian dry;
      Mathri|matthi|methi mathri|namak para|namak pare|namkeen mathri|kasuri mathri; Sev|sev namkeen|sev bhujia|bhujia|bikaneri bhujia|aloo bhujia|aloo sev|nylon sev|ratlami sev|bikaneri sev|sev snack|besan sev|bhujia sev|ujjaini sev@Sev (food); Methi gota|methi na gota|methi pakoda|methi bhajiya|methi bhajia|methi na bhajiya|methi gota gujarati; Gathiya|ganthiya|gathia|ganthia|bhavnagri gathiya|gathiya sev|gujarati gathiya|papdi gathiya; Handvo|handwa|handva|gujarati handvo|handvo cake; Locho|khaman locho|locho gujarati|surti locho; Sabudana khichdi|sabudana khichadi|sabudana khichri|sabakki khichdi|sago khichdi|sabudana khichadi vrat|sabudana upma|sabbakki khichdi|sabbakki uppittu;
      Poha|pohe|kanda pohe|kanda poha|aval|avalakki|batata poha|indori poha|flattened rice upma|avalakki uppittu|avalakki bath|aval upma|chuda|chura|beaten rice@Flattened rice; French fries|fries|finger chips|aloo fingers|potato fingers|masala fries|peri peri fries|cheese fries|loaded fries; Burger|veg burger|aloo tikki burger|chicken burger|mcaloo|burgers|veggie burger|street burger|paneer burger@Hamburger; Maggi|maggie|masala maggi|maggi noodles|egg maggi|cheese maggi|maggi masala|veg maggi|maggi street|maggie noodles|2 minute noodles|two minute noodles@Maggi;
      Cheese chilli toast|chilli cheese toast|chilly cheese toast|chilli cheese sandwich|cheese toast|chilli toast|chilly toast|cheese chilly toast; Puff|veg puff|egg puff|paneer puff|aloo puff|bakery puff|chicken puff|mushroom puff|egg puffs|veg puffs|puffs|puff pastry snack|Iyengar bakery puff@Puff pastry; Khara bun|khara|khara buns|masala bun|onion bun|iyengar bakery khara bun|khara biscuit|khara bun bangalore; Wrap|wraps|veg wrap|paneer wrap|chicken wrap|kathi wrap@Wrap (food); Tawa pulao|tawa pulav|tava pulao|tawa pulav street|mumbai tawa pulao|pav bhaji pulao; Kanji vada|kanji bada|kanji vadas`,
    legendary: ['Ghugni'],
    tiers: { 'Bun maska': 'rare', 'Keema pav': 'rare', 'Ram ladoo': 'deep', 'Chana jor garam': 'deep' },
    facts: { Ghugni: 'A spicy dried-pea curry sold from street carts across Bengal and Odisha.' },
  },
  {
    id: 'food-curry',
    category: 'food',
    prompt: 'Name an Indian curry',
    qualifier: 'Named curries and gravy dishes from Indian cuisine',
    strip: ['curry'],
    missingTier: 'honours',
    answers: `
      Butter chicken|butter chicken masala|murgh makhani|chicken makhani; Chicken tikka masala; Palak paneer|spinach paneer|saag paneer; Paneer butter masala|paneer makhani|paneer makhanwala@Paneer makhani;
      Shahi paneer; Kadai paneer|kadhai paneer|karahi paneer; Matar paneer|peas paneer|mutter paneer; Chana masala|chickpea masala|chana curry|chole|chhole|channa masala|chickpea curry|pindi chole; Rajma|rajma curry|kidney bean curry|rajma chawal|rajma masala;
      Dal makhani|dal makhni|maa ki dal|kaali dal; Dal|toor dal|moong dal|masoor dal|pappu|paruppu|varan|dalma|bele saaru|lentil curry|daal|dhal|dal tadka|dal fry; Aloo gobi|aloo gobhi|gobi aloo|alu gobi; Baingan bharta|baigan bharta|brinjal bharta|eggplant bharta|vangyache bharit|begun pora|bharta|baingan ka bharta; Malai kofta|kofta curry;
      Korma|chicken korma|mutton korma|veg korma|shahi korma|qorma|kurma|navratan korma|navratna korma; Rogan josh|kashmiri rogan josh|lamb rogan josh|roghan josh; Vindaloo|pork vindaloo|chicken vindaloo|goan vindaloo|vindalho; Kadhi|gujarati kadhi|punjabi kadhi|kadhi pakora|kadi; Chicken Chettinad|chettinad chicken; Sambar|sambhar@Sambar (dish);
      Avial|aviyal; Kootu; Kuzhambu|kulambu; Keema|mutton keema|keema curry|kheema masala|kheema|keema matar|qeema; Nihari|nehari|nalli nihari; Sarson da saag|sarson saag|saag makki|sarson ka saag|saag; Paya@Paya (food); Laal maas|lal maas;
      Gatte ki sabzi|gatte ki sabji|gatte; Dum aloo|kashmiri dum aloo|dum alu|aloo dum; Undhiyu|undhiyo|undhiu; Xacuti|shagoti|shakuti|xacutti|chicken xacuti; Sorpotel|sorpatel|pork sorpotel|goan sorpotel; Cafreal|cafrael|green chicken|chicken cafreal; Machher jhol|machh jhol|bengali fish curry|macher jhol|maacher jhol|fish jhol;
      Chingri malai curry|chingri malaikari|prawn malai curry; Shorshe ilish|shorshe ilish; Chicken curry|murgh curry|kozhi curry|kodi kura|koli saaru|kori saaru|chicken masala|country chicken curry; Egg curry|egg masala|muttai curry|mutta curry|egg gravy|egg kurma|anda curry; Jalfrezi|chicken jalfrezi; Dopiaza|do pyaza;
      Pasanda; Dhansak; Mirchi ka salan|salan; Baghara baingan|bagara baingan|baghare baingan; Phaal|phall; Madras curry|madras; Moilee|meen moilee|fish molee;
      Kaalan|kalan; Olan@Olan (dish); Erissery; Pulissery|moru curry; Theeyal; Aloo matar|aloo mutter; Mutton curry|mutton masala|goat curry|lamb curry|gosht curry|mutton gravy|mutton kuzhambu|mutton saaru|bhuna gosht|kosha mangsho; Fish curry|meen curry|meen kuzhambu|fish masala|fish gravy|chepala pulusu|goan fish curry|machli curry|kerala fish curry@Fish curry (dish); Chicken tikka butter masala|chicken lababdar; Kolhapuri chicken|chicken kolhapuri|kolhapuri mutton|tambda rassa|pandhra rassa; Saoji chicken|Saoji mutton; Handi chicken|handi mutton|chicken handi|mutton handi; Kadai chicken|chicken kadai|karahi chicken|kadhai chicken|chicken karahi;
      Chicken do pyaza|mutton do pyaza; Saag chicken|chicken saagwala|palak chicken|saag gosht|palak gosht; Paneer masala|paneer curry|paneer lababdar|paneer tawa masala|paneer bhurji; Mushroom masala|mushroom curry|matar mushroom|kadai mushroom|mushroom gravy;
      Aloo matar curry|aloo tamatar|jeera aloo|aloo jeera|aloo methi|aloo palak|aloo capsicum|aloo sabzi; Bhindi masala|bhindi fry|bhendi masala|kurkuri bhindi|okra masala|ladies finger curry; Baingan masala|bharwan baingan|bharli vangi|ennegai|gutti vankaya|brinjal curry|brinjal masala; Gobi masala|gobi curry|gobi matar|cauliflower curry;
      Lauki kofta|dudhi kofta|veg kofta|nargisi kofta; Methi malai matar|methi chaman|methi chicken|methi gosht; Palak dal|dal palak|spinach dal|saag aloo; Tomato curry|tamatar curry|tomato kurma|tomato gravy|thakkali curry; Soya chunks curry|soya masala|meal maker curry|soya keema;
      Kala chana curry|kala chana masala|black chana curry|kadale kalu saaru|kadale kalu palya; Mixed vegetable curry|mixed veg curry|veg curry|vegetable curry|vegetable kurma|veg kurma|navratan curry|veg kolhapuri|veg jaipuri|veg makhanwala; Murg musallam|mughlai chicken|mughlai curry|changezi chicken|chicken changezi|afghani chicken|chicken tawa masala|chicken bhuna;
      Kerala chicken curry|nadan chicken curry|chicken roast kerala|chicken varuval|chicken pepper masala|andhra chicken curry|gongura chicken|gongura mutton|chicken pulusu|natu kodi pulusu|mutton pulusu|mutton iguru|royyala iguru;
      Prawn curry|prawn masala|chingri curry|chemmeen curry|kerala prawn curry|goan prawn curry|prawn balchao|balchao|chicken balchao|fish balchao|recheado|fish recheado|mackerel recheado@Shrimp curry; Ambot tik|goan ambot tik; Caldeirada|caldin|caldin fish|fish caldin; Xec xec|chicken xec xec; Pork curry|pandi curry|coorg pork curry|kodava pandi curry|pork masala|pork roast|pork fry|pork pepper fry;
      Bamboo shoot curry|bamboo shoot pork|kanile palya; Goan sausage curry|chourico|goan chorizo|sausage curry`,
    legendary: ['Xacuti'],
    tiers: { 'Gatte ki sabzi': 'rare', 'Egg curry': 'honours', Moilee: 'rare', 'Fish curry': 'honours' },
    facts: { Xacuti: 'A Goan curry made with roasted grated coconut and a long list of dry-roasted spices.' },
  },
  {
    id: 'food-rice-dish',
    category: 'food',
    prompt: 'Name a rice dish',
    qualifier: 'Named rice dishes from anywhere in the world',
    strip: ['rice'],
    missingTier: 'honours',
    answers: `
      Biryani|chicken biryani|mutton biryani|veg biryani|egg biryani|dum biryani|lucknowi biryani|kolkata biryani|ambur biryani|thalassery biryani|donne biryani|prawn biryani|biriyani|briyani; Pulao|pulav|veg pulao|vegetable pulao|matar pulao|peas pulao|kashmiri pulao|pilaf|pilau|pulav|plov@Pilaf; Fried rice|egg fried rice|veg fried rice|chicken fried rice|schezwan fried rice; Risotto; Paella; Jambalaya; Sushi; Khichdi|khichadi|moong dal khichdi|masala khichdi|dal khichdi|khichri|kitchari|khichuri; Curd rice|dahi chawal|perugu annam|bagala bath|mosaranna|thayir sadam|mosaru anna;
      Lemon rice|chitranna@Chitranna; Bisi bele bath|bisibele bath|bisi bele huliyanna|bisibelebath|bisi bele bhath; Pongal|ven pongal@Pongal (dish); Jeera rice|cumin rice|zeera rice; Puliyogare|tamarind rice|pulihora|puliodarai@Pulihora;
      Kheer|payasam|chawal ki kheer; Rice pudding|arroz con leche; Onigiri|rice ball; Nasi goreng; Nasi lemak; Bibimbap; Gimbap|kimbap; Arroz con pollo; Congee|rice gruel|kanji rice|kanji|jook|rice porridge;
      Donburi; Katsudon; Gyudon; Oyakodon; Omurice; Arancini; Jollof rice|jollof; Gallo pinto; Hainanese chicken rice|chicken rice; Claypot rice; Zongzi; Tahdig; Maqluba|maqlooba;
      Kabsa; Mandi@Mandi (food); Kedgeree; Dirty rice; Hoppin' John|hoppin john; Coconut rice; Mango sticky rice; Nasi campur; Supplì|suppli; Tehri|tahri|tehari@Tehri (dish);
      Pakhala|panta bhat|poita bhat; Hyderabadi biryani; Vangi bath; Ghee rice|ney choru|neychoru; Idli; Dosa@Dosa (food); Rice and beans; Mujaddara; Chelow kabab; Spanish rice; Tomato rice|tomato bath|thakkali sadam; Sambar rice|sambar sadam|sambar bhat; Rasam rice|rasam sadam; Pudina rice|mint rice|pudina pulao; Kuska|plain biryani; Rajma chawal|rajma rice; Dal chawal|dal rice; Bagara rice|bagara annam|bagara khana;
      Yangzhou fried rice|Yang Chow fried rice@Yangzhou fried rice; Thai fried rice|khao pad|khao phat; Sticky rice|glutinous rice|khao niao@Glutinous rice; Kimchi fried rice|kimchi bokkeumbap; Kushari|koshari|koshary; Machboos|machbous|majboos; Kabuli pulao|Kabuli palaw|qabuli palau; Tahchin|tah-chin; Sabzi polo|herb rice`,
    tryhard: ['Sushi'],
    tiers: { 'Vangi bath': 'rare' },
    legendary: ['Tahdig'],
    facts: { Tahdig: 'The crispy golden crust of rice scraped from the bottom of the pot in Persian cooking.' },
  },
  {
    id: 'food-japanese',
    category: 'food',
    prompt: 'Name a Japanese dish',
    qualifier: 'Dishes, snacks and sweets from Japanese cuisine',
    missingTier: 'honours',
    answers: `
      Sushi|maki|nigiri|makizushi|inari|inarizushi|chirashi|chirashizushi; Ramen|shoyu ramen|miso ramen|shio ramen|ramen noodles; Tempura|prawn tempura|ebi tempura|vegetable tempura; Sashimi; Udon|kake udon|yaki udon|udon noodles; Soba|zaru soba; Miso soup|miso shiru|miso; Teriyaki|chicken teriyaki|teriyaki chicken; Yakitori; Takoyaki|octopus balls; Okonomiyaki|japanese pancake|savoury pancake; Onigiri|omusubi|rice triangle|rice ball; Bento|obento|bento box;
      Tonkatsu|pork cutlet|katsu pork|katsu; Japanese curry|katsu curry|kare raisu|curry rice; Gyoza|jiaozi|potstickers|japanese dumplings|gyōza; Mochi; Dorayaki; Edamame; Sukiyaki; Shabu-shabu|shabu shabu; Unagi|unadon|unaju|grilled eel|kabayaki;
      Donburi; Katsudon; Gyudon; Oyakodon; Tamagoyaki; Natto|nattō@Nattō; Karaage|kara-age; Yakisoba; Omurice; Chawanmushi; Nikujaga; Oden; Taiyaki; Dango|mitarashi dango|hanami dango; Daifuku;
      Tsukemen; Melon pan|melonpan; Kakigori|kakigōri|shaved ice@Kakigōri; Senbei|rice crackers; Ochazuke; Monjayaki; Nabemono|nabe|hot pot; Chankonabe|chanko nabe|chanko;
      Fugu|pufferfish; Yakiniku; Tamago kake gohan|TKG; Hiyashi chuka; Tonkotsu ramen; Wagashi; Castella; Imagawayaki; Kushikatsu; Katsu sando|katsu sandwich@Katsu sando;
      Agedashi tofu; Mentaiko; Umeboshi; Tsukemono; Matcha ice cream|green tea ice cream@Green tea ice cream; Temaki|hand roll; Futomaki|futomaki roll; Tendon|tempura bowl|ten don; Teppanyaki|teppan; Hambagu|hamburg steak|Japanese hamburger steak; Korokke|Japanese croquette; Somen|soumen|hiyamugi; Kare pan|curry bread|karepan; Yakimeshi|Japanese fried rice|chahan; Tantanmen|tantan ramen;
      Anmitsu; Yokan|mizuyokan; Manju|manjū|momiji manju@Manjū; Purin|Japanese pudding@Crème caramel; Onsen tamago|onsen egg; Tsukune; Kushiyaki; Nanban chicken|chicken nanban; Ebi fry|fried shrimp; Soufflé pancake|Japanese souffle pancake|fluffy pancakes; Warabimochi|warabi mochi; Tofu|bean curd|kinugoshi; Hiyayakko|cold tofu; Yudofu|simmered tofu`,
    tryhard: ['Fugu'],
    legendary: ['Chankonabe'],
    facts: {
      Chankonabe: 'A protein-packed hotpot that sumo wrestlers eat in large amounts to gain weight.',
      Fugu: 'Pufferfish, which can be deadly if badly prepared; chefs need a special licence to serve it.',
    },
  },
  {
    id: 'food-chinese',
    category: 'food',
    prompt: 'Name a Chinese dish',
    qualifier: 'Chinese dishes, including Indo-Chinese and American-Chinese favourites',
    missingTier: 'honours',
    answers: `
      Fried rice|egg fried rice|veg fried rice|schezwan fried rice; Chow mein|veg chowmein|chicken chowmein|egg chowmein|chowmein|hakka noodles; Spring roll|veg spring roll|chicken spring roll|egg roll|spring rolls veg|spring rolls; Dim sum; Jiaozi|gyoza|boiled dumplings|pot stickers|Chinese dumplings|dumplings|potstickers; Wonton|fried wonton|wonton soup|wantan|wontons|wanton; Baozi|bao|steamed bun;
      Xiaolongbao|soup dumplings|xiao long bao; Kung Pao chicken|kung pao chicken|gong bao ji ding|kung pao|gong bao chicken; Sweet and sour pork|sweet and sour veg|sweet and sour prawns|sweet n sour|sweet and sour chicken|sweet and sour; Peking duck|roast duck|Beijing duck;
      Mapo tofu; Hot and sour soup|veg hot and sour soup|chicken hot and sour soup; Manchow soup|manchow; Manchurian|chicken manchurian|veg manchurian|gobi manchurian|paneer manchurian|mushroom manchurian|gobi manchurian|chicken manchurian|veg manchurian@Manchurian (dish); Chilli chicken|chilly chicken|chicken chilli|dragon chicken|crispy chilli chicken|chili chicken;
      Chop suey|American chop suey|veg chop suey|chopsuey|chicken chop suey|American chop suey; Egg foo young|egg foo yung; Hot pot|steamboat|chinese fondue|shabu shabu chinese|Chinese hot pot|huoguo; Congee|jook; Char siu; General Tso's chicken|general tso; Orange chicken;
      Dan dan noodles|dandan mian|dan dan mian|dandan noodles; Zhajiangmian; Lo mein; Chow fun|ho fun; Mooncake|moon cake|moon cake; Egg tart|dan tat; Century egg|thousand-year egg; Tea egg; Zongzi; Tangyuan;
      Red braised pork belly|hong shao rou; Dongpo pork; Lamian|Lanzhou noodles|hand-pulled noodles; Rice noodle roll|cheung fun; Shumai|siu mai|shaomai; Har gow;
      Twice cooked pork; Fortune cookie; Stinky tofu; Scallion pancake|cong you bing|spring onion pancake@Cong you bing; Jianbing; Youtiao; Sesame chicken; Lemon chicken; Beggar's chicken|beggars chicken;
      Char siu bao|cha siu bao; Mongolian beef; White cut chicken; Lion's head|lions head meatballs@Lion's Head (food); Chilli paneer|paneer chilli|chilly paneer; Chilli garlic noodles|garlic noodles; Hakka noodles|veg hakka noodles|schezwan noodles|singapore noodles; Dragon chicken; Lemon coriander soup; Crispy corn; Honey chilli potato|chilli potato; Paneer manchurian; Schezwan chicken|schezwan paneer; Chicken lollipop; Hong Kong egg waffle|egg waffle|gai daan jai; Pineapple bun|bolo bao; Bak kut teh; Malatang|ma la tang; Biang biang noodles|biangbiang noodles; Sheng jian bao|shengjianbao|pan-fried buns; Eight treasure rice|babao fan; Salt and pepper squid|salt and pepper prawns; Ants climbing a tree; Tomato egg stir fry|tomato and egg|fanqie chao dan; Roujiamo|rou jia mo|Chinese burger; Crossing-the-bridge noodles|guoqiao mixian`,
    tryhard: ['Fortune cookie'],
    legendary: ["Beggar's chicken"],
    facts: {
      "Beggar's chicken": 'Chicken wrapped in lotus leaves and clay, then baked; legend says a beggar invented it.',
      'Fortune cookie': 'Invented in the United States and almost unknown in China itself.',
    },
  },
  {
    id: 'food-mexican',
    category: 'food',
    prompt: 'Name a Mexican dish',
    qualifier: 'Dishes, snacks and drinks from Mexican cuisine (Tex-Mex counts)',
    missingTier: 'honours',
    answers: `
      Taco|hard shell taco|soft taco|tacos; Burrito|bean burrito|breakfast burrito|burrito bowl|burritos; Nachos|nacho|loaded nachos; Quesadilla|quesadillas|cheese quesadilla; Enchilada|enchiladas; Guacamole|guac; Salsa@Salsa (sauce); Tortilla; Fajita|fajitas; Chimichanga; Tamale|tamales|tamal|tamales|tamal;
      Churro|churros; Tostada@Tostada (tortilla); Mole|mole poblano@Mole (sauce); Pozole|pozolé|posole; Chilaquiles; Elote|Mexican street corn; Huevos rancheros; Refried beans|frijoles|refried bean|frijoles refritos;
      Pico de gallo; Tres leches cake|tres leches; Flan|creme caramel@Crème caramel; Sopaipilla|sopapilla; Carnitas; Al pastor|tacos al pastor; Barbacoa; Birria; Cochinita pibil; Chiles en nogada;
      Chile relleno|chili relleno|chile rellenos|chiles rellenos; Menudo@Menudo (soup); Sope|sopes@Sope (food); Gordita|gorditas; Taquito|taquitos|flautas; Tlayuda; Torta; Chalupa; Empanada|empanadas;
      Horchata; Agua fresca; Chili con carne|chili; Frijoles charros; Huitlacoche|corn smut; Pan dulce; Concha@Concha (bread); Tortilla chips; Queso fundido; Champurrado;
 Mole de olla; Esquites; Sopa de lima; Pambazo; Molletes; Aguachile; Carne asada; Tortilla soup|sopa de tortilla; Jarritos; Cajeta; Atole; Picadillo; Fish taco|baja fish taco|fish tacos; Enchiladas suizas|Swiss enchiladas; Enchiladas verdes|green enchiladas; Machaca; Chorizo con huevo|huevos con chorizo; Mexican rice|arroz rojo|Spanish rice; Sopa de fideo|fideo soup; Caldo de pollo; Tinga|tinga de pollo|chicken tinga@Tinga (dish);
      Torta ahogada|tortas ahogadas; Cemita|cemitas; Paleta|paletas@Ice pop; Mangonada|chamoyada; Chamoy@Chamoy (sauce); Tepache; Agua de jamaica|jamaica|hibiscus water; Buñuelos|bunuelos; Capirotada; Mazapán|mazapan; Cocada|cocadas; Raspado|raspados`,
    legendary: ['Huitlacoche'],
    facts: { Huitlacoche: 'A fungus that grows on corn cobs, prized in Mexico as a delicacy.' },
  },
  {
    id: 'food-italian',
    category: 'food',
    prompt: 'Name an Italian dish that is not pasta',
    qualifier: 'Italian dishes, breads, snacks and desserts (pasta shapes and gnocchi do not count)',
    missingTier: 'honours',
    answers: `
      Pizza|pizzas; Risotto|mushroom risotto|risotto milanese; Tiramisu|tiramisu cake|tiramisù; Gelato|italian ice cream; Bruschetta|bruschette; Focaccia|focaccia bread; Panna cotta; Cannoli|cannolo siciliano|cannolo; Calzone|calzones; Arancini|arancina; Caprese salad|insalata caprese|caprese;
      Minestrone; Osso buco|ossobuco; Polenta; Ciabatta; Panettone|panettone cake; Biscotti|cantucci; Carpaccio|beef carpaccio; Prosciutto; Salami; Pesto|pesto genovese|basil pesto; Saltimbocca; Parmigiana|eggplant parmesan|melanzane alla parmigiana;
      Vitello tonnato; Ribollita; Panzanella; Affogato; Zabaglione|zabaione; Semifreddo; Granita; Cassata; Sfogliatella|sfogliatelle; Zeppole|zeppola; Pandoro; Grissini|breadsticks|breadstick;
      Piadina; Frittata; Supplì|suppli; Porchetta; Bistecca alla fiorentina|Florentine steak; Pizza Margherita|margherita pizza|pizza margarita|margherita; Amaretti|amaretti di saronno@Amaretti di Saronno; Torrone;
      Olive all'ascolana|olive ascolane; Caponata; Bagna càuda|bagna cauda; Fritto misto; Crostini; Antipasto; Maritozzo|maritozzi; Bombolone|bomboloni; Torta caprese; Pizzelle;
      Cotoletta|cotoletta alla milanese|Milanese cutlet; Panino|panini; Stromboli@Stromboli (food); Spumoni; Chicken parmigiana|chicken parmesan|chicken parm; Cacciatore|chicken cacciatore;
 Burrata; Mozzarella in carrozza; Pizza al taglio; Farinata; Gianduja|gianduia@Gianduja (chocolate); Pizza marinara|marinara pizza; Pizza napoletana|Neapolitan pizza@Neapolitan pizza; Pinsa|pinsa romana@Pinsa (bread); Mortadella; Pancetta; Bresaola; Polpette|Italian meatballs|meatballs; Crostata; Pastiera|pastiera napoletana; Struffoli; Cornetto|Italian croissant@Cornetto (pastry); Torta della nonna; Zuppa inglese; Baccalà|baccala; Cotechino; Lampredotto; Trippa alla fiorentina|trippa`,
    legendary: ['Vitello tonnato'],
    facts: { 'Vitello tonnato': 'Cold sliced veal served under a creamy tuna sauce, from Piedmont.' },
  },
  {
    id: 'food-cake',
    category: 'food',
    prompt: 'Name a type of cake',
    qualifier: 'Named cakes from anywhere in the world',
    strip: ['cake'],
    missingTier: 'honours',
    answers: `
      Chocolate cake|choco cake|chocolate truffle cake|truffle cake|dark chocolate cake; Black Forest cake|black forest cake india|black forest pastry|black forest|black forest gateau|Schwarzwälder Kirschtorte@Black Forest gateau; Red velvet cake|red velvet|redvelvet cake|red velvet; Cheesecake|new york cheesecake|baked cheesecake|blueberry cheesecake|strawberry cheesecake; Carrot cake; Pound cake;
      Sponge cake|vanilla cake|vanilla sponge|butter sponge|plain cake|Victoria sponge|Victoria sandwich|Victoria sponge cake; Fruitcake|fruit cake; Plum cake|christmas plum cake|rum plum cake|kerala plum cake|christmas fruit cake; Pineapple upside-down cake|pineapple cake|pineapple pastry|pineapple cake|upside-down cake; Angel food cake; Chiffon cake;
      Swiss roll|cake roll|swiss rolls|jelly roll|cake roll; Tres leches cake|tres leches; Tiramisu; Sachertorte|Sacher torte|sacher; Battenberg cake|battenberg; Molten chocolate cake|choco lava cake|lava cake|chocolate lava|fondant au chocolat|chocolate fondant|lava cake|choco lava|chocolate lava cake;
      Cupcake|cupcakes|muffin cake|fairy cake; Opera cake; Madeleine@Madeleine (cake); Bundt cake; Baumkuchen; Christmas cake; Simnel cake; Dundee cake; Coffee and walnut cake|coffee cake|walnut cake|coffee cake|coffee walnut cake; Marble cake; Genoise|génoise;
      Dobos torte|dobos; Mawa cake|khoya cake|irani mawa cake|mava cake|mawa cake bakery|mawa cake pune; Butter cake; Castella; Mooncake|moon cake; Ice cream cake; Pavlova; Lamington; Kek lapis; Bebinca|bibik; Funnel cake;
      Hummingbird cake; German chocolate cake; Boston cream pie; Charlotte@Charlotte (cake); Yule log|bûche de Noël|buche de noel@Yule log (cake); Princess cake|prinsesstårta;
      Kransekake; Eccles cake; Shortcake|strawberry shortcake; Japanese cheesecake|cotton cheesecake;
      Devil's food cake|devils food; Rum cake|tipsy cake|plum rum cake; Mille crêpe|mille crepe|crepe cake; Basque cheesecake|burnt cheesecake; King cake; Coconut cake; Layer cake; Butterscotch cake|butterscotch; Vanilla cake; Strawberry cake; Pineapple pastry; Fresh cream cake|cream cake; Fondant cake; Photo cake; Mango cake|mango mousse cake; Ragi cake; Eggless wheat cake|wheat cake|atta cake; Banana cake; Orange cake; Lemon drizzle cake|lemon cake; Carrot walnut cake; Date and walnut cake|date cake; Tutti frutti cake|tutti frutti; Honey cake|medovik; Madeira cake; Lemon meringue cake; Dacquoise; Financier@Financier (cake); Bakewell cake|Bakewell tart; Pandan chiffon cake|pandan cake`,
    legendary: ['Kransekake'],
    tiers: { 'Mawa cake': 'rare' },
    facts: { Kransekake: 'A Norwegian and Danish tower of stacked almond rings, served at weddings and celebrations.' },
  },
  {
    id: 'food-bread',
    category: 'food',
    prompt: 'Name a type of bread',
    qualifier: 'Named breads from anywhere in the world (Indian breads count)',
    strip: ['bread'],
    missingTier: 'honours',
    answers: `
      Baguette|french stick|french bread|baguettes; Sourdough|sourdough bread; Ciabatta; Focaccia; Brioche; Croissant|croissants; Pita|pita bread|pitta bread|pocket bread|pitta; Naan|nan; Roti|chapati|chapathi|phulka|chapati|chapatti@Chapati; Bagel|bagels; Rye bread; Pumpernickel; Challah; Tortilla;
      Paratha|parantha|parathas; Cornbread|corn bread|cornpone; Soda bread; Garlic bread|cheese garlic bread|garlic toast; Bun|burger bun|hamburger bun|hot dog bun|buns; Pretzel; English muffin; Crumpet; Whole wheat bread|atta bread|wheat bread|whole grain bread|health bread|multigrain bread brown|brown bread|whole wheat|wholemeal bread; White bread|sandwich bread|milk bread white|sliced bread|loaf|plain bread|maida bread; Multigrain bread;
      Pav|pao|pau|ladi pav|paav|pao@Pav (bread); Bread roll|roll|dinner roll|brötchen; Lavash; Matzo|matzah|matza@Matzah; Injera; Arepa; Banana bread; Hot cross bun; Pandesal|pan de sal; Milk bread|Hokkaido milk bread|shokupan@Hokkaido milk bread;
      Melon pan|melonpan; Panettone; Stollen; Pão de queijo|pao de queijo|cheese bread; Khachapuri; Simit; Pane carasau|carta da musica; Damper@Damper (food); Johnnycake;
      Bannock@Bannock (British and Irish food); Frybread|fry bread; Flatbread; Grissini|breadsticks; Crispbread|knäckebröd|knackebrod; Potato bread; Kulcha; Bhatura; Puri|poori@Puri (food); Bhakri;
 Fougasse@Fougasse (bread); Bammy; Ezekiel bread; Zopf; Pan de muerto; Rugbrød; Barmbrack; Malt loaf; Kaiser roll; Pane di Altamura; Brown bread|wholemeal; Rusk|rusks|khari toast; Khari|khari biscuit@Khari (pastry); Pizza base|pizza dough; Toast|toasted bread@Toast (food); Dinner roll; Cob loaf|cob; Bloomer@Bloomer (bread); Tin loaf; Cottage loaf; Bara brith; Tortilla bread|wrap bread; Sandwich bread; Jowar bread|millet bread; Cream roll|cream bun@Cream bun`,
    tiers: { Pav: 'honours' },
    legendary: ['Pane carasau'],
    facts: { 'Pane carasau': 'A paper-thin Sardinian flatbread, nicknamed music paper.' },
  },
  {
    id: 'food-herb',
    category: 'food',
    prompt: 'Name a herb used in cooking',
    qualifier: 'Leafy culinary herbs (spices like cumin are a different question)',
    missingTier: 'honours',
    answers: `
      Basil|sweet basil|genovese basil; Tulsi|thulasi|krishna tulsi|rama tulsi|vana tulsi|thulsi|holy basil|tulasi@Ocimum tenuiflorum; Mint|pudina leaves|pudhina|pudina|pudeena|pudina soppu|pothina|puthina|mint leaves|pudina|spearmint@Mentha; Coriander|cilantro leaves|dhaniya patta|kothamalli soppu|kothamalli|coriander leaf|green coriander|hara dhania|dhaniya|cilantro|dhania|kothimbir|coriander leaves; Parsley|flat leaf parsley|curly parsley|italian parsley; Rosemary|rosmarinus; Thyme|thymus|common thyme; Oregano|wild marjoram;
      Sage@Salvia officinalis; Dill|dill leaves|dill weed|suva bhaji|sabsige soppu|soya|suva|shepu|sabbasige; Chives|chive|garlic chive; Bay leaf|bay laurel|laurel leaf|laurel|malabar leaf|tamalpatra|bay leaves|tej patta; Tarragon; Marjoram; Lemongrass|gandhatrina|ginger grass|hara chai|vasana pullu|nimbu ghas|lemon grass; Curry leaves|karibevu soppu|karivepaku|karuveppilai|kadipatta|curry patta|meetha neem|sweet neem leaves|curry leaf|kadi patta|karibevu|kari patta@Curry tree;
      Methi|fenugreek leaves|fenugreek|kasuri methi@Fenugreek; Lovage; Chervil; Sorrel; Fennel|fennel leaves; Lemon balm; Borage; Savory|summer savory@Summer savory; Stevia;
      Perilla|shiso; Thai basil; Vietnamese coriander|rau ram@Persicaria odorata; Culantro|sawtooth coriander|long coriander@Eryngium foetidum; Epazote; Kaffir lime leaves|makrut lime|kaffir lime@Kaffir lime;
      Pandan|pandan leaves|screwpine@Pandanus amaryllifolius; Hyssop; Lavender; Chamomile; Lemon verbena; Garlic chives|Chinese chives; Wild garlic|ramsons|bear's garlic@Allium ursinum;
      Sweet cicely@Myrrhis odorata; Angelica; Rue; Mexican oregano; Ajwain leaves|Indian borage|karpooravalli|doddapatre@Coleus amboinicus; Peppermint; Stinging nettle|nettle@Urtica dioica; Purslane@Portulaca oleracea; Winter savory; Lemon thyme; Lemon basil|Thai lemon basil|hoary basil; Chinese celery|cutting celery; Celery leaves|celery leaf; Catnip|catmint; Nasturtium|nasturtium leaves@Tropaeolum majus; Mugwort; Anise hyssop; Bee balm|bergamot herb|monarda; Salad burnet; Lemon mint; Sweet marjoram; Pennyroyal@Mentha pulegium; Cress|garden cress|halim seeds@Garden cress`,
    legendary: ['Epazote'],
    facts: { Epazote: 'A strong-smelling Mexican herb, traditionally cooked with black beans.' },
  },
  {
    id: 'food-nut',
    category: 'food',
    prompt: 'Name a nut',
    qualifier: 'Anything eaten as a nut (peanut, coconut and makhana count)',
    strip: ['nut'],
    missingTier: 'honours',
    answers: `
      Almond|badaam|badham|almonds|mamra badam|mamra almond|badam; Cashew|mundiri|godambi|jeedipappu|cashews|cashewnut|kaju|cashew nut; Peanut|peanuts|groundnuts|mungfali|verkadalai|nelakadalai|palli|monkey nut|groundnut|moongphali|shengdana|kadalekai; Walnut|walnuts|akrot|akhrut|akhrot; Pistachio|pistachios|pistha|pista; Hazelnut|hazelnuts|cobnut|filberts|filbert; Macadamia|macadamia nuts|queensland nut|macadamia nut;
      Pecan|pecans; Brazil nut|brazil nuts|para nut; Pine nut|neoza|pine kernels|pine nuts|chilgoza|pignoli; Chestnut|chestnuts|sweet chestnut; Coconut|thengai|kobbari|tenginakayi|naariyal|coconuts|nariyal; Acorn; Areca nut|adike|pakku|vakka|kamuku|areca|betel nut|supari; Chironji|charoli|chirongi@Buchanania lanzan;
      Makhana|lotus seeds|makhane|tamara vithai|lotus seed|thamara vithai|fox nut|phool makhana|foxnut@Euryale ferox; Kola nut|cola nut; Tiger nut|tigernut|chufa@Cyperus esculentus; Candlenut; Butternut@Juglans cinerea; Hickory nut|hickory@Hickory;
      Beechnut|beech nut|beech@Beech; Ginkgo nut|ginkgo@Ginkgo biloba; Pili nut|pili@Canarium ovatum; Black walnut@Juglans nigra; Bunya nut|bunya@Araucaria bidwillii; Mongongo|manketti@Schinziophyton rautanenii;
      Sacha inchi; Shea nut|shea@Shea tree; Malabar chestnut|money tree@Pachira aquatica; Lotus seed; Baru nut|baru@Dipteryx alata; Copra|dry coconut|khopra|kopra; Apricot kernel|apricot kernels|khubani seeds; Sapucaia nut|paradise nut; Ngali nut|canarium nut; Pumpkin seeds|pepitas; Sunflower seeds; Watermelon seeds|magaz|char magaz`,
    tryhard: ['Coconut'],
    legendary: ['Chironji'],
    facts: {
      Chironji: 'Tiny almond-flavoured seeds used to garnish Indian sweets like kheer and halwa.',
      Coconut: 'Botanically a drupe, not a true nut.',
    },
  },
  {
    id: 'food-citrus',
    category: 'food',
    prompt: 'Name a citrus fruit',
    qualifier: 'Any citrus fruit, variety or named citrus hybrid',
    missingTier: 'honours',
    answers: `
      Orange|oranges|sweet orange|narangi|kittale|malta orange|santra@Orange (fruit); Lemon|nimbe|nimmakaya|elumichai|lemons|nimbu|nimbu fruit|nimbu; Lime|limes|green lemon|nimbu pani lime@Lime (fruit); Grapefruit|pomelo grapefruit|grapefruits; Mandarin|mandarin oranges|santra|nagpur santra|coorg orange|kodagu orange|Nagpur mandarin|mandarin orange|Nagpur orange@Mandarin orange; Tangerine|tangerines; Clementine;
      Pomelo|chakotra|pummelo|shaddock; Sweet lime|mosambi|musambi|mausambi|sathukudi|sathgudi|mosambi juice|mosambi|mousambi|musambi@Citrus limetta; Kumquat|cumquat; Yuzu; Citron|turunj|matulunga|bijapuri|bijora|mahaphal|etrog; Bergamot|bergamot orange@Bergamot orange; Blood orange;
      Key lime; Kaffir lime|makrut lime; Calamansi|calamondin; Ugli fruit|ugli; Satsuma@Satsuma mandarin; Tangelo|minneola; Meyer lemon; Finger lime@Citrus australasica;
      Buddha's hand|buddhas hand|fingered citron; Sudachi; Kabosu; Dekopon|sumo citrus|shiranui; Bitter orange|naarthangai|narthangai|kitchili|narangi|marmalade orange|Seville orange|sour orange; Navel orange; Valencia orange;
      Rangpur@Rangpur (fruit); Kinnow|kinno|kinnow mandarin|kinow; Oroblanco|sweetie; Hassaku; Iyokan; Etrog; Limequat; Citrange; Desert lime@Citrus glauca; Amanatsu; Persian lime; Gondhoraj lebu|gondhoraj|Bengal lemon|gandhoraj; Assam lemon|Kazi nemu|kaji nemu|elongated lemon; Nartenga|narthenga|Indian lemon; Khasi mandarin|Khasi orange|Sikkim mandarin|Darjeeling orange|Sikkim orange; Coorg mandarin|Kodagu mandarin; Rough lemon|jambhiri|jamberi|jambira@Rough lemon; Kagzi lime|kagzi nimbu|Indian lime|Mexican lime; Kharna khatta|karna khatta|khatta orange; Tahiti lime; Cara cara orange|cara cara; Mikan|Japanese mandarin; Pixie|Pixie mandarin; Clemenvilla|Nova mandarin; Ponkan|Chinese honey orange; Jaffa orange|Jaffa`,
    legendary: ["Buddha's hand"],
    facts: { "Buddha's hand": 'A citron split into finger-like segments with almost no pulp, used for its scent and zest.' },
  },
  {
    id: 'food-tea',
    category: 'food',
    prompt: 'Name a type of tea',
    qualifier: 'Kinds of tea and tea drinks (herbal teas count)',
    strip: ['tea'],
    missingTier: 'honours',
    answers: `
      Black tea|kala chai|red tea|plain tea|dust tea|strong tea|bold tea; Green tea|green tea leaves|hari chai|chinese green tea|japanese green tea; White tea|white peony|bai mudan|silver needle tea; Oolong|oolong tea; Masala chai|masala tea|chai masala|masala chaya|spiced tea|spice tea|adrak elaichi chai|chai|masala tea|cutting chai; Darjeeling tea|Darjeeling first flush|Darjeeling second flush|champagne of teas|darjeeling; Assam tea|Assam CTC|Assam orthodox|Assam black tea|assam; Nilgiri tea|Nilgiri black|Nilgiri blue mountain tea|Nilgiri blue mountain|Coonoor tea|nilgiri;
      Earl Grey tea|earl grey; English breakfast tea|english breakfast; Matcha; Chamomile tea|chamomile; Peppermint tea|mint tea|pudina chai; Herbal tea|tisane; Jasmine tea;
      Lapsang souchong; Pu'er tea|puer|pu-erh|pu erh|puerh; Rooibos|red bush|redbush; Bubble tea|boba|boba tea|pearl milk tea|tapioca tea|bubble milk tea|taro milk tea|brown sugar milk tea|boba|boba tea|pearl milk tea; Iced tea|ice tea|lemon iced tea|peach iced tea|cold tea|ice tea; Kahwah|kahwa tea|Kashmiri kahwa|kehwa tea|qahwa tea|kahwa|kehwa|Kashmiri kahwa;
      Noon chai|nun chai|pink tea|sheer chai|gulabi chai|pink tea|Kashmiri chai|sheer chai; Butter tea|po cha|gur gur; Yerba mate|mate@Mate (drink); Hibiscus tea; Ginger tea|adrak chai|ginger chai; Genmaicha; Sencha; Gyokuro;
      Hōjicha|hojicha|houjicha; Kombucha|kombucha tea|fermented tea; Thai tea|cha yen; Teh tarik; Hong Kong-style milk tea|Hong Kong milk tea|milk tea; Yellow tea; Chrysanthemum tea; Barley tea|mugicha|boricha;
      Ceylon tea|ceylon; Keemun; Lady Grey@Lady Grey (tea); Russian Caravan; Turkish tea|çay; Maghrebi mint tea|Moroccan mint tea|Moroccan tea; Kukicha; Tieguanyin|iron goddess; Longjing tea|dragon well|longjing;
      Da Hong Pao; Silver needle|Baihao Yinzhen@Baihao Yinzhen; Lemon tea; Blue tea|butterfly pea tea|butterfly pea flower tea@Butterfly pea flower tea; Irani chai|Hyderabadi chai|Hyderabadi Irani chai|Osmania chai|Osmania tea|Irani tea|dum chai|kadak chai|special chai; Cutting chai|half tea|one by two chai; Sulaimani|Sulaimani tea|sulaimani chai|lemon black tea; Kattan chaya|kattan kaapi|black tea Kerala|kattan chai|chaya|Kerala chaya|Kerala chai; Kulhad chai|kullad chai|kulhad tea|clay cup tea|matka chai; Tandoori chai|tandoori tea|tandoor chai; Elaichi chai|cardamom tea|elaichi tea|ilaichi chai; Tulsi tea|tulsi chai|holy basil tea|tulsi green tea; Lemon grass tea|lemongrass tea|vasana chaya|gandhatrina chaha|hara chai tea; Ginger lemon tea|ginger lemon honey tea|lemon ginger tea|adrak nimbu chai; Moringa tea|drumstick tea; Cinnamon tea|dalchini tea|dalchini chai|cinnamon bark tea; Turmeric tea|haldi chai|golden tea|golden milk|haldi doodh|haldi milk|turmeric latte|turmeric milk; Chai latte|tea latte|london fog|vanilla chai`,
    legendary: ['Noon chai'],
    facts: { 'Noon chai': 'A pink, salted Kashmiri tea; baking soda and long boiling give it the colour.' },
  },
  {
    id: 'food-coffee',
    category: 'food',
    prompt: 'Name a coffee drink',
    qualifier: 'Coffee drinks as served in cafes or at home',
    strip: ['coffee'],
    missingTier: 'honours',
    answers: `
      Espresso|espresso shot|single espresso; Cappuccino|cappucino|capuccino; Latte|cafe latte|iced latte|vanilla latte|coffee latte|caffe latte|caffè latte@Caffè latte; Americano|cafe americano|long espresso|caffe americano@Caffè Americano; Mocha|cafe mocha|mochaccino|caffe mocha|mochaccino|cafe mocha@Caffè mocha;
      Macchiato|caffe macchiato|espresso macchiato@Caffè macchiato; Flat white; Cold brew|nitro cold brew|nitro coffee|cold brew coffee@Cold brew coffee; Iced coffee|ice coffee|iced americano|cold coffee with ice cream|cold coffee; Frappe|frappé|Greek frappe@Frappé coffee;
      Frappuccino; Affogato; Turkish coffee|kahve|cezve coffee|Greek coffee; Filter coffee|kapi|degree kaapi|filter kaapi|madras filter coffee|kumbakonam degree coffee|south indian coffee|decoction coffee|meter coffee|coffee decoction|South Indian filter coffee|kaapi|degree coffee|Indian filter coffee@Indian filter coffee; Dalgona coffee|dalgona|whipped coffee;
      Cortado; Ristretto; Lungo; Doppio; Long black; Café au lait|cafe au lait; Café con leche|cafe con leche; Vienna coffee|Viennese coffee|Wiener Melange@Vienna coffee;
      Cuban espresso|cafe cubano|cafecito; Vietnamese iced coffee|ca phe sua da|cà phê sữa đá; Egg coffee|cà phê trứng; Instant coffee|bru|bru instant|nescafe classic|coffee powder|nescafe; Black coffee|kaali coffee|sugar free coffee; Café de olla|cafe de olla;
      Latte macchiato; Galão|galao; Mazagran@Mazagran (drink); Yuenyeung|yuanyang|kopi cham; Drip coffee|pour-over;
      Decaf|decaffeinated coffee@Decaffeination; Arabic coffee|qahwa; Einspänner|einspanner; Café Touba|cafe touba; Irish coffee; Spanish latte; Caramel macchiato; Pumpkin spice latte|PSL; Kopi luwak|civet coffee; Jaggery coffee|bellada kaapi|gur coffee|sukku coffee; Piccolo latte|piccolo; Babyccino|babycino; Bulletproof coffee|butter coffee; Café bombón|bombón; Eiskaffee; Café noisette|noisette; Kopi O|kopi C|kopi peng; Hazelnut latte; Salted caramel latte`,
    legendary: ['Yuenyeung'],
    facts: { Yuenyeung: 'A Hong Kong drink that mixes coffee with milk tea in one cup.' },
  },
  {
    id: 'food-soft-drink',
    category: 'food',
    prompt: 'Name a soft drink brand',
    qualifier: 'Fizzy soft drink brands from anywhere (not juices or energy drinks)',
    missingTier: 'honours',
    answers: `
      Coca-Cola|coca cola classic|coke classic|coke|coca cola|cocacola; Pepsi|pepsi cola|pepsi blue; Sprite|sprite lemon|sprite zero@Sprite (drink); Fanta|fanta orange|fanta grape|fanta apple; 7 Up|seven-up|7-up|7up lemon|7up revive|7up|seven up; Mountain Dew|mtn dew|dew cola|mtn dew|dew; Thums Up|thumsup|thums up charged|thumbs up cola|thumbs up; Limca|limca lemon|lime n lemon; Mirinda|mirinda orange|miranda|mirinda lemon; Dr Pepper|dr. pepper;
      Diet Coke|coke light; Coca-Cola Zero Sugar|coke zero|coca cola zero; Pepsi Max|pepsi zero|pepsi black; Gold Spot|goldspot; Campa Cola|campa; Appy Fizz|appyfizz|appy fizz apple|appy; Bovonto;
      Schweppes; Canada Dry; Fresca; Sunkist@Sunkist (soft drink); A&W Root Beer|A&W|a and w; Barq's|barqs; Irn-Bru|irn bru; Tango@Tango (drink); Lilt; Vimto; Crush@Crush (soft drink);
      Sierra Mist|Starry; Big Red@Big Red (soda); RC Cola|Royal Crown Cola|royal crown; Inca Kola; Jarritos; Ramune; Orangina; Mug Root Beer|mug; Faygo; Moxie; Tab@Tab (drink);
      Mello Yello; Squirt@Squirt (soda); Sun Drop|sundrop; Ting@Ting (drink); Cheerwine; Vernors; Sosyo|Sosyo Hajoori|sosyo soda; Duke's Lemonade|Dukes|dukes soda|duke's soda; Kali Mark|Kali Mark Jeera|Jeera masala soda; Bisleri Pop|Bisleri Fonzo|Fonzo; Kinley Soda|Kinley club soda; Cherry Coke|Coca-Cola Cherry|cherry cola; Vanilla Coke|Coca-Cola Vanilla; Pepsi Twist; Coca-Cola Light|Coke Light; Mountain Dew Code Red|Code Red; Mountain Dew Baja Blast|Baja Blast; Jolt Cola|Jolt; Faygo Redpop|Red Pop; Guaraná Antarctica|Guarana Antarctica|Guaraná; Tonic water|Indian tonic water; Club soda|soda water|sparkling water|seltzer`,
    legendary: ['Gold Spot'],
    facts: { 'Gold Spot': 'An Indian orange fizzy drink from Parle, sold to Coca-Cola in 1993 along with Thums Up and Limca.' },
  },
  {
    id: 'food-chocolate',
    category: 'food',
    prompt: 'Name a chocolate bar or chocolate brand',
    qualifier: 'Chocolate bars, chocolate sweets and chocolate brands',
    missingTier: 'honours',
    answers: `
      Dairy Milk|cadbury dairy milk chocolate|dairymilk|cadbury silk|dairy milk fruit and nut|dairy milk crackle|Cadbury Dairy Milk|dairy milk silk|silk@Cadbury Dairy Milk; Cadbury; KitKat|kitkat|kit-kat|kit kat; Snickers|snickers bar; Mars@Mars (chocolate bar); Twix|twix bar; Bounty@Bounty (chocolate bar);
      Milky Way@Milky Way (chocolate bar); 5 Star|five star|5star|cadbury 5 star|five star@5 Star (chocolate bar); Munch|nestle munch|munch bar|Nestle Munch@Nestlé Munch; Perk|cadbury perk@Perk (chocolate bar); Toblerone|toblerone bar; Ferrero Rocher|ferrero rocher chocolate|rocher|ferrero;
      Kinder Joy|kinderjoy|kinder joy egg; Kinder Bueno; Kinder Surprise|kinder egg; Galaxy|Dove@Galaxy (chocolate); Lindt|Lindt & Sprüngli|lindt and sprungli@Lindt & Sprüngli; Hershey's|hersheys|Hershey@The Hershey Company;
      Hershey bar|hershey's milk chocolate; Reese's Peanut Butter Cups|reeses|reese's; M&M's|mms|m&m|m and m|mnms|m&ms|m and ms; Nutella|nutella spread|hazelnut spread; Milkybar|milky bar|nestle milkybar|milky bar; Aero@Aero (chocolate); Nestlé Crunch|crunch;
      Butterfinger; Toffee Crisp; Twirl@Twirl (chocolate bar); Flake@Flake (chocolate bar); Wispa; Crunchie; Picnic@Picnic (chocolate bar); Boost@Boost (chocolate bar); Double Decker@Double Decker (chocolate bar);
      Yorkie@Yorkie (chocolate bar); Maltesers; Smarties; Rolo; Milka; Ritter Sport; Godiva@Godiva Chocolatier; Nestlé|nestle; Gems|cadbury gems|gems chocolate@Gems (chocolate); Bournville@Bournville (chocolate); Choco Pie|chocopie|Lotte Choco Pie;
      Tony's Chocolonely|tonys chocolonely; Hershey's Kisses|kisses; 3 Musketeers|three musketeers@3 Musketeers (chocolate bar); Baby Ruth; Oh Henry!|oh henry; Caramello; Celebrations@Celebrations (confectionery);
      Freddo; Fry's Chocolate Cream|frys chocolate cream; Terry's Chocolate Orange|chocolate orange; Quality Street@Quality Street (confectionery); Lion@Lion (chocolate bar); Ghirardelli; Cadbury Fuse|Fuse; Cadbury Éclairs|Eclairs|Choco Eclairs; Cadbury Temptations|Temptations; Cadbury Bubbly|Bubbly; Cadbury Crispello|Crispello; Cadbury Roast Almond|Roast Almond; Amul chocolate|Amul Dark Chocolate; Raffaello; Mon Chéri|Mon Cheri; Lindor|Lindt Lindor@Lindt; Almond Joy; Mounds@Mounds (candy bar); Whoppers; Milk Duds; Kinder Chocolate; Guylian; Thorntons; Parle Melody|Melody|Melody chocolaty toffee`,
    legendary: ["Tony's Chocolonely"],
    tiers: { Perk: 'honours', Gems: 'honours' },
    facts: { "Tony's Chocolonely": 'A Dutch brand whose bars are split into deliberately unequal pieces, to make a point about unfair trade.' },
  },
  {
    id: 'food-cereal',
    category: 'food',
    prompt: 'Name a breakfast cereal',
    qualifier: 'Breakfast cereal brands or types (corn flakes, muesli and oats count)',
    missingTier: 'honours',
    answers: `
      Corn Flakes|kelloggs corn flakes|kellogg's corn flakes|corn flake cereal|cornflakes|corn flake; Froot Loops|fruit loops; Frosted Flakes|frosties|frosted corn flakes|Frosties; Cocoa Krispies|coco pops|choco krispies|chocos|kelloggs chocos|Coco Pops|chocos; Rice Krispies; Special K|special k cereal; Cheerios|cheerio|honey nut cheerios; Weetabix|weetabix biscuits; Shredded wheat;
      Muesli|museli|swiss muesli|fruit muesli|kelloggs muesli|fruit and nut muesli; Granola|granola cereal|honey granola; Oatmeal|porridge oats|instant oats|oats upma|oats porridge|oats cereal|steel cut oats|oats|porridge|oat porridge|rolled oats; Lucky Charms; Cinnamon Toast Crunch; Cap'n Crunch|captain crunch|capn crunch; Trix@Trix (cereal); Cocoa Puffs;
      Golden Grahams; Honey Smacks|sugar smacks; Raisin Bran; All-Bran|all bran; Grape-Nuts|grape nuts; Wheaties; Reese's Puffs|reeses puffs; Cookie Crisp; Shreddies;
      Crunchy Nut; Chex; Kix@Kix (cereal); Apple Jacks; Corn Pops; Count Chocula; Fruity Pebbles|cocoa pebbles|pebbles; Puffed rice|murmura|puffed rice cereal|pori|borugulu|mamra|murmura|kurmura|mandakki|muri; Weetos;
      Honey Bunches of Oats; Krave@Krave (cereal); Sugar Puffs|Honey Monster Puffs; Frosted Mini-Wheats|mini wheats; Crispix; Alpen@Alpen (food); Golden Crisp; Honeycomb@Honeycomb (cereal);
      Life@Life (cereal); Product 19; Puffed wheat; Ready Brek; Chocapic; Nesquik|Nesquik cereal; Honey Stars; Cini Minis; Curiously Cinnamon; Nestlé Fitness|Fitness flakes|Fitness; Nestum; Mueslix; Quaker Oats|Quaker; Saffola Oats|Masala Oats; Bagrry's|Bagrrys|Bagrry's Muesli; Bran Flakes|Kellogg's Bran Flakes; Multigrain Cheerios; Oat bran; Sultana Bran|Sultana Bran flakes; Coco Rocks`,
    legendary: ['Grape-Nuts'],
    tiers: { Alpen: 'rare' },
    facts: { 'Grape-Nuts': 'Contains neither grapes nor nuts; it is baked from wheat and barley.' },
  },
  {
    id: 'food-sandwich',
    category: 'food',
    prompt: 'Name a type of sandwich',
    qualifier: 'Named sandwiches from anywhere (burgers and hot dogs count)',
    strip: ['sandwich'],
    missingTier: 'honours',
    answers: `
      Club sandwich|clubhouse sandwich|club house sandwich|club; BLT|bacon lettuce tomato; Grilled cheese|cheese sandwich|grilled cheese toastie|cheese toasty|cheese grill sandwich|grilled sandwich|cheese toastie|toastie|grilled cheese sandwich; Submarine sandwich|sub|hoagie|hero|grinder; Hamburger|hamburgers|burgers|veg burger|chicken burger|burger;
      Cheeseburger; Hot dog|hot dogs|hotdogs|frankfurter roll|corn dog|hotdog; Panini|panino@Panino; Reuben sandwich|reuben; Cuban sandwich|cubano; Bánh mì|banh mi; Cheesesteak|steak sandwich|philly steak|Philly cheesesteak|philly cheese steak; Sloppy joe;
      Monte Cristo sandwich|monte cristo; Croque monsieur|croque madame; French dip; Po' boy|po boy|poboy; Muffuletta|muffaletta; Peanut butter and jelly sandwich|peanut butter sandwich|jam sandwich|bread and jam|PB&J|peanut butter and jam|pbj;
      Egg sandwich|egg mayo sandwich|boiled egg sandwich|omelette sandwich|egg salad|egg salad sandwich|egg mayo; Tuna sandwich|tuna melt|tuna salad sandwich|tuna mayo; Bombay sandwich|mumbai sandwich|veg sandwich|vegetable sandwich|veg grilled sandwich|bombay veg sandwich|Bombay masala sandwich|masala sandwich; Vada pav|vada pao; Dabeli; Gyro|gyros@Gyros; Shawarma|shawarma wrap|chicken shawarma|shawarma roll;
      Döner kebab|doner kebab|doner; Pulled pork sandwich|pulled pork; Chip butty|chip sandwich; Bacon sandwich|bacon butty|bacon sarnie; Fish finger sandwich; Cucumber sandwich|cucumber and cream cheese sandwich;
      Tea sandwich|finger sandwich; Open sandwich|smørrebrød|smorrebrod; Katsu sando; Tramezzino|tramezzini; Torta; Pambazo; Lobster roll; Chicken sandwich;
      Ice cream sandwich; Elvis sandwich|peanut butter and banana sandwich; Fluffernutter; Chacarero; Francesinha; Bauru@Bauru (sandwich); Choripán|choripan; Hot Brown|Kentucky hot brown;
      Jucy Lucy|juicy lucy; Patty melt; Chopped cheese; Dagwood sandwich|dagwood; Roast beef sandwich; Meatball sandwich|meatball sub; Breakfast sandwich|egg muffin; Pan bagnat; Bocadillo; Toast sandwich; Sabich; Aloo sandwich|potato sandwich|aloo masala sandwich; Paneer sandwich|paneer tikka sandwich|paneer grilled sandwich; Chicken tikka sandwich|chicken sandwich grilled; Cheese chilli sandwich|chilli cheese toast sandwich|cheese chilli toast; Bread omelette|omelette bread; Butter sandwich|bread and butter; Sugar sandwich; Corn sandwich|sweet corn sandwich; Mayonnaise sandwich|mayo sandwich|veg mayo sandwich; Sandwich toast|toast sandwich|toasted sandwich|toasties; Tomato sandwich|cucumber tomato sandwich; Falafel sandwich|falafel wrap; Bun kebab|bun kabab|Karachi bun kebab; Kebab roll|kabab roll|seekh kebab roll; Egg roll|egg wrap; Frankie|Mumbai frankie|tibb frankie|veg frankie|Bombay frankie@Kathi roll; Wrap|tortilla wrap|chicken wrap|paneer wrap|veg wrap@Wrap (food)`,
    legendary: ['Elvis sandwich'],
    facts: { 'Elvis sandwich': 'Toasted peanut butter, banana and sometimes bacon, named after Elvis Presley.' },
  },
  {
    id: 'food-soup',
    category: 'food',
    prompt: 'Name a soup',
    qualifier: 'Named soups from anywhere (rasam and thukpa count)',
    strip: ['soup'],
    missingTier: 'honours',
    answers: `
      Tomato soup|cream of tomato soup|tamatar soup|tomato shorba; Chicken soup|chicken noodle|chicken broth|murgh shorba|chicken clear soup|chicken noodle soup; Minestrone; Miso soup; French onion soup|onion soup; Cream of mushroom soup|mushroom soup|cream of mushroom; Hot and sour soup|veg hot and sour|chicken hot and sour|hot n sour soup; Sweet corn soup|sweetcorn soup|veg sweet corn soup|chicken sweet corn soup|corn soup|chicken corn soup@Corn soup;
      Manchow soup|veg manchow soup|chicken manchow soup|manchow; Pumpkin soup; Lentil soup|dal soup|moong dal soup|dal shorba|masoor dal soup|yellow lentil soup|dal soup; Gazpacho; Borscht|borsch|borshch; Chowder; Clam chowder; Pho|phở; Ramen; Tom yum|tom yam; Tom kha gai|tom kha;
      Wonton soup; Egg drop soup; Mulligatawny; Rasam|pepper rasam|tomato rasam|lemon rasam|mysore rasam|saaru|jeera rasam|milagu rasam|rasam soup@Rasam (dish); Bisque|lobster bisque@Bisque (food); Goulash; Vichyssoise; Bouillabaisse; Gumbo; Pea soup|split pea soup;
      Cock-a-leekie|cock a leekie; Scotch broth; Ribollita; Avgolemono; Laksa; Thukpa|thenthuk|tibetan noodle soup|veg thukpa|chicken thukpa|himalayan noodle soup; Shorba|shorbah|shorba soup|mulligatawny soup|badam shorba|dhaniya shorba|tomato dhaniya shorba; Pozole|posole; Tortilla soup|sopa de tortilla; Menudo@Menudo (soup);
      Caldo verde; Solyanka; Shchi; Okroshka; Harira; Pepper soup; Cullen skink; Bird's nest soup|birds nest soup; Sinigang; Tteokguk; Samgyetang; Soto@Soto (food);
      Vegetable soup; Beef noodle soup; Consommé|consomme; Wedding soup|Italian wedding soup; Matzah ball soup|matzo ball soup; Bone broth; Oxtail soup; Miyeok-guk|seaweed soup; Callaloo; Fanesca; Mulligatawny soup|mulligatawny|milagu thanni; Dhaniya shorba|coriander soup|dhaniya soup; Badam shorba|almond soup; Palak soup|spinach soup|cream of spinach soup; Broccoli soup|cream of broccoli soup|broccoli and almond soup|broccoli cheddar soup; Carrot soup|carrot and coriander soup|carrot ginger soup; Beetroot soup|borscht beetroot; Lemon coriander soup|lemon and coriander soup; Veg clear soup|clear vegetable soup|clear soup|veg soup|mixed vegetable soup; Mushroom soup; Paya soup|paya shorba|bone broth soup|nalli soup; Mutton soup|mutton shorba|goat soup|mutton paya; Chicken clear soup; Bitter gourd soup; Moringa soup|drumstick soup|drumstick leaves soup|murungai soup|nuggekai soppu soup; Tomato rasam; Pepper water|pepper soup indian|milagu rasam; Kanji|kanji soup|rice kanji|gruel; Pazham soup; Jeera rasam`,
    legendary: ['Cullen skink'],
    facts: { 'Cullen skink': 'A thick Scottish soup of smoked haddock, potatoes and onions.' },
  },
  {
    id: 'food-sauce',
    category: 'food',
    prompt: 'Name a sauce or dip',
    qualifier: 'Named sauces, dips and table condiments (ketchup and chutney count)',
    strip: ['sauce'],
    missingTier: 'honours',
    answers: `
      Ketchup|catsup|tomato sauce ketchup|kissan ketchup|maggi ketchup|red sauce|tomato ketchup; Tomato sauce|pasta sauce|spaghetti sauce|napolitana|tomato basil sauce|marinara|marinara sauce|pizza sauce; Mayonnaise|eggless mayonnaise|veg mayo|mayonaise|mayo; Mustard@Mustard (condiment); Soy sauce|soya sauce|dark soy sauce|light soy sauce|shoyu|soya sauce; Hot sauce|chilli sauce|red chilli sauce|green chilli sauce|chilly sauce|chilli sauce|chili sauce;
      Sriracha|sriracha sauce@Sriracha; Tabasco|tabasco sauce@Tabasco sauce; Barbecue sauce|bbq|barbeque sauce|barbecue|bbq sauce|BBQ sauce|bbq; Pesto|basil pesto|pesto sauce; Alfredo sauce|alfredo; Béchamel sauce|bechamel|white sauce;
      Hollandaise sauce|hollandaise; Velouté sauce|veloute; Espagnole sauce|espagnole; Tartar sauce|tartare sauce; Worcestershire sauce|worcester sauce; Oyster sauce; Fish sauce|nam pla;
      Hoisin sauce|hoisin; Sweet chili sauce|sweet chilli sauce; Schezwan sauce|szechuan sauce|schezwan chutney|sichuan sauce; Gravy; Salsa@Salsa (sauce); Guacamole; Hummus|hommus|chickpea dip|houmous;
      Tzatziki; Aioli; Chimichurri; Mint sauce; Chutney|chatni|chutney sauce|pachadi|thogayal|thuvaiyal|thokku|pachadi chutney|mint chutney|green chutney|pudina chutney; Raita|boondi raita|cucumber raita|onion raita|mint raita|pachadi raita|curd raita|dahi raita|mosaru bajji; Ranch dressing|ranch; Thousand Island dressing|thousand island; Vinaigrette; Cranberry sauce; Apple sauce|applesauce;
      Brown sauce|HP sauce; Bolognese sauce|bolognese|ragu|ragù; Arrabbiata sauce|arrabbiata|arrabiata; Peanut sauce|satay sauce; Harissa; Romesco; Mole@Mole (sauce); Sambal; Gochujang;
      Ponzu; Tahini; XO sauce; Demi-glace|demi glace; Beurre blanc; Béarnaise sauce|bearnaise; Remoulade|rémoulade; Mornay sauce|mornay|cheese sauce; Sweet and sour sauce;
      Teriyaki sauce|teriyaki@Teriyaki; Caesar dressing; Baba ghanoush|baba ganoush; Muhammara; Toum; Nam prik|nam phrik; Tamarind chutney|imli chutney|sweet chutney|meethi chutney|khajoor imli chutney|sonth chutney|saunth chutney|puli chutney|chinta pandu|date tamarind chutney|imli chutney|saunth;
      Coconut chutney|thengai chutney|kobbari chutney|nariyal chutney|white chutney|kobbari pachadi|coconut chutney white; Tkemali; Salsa verde; Pico de gallo; Queso|chile con queso@Chile con queso; Ajvar; Piri piri sauce|peri peri|piri piri@Piri piri; Peanut chutney|groundnut chutney|palli chutney|shenga chutney|verkadalai chutney|nelakadalai chutney|shengdana chutney; Tomato chutney|thakkali chutney|tamatar chutney|tomato thokku; Garlic chutney|lasun chutney|poondu chutney|bellulli chutney|vellulli karam|dry garlic chutney; Coriander chutney|dhania chutney|kothamalli chutney|kothimbir chutney|cilantro chutney; Mango chutney|aam chutney|mango pickle chutney|kairi chutney; Onion chutney|vengaya chutney|kanda chutney|eerulli chutney|ullipaya chutney; Chutney powder|chutney pudi|gunpowder|idli podi|milagai podi|molaga podi|dosa podi; Chilli garlic sauce|chilli garlic; Honey mustard|honey mustard sauce|honey mustard dressing; Garlic mayo|garlic sauce|toum garlic|garlic dip; Cheese dip|nacho cheese|cheese sauce dip|queso dip; Buffalo sauce|wing sauce|buffalo wing sauce; Chipotle sauce|chipotle mayo|chipotle|southwest sauce; Plum sauce|duck sauce`,
    legendary: ['XO sauce'],
    facts: { 'XO sauce': 'A Hong Kong sauce of dried scallops and shrimp, named XO to sound luxurious.' },
  },
  {
    id: 'food-legume',
    category: 'food',
    prompt: 'Name a pulse or bean',
    qualifier: 'Beans, lentils, dried peas and other pulses (English or Indian names)',
    missingTier: 'honours',
    answers: `
      Chickpea|chickpeas|kadle kalu|kondakadalai|safed chana|garbanzo beans|kadalai|kabuli chickpea|sanagalu|senagalu|roasted chana|bhuna chana|chana dal|bengal gram dal|kadale bele|chana|kabuli chana|garbanzo|chole|Bengal gram|kala chana|chana dal|kadle; Kidney bean|kidney beans|rajma beans|red beans|chitra rajma|jammu rajma|kashmiri rajma|rajma|red kidney bean|cannellini|cannellini bean|white kidney bean; Lentil|masur|masur dal|red lentils|brown lentil|green lentil|lentils|dahl|split red lentils|masoor dal|masoor|masoor dal|red lentil|lentils;
      Black gram|ulundu|minumulu|ulutham paruppu|sabut urad|black matpe|white urad|dhuli urad|kali dal|urad bean|urdbean|mungo bean|urad|urad dal|udad|black lentil|uddina bele@Vigna mungo; Mung bean|green moong|sabut moong|yellow moong dal|moong beans|green mung|hesaru kalu|pachai payaru|pesalu|cherupayar|mung beans|mungo|golden gram|pasi payaru|moong|green gram|moong dal|mung|hesaru|sprouts; Pigeon pea|tuvar dal|arhar dal|thuvaram paruppu|kandi pappu|tur dal|red gram|pigeonpea|gungo pea|congo pea|tuvar|tuar|togari kalu|thuvarai|toor|tur|arhar|toor dal|tuvar|togari bele;
      Black-eyed pea|black eyed peas|black-eyed beans|cowpeas|karamani|thattapayaru|alasande kalu|bobbarlu|chowli|lobia beans|black eyed beans|black eye bean|black-eyed bean|lobia|chawli|black-eyed bean|black eyed peas|alasande; Cowpea; Moth bean|moth beans|moth dal|matki usal|mat beans|dew bean|turkish gram|madike kalu|madike|matki|mat bean|madike@Vigna aconitifolia; Horse gram|kollu|ulavalu|muthira|kulthi dal|hurali kalu|horsegram|kulith|madras gram|kulthi|hurali|kollu@Macrotyloma uniflorum;
      Soybean|soyabean|soya beans|soybeans|soy chunks|soya chunks|nutrela|meal maker|bhatmas|kala bhat|soy nuggets|soya|soy|soya bean|soy bean; Pea|peas|matar|green peas|dried peas|yellow peas|split peas@Pea; Lima bean|lima beans|butter beans|sieva bean|butterbean|java bean|burma bean|madagascar bean|lima|double bean|double beans|butter bean|double beans; Fava bean|broad bean|faba bean@Vicia faba;
      Navy bean|navy beans|haricot beans|white beans|great northern bean|white bean|haricot bean|baked beans; Pinto bean; Black turtle bean|turtle bean|black turtle beans|frijol negro|frijoles negros|black bean|black beans; Adzuki bean|azuki|red bean|aduki;
      Common bean|French bean|haricot|green bean@Phaseolus vulgaris; Hyacinth bean|avare|avarekalu|avarakkai|mochai|mochakottai|chikkudu|field beans|dolichos bean|dolichos|lablab bean|val dal|vaal|vaal beans|papdi lilva|surti papdi|chapparadavare|chapparada avare|sem beans|avarekalu|avarekai|field bean|lablab|val|sem@Lablab; Rice bean@Vigna umbellata; Winged bean;
      Velvet bean@Mucuna pruriens; Lupin bean|lupini|lupini beans@Lupin bean; Grass pea|khesari|khesari dal@Lathyrus sativus; Bambara groundnut|bambara bean; Tepary bean; Runner bean;
      Cranberry bean|borlotti|borlotti bean; Flageolet bean|flageolet; Edamame; Sword bean|canavalia@Canavalia gladiata; Jack bean@Canavalia ensiformis;
      Puy lentil|french green lentil; Guar|cluster bean@Guar; Peanut|groundnut|moongphali|mungfali|verkadalai|nelakadalai|kadlekayi|shengdana|peanuts; Dried green peas|vatana|hara matar|sukha matar|safed matar|white peas|kala vatana|dry peas; Marrowfat peas|marrowfat; Yardlong bean|long bean|barbati|chawli|snake bean`,
    legendary: ['Bambara groundnut'],
    facts: { 'Bambara groundnut': 'An African legume that ripens its pods underground, like a peanut.' },
  },
  {
    id: 'food-fast-food-chain',
    category: 'food',
    prompt: 'Name a fast food or cafe chain',
    qualifier: 'Restaurant, pizza, burger, coffee or snack chains with outlets in many cities',
    missingTier: 'honours',
    answers: `
      McDonald's|mcdonald|mcdonalds india|mc donalds|mickey d|maccas|mcdonalds|mcd|maccas; KFC|kfc india|kentucky|kentucky fried|Kentucky Fried Chicken; Burger King|bk|burger king india|BK; Domino's|domino|dominos pizza|domino pizza|dominos|Domino's Pizza; Pizza Hut|pizzahut|pizza hut india; Subway|subway sandwich|subway india@Subway (restaurant); Starbucks|starbucks coffee|sbux|starbucks india; Taco Bell; Wendy's|wendys;
      Dunkin'|dunkin|Dunkin Donuts|dunkin' donuts; Papa John's|papa johns; Popeyes; Chick-fil-A|chick fil a|chickfila; Five Guys; In-N-Out Burger|in n out|in-n-out; Shake Shack; Tim Hortons|tim hortons|timmies;
      Krispy Kreme; Chipotle Mexican Grill|chipotle; Panda Express; Arby's|arbys; Dairy Queen|DQ; Sonic Drive-In|sonic; Jack in the Box; Carl's Jr.|carls jr|carl's jr; Hardee's|hardees;
      Little Caesars|little caesar's; Baskin-Robbins|baskin robins|baskin robbin|br ice cream|baskin|baskin robbins; Costa Coffee|costa; Café Coffee Day|ccd|cafe coffee day india|coffee day|cafe coffee day|CCD|cafe coffee day|coffee day; Haldiram's|haldirams|haldiram|haldiram bhujia|haldirams|haldiram; Wow! Momo|wow momo;
      Chaayos; Chai Point; Faasos; Goli Vada Pav; Nando's|nandos; Pret a Manger|pret; Greggs; Wimpy@Wimpy (restaurant); Jollibee; MOS Burger|mos burger; Lotteria; Yoshinoya; CoCo Ichibanya|coco ichiban;
      Sbarro; Auntie Anne's|auntie annes; Cinnabon; Wingstop; Whataburger; Johnny Rockets; Quiznos; Church's Texas Chicken|churchs chicken|Texas Chicken@Church's Texas Chicken; Saravana Bhavan|hotel saravana bhavan;
      Adyar Ananda Bhavan|A2B; Barbeque Nation; Jumbo King|jumboking;
      Pizza Express|PizzaExpress@PizzaExpress; Mister Donut; Gong Cha; Chatime; Tim Ho Wan; Din Tai Fung; Hesburger; Paris Baguette; Tous les Jours; MTR|Mavalli Tiffin Rooms|Mavalli Tiffin Room|MTR Foods; Meghana Foods|Meghana; Empire|Empire Restaurant|Empire Hotel; Naturals|Natural Ice Cream|Naturals Ice Cream@Natural Ice Cream; Blue Tokai|Blue Tokai Coffee Roasters; Third Wave Coffee|Third Wave; Barista|Barista Coffee|Barista Lavazza; Chai Sutta Bar|Chai Sutta; Dosa Plaza; Behrouz Biryani|Behrouz; Paradise|Paradise Biryani|Paradise Food Court; Burger Singh; La Pino'z|La Pinoz|La Pino'z Pizza; Mad Over Donuts|MOD|MOD Pizza; Theobroma; The Belgian Waffle Co|Belgian Waffle|Belgian Waffle Co; Oven Story Pizza|Oven Story; Smokin' Joe's|Smokin Joes|Smokin' Joe's Pizza; Bikanervala|Bikanervala Foods;`,
    legendary: ['Jollibee'],
    tiers: { Chaayos: 'rare' },
    facts: { Jollibee: 'A Filipino chain that outsells McDonald\'s in its home country and serves sweet spaghetti.' },
  },
  {
    id: 'food-grain',
    category: 'food',
    prompt: 'Name a grain or millet',
    qualifier: 'Cereal grains, millets and grain-like seeds such as quinoa (English or Indian names)',
    missingTier: 'honours',
    answers: `
      Rice|chaval|arisi|biyyam|annam|paddy|dhan|chawal grain|oryza|bhat|chawal|akki; Wheat|godhumai|godhuma|gehu|atta wheat|whole wheat|samba wheat|gehun|godhi; Maize|makkai|makka cholam|mokkajonna|mokka jonna|corn grain|maize corn|sweet maize|corn|makka|makki|makai@Maize; Barley|jav|barli|yava|pearl barley|hulled barley|barley grain|jau; Oats|jai|oat groats|rolled oats|oat grain|oat@Oat; Rye|rye grain|rye berry|rye berries; Sorghum|jwari|jonnalu|great millet|milo|durra|guinea corn|kafir corn|cholam grain|jowar millet|sorghum millet|jowar|jola|cholam|jonna@Sorghum bicolor; Pearl millet|cumbu|sajjalu|bajre|bajra grain|bajra millet|mahangu|gero|kamboo|bajra|sajje|kambu|bajri;
      Finger millet|ragulu|keppai|kelvaragu|nagli|kodra|koracan|eleusine|african millet|wimbi|ragi grain|finger millet ragi|ragi|nachni|mandua|kezhvaragu; Foxtail millet|kakum|kakun|tenai|korralu|italian millet|rala|foxtail|kang|foxtail millet grain|kangni|navane|thinai|korra; Little millet|samalu|same|shavan|gundli|moraiyo|little millet grain|kutki millet|samai|saame|kutki|sama@Panicum sumatrense; Kodo millet|kodra|kodon|arikalu|haraka|koda|ditch millet|kodo grain|kodo|harka|varagu|arikelu@Paspalum scrobiculatum;
      Barnyard millet|sawa|udalu|shyama|samvat ke chawal|vrat ke chawal|moraiyo|sama ke chawal|japanese millet|sanwa millet|barnyard grain|sanwa|oodalu|kuthiraivali|samak|jhangora@Echinochloa frumentacea; Proso millet|cheena|variga|barri|broomcorn millet|hog millet|white millet|proso|common millet grain|chena|baragu|panivaragu|common millet; Browntop millet|korle|andu korra|hari kangni|browntop|brown top millet|browntop millet grain|korale@Urochloa ramosa; Millet;
      Quinoa|quinua|quinoa grain|kinwa|kinoa|keen-wah; Buckwheat|phaphra|ogal|buckwheat groats|kasha|buckwheat grain|kuttu|kuttu atta; Amaranth|chaulai|rajgira atta|amaranth seeds|amaranth grain|rajgira|ramdana|amaranth grain@Amaranth grain; Teff|taff|tef|teff grain; Spelt|dinkel|spelt wheat; Triticale; Fonio; Wild rice|manoomin|wild grain|canadian wild rice; Emmer|khapli|khapli wheat; Einkorn|einkorn wheat;
      Durum wheat|durum; Khorasan wheat|kamut; Freekeh; Job's tears|jobs tears|adlay; Chia seed|chia@Chia seed; Basmati|basmati grain|aged basmati|long grain basmati|dehradun basmati|basmati rice; Brown rice|brown rice grain|unpolished rice|hand pounded rice|healthy rice; Red rice|matta rice|kerala red rice|red raw rice|kavuni; Black rice|forbidden rice;
      Bulgur|cracked wheat|broken wheat|godhi nuchhu|godhuma ravva|gehun dalia|bulgur wheat|burghul|samba rava|kurukku gothumai|gothumai rava|bulgar|dalia|daliya; Semolina|rawa|upma rava|bombay rava|bansi rava|semolina flour|farina|cream of wheat|rava sooji|sooji rava|durum semolina|sooji|rava|suji; Couscous|cous cous|couscous grain|pearl couscous|israeli couscous|moghrabieh|maftoul; Poha|pauwa|pohe|chura|beaten rice|rice flakes|atukulu|aval flakes|chiwda|poha rice|flattened rice|aval|avalakki|chivda@Flattened rice; Puffed rice|murmura|kurmura|mandakki|muri; Sabudana|sago|javvarisi|sabbakki|saggubiyyam|tapioca pearls|sago pearls; Sona masoori|sona masuri|sonamasuri; Ponni rice|ponni; Matta rice|rosematta|kerala matta|palakkadan matta; Jasmine rice|thai jasmine rice|jasmine; Arborio rice|arborio; Parboiled rice|boiled rice|puzhungal arisi|ukda chawal; Idli rice|idli arisi; Ambemohar rice|ambe mohar; Kolam rice|kolam; Jeerakasala rice|jeerakasala|gandhakasala; Navara rice|njavara|njavara rice; Gobindobhog rice|gobindobhog|govindobhog; Joha rice|joha|assam joha; Popcorn|pop corn|popping corn; Hominy|grits|hominy grits; Cornmeal|polenta grain`,
    legendary: ["Job's tears"],
    facts: { "Job's tears": 'A tall grass whose shiny seeds are eaten as grain and also strung as beads.' },
  },
  {
    id: 'food-utensil',
    category: 'food',
    prompt: 'Name a kitchen utensil or tool',
    qualifier: 'Hand tools, pots and pans used in a kitchen (not big appliances)',
    groups: {
      textbook: 'Knife|knives|chaku|churi|kathi|chakku|bread knife|butter knife; Spoon|teaspoon|tablespoon|spoons|chamcha|chammach|chammacha|chamchi; Fork|forks|kaanta; Spatula|turner|flipper|dosa turner|dosa spatula|palta|kaarandi|jhara spatula|dosa flipper|dosa thiruppi; Ladle|karandi|kadchi|kaadchi|kadachi|karandi spoon|serving ladle|sambar ladle|sambar karandi|ladle spoon; Whisk|beater|egg whisk|egg beater|hand whisk|lassi whisk|madhani whisk|wire whisk; Tongs|chimta|sandasi|kitchen tongs|roti tongs|chimti|chapati tongs; Peeler|vegetable peeler; Grater; Rolling pin|chakla belan|belan|velan|latni|lattan|chapati roller|roti roller|polpat|belan; Chopping board|chopping block|cutting board|chop board|cutting block|cutting board',
      honours: `Colander|strainer basket|vegetable strainer|rice strainer|drainer; Sieve|chalni|jaali|jalli|siv|sieve strainer|atta chalni|flour sieve|maida chalni|tea strainer|chai chalni|strainer|chalni|tea strainer; Can opener|tin opener; Bottle opener; Measuring cup|measuring cups; Measuring spoons|measuring spoon; Mixing bowl|bowl;
        Frying pan|pan|fry pan|skillet|non stick pan|nonstick pan|kadai pan|fry pan|pan|skillet; Saucepan|sauce pan|milk pan|milk boiler|tea pan|chai pan|patila|pateela|bhagona|bhagaunaa|vessel|pot|pot|cooking pot; Kadai|kadhai|karahi|wok; Tawa|tava|griddle; Pressure cooker|cooker|whistle cooker|cooker pot|prestige cooker|hawkins cooker|pressure pan; Mortar and pestle|pestle and mortar|mortar|pestle|khal batta|okhli;
        Potato masher|masher; Kitchen scissors|scissors|kitchen shears; Oven mitt|oven glove|oven gloves|mitten; Baking tray|baking sheet|tray|oven tray; Wooden spoon; Chopsticks; Cake tin|baking tin|cake pan; Plate; Thali|steel thali|plate thali; Katori|vati|wati|bowl small|steel bowl|katoris|watti; Tumbler|steel glass|steel tumbler|davara|dabara|lota|glass; Lunch box|tiffin box|tiffin carrier|tiffin|dabba|hot case|lunchbox; Kettle|tea kettle|water kettle|electric kettle|chai kettle|kettle pot; Matka|clay pot|earthen pot|mud pot|chatti|manchatti|kunda|mannina bhandi|manpanai|bhandi|clay vessel|earthen vessel`,
      rare: `Garlic press; Zester|microplane; Mandoline|mandolin slicer|mandoline slicer; Pizza cutter; Ice cream scoop|scoop; Funnel; Slotted spoon|skimmer|jhara|jhaara; Pastry brush|basting brush|brush;
        Cookie cutter; Piping bag|icing bag; Lemon squeezer|citrus juicer|juicer|citrus press; Salad spinner; Cleaver|meat cleaver; Apple corer|corer; Melon baller; Nutcracker; Kitchen timer|timer;
        Kitchen scale|weighing scale|scales; Idli stand|idli plate|idli cooker|idli maker; Murukku press|chakli maker|sev maker|sevai press|shavige press; Coconut scraper|coconut grater|eeli|thuruvi;
        Rolling board|chakla|polpat|chakla belan; Masala box|masala dabba|spice box|anjarai petti; Tadka pan|tempering ladle|tadka ladle|oggarane sowtu; Churner|mathani|madhani|kadagolu|butter churner;
        Steamer|steamer basket; Thermometer|kitchen thermometer|meat thermometer; Egg slicer; Rice paddle|rice scoop; Dosa pan|dosa tawa; Appam pan|appachatti|appam chatti; Paniyaram pan|appe pan|kuzhi paniyaram pan; Handi|degchi|degchi pot|deg|dum handi|biryani handi; Parat|paraat|kneading plate|large steel plate|parath; Roti maker|chapati maker|roti press|chapati press|roti making machine|rotimatic; Spice grinder|coffee grinder|small grinder; Casserole|hot pot casserole|casserole dish|insulated casserole|hotpot|hot pot; Tagine|tajine; Pizza stone|baking stone|pizza peel|pizza paddle; Dosa tawa|iron tawa|cast iron tawa|cast iron pan|cast iron skillet|cast iron kadai|iron kadai|iron kadhai; Appachatti|appam chatti|appam kadai|appam pan`,
      deep: `Mezzaluna; Bench scraper|dough scraper; Fish slice; Baster|turkey baster; Pastry blender|pastry cutter; Spider|spider strainer; Trussing needle; Cherry pitter|olive pitter;
        Egg separator; Sushi mat|makisu|bamboo mat; Tortilla press; Spurtle; Ricer|potato ricer; Flour sifter|sifter; Dredger; Mouli|food mill; Pie bird; Lame|bread lame; Puttu maker|puttu kutti;
        Sil batta|grinding stone|ammikallu|ammi kal; Pasta machine; Dumpling press; Chulha|choolha|angeethi|clay stove|sigdi|mud stove|chullah|kattige oven|hearth; Dhenki|ural|ulakkai|ukhli|rice pounder|pounder|kuttani|okhli pounder; Girni|chakki|jantha|rotary grinder|hand mill|quern|grinding mill|jaanta|gharat|hand grinder|stone mill|chakki stone mill|araikal|hand flour mill; Supari cutter|sarota|adike katter|areca cutter|adike kattari|supari katarni|nutcracker supari|paan cutter; Spice grater|nutmeg grater|cheese grater|box grater|microplane grater; Kitchen torch|blowtorch|creme brulee torch|culinary torch; Cheese knife|cheese slicer|cheese cutter|cheese wire|cheese plane`,
      legendary: 'Boti|bonti|aruvamanai|eelige mane|eelige',
    },
    facts: { Boti: 'A curved blade fixed to a wooden base; the cook sits on the floor and pushes vegetables against it.' },
  },
  {
    id: 'food-cooking-method',
    category: 'food',
    prompt: 'Name a way of cooking food',
    qualifier: 'Cooking techniques, from frying to tadka',
    groups: {
      textbook: 'Frying|fry|fried|deep frying|deep fry|deep-frying; Boiling|boil|boiled; Baking|bake|baked; Grilling|grill|grilled|barbecuing|barbecue|bbq; Roasting|roast|roasted; Steaming|steam|steamed; Microwaving|microwave',
      honours: `Shallow frying|shallow fry|pan frying|pan fry|pan-frying; Stir frying|stir-fry|stir fry|stir-frying; Sauteing|sauté|saute|sautéing|sautéed; Toasting|toast|toasted; Simmering|simmer;
        Stewing|stew|stewed; Poaching|poach|poached; Broiling|broil; Smoking|smoke|smoked; Pressure cooking|pressure cook; Tempering|tadka|tarka|chaunk|chhaunk|baghar|oggarane|thalimpu|vaghar;
        Braising|braise|braised; Slow cooking|slow cook|slow cooker; Air frying|air fry|air fryer|air-frying; Blanching|blanch; Tandoori|tandoor|tandoor cooking|clay oven; Pot roasting|pot roast; Wok frying|wok cooking|wok hei|wok stir frying; Marinating|marinate|marinated|marinade; Heating|reheating|warming|reheat|heat up|warming up; Sauteing in ghee|ghee frying|frying in ghee|ghee fry; Tawa frying|tawa fry|griddle frying|dry tawa frying|tawa roasting`,
      rare: `Sous vide; Caramelising|caramelizing|caramelise|caramelize|caramelisation; Searing|sear|seared; Flambé|flambe|flambéing|flambeing; Dum|dum cooking|dum pukht; Bhuna|bhunao|bhuno|bhunna;
        Curing|cure|cured; Pickling|pickle|pickled; Fermenting|fermentation|ferment|fermented; Coddling|coddle|coddled; Parboiling|parboil; Reducing|reduction|reduce; Glazing|glaze;
        Basting|baste; Spit roasting|rotisserie|spit roast; Double boiling|bain-marie|bain marie|water bath; Scrambling|scramble|scrambled; Charring|char|fire roasting|flame roasting;
        Drying|sun drying|dehydrating; Griddling|griddle; Dry roasting|dry roast|dry-roasting; Brining|brine|brined; Casseroling|casserole; Pan roasting|pan roast|dry pan roasting; Oven roasting|oven roast|oven baking; Solar cooking|solar cooker|sun cooking; Induction cooking|induction; Campfire cooking|campfire|open fire cooking|wood fire cooking|firewood cooking|chulha cooking|chulha; Salting|salt curing|salt cured|dry curing; Dum biryani cooking|dum pukht; Tandoor roasting|tandoor baking|tandoori baking`,
      deep: `Confit; En papillote|papillote|baking in parchment; Blackening|blackened|blacken; Blowtorching|torching|blowtorch; Pit cooking|earth oven|pit roasting|hangi|umu|imu;
        Infusing|infuse|infusion; Clay pot cooking|clay pot|handi cooking|handi; Coal roasting|ember roasting|ash roasting; Nitro freezing|liquid nitrogen; Salt baking|salt crust|salt-crust baking;
        Hot stone cooking|stone grilling|pathar ka gosht; Leaf wrapping|banana leaf steaming|patrode|paturi; Rendering|render; Deglazing|deglaze; Sweating|sweat; Pressure frying|pressure fry; Vacuum cooking|vacuum sealing cooking; Vapour cooking|vapor cooking; Frying in oil|oil frying|oil fry; Cold smoking|cold smoke; Hot smoking|hot smoke; Spherification|molecular gastronomy; Fireless cooking|hay box cooking|haybox|thermal cooking|insulated cooking|heat retained cooking; Ember cooking|embers cooking|ash baking|cooking in ashes|ash cooking|ash roasting; Stone boiling|boiling stones|hot stones cooking`,
      legendary: 'Dhungar|dhuanaar|dhungar method|coal smoking',
    },
    facts: { Dhungar: 'An Indian smoking trick: a hot coal is set in a tiny bowl inside the pot, drizzled with ghee and covered.' },
  },
  {
    id: 'food-ice-cream-flavour',
    category: 'food',
    prompt: 'Name an ice cream flavour',
    qualifier: 'Ice cream, gelato or kulfi flavours',
    strip: ['ice cream', 'flavour', 'flavor'],
    groups: {
      textbook: 'Vanilla; Chocolate; Strawberry; Butterscotch; Mango; Pistachio|pista; Cookies and cream|cookies n cream|cookies & cream|oreo; Mint chocolate chip|mint choc chip|mint chip|mint',
      honours: `Coffee; Black currant|blackcurrant; Kesar pista|saffron pistachio|kesar|saffron; Tutti frutti|tutti-frutti; Caramel|salted caramel; Cookie dough|chocolate chip cookie dough;
        Chocolate chip|choc chip; Rocky road; Neapolitan; Coconut|tender coconut; Banana; Blueberry; Cotton candy|candy floss|candyfloss; Bubblegum|bubble gum; Litchi|lychee|lichi;
        Peanut butter; Matcha|green tea; Sitaphal|custard apple; Chikoo|chiku|sapota; Anjeer|fig|fig and honey|anjeer badam; Kulfi|malai|malai kulfi; Rose|gulkand|rose petal; Roasted almond|badam crunch|almond crunch|roasted almonds|almond; Choco chip|chocochip; American nuts|american nut|american nuts ice cream; Rajbhog|rajbhog ice cream|rajbhog flavour; Badam pista|badam pista ice cream|badam kesar pista|pista badam|kesar badam pista; Fruit and nut|fruit n nut|fruit nut|fruit and nuts; Dry fruit|dry fruit ice cream|dry fruits|dry fruits ice cream; Belgian chocolate|Belgian dark chocolate|dark chocolate|dark chocolate ice cream|choco dark|dark choco; White chocolate|white choc|white chocolate ice cream; Nutella|nutella ice cream; French vanilla|vanilla bean|vanilla beans|french vanilla ice cream; Coffee crunch|coffee ice cream; Biscoff|lotus biscoff|biscoff cookie|cookie butter`,
      rare: `Raspberry; Lemon|lemon sorbet; Guava|spicy guava; Jackfruit; Cherry; Rum and raisin|rum raisin; Toffee|English toffee; Hazelnut|gianduja; Almond|badam; Dulce de leche;
        Pralines and cream|praline; Black forest; Red velvet; Brownie|chocolate brownie|fudge brownie|brownie fudge; Birthday cake|cake batter; Tiramisu; Cheesecake|strawberry cheesecake|blueberry cheesecake;
        Honey|honey almond; Sweet corn|corn; Paan|meetha paan|pan; Gulab jamun; Cinnamon; Ginger; Orange; Pineapple; Cashew|kaju|kaju kishmish|cashew raisin; Double chocolate|death by chocolate|chocolate fudge;
        Kala khatta; Watermelon; Passion fruit; Grape; Peach; Apple pie; Butter pecan; Maple walnut|walnut; Mocha|coffee chocolate; Pumpkin|pumpkin spice; KitKat|kit kat|kitkat ice cream; Triple chocolate|chocolate overload|choco overload|triple choco; Almond fudge|almond fudge ice cream; Caramel nut|caramel crunch|caramel nuts; Butter nut|butternut ice cream|butter nuts; Kala jamun|kala jamoon|kala jamun ice cream; Melon|musk melon|cantaloupe; Kiwi|kiwi fruit; Blackberry; Peppermint|peppermint stick; Gulkand ice cream|gulkand rose; Mocha almond fudge|mocha fudge|mocha chip; Chocolate hazelnut|choco hazelnut; Cookies|choco cookies|biscuit|biscuit crumble|cookie crumble|oreo crumble|oreo cookie|oreo chunks; Honeycomb|honeycomb crunch|honey comb|hokey pokey|honeycomb toffee; Candy|candy crush|bubble gum candy|jelly beans|gummy bear|gummy bears|skittles|rainbow candy`,
      deep: `Avocado; Black sesame; Lavender; Ube|purple yam; Durian; Earl Grey; Chilli chocolate|chili chocolate|chilli; Garlic; Basil; Olive oil; Taro; Tamarind|imli; Kokum; Jamun;
        Stracciatella; Spumoni; Moose tracks; Superman; Salted egg yolk; Charcoal|activated charcoal; Cheese|cheddar; Bacon; Sweet potato; Thandai; Masala chai|chai; Filter coffee; Mysore pak;
        Rasmalai; Elaneer|tender coconut water; Grapefruit; Rhubarb; Mascarpone; Ricotta; Rose falooda|falooda; Eggnog|egg nog|eggnog ice cream; Maple|maple syrup|maple walnut ice cream; Honey lavender|lavender honey; Pistachio rose|pista rose|rose pistachio; Saffron cardamom|kesar elaichi|kesar cardamom|elaichi|cardamom|saffron elaichi; Coconut jaggery|jaggery|gur|bella|jaggery coconut|coconut gud; Banana walnut|banana walnut crunch; Tender coconut malai|tender coconut malai ice cream|malai tender coconut; Pan masala|paan masala; Mango chilli|mango chili|mango habanero; Strawberry basil; Lemon basil; Wasabi|wasabi ice cream`,
      legendary: 'Grape-Nuts|grape nuts|grapenut',
    },
    facts: { 'Grape-Nuts': 'Ice cream made with the breakfast cereal is a classic in Jamaica and New England.' },
  },
  {
    id: 'food-pizza-topping',
    category: 'food',
    prompt: 'Name a pizza topping',
    qualifier: 'Things commonly put on top of a pizza',
    groups: {
      textbook: 'Cheese|mozzarella|extra cheese; Pepperoni; Mushroom|mushrooms; Onion|onions; Tomato|tomatoes; Olives|olive|black olives|green olives; Capsicum|bell pepper|peppers|green pepper|green capsicum; Sweet corn|corn; Chicken',
      honours: `Paneer|paneer tikka; Jalapeño|jalapeno|jalapenos|jalapeños; Pineapple; Sausage|sausages; Ham; Bacon; Spinach; Basil; Chicken tikka|tandoori chicken; Garlic; Oregano;
        Chilli flakes|chili flakes|red chilli flakes|red pepper flakes; Barbecue chicken|bbq chicken; Baby corn; Pizza sauce|tomato sauce|marinara; Red paprika|paprika|red pepper|red capsicum; Peri peri chicken|peri peri|piri piri; Green chilli|green chillies|chilli|chillies|hari mirch; Mixed vegetables|veggies|vegetables|mixed veggies|veg|veg toppings|garden vegetables; Cheese burst|stuffed crust|cheese stuffed crust|cheesy crust; Mayonnaise|mayo|eggless mayonnaise|veg mayo|cheesy mayo; Black pepper|pepper|crushed pepper|ground pepper|crushed black pepper; Chicken sausage|chicken sausages|pork sausage|Italian sausage|spicy sausage|sausage chicken`,
      rare: `Anchovies|anchovy; Artichoke|artichoke hearts; Feta; Ricotta; Parmesan; Goat cheese|chevre; Sun-dried tomatoes|sun dried tomato|sundried tomatoes; Rocket|arugula; Prosciutto; Salami;
        Meatballs|meatball; Minced meat|beef|ground beef|keema|mince; Prawns|shrimp|prawn; Tuna; Egg|eggs; Broccoli; Zucchini|courgette; Eggplant|brinjal|aubergine; Pesto; Potato|potatoes;
        Caramelised onion|caramelized onion|caramelised onions; Gherkins|pickles|gherkin; Cheddar; Cherry tomatoes; Chorizo; Red onion; Mixed herbs|italian seasoning; Hot honey|honey; Gouda; Blue cheese|gorgonzola; Schezwan sauce|schezwan|szechuan sauce|schezwan chutney; Tandoori paneer|paneer tikka masala|tandoori paneer tikka|achari paneer; Beans|baked beans|kidney beans|red kidney beans|black beans|rajma|mexican beans; Seafood|squid|seafood mix|seafood marinara|marinara seafood|mixed seafood|fish; Buffalo chicken|buffalo sauce|buffalo wings sauce|hot wings sauce; Barbecue sauce|bbq sauce|bbq|barbeque sauce|barbecue; Ranch|ranch dressing|ranch sauce; Bechamel|white sauce|bechamel sauce|white sauce pizza|alfredo sauce|alfredo|cream sauce; Peppadew|pepperoncini|banana peppers|pickled peppers|pickled chillies|pickled jalapenos|sweet peppers; Chicken keema|keema chicken|chicken mince|mutton keema|mutton mince; Cheese slices|cheese slice|processed cheese|cheese spread; Olive oil|olive oil drizzle|extra virgin olive oil|olive oil topping|garlic oil|chilli oil|chili oil|oil drizzle`,
      deep: `Figs|fig; Pear; Truffle|truffle oil; Clams|clam; Calamari|squid; Smoked salmon|salmon; Kimchi; Butter chicken; Burrata; Capers; Lamb; Duck; Avocado; Mussels; Peas; Sweet potato;
        Pumpkin; Walnuts|walnut; Dates; Kebab|doner kebab; Mango; Tofu; Soya chunks|soya; Gobi|cauliflower; Crab; Lobster; Peanuts; Cranberry|cranberries|dried cranberries|cranberry sauce; Apple|apple slices|apples|sliced apple; Chocolate|nutella|dessert pizza|nutella pizza|chocolate chips|choco chips|sweet pizza; Coconut|desiccated coconut|coconut flakes|grated coconut; Gongura|gongura chicken|gongura pizza; Haleem|haleem pizza; Cabbage|red cabbage|purple cabbage|shredded cabbage; Carrot|carrots|grated carrot|carrot slices; Beetroot|beet|beets|beetroot slices; Pesto sauce|basil pesto|pesto drizzle; Egg yolk|raw egg|runny egg|fried egg|sunny side up egg; Pickle|achar|pickled onion|pickled onions|pickled cucumber|dill pickle|pickled gherkin`,
      legendary: 'Banana',
    },
    facts: { Banana: 'Banana and curry powder pizza is a genuine favourite in Sweden.' },
  },
];
