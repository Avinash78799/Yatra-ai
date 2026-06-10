// ── YatraAI Destination Data ──────────────────────────────
// Complete tourism data for all 36 Indian States & Union Territories

export const placeTypes = [
  { id: 'all', name: 'All', emoji: '🌟' },
  { id: 'fort', name: 'Forts', emoji: '🏰' },
  { id: 'temple', name: 'Temples', emoji: '🛕' },
  { id: 'beach', name: 'Beaches', emoji: '🏖️' },
  { id: 'mountain', name: 'Mountains', emoji: '🏔️' },
  { id: 'wildlife', name: 'Wildlife', emoji: '🐅' },
  { id: 'historical', name: 'Historical', emoji: '🏛️' },
  { id: 'waterfall', name: 'Waterfalls', emoji: '💧' },
  { id: 'lake', name: 'Lakes', emoji: '🏞️' },
  { id: 'nature', name: 'Nature', emoji: '🌿' },
  { id: 'cultural', name: 'Cultural', emoji: '🎭' },
  { id: 'adventure', name: 'Adventure', emoji: '🧗' },
  { id: 'palace', name: 'Palaces', emoji: '👑' },
];

export const states = [
  // ── 1. Andhra Pradesh ──────────────────────────────────────
  {
    id: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    tagline: 'The Kohinoor of India',
    description: 'A land of ancient temples, pristine coastlines, and lush valleys where spirituality meets natural splendor in every corner.',
    emoji: '🛕',
    gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
    capital: 'Amaravati',
    bestTime: 'October to March',
    language: 'Telugu',
    places: [
      { id: 'tirupati', name: 'Tirupati', district: 'Tirupati', type: 'temple', description: 'Home to the revered Sri Venkateswara Temple atop the seven hills of Tirumala, this sacred pilgrimage site draws millions of devotees annually. The temple\'s golden gopuram gleams against the misty Tirumala hills.', bestTime: 'October to March', rating: 4.9, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #667eea, #764ba2)' },
      { id: 'vizag-beach', name: 'Vizag Beach', district: 'Visakhapatnam', type: 'beach', description: 'The jewel of the Coromandel Coast, Visakhapatnam boasts golden beaches flanked by verdant hills. The Ramakrishna Beach promenade comes alive at sunset with its stunning views of the Bay of Bengal.', bestTime: 'October to February', rating: 4.5, isHiddenGem: false, emoji: '🏖️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'araku-valley', name: 'Araku Valley', district: 'Visakhapatnam', type: 'nature', description: 'Nestled in the Eastern Ghats, this enchanting valley is blanketed with coffee plantations, tribal hamlets, and cascading streams. The scenic train journey through 46 tunnels and breathtaking gorges is unforgettable.', bestTime: 'October to March', rating: 4.6, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'gandikota', name: 'Gandikota', district: 'Kurnool', type: 'historical', description: 'Often called the Grand Canyon of India, this hidden fortress perches above the stunning Pennar River gorge with its dramatic red cliff formations. The crumbling Jamia Masjid and Ranganatha temple add historical mystique.', bestTime: 'October to February', rating: 4.7, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'belum-caves', name: 'Belum Caves', district: 'Kurnool', type: 'nature', description: 'India\'s second-longest cave system stretches over 3 km underground with stunning stalactite and stalagmite formations. Ancient Buddhist and Jain monks once used these mystical chambers for meditation.', bestTime: 'October to March', rating: 4.5, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #2c3e50, #4ca1af)' },
      { id: 'lepakshi', name: 'Lepakshi', district: 'Anantapur', type: 'temple', description: 'This 16th-century Vijayanagara marvel features a gravity-defying hanging pillar and one of India\'s largest monolithic Nandi statues. The temple\'s ceiling murals depict epic scenes in vivid, centuries-old pigments.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🛕', gradient: 'linear-gradient(135deg, #8e44ad, #9b59b6)' },
    ]
  },

  // ── 2. Arunachal Pradesh ───────────────────────────────────
  {
    id: 'arunachal-pradesh',
    name: 'Arunachal Pradesh',
    tagline: 'Land of the Dawn-Lit Mountains',
    description: 'Where the first rays of Indian sun kiss snow-capped peaks, ancient monasteries cling to misty hillsides, and tribal cultures thrive in pristine valleys.',
    emoji: '🏔️',
    gradient: 'linear-gradient(135deg, #a8e063, #56ab2f)',
    capital: 'Itanagar',
    bestTime: 'March to October',
    language: 'English, Hindi, Tribal',
    places: [
      { id: 'tawang-monastery', name: 'Tawang Monastery', district: 'Tawang', type: 'cultural', description: 'The largest Buddhist monastery in India and second-largest in the world after Lhasa, perched at 10,000 feet. Its 400-year-old library houses priceless scriptures and the golden Buddha statue radiates serenity.', bestTime: 'March to October', rating: 4.8, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'ziro-valley', name: 'Ziro Valley', district: 'Lower Subansiri', type: 'nature', description: 'A UNESCO World Heritage tentative site, this breathtaking valley is home to the Apatani tribe and their unique nose-plug tradition. Rice paddies stretching to the horizon create a mesmerizing patchwork of green.', bestTime: 'March to September', rating: 4.7, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #11998e, #38ef7d)' },
      { id: 'sela-pass', name: 'Sela Pass', district: 'Tawang', type: 'mountain', description: 'At 13,700 feet, this high-altitude mountain pass connects Tawang to the rest of India through a dramatic landscape of frozen lakes and prayer flags. The pristine Sela Lake reflects snow-capped peaks like a mirror.', bestTime: 'April to October', rating: 4.6, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'mechuka-valley', name: 'Mechuka Valley', district: 'Shi Yomi', type: 'nature', description: 'This remote Shangri-La sits at the Indo-China border where the Siyom River carves through untouched wilderness. With barely any tourists, the valley offers 400-year-old monasteries and surreal hanging bridges.', bestTime: 'March to October', rating: 4.8, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #4ecdc4, #44b09e)' },
      { id: 'dong-village', name: 'Dong Village', district: 'Anjaw', type: 'nature', description: 'The first village in India to greet the sunrise each morning, this remote settlement near the Myanmar border offers an ethereal dawn experience. The Dong River glows golden as India\'s first light paints the valley.', bestTime: 'March to October', rating: 4.5, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #f7971e, #ffd200)' },
      { id: 'namdapha-np', name: 'Namdapha National Park', district: 'Changlang', type: 'wildlife', description: 'India\'s third-largest national park harbors the elusive snow leopard, red panda, and Hoolock gibbon across its vast biodiversity hotspot. Dense tropical rainforests transition to alpine meadows in this ecological wonder.', bestTime: 'October to April', rating: 4.6, isHiddenGem: false, emoji: '🐅', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
    ]
  },

  // ── 3. Assam ──────────────────────────────────────────────
  {
    id: 'assam',
    name: 'Assam',
    tagline: 'Gateway to Northeast India',
    description: 'A land of rolling tea gardens, mighty Brahmaputra, ancient temples, and the iconic one-horned rhinoceros roaming misty grasslands.',
    emoji: '🦏',
    gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)',
    capital: 'Dispur',
    bestTime: 'October to April',
    language: 'Assamese, Bengali',
    places: [
      { id: 'kaziranga-np', name: 'Kaziranga National Park', district: 'Golaghat', type: 'wildlife', description: 'This UNESCO World Heritage site shelters two-thirds of the world\'s one-horned rhinoceros in its vast elephant-grass meadows. Elephant safaris at dawn reveal tigers, wild buffalo, and swamp deer in the misty Brahmaputra floodplains.', bestTime: 'November to April', rating: 4.9, isHiddenGem: false, emoji: '🐅', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'majuli-island', name: 'Majuli Island', district: 'Jorhat', type: 'cultural', description: 'The world\'s largest river island floats serenely in the Brahmaputra, home to ancient Vaishnavite monasteries called Satras. Watch monks perform traditional Sattriya dances as sunset paints the endless river horizon.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #6a3093, #a044ff)' },
      { id: 'kamakhya-temple', name: 'Kamakhya Temple', district: 'Guwahati', type: 'temple', description: 'Perched atop Nilachal Hill, this powerful Shakti Peetha is one of India\'s most revered tantric temples. The beehive-shaped shikhara and mystical rituals draw devotees and curious travelers from across the globe.', bestTime: 'October to March', rating: 4.6, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'sivasagar', name: 'Sivasagar', district: 'Sivasagar', type: 'historical', description: 'The former capital of the mighty Ahom dynasty boasts grand palace ruins and three magnificent man-made lakes. The Rang Ghar amphitheatre, Asia\'s oldest, once hosted royal games and festivals.', bestTime: 'October to March', rating: 4.4, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'jatinga', name: 'Jatinga', district: 'Dima Hasao', type: 'nature', description: 'This mysterious village in the Borail Hills is famous for the enigmatic bird suicide phenomenon during monsoon nights. Beyond the mystery, its lush green valleys and Dimasa tribal culture offer a serene retreat.', bestTime: 'September to November', rating: 4.3, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #2c3e50, #3498db)' },
      { id: 'manas-np', name: 'Manas National Park', district: 'Baksa', type: 'wildlife', description: 'A UNESCO Natural Heritage site at the Bhutan foothills, this park is home to rare golden langurs, pygmy hogs, and Assam roofed turtles. The crystal-clear Manas River flowing through dense forests creates a magical setting.', bestTime: 'November to April', rating: 4.5, isHiddenGem: true, emoji: '🐅', gradient: 'linear-gradient(135deg, #11998e, #38ef7d)' },
    ]
  },

  // ── 4. Bihar ──────────────────────────────────────────────
  {
    id: 'bihar',
    name: 'Bihar',
    tagline: 'The Land of Buddha',
    description: 'The cradle of Buddhism and one of the world\'s oldest civilizations, where ancient ruins whisper tales of enlightenment, learning, and empire.',
    emoji: '☸️',
    gradient: 'linear-gradient(135deg, #f5af19, #f12711)',
    capital: 'Patna',
    bestTime: 'October to March',
    language: 'Hindi, Maithili',
    places: [
      { id: 'bodh-gaya', name: 'Bodh Gaya', district: 'Gaya', type: 'temple', description: 'The most sacred Buddhist pilgrimage site where Siddhartha Gautama attained enlightenment under the Bodhi Tree over 2,500 years ago. The Mahabodhi Temple, a UNESCO World Heritage site, radiates an aura of profound peace.', bestTime: 'October to March', rating: 4.9, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #f5af19, #f12711)' },
      { id: 'nalanda', name: 'Nalanda', district: 'Nalanda', type: 'historical', description: 'The ruins of the world\'s first residential university, founded in the 5th century, stand as a UNESCO testament to ancient India\'s intellectual glory. Thousands of students once studied here under the finest scholars of the ancient world.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #e44d26, #f16529)' },
      { id: 'rajgir', name: 'Rajgir', district: 'Nalanda', type: 'historical', description: 'Surrounded by five hills and hot springs, this ancient city was where Buddha spent many years teaching and Mahavira attained nirvana. The Japanese Peace Pagoda atop Griddhakuta Hill offers panoramic views of this historically rich valley.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #dda15e)' },
      { id: 'vaishali', name: 'Vaishali', district: 'Vaishali', type: 'historical', description: 'Considered the world\'s first republic, this ancient city is where Lord Mahavira was born and Buddha preached his last sermon. The Ashoka Pillar and ancient stupas silently narrate stories spanning millennia.', bestTime: 'October to March', rating: 4.4, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #8e44ad, #9b59b6)' },
      { id: 'barabar-caves', name: 'Barabar Caves', district: 'Jehanabad', type: 'historical', description: 'India\'s oldest surviving rock-cut caves date back to the 3rd century BC, commissioned by Emperor Ashoka. The mirror-polished interiors create an extraordinary acoustic effect that has puzzled historians for centuries.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #2c3e50, #4ca1af)' },
      { id: 'kesaria-stupa', name: 'Kesaria Stupa', district: 'East Champaran', type: 'historical', description: 'One of the tallest and largest Buddhist stupas in the world, rising 104 feet from the Gangetic plains. This colossal structure marks the spot where Buddha donated his begging bowl before his final journey to Kushinagar.', bestTime: 'October to March', rating: 4.5, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #eb3349, #f45c43)' },
    ]
  },

  // ── 5. Chhattisgarh ────────────────────────────────────────
  {
    id: 'chhattisgarh',
    name: 'Chhattisgarh',
    tagline: 'The Rice Bowl of India',
    description: 'An undiscovered treasure of cascading waterfalls, ancient tribal cultures, mysterious caves, and dense forests teeming with wildlife.',
    emoji: '💧',
    gradient: 'linear-gradient(135deg, #11998e, #38ef7d)',
    capital: 'Raipur',
    bestTime: 'October to March',
    language: 'Hindi, Chhattisgarhi',
    places: [
      { id: 'chitrakote-falls', name: 'Chitrakote Falls', district: 'Bastar', type: 'waterfall', description: 'Dubbed the Niagara Falls of India, this horseshoe-shaped waterfall on the Indravati River plunges nearly 100 feet wide during monsoon. The thundering cascade creates a perpetual rainbow mist in the surrounding tropical forests.', bestTime: 'July to March', rating: 4.7, isHiddenGem: false, emoji: '💧', gradient: 'linear-gradient(135deg, #11998e, #38ef7d)' },
      { id: 'bastar', name: 'Bastar', district: 'Bastar', type: 'cultural', description: 'A living museum of tribal India where Gond and Maria communities preserve centuries-old art, dance, and rituals. The colorful Dussehra celebrations here, lasting 75 days, are among India\'s longest and most vibrant festivals.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #6a3093, #a044ff)' },
      { id: 'sirpur', name: 'Sirpur', district: 'Mahasamund', type: 'historical', description: 'This 5th-century archaeological marvel reveals the harmonious coexistence of Hindu, Buddhist, and Jain cultures through stunning temple ruins. The Laxman Temple with its ornate brick carvings is considered a masterpiece of ancient Indian architecture.', bestTime: 'October to March', rating: 4.4, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'kutumsar-caves', name: 'Kutumsar Caves', district: 'Bastar', type: 'nature', description: 'Descend into the inky darkness of these limestone caves where blind fish swim in underground streams and ancient stalactites glow under torchlight. The cave system extends deep underground with chambers yet to be fully explored.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #2c3e50, #3498db)' },
      { id: 'mainpat', name: 'Mainpat', district: 'Surguja', type: 'mountain', description: 'Known as the Shimla of Chhattisgarh, this plateau hill station is home to a Tibetan refugee settlement with colorful monasteries. Rolling meadows, waterfalls, and prayer flags fluttering in the wind create a surreal Himalayan atmosphere in central India.', bestTime: 'October to March', rating: 4.4, isHiddenGem: true, emoji: '🏔️', gradient: 'linear-gradient(135deg, #36d1dc, #5b86e5)' },
      { id: 'kawardha-palace', name: 'Kawardha Palace', district: 'Kabirdham', type: 'palace', description: 'A stunning Italian marble heritage palace surrounded by dense forests and tribal villages, now a heritage hotel. The royal family offers immersive cultural experiences including tribal village visits and jungle safaris.', bestTime: 'October to March', rating: 4.3, isHiddenGem: true, emoji: '👑', gradient: 'linear-gradient(135deg, #E8A87C, #D4956A)' },
    ]
  },

  // ── 6. Goa ────────────────────────────────────────────────
  {
    id: 'goa',
    name: 'Goa',
    tagline: 'Pearl of the Orient',
    description: 'India\'s smallest state packs sun-kissed beaches, Portuguese colonial charm, vibrant nightlife, and centuries-old churches into one unforgettable coastal paradise.',
    emoji: '🏖️',
    gradient: 'linear-gradient(135deg, #00b4db, #0083b0)',
    capital: 'Panaji',
    bestTime: 'November to February',
    language: 'Konkani, English',
    places: [
      { id: 'basilica-bom-jesus', name: 'Basilica of Bom Jesus', district: 'North Goa', type: 'historical', description: 'This UNESCO World Heritage baroque basilica holds the mortal remains of St. Francis Xavier in a silver casket. Built in 1605, its laterite walls have aged to a magnificent golden hue that glows at sunset.', bestTime: 'November to February', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'fort-aguada', name: 'Fort Aguada', district: 'North Goa', type: 'fort', description: 'This 17th-century Portuguese fort stands guard where the Mandovi River meets the Arabian Sea, with a four-story lighthouse offering panoramic ocean views. The crescent-shaped fortification and underground water storage chambers showcase Portuguese military engineering.', bestTime: 'November to February', rating: 4.6, isHiddenGem: false, emoji: '🏰', gradient: 'linear-gradient(135deg, #3a6186, #89253e)' },
      { id: 'calangute-beach', name: 'Calangute Beach', district: 'North Goa', type: 'beach', description: 'Known as the Queen of Beaches, this vibrant stretch of golden sand buzzes with water sports, beach shacks, and lively nightlife. The iconic sunset view from this beach is a quintessential Goa experience.', bestTime: 'November to February', rating: 4.4, isHiddenGem: false, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00b4db, #0083b0)' },
      { id: 'fontainhas', name: 'Fontainhas', district: 'North Goa', type: 'cultural', description: 'Goa\'s enchanting Latin Quarter features narrow cobblestone lanes lined with pastel-painted Portuguese houses, azulejo-tiled facades, and charming art galleries. This living heritage neighborhood feels like stepping into a Mediterranean village.', bestTime: 'November to February', rating: 4.7, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #ee9ca7, #ffdde1)' },
      { id: 'divar-island', name: 'Divar Island', district: 'North Goa', type: 'nature', description: 'A tranquil river island accessible only by ferry, where time seems to stand still amid old Portuguese mansions, paddy fields, and hilltop churches. The annual Bonderam flag festival is a colorful explosion of Goan culture.', bestTime: 'October to March', rating: 4.5, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'tambdi-surla', name: 'Tambdi Surla Temple', district: 'South Goa', type: 'temple', description: 'Goa\'s oldest temple, a 12th-century Kadamba-era jewel hidden deep in the Bhagwan Mahaveer Sanctuary. This basalt masterpiece survived Portuguese-era temple destruction and stands serenely beside a jungle stream.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🛕', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
    ]
  },

  // ── 7. Gujarat ────────────────────────────────────────────
  {
    id: 'gujarat',
    name: 'Gujarat',
    tagline: 'The Land of Legends',
    description: 'From the white salt desert of Kutch to the last sanctuary of Asiatic lions, Gujarat blends Gandhian heritage with vibrant textiles and architectural marvels.',
    emoji: '🦁',
    gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)',
    capital: 'Gandhinagar',
    bestTime: 'October to March',
    language: 'Gujarati, Hindi',
    places: [
      { id: 'statue-of-unity', name: 'Statue of Unity', district: 'Narmada', type: 'historical', description: 'The world\'s tallest statue at 597 feet towers over the Narmada River, honoring Sardar Vallabhbhai Patel. The observation deck at 500 feet offers breathtaking views of the Satpura and Vindhya mountain ranges.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #e44d26, #f16529)' },
      { id: 'rann-of-kutch', name: 'Rann of Kutch', district: 'Kutch', type: 'nature', description: 'The world\'s largest salt desert transforms into a surreal white moonscape stretching to the horizon under full moonlit nights. The annual Rann Utsav festival brings this vast emptiness alive with folk music, dance, and handcraft bazaars.', bestTime: 'November to February', rating: 4.8, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'gir-np', name: 'Gir National Park', district: 'Junagadh', type: 'wildlife', description: 'The last refuge of the majestic Asiatic lion, where over 600 big cats roam through dry deciduous forests and riverine habitats. Morning safaris offer thrilling encounters with leopards, crocodiles, and over 300 bird species.', bestTime: 'December to March', rating: 4.8, isHiddenGem: false, emoji: '🐅', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
      { id: 'somnath-temple', name: 'Somnath Temple', district: 'Gir Somnath', type: 'temple', description: 'One of the twelve sacred Jyotirlingas, this seaside temple has been destroyed and rebuilt multiple times across millennia, symbolizing India\'s resilience. The evening light-and-sound show narrating its 2,000-year saga is deeply moving.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'dholavira', name: 'Dholavira', district: 'Kutch', type: 'historical', description: 'This UNESCO World Heritage site preserves a remarkably sophisticated 5,000-year-old Harappan city with advanced water management systems. The archaeological ruins reveal one of the most complete urban plans of the ancient Indus Valley Civilization.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'rani-ki-vav', name: 'Rani ki Vav', district: 'Patan', type: 'historical', description: 'This UNESCO-listed 11th-century stepwell is an inverted temple plunging seven stories underground, adorned with over 800 exquisite sculptures. Built by Queen Udayamati, it\'s featured on India\'s 100-rupee note for its unparalleled artistry.', bestTime: 'October to March', rating: 4.8, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #8e44ad, #9b59b6)' },
    ]
  },

  // ── 8. Haryana ────────────────────────────────────────────
  {
    id: 'haryana',
    name: 'Haryana',
    tagline: 'Land of the Mahabharata',
    description: 'Where the epic battle of Kurukshetra was fought, this agrarian heartland harbors sacred battlefields, ancient bird sanctuaries, and the last remaining hills before the plains.',
    emoji: '⚔️',
    gradient: 'linear-gradient(135deg, #bdc3c7, #2c3e50)',
    capital: 'Chandigarh',
    bestTime: 'October to March',
    language: 'Hindi, Haryanvi',
    places: [
      { id: 'kurukshetra', name: 'Kurukshetra', district: 'Kurukshetra', type: 'historical', description: 'The legendary battlefield of the Mahabharata where Lord Krishna delivered the Bhagavad Gita to Arjuna. The Brahma Sarovar tank and Panorama & Science Centre bring the epic to life through immersive exhibits.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'sultanpur-bird', name: 'Sultanpur Bird Sanctuary', district: 'Gurugram', type: 'wildlife', description: 'A birdwatcher\'s paradise just outside Delhi where over 250 migratory species including flamingos and Siberian cranes flock to its marshlands. The watchtowers and nature trails offer stunning views of avian life against the Aravalli backdrop.', bestTime: 'November to February', rating: 4.3, isHiddenGem: false, emoji: '🐅', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'pinjore-gardens', name: 'Pinjore Gardens', district: 'Panchkula', type: 'nature', description: 'These 17th-century Mughal terraced gardens cascade down seven levels with fountains, pavilions, and manicured lawns at the Shivalik foothills. The annual Mango Mela festival transforms these historic grounds into a fragrant celebration.', bestTime: 'October to March', rating: 4.4, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #11998e, #38ef7d)' },
      { id: 'surajkund', name: 'Surajkund', district: 'Faridabad', type: 'cultural', description: 'An ancient 10th-century sun tank built by King Surajpal, now famous for hosting South Asia\'s largest crafts fair. The annual Surajkund Mela attracts artisans from across the subcontinent in a vibrant celebration of folk art and culture.', bestTime: 'February', rating: 4.3, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'morni-hills', name: 'Morni Hills', district: 'Panchkula', type: 'mountain', description: 'Haryana\'s only hill station features twin lakes, rugged trails, and panoramic Shivalik views at 1,220 meters. The adventure camp and trekking routes through pine forests make it a peaceful weekend escape from the plains.', bestTime: 'March to June, September to November', rating: 4.4, isHiddenGem: true, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'tikkar-taal', name: 'Tikkar Taal', district: 'Panchkula', type: 'lake', description: 'A pristine twin-lake nestled in the Morni Hills, surrounded by dense forests and adventure activities like boating, rock climbing, and zip-lining. The mirror-still waters reflecting the surrounding Shivalik hills create a postcard-perfect setting.', bestTime: 'October to March', rating: 4.3, isHiddenGem: true, emoji: '🏞️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
    ]
  },

  // ── 9. Himachal Pradesh ────────────────────────────────────
  {
    id: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    tagline: 'Dev Bhoomi — Land of Gods',
    description: 'Snow-capped peaks, apple orchards, ancient temples, and the Dalai Lama\'s home-in-exile make this Himalayan state a spiritual and adventure paradise.',
    emoji: '🏔️',
    gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)',
    capital: 'Shimla',
    bestTime: 'March to June, September to November',
    language: 'Hindi, Pahari',
    places: [
      { id: 'manali', name: 'Manali', district: 'Kullu', type: 'mountain', description: 'Framed by towering Himalayan peaks and the rushing Beas River, Manali is a gateway to Rohtang Pass and Solang Valley adventures. From paragliding to ancient Hadimba Temple amid cedar forests, this hill station captivates every traveler.', bestTime: 'March to June, October to December', rating: 4.7, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'shimla', name: 'Shimla', district: 'Shimla', type: 'mountain', description: 'The former summer capital of British India charms with its colonial architecture along the Ridge and Mall Road. The iconic toy train journey from Kalka to Shimla, a UNESCO site, winds through 102 tunnels and 800+ bridges.', bestTime: 'March to June', rating: 4.6, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #36d1dc, #5b86e5)' },
      { id: 'mcleodganj', name: 'McLeodganj', district: 'Kangra', type: 'cultural', description: 'The spiritual home of the Dalai Lama and Tibetan government-in-exile, where Buddhist monasteries dot the hillsides above Dharamshala. Vibrant Tibetan markets, momos, and the Triund trek make this a cultural and adventure hub.', bestTime: 'March to June, September to November', rating: 4.7, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'tirthan-valley', name: 'Tirthan Valley', district: 'Kullu', type: 'nature', description: 'The gateway to the Great Himalayan National Park, this pristine valley offers crystal-clear trout streams, waterfall hikes, and zero crowd. Rustic homestays amid apple orchards provide an authentic Himalayan village experience untouched by mass tourism.', bestTime: 'March to June, September to November', rating: 4.8, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'chitkul', name: 'Chitkul', district: 'Kinnaur', type: 'nature', description: 'The last inhabited village near the Indo-Tibet border sits at 11,319 feet where the road literally ends at a military checkpost. Snow-dusted peaks, potato fields, and the ancient Mathi temple create a scene of absolute Himalayan solitude.', bestTime: 'April to June, September to November', rating: 4.8, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #4ecdc4, #44b09e)' },
      { id: 'barot', name: 'Barot', district: 'Mandi', type: 'nature', description: 'A hidden valley where the Uhl River flows through dense deodar forests, popular for trout fishing and camping. This offbeat retreat with its old British-era hydro project remains blissfully free from tourist crowds.', bestTime: 'March to June', rating: 4.5, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
    ]
  },

  // ── 10. Jharkhand ─────────────────────────────────────────
  {
    id: 'jharkhand',
    name: 'Jharkhand',
    tagline: 'The Land of Forests',
    description: 'Dense forests, thundering waterfalls, ancient tribal traditions, and sacred temples characterize this mineral-rich state carved from the Chotanagpur Plateau.',
    emoji: '🌲',
    gradient: 'linear-gradient(135deg, #134e5e, #71b280)',
    capital: 'Ranchi',
    bestTime: 'October to March',
    language: 'Hindi, Santali',
    places: [
      { id: 'hundru-falls', name: 'Hundru Falls', district: 'Ranchi', type: 'waterfall', description: 'The Subarnarekha River plunges 322 feet over rocky cliffs creating one of Jharkhand\'s most spectacular waterfalls. The monsoon season transforms this cascade into a thundering wall of white water surrounded by lush forests.', bestTime: 'July to December', rating: 4.5, isHiddenGem: false, emoji: '💧', gradient: 'linear-gradient(135deg, #11998e, #38ef7d)' },
      { id: 'netarhat', name: 'Netarhat', district: 'Latehar', type: 'mountain', description: 'Known as the Queen of Chotanagpur, this hill station at 3,700 feet is famous for its breathtaking sunrise and sunset views over the plateau. Dense sal and pine forests, cool climate, and colonial-era lodges make it a serene retreat.', bestTime: 'October to March', rating: 4.6, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'betla-np', name: 'Betla National Park', district: 'Latehar', type: 'wildlife', description: 'One of India\'s first tiger reserves, this park covers the Chotanagpur Plateau with elephants, leopards, and over 150 bird species. Ancient Mughal-era forts and watchtowers within the park add a layer of historical intrigue to wildlife safaris.', bestTime: 'November to March', rating: 4.4, isHiddenGem: false, emoji: '🐅', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
      { id: 'deoghar', name: 'Deoghar', district: 'Deoghar', type: 'temple', description: 'Home to the sacred Baidyanath Jyotirlinga, one of Hinduism\'s twelve most sacred Shiva temples. Millions of devotees carry Ganges water over 100 km during the annual Shrawan festival in one of the world\'s largest religious gatherings.', bestTime: 'October to March', rating: 4.6, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'hazaribagh', name: 'Hazaribagh Wildlife Sanctuary', district: 'Hazaribagh', type: 'wildlife', description: 'Named after its thousand gardens, this sanctuary shelters leopards, sambars, and nilgai across rolling hills dotted with sal forests. The Canary Hill viewpoint offers panoramic sunrise views that rival any Himalayan vantage point.', bestTime: 'November to March', rating: 4.3, isHiddenGem: true, emoji: '🐅', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'jamshedpur', name: 'Jamshedpur', district: 'East Singhbhum', type: 'nature', description: 'India\'s first planned industrial city, designed by the Tatas, features the beautiful Jubilee Park and Dimna Lake amid green Dalma Hills. The Tata Steel Zoological Park and nearby Dalma Wildlife Sanctuary offer nature escapes.', bestTime: 'October to March', rating: 4.3, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #2c3e50, #3498db)' },
    ]
  },

  // ── 11. Karnataka ─────────────────────────────────────────
  {
    id: 'karnataka',
    name: 'Karnataka',
    tagline: 'One State, Many Worlds',
    description: 'From the ruins of Hampi to the coffee hills of Coorg, Karnataka offers UNESCO heritage, pristine beaches, lush Western Ghats, and vibrant tech-city culture.',
    emoji: '🏛️',
    gradient: 'linear-gradient(135deg, #eb3349, #f45c43)',
    capital: 'Bengaluru',
    bestTime: 'October to February',
    language: 'Kannada',
    places: [
      { id: 'hampi', name: 'Hampi', district: 'Ballari', type: 'historical', description: 'The haunting ruins of the Vijayanagara Empire spread across a surreal boulder-strewn landscape, earning UNESCO World Heritage status. Stone chariots, towering gopurams, and the iconic Vittala Temple create an open-air museum of medieval grandeur.', bestTime: 'October to February', rating: 4.9, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #eb3349, #f45c43)' },
      { id: 'mysore-palace', name: 'Mysore Palace', district: 'Mysuru', type: 'palace', description: 'India\'s most visited palace dazzles with Indo-Saracenic architecture and is illuminated by nearly 100,000 light bulbs every Sunday and during Dussehra. The royal Durbar Hall\'s ornate ceiling, stained glass, and gold-embossed doors are breathtaking.', bestTime: 'October to February', rating: 4.8, isHiddenGem: false, emoji: '👑', gradient: 'linear-gradient(135deg, #E8A87C, #D4956A)' },
      { id: 'gokarna', name: 'Gokarna', district: 'Uttara Kannada', type: 'beach', description: 'A spiritual beach town where ancient temples meet pristine Om-shaped beach and turquoise waters of the Arabian Sea. Less commercialized than Goa, its cliff-linked beaches — Kudle, Half Moon, Paradise — offer peaceful tropical bliss.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00b4db, #0083b0)' },
      { id: 'coorg', name: 'Coorg', district: 'Kodagu', type: 'nature', description: 'The Scotland of India unfurls emerald coffee plantations, misty waterfalls, and spice gardens across the Western Ghats. Kodava warrior culture, Abbey Falls, and Raja\'s Seat sunset viewpoint make this hill station uniquely enchanting.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'yana-caves', name: 'Yana Caves', district: 'Uttara Kannada', type: 'nature', description: 'Two massive black crystalline limestone rock formations — Bhairaveshwara Shikhara and Mohini Shikhara — rise dramatically from dense Western Ghat forests. The trek through tropical rainforest to reach these 120-meter monoliths is a thrilling adventure.', bestTime: 'October to February', rating: 4.6, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #2c3e50, #4ca1af)' },
      { id: 'chitradurga-fort', name: 'Chitradurga Fort', district: 'Chitradurga', type: 'fort', description: 'Known as the Stone Fortress, this seven-layered citadel winds through massive boulder formations creating a natural defense marvel. The legend of brave Onake Obavva defending the fort single-handedly with a pestle adds heroic lore.', bestTime: 'October to March', rating: 4.5, isHiddenGem: true, emoji: '🏰', gradient: 'linear-gradient(135deg, #3a6186, #89253e)' },
    ]
  },

  // ── 12. Kerala ────────────────────────────────────────────
  {
    id: 'kerala',
    name: 'Kerala',
    tagline: "God's Own Country",
    description: 'A tropical paradise of emerald backwaters, swaying palms, Ayurvedic healing traditions, and the spice-scented Western Ghats draped in tea plantations.',
    emoji: '🌴',
    gradient: 'linear-gradient(135deg, #11998e, #38ef7d)',
    capital: 'Thiruvananthapuram',
    bestTime: 'September to March',
    language: 'Malayalam',
    places: [
      { id: 'munnar', name: 'Munnar', district: 'Idukki', type: 'mountain', description: 'Endless rolling carpets of emerald tea plantations cascade across the Western Ghats at 6,000 feet in this hill station paradise. The misty mornings, Neelakurinji flowers (blooming once in 12 years), and Eravikulam National Park make Munnar magical.', bestTime: 'September to March', rating: 4.8, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #11998e, #38ef7d)' },
      { id: 'alleppey', name: 'Alleppey Backwaters', district: 'Alappuzha', type: 'nature', description: 'Drift through a labyrinth of palm-fringed canals and lagoons on a traditional houseboat as village life unfolds along the banks. The annual Nehru Trophy Snake Boat Race transforms these serene backwaters into a spectacular watery arena.', bestTime: 'September to March', rating: 4.8, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'periyar', name: 'Periyar Wildlife Sanctuary', district: 'Idukki', type: 'wildlife', description: 'Wild elephants and bison graze along the shores of the picturesque Periyar Lake, surrounded by spice-scented hills. The unique bamboo rafting experience through the core tiger habitat offers close encounters with diverse wildlife.', bestTime: 'October to February', rating: 4.6, isHiddenGem: false, emoji: '🐅', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
      { id: 'gavi', name: 'Gavi', district: 'Pathanamthitta', type: 'nature', description: 'An eco-tourism paradise deep in the Periyar Tiger Reserve where mist-covered cardamom hills meet pristine forests. Night safaris and cardamom plantation walks offer intimate encounters with elephants, tigers, and birdlife far from tourist trails.', bestTime: 'September to March', rating: 4.7, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #4ecdc4, #44b09e)' },
      { id: 'munroe-island', name: 'Munroe Island', district: 'Kollam', type: 'nature', description: 'Eight tiny islands at the confluence of Ashtamudi Lake and Kallada River form this idyllic backwater destination, far less touristy than Alleppey. Canoe through narrow canals watching coir-making, toddy tapping, and prawn farming — authentic Kerala village life.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'edakkal-caves', name: 'Edakkal Caves', district: 'Wayanad', type: 'historical', description: 'These ancient caves contain petroglyphs dating back to 6,000 BC — among the earliest known human art in South India. The trek up through Wayanad\'s misty forests to these Stone Age engravings is a journey through millennia.', bestTime: 'September to February', rating: 4.5, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
    ]
  },

  // ── 13. Madhya Pradesh ────────────────────────────────────
  {
    id: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    tagline: 'The Heart of Incredible India',
    description: 'India\'s geographic heartland harbors UNESCO temples, prehistoric cave art, tiger reserves, and medieval citadels in a vast tapestry of central Indian heritage.',
    emoji: '🛕',
    gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)',
    capital: 'Bhopal',
    bestTime: 'October to March',
    language: 'Hindi',
    places: [
      { id: 'khajuraho', name: 'Khajuraho', district: 'Chhatarpur', type: 'temple', description: 'The UNESCO-listed Chandela dynasty temples celebrate the divine through breathtakingly intricate erotic and spiritual sculptures. Only 25 of the original 85 temples survive, each a masterwork of medieval Indian artistry in golden sandstone.', bestTime: 'October to March', rating: 4.8, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'sanchi-stupa', name: 'Sanchi Stupa', district: 'Raisen', type: 'historical', description: 'India\'s oldest stone structure, built by Emperor Ashoka in the 3rd century BC, crowns a peaceful hilltop with its massive hemispherical dome. The four ornate gateways (toranas) depict scenes from Buddha\'s life in exquisite stone relief.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #e44d26, #f16529)' },
      { id: 'bandhavgarh-np', name: 'Bandhavgarh National Park', district: 'Umaria', type: 'wildlife', description: 'Boasting India\'s highest density of Bengal tigers, this park offers some of the best tiger-sighting odds in the country. Ancient fort ruins within the park, Vishnu\'s reclining statue, and varied terrain make each safari a multi-layered adventure.', bestTime: 'October to June', rating: 4.7, isHiddenGem: false, emoji: '🐅', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
      { id: 'orchha', name: 'Orchha', district: 'Niwari', type: 'historical', description: 'A medieval Bundela kingdom frozen in time, where ornate cenotaphs line the Betwa riverbank and palace frescoes depict royal life in vivid color. The Chaturbhuj and Raja Mahal temples blend Mughal and Rajput architecture in a rarely-visited gem.', bestTime: 'October to March', rating: 4.6, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #8e44ad, #9b59b6)' },
      { id: 'bhimbetka', name: 'Bhimbetka', district: 'Raisen', type: 'historical', description: 'These UNESCO World Heritage rock shelters contain prehistoric cave paintings spanning 30,000 years, making them some of the oldest art in Asia. The vivid ochre depictions of hunting scenes and communal dances are astonishingly well-preserved.', bestTime: 'October to March', rating: 4.7, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'pachmarhi', name: 'Pachmarhi', district: 'Narmadapuram', type: 'mountain', description: 'Known as the Queen of Satpura, this only hill station of Madhya Pradesh offers waterfalls, cave temples, and breathtaking canyon viewpoints. The Bee Falls cascade and Pandava Caves nestled in dense forest create a perfect mountain escape.', bestTime: 'October to June', rating: 4.5, isHiddenGem: true, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
    ]
  },

  // ── 14. Maharashtra ───────────────────────────────────────
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    tagline: 'The Gateway State',
    description: 'From Mumbai\'s cosmopolitan energy to the ancient Ajanta caves, Maharashtra blends Maratha warrior heritage with Bollywood glamour and Western Ghat wilderness.',
    emoji: '🚪',
    gradient: 'linear-gradient(135deg, #e44d26, #f16529)',
    capital: 'Mumbai',
    bestTime: 'October to March',
    language: 'Marathi',
    places: [
      { id: 'gateway-of-india', name: 'Gateway of India', district: 'Mumbai', type: 'historical', description: 'Mumbai\'s iconic Indo-Saracenic arch overlooking the Arabian Sea was built to welcome King George V in 1911. The monument\'s yellow basalt and concrete facade, flanked by the Taj Mahal Palace Hotel, defines Mumbai\'s waterfront identity.', bestTime: 'October to February', rating: 4.6, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #e44d26, #f16529)' },
      { id: 'ajanta-ellora', name: 'Ajanta & Ellora Caves', district: 'Aurangabad', type: 'historical', description: 'Two UNESCO World Heritage cave complexes showcase 2,000 years of Buddhist, Hindu, and Jain rock-cut art. Ajanta\'s 30 caves contain India\'s finest ancient murals, while Ellora\'s Kailasa Temple is the world\'s largest monolithic excavation.', bestTime: 'October to March', rating: 4.9, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'mahabaleshwar', name: 'Mahabaleshwar', district: 'Satara', type: 'mountain', description: 'The queen of Western Ghat hill stations offers panoramic valley viewpoints, ancient temples, and cascading waterfalls amid strawberry farms. Arthur\'s Seat, Elephant\'s Head Point, and Lingamala Falls provide breathtaking vistas during monsoon and winter.', bestTime: 'October to May', rating: 4.5, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'lonavala', name: 'Lonavala', district: 'Pune', type: 'mountain', description: 'A popular Western Ghat getaway where monsoon transforms the landscape into a cascading wonderland of waterfalls and mist. The ancient Karla and Bhaja Buddhist caves, Rajmachi Fort trek, and Tiger\'s Leap viewpoint are must-visits.', bestTime: 'June to December', rating: 4.4, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #36d1dc, #5b86e5)' },
      { id: 'kaas-plateau', name: 'Kaas Plateau', district: 'Satara', type: 'nature', description: 'Maharashtra\'s Valley of Flowers bursts into a carpet of wildflowers every monsoon, earning UNESCO World Heritage status. Over 850 species of flowering plants create a psychedelic rainbow across the laterite plateau from August to October.', bestTime: 'August to October', rating: 4.7, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #a8e063, #56ab2f)' },
      { id: 'tarkarli', name: 'Tarkarli', district: 'Sindhudurg', type: 'beach', description: 'The Konkan coast\'s best-kept secret features crystal-clear waters perfect for scuba diving and snorkeling at the Sindhudurg Fort coral reef. White sandy beaches, Tsunami Island, and traditional Malvani seafood make this a paradise for beach connoisseurs.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00b4db, #0083b0)' },
    ]
  },

  // ── 15. Manipur ───────────────────────────────────────────
  {
    id: 'manipur',
    name: 'Manipur',
    tagline: 'The Jewelled Land',
    description: 'A mesmerizing northeastern jewel of floating islands, verdant valleys, rich tribal heritage, and the birthplace of modern polo.',
    emoji: '💎',
    gradient: 'linear-gradient(135deg, #6a3093, #a044ff)',
    capital: 'Imphal',
    bestTime: 'October to March',
    language: 'Manipuri',
    places: [
      { id: 'loktak-lake', name: 'Loktak Lake', district: 'Bishnupur', type: 'lake', description: 'The world\'s only floating lake features unique phumdis (floating biomass islands) where fishermen build huts on the water. The Keibul Lamjao National Park within the lake is Earth\'s only floating wildlife sanctuary, home to the endangered sangai deer.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏞️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'kangla-fort', name: 'Kangla Fort', district: 'Imphal East', type: 'fort', description: 'The ancient seat of Manipur\'s kings for nearly 2,000 years, this sacred citadel holds royal temples, a ceremonial moat, and towering Kangla Sha dragon pillars. Recently opened to the public, it offers a profound journey into Meitei history and culture.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🏰', gradient: 'linear-gradient(135deg, #3a6186, #89253e)' },
      { id: 'ina-memorial', name: 'INA Memorial', district: 'Moirang', type: 'historical', description: 'This poignant memorial marks where the Indian National Army first hoisted the Indian flag on Indian soil in 1944. The museum chronicles Netaji Subhas Chandra Bose\'s heroic campaign against British rule during World War II.', bestTime: 'October to March', rating: 4.4, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'dzukou-valley-manipur', name: 'Dzukou Valley', district: 'Senapati', type: 'nature', description: 'The Valley of Flowers of Northeast India bursts with wild lilies, rhododendrons, and aconitums during summer. This high-altitude valley at 8,000 feet, accessible via a challenging trek, rewards with surreal carpets of color amid rolling green hills.', bestTime: 'June to September', rating: 4.8, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #a8e063, #56ab2f)' },
      { id: 'ukhrul', name: 'Ukhrul', district: 'Ukhrul', type: 'nature', description: 'The homeland of the Tangkhul Naga tribe sits amid pine-forested hills where the rare Shirui Lily — found nowhere else on Earth — blooms in May. Rolling meadows, cherry blossoms, and traditional Naga festivals make this a cultural paradise.', bestTime: 'March to May', rating: 4.5, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'andro-village', name: 'Andro Village', district: 'Imphal East', type: 'cultural', description: 'One of Manipur\'s oldest villages preserves ancient pottery traditions and the sacred Panam Ningthou ancestral shrine. The artisans here still craft pottery using paddle-and-anvil techniques unchanged for centuries.', bestTime: 'October to March', rating: 4.3, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
    ]
  },

  // ── 16. Meghalaya ─────────────────────────────────────────
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    tagline: 'Abode of Clouds',
    description: 'Where clouds descend to Earth and living root bridges span crystal rivers — India\'s wettest state is a fairytale of waterfalls, caves, and matrilineal tribal cultures.',
    emoji: '☁️',
    gradient: 'linear-gradient(135deg, #4ac29a, #bdfff3)',
    capital: 'Shillong',
    bestTime: 'September to May',
    language: 'Khasi, Garo, English',
    places: [
      { id: 'nohkalikai-falls', name: 'Nohkalikai Falls', district: 'East Khasi Hills', type: 'waterfall', description: 'India\'s tallest plunge waterfall drops 1,115 feet into a turquoise pool amid lush green cliffs. Named after a tragic local legend, the falls are most spectacular during monsoon when the volume of water is truly awe-inspiring.', bestTime: 'September to November', rating: 4.8, isHiddenGem: false, emoji: '💧', gradient: 'linear-gradient(135deg, #11998e, #38ef7d)' },
      { id: 'dawki', name: 'Dawki', district: 'West Jaintia Hills', type: 'nature', description: 'The crystal-clear Umngot River is so transparent that boats appear to float in mid-air over the riverbed. This Indo-Bangladesh border town hosts the vibrant Weiawkneng boat race and offers stunning kayaking experiences.', bestTime: 'October to May', rating: 4.8, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'living-root-bridges', name: 'Living Root Bridges', district: 'East Khasi Hills', type: 'nature', description: 'These extraordinary bio-engineering marvels are formed by training Ficus elastica roots across rivers over decades to create living, breathing bridges. The double-decker root bridge at Nongriat village, 150 years old and still growing stronger, is a UNESCO World Heritage site.', bestTime: 'October to May', rating: 4.9, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'mawlynnong', name: 'Mawlynnong', district: 'East Khasi Hills', type: 'nature', description: 'Crowned Asia\'s cleanest village, this spotless Khasi community features living root bridges, bamboo skywalk platforms, and immaculate flower-lined pathways. The community\'s commitment to cleanliness and sustainability is a model for the world.', bestTime: 'October to May', rating: 4.7, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #4ac29a, #bdfff3)' },
      { id: 'kongthong', name: 'Kongthong', district: 'East Khasi Hills', type: 'cultural', description: 'The Whistling Village where every child is given a unique melody by their mother — used instead of names to call them through the misty hills. This extraordinary living tradition makes Kongthong one of India\'s most culturally unique destinations.', bestTime: 'October to May', rating: 4.7, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #6a3093, #a044ff)' },
      { id: 'mawphlang', name: 'Mawphlang Sacred Forest', district: 'East Khasi Hills', type: 'nature', description: 'An ancient sacred grove preserved for centuries by Khasi tribal law, where nothing — not even a leaf — may be removed. Towering trees draped in moss and rare orchids create a mystical atmosphere in this biodiversity hotspot.', bestTime: 'October to May', rating: 4.6, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
    ]
  },

  // ── 17. Mizoram ───────────────────────────────────────────
  {
    id: 'mizoram',
    name: 'Mizoram',
    tagline: 'Land of the Highlanders',
    description: 'Rolling blue-green hills, bamboo-thatched villages, and one of India\'s most literate and peaceful states where Mizo culture thrives in misty highlands.',
    emoji: '⛰️',
    gradient: 'linear-gradient(135deg, #36d1dc, #5b86e5)',
    capital: 'Aizawl',
    bestTime: 'October to March',
    language: 'Mizo, English',
    places: [
      { id: 'aizawl', name: 'Aizawl', district: 'Aizawl', type: 'cultural', description: 'Mizoram\'s capital city clings dramatically to steep ridges, with colorful houses cascading down hillsides. The bustling Bara Bazaar, Solomon\'s Temple, and panoramic Durtlang viewpoint showcase vibrant Mizo culture amid stunning topography.', bestTime: 'October to March', rating: 4.4, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #36d1dc, #5b86e5)' },
      { id: 'phawngpui', name: 'Phawngpui Peak', district: 'Lawngtlai', type: 'mountain', description: 'The Blue Mountain, Mizoram\'s highest peak at 7,100 feet, earns its name from the perpetual blue haze surrounding its orchid-covered slopes. The national park here shelters rare birds and the panoramic views extend to Myanmar and Bangladesh.', bestTime: 'October to March', rating: 4.6, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'reiek-village', name: 'Reiek Village', district: 'Mamit', type: 'cultural', description: 'A traditional Mizo heritage village perched on a hilltop where a recreated ancient village showcases traditional Mizo houses, granaries, and chief\'s court. The annual Anthurium Festival here celebrates Mizoram\'s floral heritage with traditional games.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'tam-dil', name: 'Tam Dil', district: 'Saitual', type: 'lake', description: 'This serene natural lake surrounded by emerald forests is steeped in Mizo folklore about a giant mustard plant that once grew here. Boating on the crystal-clear water with forested hills reflected in the surface offers perfect tranquility.', bestTime: 'October to March', rating: 4.4, isHiddenGem: true, emoji: '🏞️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'vantawng-falls', name: 'Vantawng Falls', district: 'Serchhip', type: 'waterfall', description: 'Mizoram\'s highest waterfall cascades 750 feet through dense bamboo forests in a twin-tiered spectacle of nature\'s power. Named after a legendary swimmer, the falls are surrounded by untouched wilderness accessible via a scenic forest trail.', bestTime: 'June to October', rating: 4.5, isHiddenGem: true, emoji: '💧', gradient: 'linear-gradient(135deg, #11998e, #38ef7d)' },
      { id: 'champhai', name: 'Champhai', district: 'Champhai', type: 'nature', description: 'Known as the Fruit Bowl of Mizoram, this Indo-Myanmar border town offers stunning rice terraces and panoramic views of the Mizo hills. The Rih Dil Lake across the Myanmar border and ancient Mura Puk caves add mystical allure to this frontier town.', bestTime: 'October to March', rating: 4.4, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
    ]
  },

  // ── 18. Nagaland ──────────────────────────────────────────
  {
    id: 'nagaland',
    name: 'Nagaland',
    tagline: 'Land of Festivals',
    description: 'A warrior culture of proud Naga tribes celebrating ancient festivals, set amid misty mountains, terraced rice fields, and vibrant community life.',
    emoji: '🎉',
    gradient: 'linear-gradient(135deg, #fc5c7d, #6a82fb)',
    capital: 'Kohima',
    bestTime: 'October to May',
    language: 'English, Nagamese',
    places: [
      { id: 'hornbill-festival', name: 'Hornbill Festival', district: 'Kohima', type: 'cultural', description: 'The Festival of Festivals held every December brings all 17 Naga tribes together in a spectacular celebration of warrior dances, folk music, and traditional sports. Heritage Village at Kisama comes alive with indigenous cuisine, handloom displays, and archery competitions.', bestTime: 'December', rating: 4.8, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #fc5c7d, #6a82fb)' },
      { id: 'kohima-war-cemetery', name: 'Kohima War Cemetery', district: 'Kohima', type: 'historical', description: 'This beautifully maintained cemetery honors over 1,400 Allied soldiers who fell in the Battle of Kohima, the turning point of WWII in Asia. The epitaph "When you go home, tell them of us and say, for your tomorrow we gave our today" is profoundly moving.', bestTime: 'October to May', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #2c3e50, #3498db)' },
      { id: 'dzukou-valley-nagaland', name: 'Dzukou Valley', district: 'Kohima', type: 'nature', description: 'Shared between Nagaland and Manipur, this ethereal valley at 8,000 feet blooms with rare Dzukou Lily found nowhere else on Earth. The challenging trek through bamboo forests rewards with a surreal landscape of rolling green hills and seasonal wildflower carpets.', bestTime: 'June to September', rating: 4.8, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #a8e063, #56ab2f)' },
      { id: 'longwa-village', name: 'Longwa Village', district: 'Mon', type: 'cultural', description: 'A surreal village straddling the India-Myanmar border where the chief\'s house literally sits in two countries. The last generation of Konyak headhunters, with their tattooed faces and skull trophies, share extraordinary stories of their warrior past.', bestTime: 'October to March', rating: 4.7, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'khonoma', name: 'Khonoma Village', district: 'Kohima', type: 'cultural', description: 'Asia\'s first green village, this Angami Naga settlement banned hunting in 1998 and now thrives as a model of conservation. Terraced rice fields, the historic battlefield against the British, and traditional Naga architecture make it culturally rich.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'mon', name: 'Mon', district: 'Mon', type: 'cultural', description: 'The land of the Konyak Nagas, once feared headhunters whose tattooed elderly warriors still bear the marks of their fierce past. This remote frontier district bordering Myanmar offers authentic encounters with one of Asia\'s most fascinating tribal cultures.', bestTime: 'October to March', rating: 4.5, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #6a3093, #a044ff)' },
    ]
  },

  // ── 19. Odisha ────────────────────────────────────────────
  {
    id: 'odisha',
    name: 'Odisha',
    tagline: 'The Soul of India',
    description: 'Ancient temple spires, pristine golden beaches, vast lagoons teeming with flamingos, and the world-famous Jagannath Rath Yatra define this Eastern jewel.',
    emoji: '🛕',
    gradient: 'linear-gradient(135deg, #f7971e, #ffd200)',
    capital: 'Bhubaneswar',
    bestTime: 'October to March',
    language: 'Odia',
    places: [
      { id: 'jagannath-temple', name: 'Jagannath Temple', district: 'Puri', type: 'temple', description: 'One of the four sacred Char Dhams, this 12th-century temple hosts the legendary Rath Yatra where millions pull enormous chariots through Puri\'s streets. The temple\'s flag always flutters opposite to the wind direction, and the shadow of the dome never falls on the ground.', bestTime: 'October to March', rating: 4.9, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #f7971e, #ffd200)' },
      { id: 'konark-sun-temple', name: 'Konark Sun Temple', district: 'Puri', type: 'historical', description: 'This UNESCO World Heritage masterpiece is designed as a colossal chariot with 24 intricately carved wheels and seven galloping horses for the Sun God. The erotic sculptures, astronomical precision, and architectural audacity of this 13th-century marvel are unparalleled.', bestTime: 'October to March', rating: 4.8, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #e44d26, #f16529)' },
      { id: 'chilika-lake', name: 'Chilika Lake', district: 'Khurda', type: 'lake', description: 'Asia\'s largest brackish water lagoon hosts over a million migratory birds including rare Irrawaddy dolphins. The Kalijai Temple island, Nalabana Bird Sanctuary, and spectacular sunrises over the lagoon create magical experiences.', bestTime: 'November to February', rating: 4.6, isHiddenGem: false, emoji: '🏞️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'lingaraj-temple', name: 'Lingaraj Temple', district: 'Khurda', type: 'temple', description: 'Bhubaneswar\'s grandest temple rises 180 feet with its magnificent deul tower, representing the pinnacle of Kalinga architecture. Over 150 subsidiary shrines cluster around the main temple in a sacred complex dating to the 11th century.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'chandipur-beach', name: 'Chandipur Beach', district: 'Balasore', type: 'beach', description: 'The vanishing sea beach where the ocean retreats up to 5 km during low tide, allowing visitors to walk on the exposed seabed. This surreal natural phenomenon creates an ever-changing landscape between tidal cycles.', bestTime: 'October to March', rating: 4.5, isHiddenGem: true, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00b4db, #0083b0)' },
      { id: 'daringbadi', name: 'Daringbadi', district: 'Kandhamal', type: 'mountain', description: 'Known as the Kashmir of Odisha, this hill station experiences occasional snowfall and offers pine forests, coffee plantations, and tribal villages. The Doluri River valley, pepper gardens, and Kutia Kondh tribal culture make it a unique highland retreat.', bestTime: 'October to March', rating: 4.4, isHiddenGem: true, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
    ]
  },

  // ── 20. Punjab ────────────────────────────────────────────
  {
    id: 'punjab',
    name: 'Punjab',
    tagline: 'Land of Five Rivers',
    description: 'The granary of India pulses with golden wheat fields, spirited Bhangra rhythms, warm hospitality, and the spiritual glow of the Golden Temple.',
    emoji: '🙏',
    gradient: 'linear-gradient(135deg, #f7971e, #ffd200)',
    capital: 'Chandigarh',
    bestTime: 'October to March',
    language: 'Punjabi',
    places: [
      { id: 'golden-temple', name: 'Golden Temple', district: 'Amritsar', type: 'temple', description: 'The holiest shrine of Sikhism radiates with its gold-plated sanctum reflected in the sacred Amrit Sarovar pool. The free communal kitchen (langar) feeds over 100,000 people daily regardless of religion, caste, or creed — humanity at its finest.', bestTime: 'October to March', rating: 4.9, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #f7971e, #ffd200)' },
      { id: 'jallianwala-bagh', name: 'Jallianwala Bagh', district: 'Amritsar', type: 'historical', description: 'This memorial garden marks the site of the 1919 massacre where British troops fired on unarmed civilians. The bullet-pocked walls, Martyrs\' Well, and eternal flame serve as a powerful reminder of India\'s struggle for independence.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'wagah-border', name: 'Wagah Border', district: 'Amritsar', type: 'cultural', description: 'The India-Pakistan border crossing hosts a nightly flag-lowering ceremony that\'s equal parts military precision and theatrical patriotism. Thousands of cheering spectators create an electric atmosphere as soldiers perform high-kicking marches.', bestTime: 'Year-round', rating: 4.6, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #eb3349, #f45c43)' },
      { id: 'anandpur-sahib', name: 'Anandpur Sahib', district: 'Rupnagar', type: 'temple', description: 'The birthplace of the Khalsa, where the tenth Sikh Guru formed the warrior brotherhood in 1699. The Virasat-e-Khalsa museum, with its stunning modern architecture, chronicles 500 years of Sikh history in an immersive experience.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #8e44ad, #9b59b6)' },
      { id: 'kapurthala', name: 'Kapurthala', district: 'Kapurthala', type: 'historical', description: 'Known as the Paris of Punjab, this princely state city features the stunning Jagatjit Palace modeled after Versailles and Moorish Mosque inspired by Marrakech. The blend of French and Indo-Saracenic architecture in small-town Punjab is delightfully surreal.', bestTime: 'October to March', rating: 4.4, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #ee9ca7, #ffdde1)' },
      { id: 'harike-wetland', name: 'Harike Wetland', district: 'Ferozepur', type: 'nature', description: 'India\'s largest wetland at the confluence of the Beas and Sutlej rivers hosts thousands of migratory birds including endangered species. This Ramsar site is a hidden paradise for birdwatchers with flamingos, cranes, and pelicans visiting each winter.', bestTime: 'November to February', rating: 4.3, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
    ]
  },

  // ── 21. Rajasthan ─────────────────────────────────────────
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    tagline: 'Land of Kings',
    description: 'A vibrant tapestry of golden deserts, magnificent forts, and royal palaces that echo tales of valor and chivalry across the Thar sands.',
    emoji: '🏰',
    gradient: 'linear-gradient(135deg, #E8A87C, #D4956A)',
    capital: 'Jaipur',
    bestTime: 'October to March',
    language: 'Hindi, Rajasthani',
    places: [
      { id: 'amber-fort', name: 'Amber Fort', district: 'Jaipur', type: 'fort', description: 'A majestic hilltop fortress blending Rajput and Mughal architecture, featuring the dazzling Sheesh Mahal (Mirror Palace) where a single candle creates a thousand reflections. Elephant rides up the cobblestone ramp offer a royal arrival experience.', bestTime: 'October to March', rating: 4.8, isHiddenGem: false, emoji: '🏰', gradient: 'linear-gradient(135deg, #F0C27F, #C49B5E)' },
      { id: 'city-palace-udaipur', name: 'City Palace Udaipur', district: 'Udaipur', type: 'palace', description: 'Rising majestically above Lake Pichola, this 400-year-old palace complex is a fusion of Rajasthani and Mughal styles with ornate balconies, towers, and cupolas. The sunset boat ride on the lake with the palace reflected in golden waters is pure romance.', bestTime: 'October to March', rating: 4.8, isHiddenGem: false, emoji: '👑', gradient: 'linear-gradient(135deg, #E8A87C, #D4956A)' },
      { id: 'jaisalmer-fort', name: 'Jaisalmer Fort', district: 'Jaisalmer', type: 'fort', description: 'The Golden Fort rises like a sandcastle mirage from the Thar Desert, one of the world\'s few living forts where 3,000 people still reside within its honey-colored walls. At sunset, the entire citadel glows like molten gold against the desert sky.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏰', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'mehrangarh-fort', name: 'Mehrangarh Fort', district: 'Jodhpur', type: 'fort', description: 'Perched 400 feet above the Blue City on a sheer cliff face, this imposing citadel houses opulent royal apartments with intricate jali screens. The cannon-ball marks on the gates and the panoramic view of Jodhpur\'s blue-washed houses below are unforgettable.', bestTime: 'October to March', rating: 4.8, isHiddenGem: false, emoji: '🏰', gradient: 'linear-gradient(135deg, #3a6186, #89253e)' },
      { id: 'bundi', name: 'Bundi', district: 'Bundi', type: 'historical', description: 'A time-capsule town of blue-painted lanes, ornate step wells, and a crumbling palace with the finest Rajput murals in India. Kipling loved Bundi, and its Queen\'s Step Well (Raniji ki Baori) with 200 carved pillars is architectural perfection.', bestTime: 'October to March', rating: 4.7, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #2c3e50, #4ca1af)' },
      { id: 'jawai', name: 'Jawai', district: 'Pali', type: 'wildlife', description: 'India\'s most thrilling leopard safari destination where big cats lounge on granite boulders amid a landscape dotted with Rabari tribal settlements. Sunrise safaris reveal leopards in their natural habitat just meters away — no fence, no cage, pure wild encounter.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🐅', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
    ]
  },

  // ── 22. Sikkim ────────────────────────────────────────────
  {
    id: 'sikkim',
    name: 'Sikkim',
    tagline: 'The Hidden Kingdom',
    description: 'A Himalayan jewel of Buddhist monasteries, rhododendron valleys, snow-capped Kanchenjunga views, and India\'s cleanest, greenest state.',
    emoji: '🏔️',
    gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)',
    capital: 'Gangtok',
    bestTime: 'March to June, September to November',
    language: 'Nepali, English',
    places: [
      { id: 'tsomgo-lake', name: 'Tsomgo Lake', district: 'East Sikkim', type: 'lake', description: 'This sacred glacial lake at 12,313 feet changes color with the seasons — from electric blue in summer to frozen white in winter. Yak rides along the shores with prayer flags and snow-capped mountains reflected in the water create a Himalayan postcard.', bestTime: 'March to June, October to December', rating: 4.7, isHiddenGem: false, emoji: '🏞️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'nathula-pass', name: 'Nathula Pass', district: 'East Sikkim', type: 'mountain', description: 'One of the highest motorable passes in the world at 14,140 feet, this Indo-China border crossing was once a major trading route on the ancient Silk Road. Indian and Chinese soldiers exchange pleasantries across the barbed wire fence at this surreal geopolitical frontier.', bestTime: 'May to November', rating: 4.6, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'pelling', name: 'Pelling', district: 'West Sikkim', type: 'mountain', description: 'This peaceful hamlet offers the most majestic Kanchenjunga panorama in Sikkim, with the world\'s third-highest peak seemingly close enough to touch at sunrise. The Rabdentse ruins, Pemayangtse Monastery, and Singshore Bridge add historical depth.', bestTime: 'March to May, October to December', rating: 4.7, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #36d1dc, #5b86e5)' },
      { id: 'gangtok', name: 'Gangtok', district: 'East Sikkim', type: 'mountain', description: 'Sikkim\'s charming capital cascades down a ridge with vibrant MG Marg promenade, Buddhist monasteries, and stunning Kanchenjunga views. The Namgyal Institute of Tibetology and Enchey Monastery offer deep dives into Buddhist culture.', bestTime: 'March to June, October to December', rating: 4.6, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'yuksom', name: 'Yuksom', district: 'West Sikkim', type: 'historical', description: 'Sikkim\'s first capital where the first Chogyal was crowned in 1642, now the gateway to the Kanchenjunga trek. The ancient Dubdi Monastery and the coronation throne site amid virgin forests make it a spiritual trekking base camp.', bestTime: 'March to May, October to December', rating: 4.6, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'nathang-valley', name: 'Nathang Valley', district: 'East Sikkim', type: 'nature', description: 'Once an old Silk Route yak-grazing ground at 13,500 feet, this remote valley near the Chinese border offers a moonscape of barren beauty. On clear mornings, the Kanchenjunga and the entire eastern Himalayan range unfurl in a breathtaking panorama.', bestTime: 'April to June, October to November', rating: 4.5, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #4ecdc4, #44b09e)' },
    ]
  },

  // ── 23. Tamil Nadu ────────────────────────────────────────
  {
    id: 'tamil-nadu',
    name: 'Tamil Nadu',
    tagline: 'Land of Temples',
    description: 'Where towering Dravidian gopurams pierce the sky, classical Bharatanatyam enchants, Chettinad cuisine delights, and the Nilgiris offer cool colonial charm.',
    emoji: '🛕',
    gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)',
    capital: 'Chennai',
    bestTime: 'November to February',
    language: 'Tamil',
    places: [
      { id: 'meenakshi-temple', name: 'Meenakshi Temple', district: 'Madurai', type: 'temple', description: 'This kaleidoscopic temple complex features 14 towering gopurams covered in 33,000 vibrantly painted sculptures of deities, mythological figures, and animals. The Hall of Thousand Pillars and the golden lotus tank create one of India\'s most awe-inspiring spiritual experiences.', bestTime: 'October to March', rating: 4.9, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'mahabalipuram', name: 'Mahabalipuram', district: 'Chengalpattu', type: 'historical', description: 'This UNESCO World Heritage coastal town showcases 7th-century Pallava dynasty shore temples and the world\'s largest open-air bas-relief — Arjuna\'s Penance. The five monolithic rathas (chariots) carved from single granite boulders are architectural wonders.', bestTime: 'November to February', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #e44d26, #f16529)' },
      { id: 'ooty', name: 'Ooty', district: 'Nilgiris', type: 'mountain', description: 'The Queen of Hill Stations sits at 7,440 feet in the Nilgiri Hills, surrounded by tea gardens, eucalyptus forests, and the beautiful Ooty Lake. The heritage Nilgiri Mountain Railway, a UNESCO site, puffs through 16 tunnels on its magical ascent.', bestTime: 'October to June', rating: 4.6, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'rameswaram', name: 'Rameswaram', district: 'Ramanathapuram', type: 'temple', description: 'One of the holiest Hindu pilgrimage sites, connected to the mainland by the iconic Pamban Bridge over the Indian Ocean. The Ramanathaswamy Temple features the longest corridor of any temple in India with 1,212 ornate granite pillars.', bestTime: 'October to April', rating: 4.7, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #8e44ad, #9b59b6)' },
      { id: 'valparai', name: 'Valparai', district: 'Coimbatore', type: 'nature', description: 'This hidden hill station in the Anaimalai Hills is surrounded by tea and coffee plantations where wild elephants roam freely through estates. The 40 hairpin bends of the ghat road ascent and the Sholayar Dam views make the journey as thrilling as the destination.', bestTime: 'September to March', rating: 4.6, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'chettinad', name: 'Chettinad', district: 'Sivaganga', type: 'cultural', description: 'The ancestral homeland of the Chettiar trading community features palatial mansions built with materials sourced from around the world — Burmese teak, Belgian glass, and Italian marble. The fiery Chettinad cuisine and Athangudi tile-making tradition make it a cultural feast.', bestTime: 'October to March', rating: 4.5, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
    ]
  },

  // ── 24. Telangana ─────────────────────────────────────────
  {
    id: 'telangana',
    name: 'Telangana',
    tagline: 'The Kohinoor State',
    description: 'Home to the pearl city of Hyderabad, ancient Kakatiya forts, and a rich tapestry of Mughal-Deccani culture blending into cutting-edge technology.',
    emoji: '💎',
    gradient: 'linear-gradient(135deg, #c33764, #1d2671)',
    capital: 'Hyderabad',
    bestTime: 'October to February',
    language: 'Telugu, Urdu',
    places: [
      { id: 'charminar', name: 'Charminar', district: 'Hyderabad', type: 'historical', description: 'Hyderabad\'s iconic 1591 monument with four grand minarets marks the city\'s heart, surrounded by bustling Laad Bazaar\'s glittering bangles. The panoramic view from atop the 56-meter-high structure reveals the vibrant old city stretching below.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c33764, #1d2671)' },
      { id: 'golconda-fort', name: 'Golconda Fort', district: 'Hyderabad', type: 'fort', description: 'This 11th-century diamond-trading fortress features remarkable acoustics — a handclap at the entrance is heard at the hilltop palace 1 km away. The sound-and-light show illuminates its tales of the Kohinoor diamond and Qutb Shahi dynasty grandeur.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏰', gradient: 'linear-gradient(135deg, #3a6186, #89253e)' },
      { id: 'warangal-fort', name: 'Warangal Fort', district: 'Warangal', type: 'fort', description: 'The Kakatiya dynasty capital\'s concentric fortifications and exquisitely carved gateways (kirti toranas) showcase the peak of medieval Deccan architecture. The Thousand Pillar Temple and Ramappa Temple nearby add to this historically rich region.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🏰', gradient: 'linear-gradient(135deg, #E8A87C, #D4956A)' },
      { id: 'ramappa-temple', name: 'Ramappa Temple', district: 'Mulugu', type: 'temple', description: 'This UNESCO World Heritage Kakatiya masterpiece astonishes with floating bricks so light they actually bob in water. The sculptural brackets of dancing figures and the sand-box foundation acting as a shock absorber showcase 13th-century engineering genius.', bestTime: 'October to March', rating: 4.7, isHiddenGem: true, emoji: '🛕', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'kuntala-falls', name: 'Kuntala Waterfalls', district: 'Adilabad', type: 'waterfall', description: 'Telangana\'s highest waterfall drops 200 feet through dense forests in the remote Sahyadri hills near the Maharashtra border. The monsoon-fed cascade surrounded by pristine forests and tribal villages is a secret natural wonder.', bestTime: 'July to December', rating: 4.5, isHiddenGem: true, emoji: '💧', gradient: 'linear-gradient(135deg, #11998e, #38ef7d)' },
      { id: 'pochampally', name: 'Pochampally', district: 'Yadadri Bhuvanagiri', type: 'cultural', description: 'India\'s textile village produces the iconic Pochampally Ikat silk, earning UNESCO recognition for its unique tie-dye weaving technique. Watching artisans create geometric patterns through the complex resist-dyeing process is a mesmerizing cultural experience.', bestTime: 'October to March', rating: 4.4, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #6a3093, #a044ff)' },
    ]
  },

  // ── 25. Tripura ───────────────────────────────────────────
  {
    id: 'tripura',
    name: 'Tripura',
    tagline: 'Land of Fourteen Gods',
    description: 'A tiny northeastern gem of royal palaces, water fortresses, ancient rock carvings, and the unique Chaturdasha Devata festival honoring fourteen deities.',
    emoji: '👑',
    gradient: 'linear-gradient(135deg, #8e2de2, #4a00e0)',
    capital: 'Agartala',
    bestTime: 'September to March',
    language: 'Bengali, Kokborok',
    places: [
      { id: 'ujjayanta-palace', name: 'Ujjayanta Palace', district: 'West Tripura', type: 'palace', description: 'The former royal palace of Tripura\'s Manikya dynasty sits amid lush Mughal gardens with tiled floors, carved wooden ceilings, and a throne room of grandeur. Now the state museum, it houses a remarkable collection of tribal art and royal artifacts.', bestTime: 'September to March', rating: 4.5, isHiddenGem: false, emoji: '👑', gradient: 'linear-gradient(135deg, #E8A87C, #D4956A)' },
      { id: 'unakoti', name: 'Unakoti', district: 'Unakoti', type: 'historical', description: 'A hillside covered with massive 7th-century rock carvings of Hindu deities, where legend says Shiva left one less than a crore (ten million) images. The 30-foot-tall Unakotiswara Kal Bhairava face carved into the cliff is hauntingly magnificent.', bestTime: 'September to March', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'neermahal', name: 'Neermahal', district: 'Sepahijala', type: 'palace', description: 'India\'s largest water palace floats like a mirage on Rudrasagar Lake, blending Hindu and Islamic architecture in red and white. Boat rides to this 1930s royal retreat at sunset, when the palace lights reflect in the lake, are truly enchanting.', bestTime: 'September to March', rating: 4.6, isHiddenGem: false, emoji: '👑', gradient: 'linear-gradient(135deg, #8e2de2, #4a00e0)' },
      { id: 'tripura-sundari', name: 'Tripura Sundari Temple', district: 'Gomati', type: 'temple', description: 'One of the 51 Shakti Peethas, this 500-year-old temple beside the sacred Kalyan Sagar lake is dedicated to the goddess Tripura Sundari. The temple\'s tortoise-shaped design and the lake filled with enormous turtles add to its mystical aura.', bestTime: 'September to March', rating: 4.5, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'jampui-hills', name: 'Jampui Hills', district: 'North Tripura', type: 'mountain', description: 'The permanent springtime of these Mizo-inhabited hills earns them the name "The Land of Eternal Spring." Orange orchards, orchid nurseries, and the spectacular Orange Festival in November make this a fragrant highland paradise.', bestTime: 'October to March', rating: 4.4, isHiddenGem: true, emoji: '🏔️', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'chabimura', name: 'Chabimura', district: 'Gomati', type: 'historical', description: 'Rock-cut panels depicting Hindu deities line the Gomati River banks in what\'s called Tripura\'s Ajanta. These 15th-16th century sculptures carved into a riverside cliff face create an open-air gallery accessible only by boat.', bestTime: 'September to March', rating: 4.5, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #2c3e50, #4ca1af)' },
    ]
  },

  // ── 26. Uttar Pradesh ─────────────────────────────────────
  {
    id: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    tagline: 'The Heritage State',
    description: 'From the eternal beauty of the Taj Mahal to the spiritual ghats of Varanasi, UP is India\'s living heritage — a Mughal-era masterpiece and Hindu spiritual heartland.',
    emoji: '🕌',
    gradient: 'linear-gradient(135deg, #f5af19, #f12711)',
    capital: 'Lucknow',
    bestTime: 'October to March',
    language: 'Hindi, Urdu',
    places: [
      { id: 'taj-mahal', name: 'Taj Mahal', district: 'Agra', type: 'historical', description: 'The ultimate monument to love, this UNESCO Wonder of the World took 22 years and 20,000 artisans to complete. The white Makrana marble changes hue with the light — pinkish at dawn, milky white by noon, and golden under moonlight.', bestTime: 'October to March', rating: 5.0, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #f5af19, #f12711)' },
      { id: 'varanasi', name: 'Varanasi', district: 'Varanasi', type: 'temple', description: 'The world\'s oldest continuously inhabited city, where life and death converge on the sacred Ganges ghats. The mesmerizing Ganga Aarti ceremony at Dashashwamedh Ghat, with thousands of floating lamps, is India\'s most profound spiritual experience.', bestTime: 'October to March', rating: 4.8, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'lucknow', name: 'Lucknow', district: 'Lucknow', type: 'historical', description: 'The City of Nawabs enchants with its Mughal-era Bara Imambara\'s labyrinthine Bhul Bhulaiya, exquisite Chikankari embroidery, and legendary Awadhi cuisine. The gracious tehzeeb (etiquette) of Lucknow makes every visitor feel like royalty.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #8e44ad, #9b59b6)' },
      { id: 'fatehpur-sikri', name: 'Fatehpur Sikri', district: 'Agra', type: 'historical', description: 'Emperor Akbar\'s magnificent ghost city, abandoned after just 14 years, stands frozen in red sandstone perfection. The Buland Darwaza, Asia\'s largest gateway at 176 feet, and the Panch Mahal\'s 176 columns showcase Mughal architectural genius.', bestTime: 'October to March', rating: 4.6, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #e44d26, #f16529)' },
      { id: 'chitrakoot', name: 'Chitrakoot', district: 'Chitrakoot', type: 'nature', description: 'Where Lord Rama, Sita, and Lakshmana spent 11 of their 14 years of exile, this spiritual town on the Mandakini River is surrounded by forested hills. The evening Aarti at Ram Ghat and the Gupt Godavari caves are deeply devotional experiences.', bestTime: 'October to March', rating: 4.4, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'dudhwa-np', name: 'Dudhwa National Park', district: 'Lakhimpur Kheri', type: 'wildlife', description: 'A hidden tiger reserve on the Indo-Nepal border that also shelters the rare swamp deer (barasingha) in its vast grasslands and sal forests. Elephant-back safaris through the terai landscape offer sightings of rhinos reintroduced from Assam.', bestTime: 'November to May', rating: 4.5, isHiddenGem: true, emoji: '🐅', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
    ]
  },

  // ── 27. Uttarakhand ───────────────────────────────────────
  {
    id: 'uttarakhand',
    name: 'Uttarakhand',
    tagline: 'Dev Bhoomi — Land of Gods',
    description: 'Sacred Himalayan pilgrimages, white-water rafting rapids, yoga ashrams, and stunning lakes make this the ultimate spiritual-adventure destination.',
    emoji: '🕉️',
    gradient: 'linear-gradient(135deg, #43cea2, #185a9d)',
    capital: 'Dehradun',
    bestTime: 'March to June, September to November',
    language: 'Hindi, Garhwali',
    places: [
      { id: 'rishikesh', name: 'Rishikesh', district: 'Dehradun', type: 'adventure', description: 'The Yoga Capital of the World sits at the confluence of the Ganges and the Himalayas, offering world-class white-water rafting, bungee jumping, and ashram retreats. The Beatles Ashram, Laxman Jhula, and the evening Ganga Aarti create a transformative experience.', bestTime: 'September to November, February to May', rating: 4.8, isHiddenGem: false, emoji: '🧗', gradient: 'linear-gradient(135deg, #43cea2, #185a9d)' },
      { id: 'haridwar', name: 'Haridwar', district: 'Haridwar', type: 'temple', description: 'One of India\'s seven holiest cities where the Ganges emerges from the Himalayas onto the plains at Har Ki Pauri ghat. The spectacular Ganga Aarti with thousands of floating diyas (lamps) at dusk is one of India\'s most moving spiritual experiences.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #f5af19, #f12711)' },
      { id: 'nainital', name: 'Nainital', district: 'Nainital', type: 'lake', description: 'This charming lake town nestled in the Kumaon Hills features the emerald Naini Lake surrounded by seven hills and colonial-era bungalows. The cable car ride to Snow View Point reveals a stunning panorama of Himalayan peaks including Nanda Devi.', bestTime: 'March to June, October to November', rating: 4.6, isHiddenGem: false, emoji: '🏞️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'kedarnath', name: 'Kedarnath', district: 'Rudraprayag', type: 'temple', description: 'One of the holiest Char Dham shrines, this 8th-century Shiva temple sits at 11,755 feet amid towering Himalayan peaks and glaciers. The 16-km trek through breathtaking mountain scenery is a pilgrimage of both body and soul.', bestTime: 'May to June, September to October', rating: 4.9, isHiddenGem: false, emoji: '🛕', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'chopta', name: 'Chopta', district: 'Rudraprayag', type: 'mountain', description: 'Known as Mini Switzerland, this gorgeous meadow at 9,000 feet is the base for the Chandrashila trek and Tungnath — the world\'s highest Shiva temple at 12,073 feet. The 360-degree Himalayan panorama from the summit includes Nanda Devi, Trisul, and Chaukhamba.', bestTime: 'March to May, September to November', rating: 4.7, isHiddenGem: true, emoji: '🏔️', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'munsiyari', name: 'Munsiyari', district: 'Pithoragarh', type: 'mountain', description: 'A remote Himalayan hamlet offering unobstructed views of the five majestic Panchachuli peaks and the Milam Glacier trail. This offbeat paradise with its Johar Valley tribal culture and birding opportunities is untouched by mass tourism.', bestTime: 'March to June, September to November', rating: 4.6, isHiddenGem: true, emoji: '🏔️', gradient: 'linear-gradient(135deg, #4ecdc4, #44b09e)' },
    ]
  },

  // ── 28. West Bengal ───────────────────────────────────────
  {
    id: 'west-bengal',
    name: 'West Bengal',
    tagline: 'The Cultural Capital',
    description: 'From Kolkata\'s intellectual fervor and Durga Puja spectacle to Darjeeling\'s tea gardens and the Sundarbans\' royal tigers, Bengal is culture personified.',
    emoji: '🎭',
    gradient: 'linear-gradient(135deg, #4b6cb7, #182848)',
    capital: 'Kolkata',
    bestTime: 'October to March',
    language: 'Bengali',
    places: [
      { id: 'victoria-memorial', name: 'Victoria Memorial', district: 'Kolkata', type: 'historical', description: 'This magnificent white marble monument blending British and Mughal architecture houses a fascinating museum of Raj-era paintings, manuscripts, and artifacts. The illuminated building reflected in its surrounding water body at night is Kolkata\'s most iconic sight.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #4b6cb7, #182848)' },
      { id: 'darjeeling', name: 'Darjeeling', district: 'Darjeeling', type: 'mountain', description: 'The Queen of the Hills enchants with its world-famous tea estates, the UNESCO Toy Train puffing through misty mountains, and the blazing sunrise over Kanchenjunga from Tiger Hill. The Himalayan Mountaineering Institute and Peace Pagoda add to its allure.', bestTime: 'March to May, October to December', rating: 4.7, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'sundarbans', name: 'Sundarbans', district: 'South 24 Parganas', type: 'wildlife', description: 'The world\'s largest mangrove forest, a UNESCO World Heritage site, shelters the legendary Royal Bengal Tigers that swim between islands. Boat safaris through the labyrinthine waterways reveal crocodiles, Gangetic dolphins, and an extraordinary ecosystem.', bestTime: 'October to March', rating: 4.6, isHiddenGem: false, emoji: '🐅', gradient: 'linear-gradient(135deg, #134e5e, #71b280)' },
      { id: 'shantiniketan', name: 'Shantiniketan', district: 'Birbhum', type: 'cultural', description: 'Rabindranath Tagore\'s beloved open-air university town celebrates art, music, and nature with its iconic Kala Bhavana art college and Poush Mela fair. The laterite red-earth landscape, Sonajhuri forest, and Baul folk musicians create a bohemian paradise.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'bishnupur', name: 'Bishnupur', district: 'Bankura', type: 'cultural', description: 'This temple town features extraordinary terracotta temples adorned with intricate scenes from the Ramayana and Krishna legends. The 17th-century Malla dynasty\'s unique blend of Bengal architecture and terracotta art is a UNESCO tentative site treasure.', bestTime: 'October to March', rating: 4.5, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'sillery-gaon', name: 'Sillery Gaon', district: 'Kalimpong', type: 'nature', description: 'A tiny mountain village at 6,000 feet offering pristine Kanchenjunga views, cherry blossom trails, and complete digital detox. The wooden homestays, organic orange farms, and starlit Himalayan nights make this an untouched paradise.', bestTime: 'March to May, October to December', rating: 4.6, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #4ecdc4, #44b09e)' },
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // UNION TERRITORIES
  // ═══════════════════════════════════════════════════════════

  // ── 29. Andaman & Nicobar ────────────────────────────────
  {
    id: 'andaman-nicobar',
    name: 'Andaman & Nicobar Islands',
    tagline: 'Emerald Islands',
    description: 'A tropical archipelago of 572 pristine islands with turquoise waters, white beaches, colonial history, and some of India\'s best diving and snorkeling spots.',
    emoji: '🏝️',
    gradient: 'linear-gradient(135deg, #00b09b, #96c93d)',
    capital: 'Port Blair',
    bestTime: 'October to May',
    language: 'Hindi, English',
    places: [
      { id: 'radhanagar-beach', name: 'Radhanagar Beach', district: 'South Andaman', type: 'beach', description: 'Ranked Asia\'s best beach, this crescent of powdery white sand meets crystal-clear turquoise waters backed by lush tropical forest. The spectacular sunset here, where the sky turns every shade of orange and purple, is considered one of the world\'s finest.', bestTime: 'October to May', rating: 4.9, isHiddenGem: false, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00b4db, #0083b0)' },
      { id: 'cellular-jail', name: 'Cellular Jail', district: 'South Andaman', type: 'historical', description: 'Known as Kala Pani, this colonial-era prison held India\'s bravest freedom fighters in solitary confinement across its seven wings. The evening sound-and-light show narrating the prisoners\' suffering and resilience is deeply moving.', bestTime: 'October to May', rating: 4.8, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'neil-island', name: 'Neil Island', district: 'South Andaman', type: 'beach', description: 'A tiny coral island with stunning natural rock formations like the Natural Bridge and Howrah Bridge-shaped rock arch. The barefoot beaches, glass-bottom boat rides over coral reefs, and starlit nights define tropical island bliss.', bestTime: 'October to May', rating: 4.7, isHiddenGem: false, emoji: '🏖️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'barren-island', name: 'Barren Island', district: 'North Andaman', type: 'nature', description: 'India\'s only active volcano rises dramatically from the Andaman Sea, with its last major eruption in 2017. Accessible only by boat, diving around its underwater volcanic formations reveals a marine world unlike anywhere else in India.', bestTime: 'January to May', rating: 4.6, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #c94b4b, #e74c3c)' },
      { id: 'long-island', name: 'Long Island', district: 'North & Middle Andaman', type: 'beach', description: 'A tranquil island with Lalaji Bay — accessible only by a forest trek or boat — featuring pristine white sand and coral reefs. With no cars, no crowds, and no phone signal, this island offers a true Robinson Crusoe experience.', bestTime: 'October to May', rating: 4.5, isHiddenGem: true, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00b09b, #96c93d)' },
      { id: 'baratang-caves', name: 'Baratang Caves', district: 'South Andaman', type: 'nature', description: 'An adventurous journey through dense tropical forests and the Jarawa tribal reserve leads to stunning limestone caves with ancient stalactites. The nearby mud volcanoes — India\'s only ones — bubble with geothermal activity in a mangrove-fringed setting.', bestTime: 'October to May', rating: 4.4, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #2c3e50, #4ca1af)' },
    ]
  },

  // ── 30. Chandigarh ───────────────────────────────────────
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    tagline: 'The City Beautiful',
    description: 'India\'s best-planned city, designed by Le Corbusier, harmonizes modernist architecture with lush green spaces, rose gardens, and artistic public spaces.',
    emoji: '🌹',
    gradient: 'linear-gradient(135deg, #c9d6ff, #e2e2e2)',
    capital: 'Chandigarh',
    bestTime: 'September to November',
    language: 'Hindi, Punjabi',
    places: [
      { id: 'rock-garden', name: 'Rock Garden', district: 'Chandigarh', type: 'cultural', description: 'Nek Chand\'s visionary 40-acre sculpture garden, built secretly from urban waste and broken ceramics, features thousands of whimsical art pieces. This incredible labor of love, spanning 18 years, transforms discarded items into a magical mosaic wonderland.', bestTime: 'September to March', rating: 4.6, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'sukhna-lake', name: 'Sukhna Lake', district: 'Chandigarh', type: 'lake', description: 'A serene man-made lake at the Shivalik foothills where Chandigarh residents jog, boat, and watch spectacular sunsets. The Garden of Silence on its bank offers a meditative space inspired by Japanese Zen garden philosophy.', bestTime: 'September to March', rating: 4.5, isHiddenGem: false, emoji: '🏞️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'capitol-complex', name: 'Capitol Complex', district: 'Chandigarh', type: 'historical', description: 'Le Corbusier\'s UNESCO World Heritage governmental complex features the iconic Open Hand Monument and brutalist High Court, Secretariat, and Assembly buildings. This is modernist architecture at its finest, defining a new India\'s aspirations.', bestTime: 'September to March', rating: 4.5, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c9d6ff, #e2e2e2)' },
      { id: 'rose-garden', name: 'Rose Garden', district: 'Chandigarh', type: 'nature', description: 'Asia\'s largest rose garden spans 30 acres with over 1,600 rose varieties in a stunning display of colors and fragrances. The annual Rose Festival in February features cultural performances, competitions, and a fairy-tale floral experience.', bestTime: 'February to March', rating: 4.4, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #ee9ca7, #ffdde1)' },
      { id: 'nepli-forest', name: 'Nepli Reserve Forest', district: 'Chandigarh', type: 'nature', description: 'A hidden green lung at Chandigarh\'s edge offering nature trails, birdwatching, and a peaceful escape into the Shivalik foothills. The forest is home to sambars, barking deer, and over 100 bird species within the city limits.', bestTime: 'October to March', rating: 4.2, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
    ]
  },

  // ── 31. DNH & DD ─────────────────────────────────────────
  {
    id: 'dnh-dd',
    name: 'Dadra Nagar Haveli & Daman Diu',
    tagline: 'Portuguese Heritage Coast',
    description: 'A coastal fusion of Portuguese colonial architecture, golden beaches, ancient temples, and a tranquil vibe perfect for weekend getaways.',
    emoji: '⛵',
    gradient: 'linear-gradient(135deg, #4CA1AF, #C4E0E5)',
    capital: 'Daman',
    bestTime: 'October to May',
    language: 'Gujarati, Hindi',
    places: [
      { id: 'diu-fort', name: 'Diu Fort', district: 'Diu', type: 'fort', description: 'A massive 16th-century Portuguese sea fortress with a triple moat, lighthouse, and cannons overlooking the Arabian Sea. The sunset views from the ramparts and the adjacent St. Paul\'s Church in Goan-Portuguese baroque style are magnificent.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🏰', gradient: 'linear-gradient(135deg, #3a6186, #89253e)' },
      { id: 'nagoa-beach', name: 'Nagoa Beach', district: 'Diu', type: 'beach', description: 'A horseshoe-shaped palm-fringed beach perfect for swimming, water sports, and sunset watching on Diu\'s southern coast. The calm, shallow waters and golden sand make it ideal for families and a refreshing alternative to crowded Goa beaches.', bestTime: 'October to May', rating: 4.4, isHiddenGem: false, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00b4db, #0083b0)' },
      { id: 'naida-caves', name: 'Naida Caves', district: 'Diu', type: 'nature', description: 'A mysterious labyrinth of rock formations created by Portuguese-era quarrying, where light filters through cracks creating ethereal patterns. The geometric columns, arches, and narrow passages feel like a natural cathedral hidden underground.', bestTime: 'October to May', rating: 4.5, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #2c3e50, #4ca1af)' },
      { id: 'gangeshwar-temple', name: 'Gangeshwar Temple', district: 'Diu', type: 'temple', description: 'Five Shiva Lingams sit in rocky coastal caves where waves crash over them with each tide — a breathtaking confluence of devotion and nature. Legend says the Pandavas themselves installed these lingams during their exile.', bestTime: 'October to March', rating: 4.4, isHiddenGem: true, emoji: '🛕', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'jampore-beach', name: 'Jampore Beach', district: 'Daman', type: 'beach', description: 'Daman\'s cleanest beach stretches for 2 km with black sand, coconut groves, and minimal crowds. The Portuguese-era Moti Daman Fort nearby and fresh seafood shacks along the shore complete the laid-back coastal experience.', bestTime: 'October to May', rating: 4.3, isHiddenGem: true, emoji: '🏖️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
    ]
  },

  // ── 32. Delhi ─────────────────────────────────────────────
  {
    id: 'delhi',
    name: 'Delhi',
    tagline: 'The Heart of India',
    description: 'Seven historic cities layered upon each other, Delhi blends Mughal grandeur, British Raj elegance, and modern India\'s political power into one vibrant capital.',
    emoji: '🏛️',
    gradient: 'linear-gradient(135deg, #c33764, #1d2671)',
    capital: 'New Delhi',
    bestTime: 'October to March',
    language: 'Hindi, English, Urdu',
    places: [
      { id: 'red-fort', name: 'Red Fort', district: 'Central Delhi', type: 'fort', description: 'The mighty Mughal fortress from which India\'s Prime Minister addresses the nation every Independence Day. Built by Shah Jahan in 1648, its red sandstone walls enclose the Diwan-i-Khas with its legendary Peacock Throne platform.', bestTime: 'October to March', rating: 4.6, isHiddenGem: false, emoji: '🏰', gradient: 'linear-gradient(135deg, #c0392b, #e74c3c)' },
      { id: 'qutub-minar', name: 'Qutub Minar', district: 'South Delhi', type: 'historical', description: 'The world\'s tallest brick minaret soars 240 feet with five ornate stories of intricate carvings and inscriptions. The surrounding Qutub Complex includes the mysterious rust-free Iron Pillar from the 4th century — a metallurgical marvel.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c33764, #1d2671)' },
      { id: 'india-gate', name: 'India Gate', district: 'Central Delhi', type: 'historical', description: 'This 42-meter war memorial on Rajpath honors 70,000 Indian soldiers who died in World War I. The surrounding Kartavya Path, Republic Day parade route, and evening illumination make it Delhi\'s most iconic public space.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #f5af19, #f12711)' },
      { id: 'humayuns-tomb', name: "Humayun's Tomb", district: 'South Delhi', type: 'historical', description: 'The prototype for the Taj Mahal, this UNESCO World Heritage tomb features India\'s first garden-tomb concept in stunning Mughal architecture. The char bagh (four-fold garden) design and the main tomb\'s double dome set the template for Mughal magnificence.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🏛️', gradient: 'linear-gradient(135deg, #e44d26, #f16529)' },
      { id: 'agrasen-ki-baoli', name: 'Agrasen ki Baoli', district: 'Central Delhi', type: 'historical', description: 'A mysterious 14th-century stepwell with 103 steps descending into darkness, believed to be haunted and once compelling visitors to jump in. Hidden in plain sight among Connaught Place\'s modern buildings, its eerie symmetry has starred in Bollywood films.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #2c3e50, #3498db)' },
      { id: 'lodhi-art', name: 'Lodhi Art District', district: 'South Delhi', type: 'cultural', description: 'India\'s first public art district transforms the walls of Lodhi Colony into a vibrant open-air gallery of large-scale murals by international artists. Walking through this residential neighborhood reveals stunning street art exploring Indian identity and global themes.', bestTime: 'October to March', rating: 4.5, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #6a3093, #a044ff)' },
    ]
  },

  // ── 33. Jammu & Kashmir ──────────────────────────────────
  {
    id: 'jammu-kashmir',
    name: 'Jammu & Kashmir',
    tagline: 'Paradise on Earth',
    description: 'Shimmering Dal Lake houseboats, snow-capped peaks, Mughal gardens, and the warmest Kashmiri hospitality in a land of breathtaking natural beauty.',
    emoji: '🌷',
    gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)',
    capital: 'Srinagar',
    bestTime: 'March to October',
    language: 'Urdu, Kashmiri',
    places: [
      { id: 'dal-lake', name: 'Dal Lake', district: 'Srinagar', type: 'lake', description: 'The Jewel in the Crown of Kashmir, where ornately carved shikaras glide past floating gardens, luxury houseboats, and Mughal pavilions. The early morning floating vegetable market and sunset reflection of the Zabarwan mountains create an enchanting waterworld.', bestTime: 'April to October', rating: 4.8, isHiddenGem: false, emoji: '🏞️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'gulmarg', name: 'Gulmarg', district: 'Baramulla', type: 'mountain', description: 'Home to the world\'s highest operating gondola at 14,000 feet and Asia\'s best powder skiing, this "Meadow of Flowers" transforms from summer golf courses to winter wonderland. The panoramic view of Nanga Parbat and the Himalayan range from the gondola is breathtaking.', bestTime: 'December to March (skiing), May to September (meadows)', rating: 4.8, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #2193b0, #6dd5ed)' },
      { id: 'pahalgam', name: 'Pahalgam', district: 'Anantnag', type: 'nature', description: 'The Valley of Shepherds at the confluence of the Lidder and Sheshnag rivers is Kashmir\'s premier trekking and adventure base. From Betaab Valley (named after the Bollywood film) to the Amarnath Yatra starting point, its pine-covered valleys enchant.', bestTime: 'April to October', rating: 4.7, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'sonamarg', name: 'Sonamarg', district: 'Ganderbal', type: 'mountain', description: 'The Meadow of Gold unfurls at 9,000 feet with wildflower carpets, the Thajiwas Glacier, and the Sindh River carving through spectacular valleys. This gateway to the Zoji La pass and Ladakh transforms into a golden carpet of saffron crocus in autumn.', bestTime: 'May to October', rating: 4.7, isHiddenGem: false, emoji: '🏔️', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'gurez-valley', name: 'Gurez Valley', district: 'Bandipora', type: 'nature', description: 'A remote paradise along the Kishanganga River, accessible only 6 months a year and requiring a special permit. Snow-covered peaks, wooden log houses, and the Habba Khatoon peak legend make this one of Kashmir\'s most pristine, untouched valleys.', bestTime: 'June to October', rating: 4.8, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #4ecdc4, #44b09e)' },
      { id: 'doodhpathri', name: 'Doodhpathri', district: 'Budgam', type: 'nature', description: 'The Valley of Milk, named for its milky-white streams fed by snow-capped peaks, is Kashmir\'s best-kept meadow secret. Rolling green pastures, grazing sheep, and wildflower carpets at 8,957 feet remain blissfully free from tourist infrastructure.', bestTime: 'May to October', rating: 4.7, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #a8e063, #56ab2f)' },
    ]
  },

  // ── 34. Ladakh ────────────────────────────────────────────
  {
    id: 'ladakh',
    name: 'Ladakh',
    tagline: 'Land of High Passes',
    description: 'A high-altitude desert wonderland of turquoise lakes, ancient monasteries perched on cliffs, and the most dramatic mountain landscapes on Earth.',
    emoji: '🗻',
    gradient: 'linear-gradient(135deg, #3a6186, #89253e)',
    capital: 'Leh',
    bestTime: 'May to September',
    language: 'Ladakhi, Hindi',
    places: [
      { id: 'pangong-lake', name: 'Pangong Lake', district: 'Leh', type: 'lake', description: 'This surreal high-altitude lake at 14,270 feet changes color from sapphire blue to emerald green to deep azure throughout the day. Stretching 134 km across the India-China border, its otherworldly beauty was immortalized in the film 3 Idiots.', bestTime: 'May to September', rating: 4.9, isHiddenGem: false, emoji: '🏞️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'nubra-valley', name: 'Nubra Valley', district: 'Leh', type: 'nature', description: 'Reached via the world\'s highest motorable pass (Khardung La at 18,380 feet), this valley astonishes with white sand dunes where double-humped Bactrian camels roam. The Diskit Monastery\'s 32-meter Maitreya Buddha overlooking the valley is awe-inspiring.', bestTime: 'June to September', rating: 4.8, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'leh-palace', name: 'Leh Palace', district: 'Leh', type: 'palace', description: 'A nine-story former royal palace modeled after the Potala Palace in Lhasa, overlooking Leh town and the Stok Kangri range. The sunset views from this 17th-century Namgyal dynasty citadel are among Ladakh\'s most photographed moments.', bestTime: 'May to September', rating: 4.6, isHiddenGem: false, emoji: '👑', gradient: 'linear-gradient(135deg, #3a6186, #89253e)' },
      { id: 'magnetic-hill', name: 'Magnetic Hill', district: 'Leh', type: 'nature', description: 'An optical illusion stretch of road where vehicles appear to roll uphill on their own, defying gravity in the stark Ladakhi landscape. The nearby Gurudwara Pathar Sahib and the confluence of the Indus and Zanskar rivers add to this stretch\'s allure.', bestTime: 'May to September', rating: 4.4, isHiddenGem: false, emoji: '🌿', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'turtuk', name: 'Turtuk', district: 'Leh', type: 'cultural', description: 'India\'s northernmost village, only opened to tourists in 2010, was part of Pakistan until 1971. This Balti Muslim village with ancient apricot orchards, mud-brick houses, and the last outpost before Pakistan offers a unique cross-cultural frontier experience.', bestTime: 'June to September', rating: 4.7, isHiddenGem: true, emoji: '🎭', gradient: 'linear-gradient(135deg, #8e44ad, #9b59b6)' },
      { id: 'zanskar-valley', name: 'Zanskar Valley', district: 'Kargil', type: 'adventure', description: 'One of the most remote inhabited places on Earth, cut off by snow for 8 months, where monks walk the frozen Zanskar River (Chadar Trek) in winter. The ancient Phuktal Monastery, built into a cliff cave, is accessible only by foot across a dramatic gorge.', bestTime: 'July to September (road), January to February (Chadar Trek)', rating: 4.8, isHiddenGem: true, emoji: '🧗', gradient: 'linear-gradient(135deg, #2c3e50, #3498db)' },
    ]
  },

  // ── 35. Lakshadweep ──────────────────────────────────────
  {
    id: 'lakshadweep',
    name: 'Lakshadweep',
    tagline: 'The Coral Paradise',
    description: 'India\'s smallest union territory — 36 pristine coral islands with lagoons so clear the fish cast shadows on the white ocean floor.',
    emoji: '🐠',
    gradient: 'linear-gradient(135deg, #00d2ff, #3a7bd5)',
    capital: 'Kavaratti',
    bestTime: 'October to May',
    language: 'Malayalam',
    places: [
      { id: 'agatti-island', name: 'Agatti Island', district: 'Agatti', type: 'beach', description: 'The gateway to Lakshadweep features a coral atoll with a lagoon so stunning that the runway practically lands in paradise. Snorkeling in the pristine reef reveals a kaleidoscope of tropical fish, sea turtles, and vibrant coral gardens.', bestTime: 'October to May', rating: 4.8, isHiddenGem: false, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00d2ff, #3a7bd5)' },
      { id: 'bangaram-island', name: 'Bangaram Island', district: 'Bangaram', type: 'beach', description: 'An uninhabited teardrop-shaped island resort where bioluminescent plankton lights up the shoreline at night like a galaxy of stars. The crystal lagoon, dolphin sightings, and zero-distraction island life define the ultimate tropical escape.', bestTime: 'October to May', rating: 4.8, isHiddenGem: false, emoji: '🏖️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 'kavaratti', name: 'Kavaratti', district: 'Kavaratti', type: 'beach', description: 'The capital island features a stunning lagoon, the ornate Ujra Mosque with intricate driftwood carvings, and an aquarium showcasing the archipelago\'s marine life. Kayaking and glass-bottom boat rides reveal the coral kingdom beneath the surface.', bestTime: 'October to May', rating: 4.6, isHiddenGem: false, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00b09b, #96c93d)' },
      { id: 'minicoy-island', name: 'Minicoy Island', district: 'Minicoy', type: 'beach', description: 'The southernmost atoll features the iconic 1885 lighthouse, tuna fishing traditions, and a culture distinct from the rest of Lakshadweep with Maldivian roots. The enormous lagoon — one of the largest in the archipelago — offers world-class diving.', bestTime: 'October to May', rating: 4.7, isHiddenGem: true, emoji: '🏖️', gradient: 'linear-gradient(135deg, #36d1dc, #5b86e5)' },
      { id: 'kalpeni-island', name: 'Kalpeni Island', district: 'Kalpeni', type: 'beach', description: 'Three uninhabited islets surround this coral island, where a dramatic reef walk reveals coral debris from a 1847 storm still scattered across the island. The shallow turquoise lagoon is perfect for swimming and kayaking in complete solitude.', bestTime: 'October to May', rating: 4.6, isHiddenGem: true, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00b4db, #0083b0)' },
    ]
  },

  // ── 36. Puducherry ───────────────────────────────────────
  {
    id: 'puducherry',
    name: 'Puducherry',
    tagline: 'French Riviera of the East',
    description: 'A charming coastal town where French colonial boulevards, colorful Tamil quarters, spiritual Auroville, and pristine beaches create a unique Indo-French cultural blend.',
    emoji: '🇫🇷',
    gradient: 'linear-gradient(135deg, #ee9ca7, #ffdde1)',
    capital: 'Puducherry',
    bestTime: 'October to March',
    language: 'Tamil, French, English',
    places: [
      { id: 'french-quarter', name: 'French Quarter', district: 'Puducherry', type: 'cultural', description: 'Mustard-yellow colonial buildings, bougainvillea-draped lanes, and charming cafés create a slice of France on India\'s Coromandel Coast. The Promenade along the Bay of Bengal, French War Memorial, and art galleries make this a photographer\'s paradise.', bestTime: 'October to March', rating: 4.7, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #ee9ca7, #ffdde1)' },
      { id: 'promenade-beach', name: 'Promenade Beach', district: 'Puducherry', type: 'beach', description: 'A 1.2 km stretch along the Rock Beach promenade lined with heritage buildings, the Gandhi statue, and the old lighthouse. The car-free evening promenade with sea breeze, street performers, and the War Memorial creates a perfect sunset stroll.', bestTime: 'October to March', rating: 4.5, isHiddenGem: false, emoji: '🏖️', gradient: 'linear-gradient(135deg, #00b4db, #0083b0)' },
      { id: 'auroville', name: 'Auroville', district: 'Puducherry', type: 'cultural', description: 'The universal township founded in 1968 centers around the golden Matrimandir meditation sphere, surrounded by experimental communities from 50+ nations. This utopian experiment in human unity, sustainable living, and consciousness offers a deeply transformative visit.', bestTime: 'October to March', rating: 4.6, isHiddenGem: false, emoji: '🎭', gradient: 'linear-gradient(135deg, #f2994a, #f2c94c)' },
      { id: 'pichavaram', name: 'Pichavaram Mangroves', district: 'Cuddalore', type: 'nature', description: 'The world\'s second-largest mangrove forest spreads across 1,100 hectares with narrow waterways navigable only by country boats. Early morning boat rides through the green canopy tunnels reveal kingfishers, herons, and the magical interplay of light and water.', bestTime: 'October to March', rating: 4.6, isHiddenGem: true, emoji: '🌿', gradient: 'linear-gradient(135deg, #56ab2f, #a8e063)' },
      { id: 'arikamedu', name: 'Arikamedu', district: 'Puducherry', type: 'historical', description: 'This archaeological site reveals a 2,000-year-old Roman trading post where Mediterranean merchants exchanged wine and pottery for Indian spices and textiles. The excavated remains along the Ariyankuppam River tell the story of ancient Indo-Roman maritime trade.', bestTime: 'October to March', rating: 4.4, isHiddenGem: true, emoji: '🏛️', gradient: 'linear-gradient(135deg, #c94b4b, #4b134f)' },
      { id: 'ousteri-lake', name: 'Ousteri Lake', district: 'Puducherry', type: 'lake', description: 'A serene freshwater lake and wetland just outside the city, attracting migratory birds like flamingos, painted storks, and spot-billed pelicans each winter. This Ramsar-recognized site offers peaceful birdwatching and boating away from the tourist trails.', bestTime: 'November to February', rating: 4.3, isHiddenGem: true, emoji: '🏞️', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
    ]
  },
];


// ═══════════════════════════════════════════════════════════
// Helper Functions
// ═══════════════════════════════════════════════════════════

export function getStateById(id) {
  return states.find(s => s.id === id);
}

export function getPlaceById(stateId, placeId) {
  const state = getStateById(stateId);
  if (!state) return null;
  return state.places.find(p => p.id === placeId);
}

export function searchDestinations(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const results = [];
  states.forEach(state => {
    if (state.name.toLowerCase().includes(q) || state.tagline.toLowerCase().includes(q)) {
      results.push({ type: 'state', state: state });
    }
    state.places.forEach(place => {
      if (place.name.toLowerCase().includes(q) || place.district.toLowerCase().includes(q) || place.type.toLowerCase().includes(q)) {
        results.push({ type: 'place', place: place, state: state, stateId: state.id, stateName: state.name });
      }
    });
  });
  return results.slice(0, 15);
}

export function getPlacesByType(type) {
  const results = [];
  states.forEach(state => {
    state.places.forEach(place => {
      if (type === 'all' || place.type === type) {
        results.push({ place, state });
      }
    });
  });
  return results;
}

export function getHiddenGems() {
  const results = [];
  states.forEach(state => {
    state.places.forEach(place => {
      if (place.isHiddenGem) {
        results.push({ place, state });
      }
    });
  });
  return results;
}
