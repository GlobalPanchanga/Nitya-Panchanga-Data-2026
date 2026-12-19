(() => {
  const dictionary = new Map();
  const add = (english, sanskrit) => {
    const keys = english.split('|');
    const values = sanskrit.split('|');
    if (keys.length !== values.length) throw Error('Sanskrit translation table mismatch');
    keys.forEach((key, index) => dictionary.set(key, values[index]));
  };

  add('Panchanga|Samvatsara|Ayana|Arka (Saura Maasa)|Ritu|Amanta Maasa|Paksha|Tithi|Vaara|Nakshatra|Yoga|Karana|Sooryodaya',
      'पञ्चाङ्गम्|संवत्सरः|अयनम्|अर्कः (सौरमासः)|ऋतुः|अमान्तचन्द्रमासः|पक्षः|तिथिः|वासरः|नक्षत्रम्|योगः|करणम्|सूर्योदयः');
  add('Daily timings|Amrutha Galige|Visha Galige|Rahu Kaala|Yamaganda|Guligai Kaala|Dur Muhurtha|Abhijith Muhurtha|None|Daily timings unavailable.',
      'दैनिककालाः|अमृतघटी|विषघटी (वर्ज्यम्)|राहुकालः|यमगण्डः|गुलिककालः|दुर्मुहूर्तः|अभिजिन्मुहूर्तः|नास्ति|दैनिककालाः उपलब्धाः न सन्ति।');
  add('Mesha|Vrishabha|Mithuna|Karka|Simha|Kanya|Tula|Vrischika|Vrishchika|Dhanu|Makara|Kumbha|Meena',
      'मेष|वृषभ|मिथुन|कर्कटक|सिंह|कन्या|तुला|वृश्चिक|वृश्चिक|धनुः|मकर|कुम्भ|मीन');
  add('Chaitra|Vaishakha|Jyeshtha|Ashadha|Shravana|Bhadrapada|Ashwina|Ashwayuja|Kartika|Margashirsha|Pausha|Magha|Phalguna|Adhika|Nija',
      'चैत्र|वैशाख|ज्येष्ठ|आषाढ|श्रावण|भाद्रपद|आश्विन|आश्वयुज|कार्तिक|मार्गशीर्ष|पौष|माघ|फाल्गुन|अधिक|निज');
  add('Vishvavasu|Vishwavasu|Parabhava|Plavanga|Uttarayana|Dakshinayana|Vasanta|Grishma|Varsha|Sharad|Sharad (Autumn)|Hemant (Prewinter)|Hemanta|Hemant|Shishira (Winter)|Shishir (Winter)|Shishira|Shishir|Spring|Summer|Monsoon|Autumn|Winter|Prewinter|Grishma (Summer)|Varsha (Monsoon)|Vasanta (Spring)',
      'विश्वावसुः|विश्वावसुः|पराभवः|प्लवङ्गः|उत्तरायणम्|दक्षिणायनम्|वसन्तः|ग्रीष्मः|वर्षा|शरद्|शरदृतुः|हेमन्तः|हेमन्तः|हेमन्तः|शिशिरः|शिशिरः|शिशिरः|शिशिरः|वसन्तः|ग्रीष्मः|वर्षा|शरद्|शिशिरः|हेमन्तः|ग्रीष्मः|वर्षा|वसन्तः');
  add('Shukla|Krishna|Shukla Paksha|Krishna Paksha|Pratipada|Prathama|Dwitiya|Tritiya|Chaturthi|Panchami|Shashthi|Saptami|Ashtami|Navami|Dashami|Ekadashi|Dwadashi|Trayodashi|Chaturdashi|Purnima|Amavasya',
      'शुक्ल|कृष्ण|शुक्लपक्षः|कृष्णपक्षः|प्रतिपदा|प्रथमा|द्वितीया|तृतीया|चतुर्थी|पञ्चमी|षष्ठी|सप्तमी|अष्टमी|नवमी|दशमी|एकादशी|द्वादशी|त्रयोदशी|चतुर्दशी|पूर्णिमा|अमावास्या');
  add('Ravivara|Somavara|Mangalavara|Budhavara|Guruvara|Shukravara|Shanivara',
      'रविवासरः|सोमवासरः|मङ्गलवासरः|बुधवासरः|गुरुवासरः|शुक्रवासरः|शनिवासरः');
  add('Ashwini|Bharani|Krittika|Rohini|Mrigashira|Ardra|Punarvasu|Pushya|Ashlesha|Purva Phalguni|Uttara Phalguni|Hasta|Chitra|Swati|Vishakha|Anuradha|Moola|Mula|Purva Ashadha|Uttara Ashadha|Dhanishta|Dhanishtha|Shatabhisha|Purva Bhadrapada|Uttara Bhadrapada|Revati',
      'अश्विनी|भरणी|कृत्तिका|रोहिणी|मृगशिरा|आर्द्रा|पुनर्वसु|पुष्य|आश्लेषा|पूर्वफल्गुनी|उत्तरफल्गुनी|हस्त|चित्रा|स्वाती|विशाखा|अनुराधा|मूल|मूल|पूर्वाषाढा|उत्तराषाढा|धनिष्ठा|धनिष्ठा|शतभिषा|पूर्वभाद्रपदा|उत्तरभाद्रपदा|रेवती');
  add('Vishkambha|Priti|Ayushman|Saubhagya|Shobhana|Atiganda|Sukarma|Dhriti|Shula|Ganda|Vriddhi|Dhruva|Vyaghata|Harshana|Vajra|Siddhi|Vyatipata|Variyana|Parigha|Shiva|Siddha|Sadhya|Shubha|Brahma|Indra|Vaidhriti',
      'विष्कम्भ|प्रीति|आयुष्मान्|सौभाग्य|शोभन|अतिगण्ड|सुकर्म|धृति|शूल|गण्ड|वृद्धि|ध्रुव|व्याघात|हर्षण|वज्र|सिद्धि|व्यतीपात|वरीयान्|परिघ|शिव|सिद्ध|साध्य|शुभ|ब्रह्म|इन्द्र|वैधृति');
  add('Bava|Balava|Kaulava|Taitila|Garaja|Vanija|Vishti|Shakuni|Chatushpada|Naga|Kimstughna|until next sunrise|Full Night|AM|PM',
      'बव|बालव|कौलव|तैतिल|गर|वणिज|विष्टि (भद्रा)|शकुनि|चतुष्पात्|नाग|किंस्तुघ्न|अग्रिमसूर्योदयपर्यन्तम्|सम्पूर्णरात्रिः|पूर्वाह्णे|अपराह्णे');
  add('Graha positions at sunrise|Rashi chart|Rashi|At local sunrise|Graha details|Graha|Position|Pada|Motion|Direct|Retrograde|Sunrise|All times are local.|Lagna|Surya|Chandra|Mangala|Budha|Guru|Shukra|Shani|Rahu|Ketu',
      'सूर्योदयकाले ग्रहस्थितयः|राशिचक्रम्|राशिः|स्थानीयसूर्योदयकाले|ग्रहविवरणम्|ग्रहः|स्थितिः|पादः|गतिः|मार्गी|वक्री|सूर्योदयः|सर्वे कालाः स्थानीयाः।|लग्न|सूर्य|चन्द्र|मङ्गल|बुध|गुरु|शुक्र|शनि|राहु|केतु');
  add('La|Su|Ch|Ma|Bu|Gu|Shu|Sha|Ra|Ke|South Indian Rashi chart at local sunrise|Graha details; scroll horizontally on small screens',
      'ल|सू|चं|मं|बु|गु|शु|श|रा|के|स्थानीयसूर्योदयकाले दक्षिणभारतीयं राशिचक्रम्|ग्रहविवरणम्। लघुपटले पार्श्वतः चालयतु।');
  add('Your daily Panchanga|Today’s Panchanga|Change city|Find your city|City or alternate name|Browse by country|All countries|Copy today’s link for this city|Copy link for this city and date|Date|Aradhane|Observances|Festivals|Sankramana|Loading…',
      'भवतः दैनिकं पञ्चाङ्गम्|अद्यतनं पञ्चाङ्गम्|नगरं परिवर्तयतु|स्वनगरम् अन्विष्यतु|नगरं वा अन्यनाम|देशानुसारम् अन्विष्यतु|सर्वे देशाः|अस्य नगरस्य अद्यतनं सङ्केतं प्रतिलिपिं करोतु|नगरस्य दिनाङ्कस्य च सङ्केतं प्रतिलिपिं करोतु|दिनाङ्कः|आराधना|आचरणीयानि|उत्सवाः|संक्रमणम्|आगच्छति…');
  add('Global Panchanga|Daily Panchanga|Select date|Language|Acknowledgements|Choose your city. This browser will remember it for your next visit.|Try Fremont, Bengaluru or Bangalore',
      'वैश्विकं पञ्चाङ्गम्|दैनिकं पञ्चाङ्गम्|दिनाङ्कं चिनोतु|भाषा|कृतज्ञता|स्वनगरं चिनोतु। आगामिनि दर्शनेऽपि अत्र स्मर्यते।|Fremont, Bengaluru अथवा Bangalore इति लिखतु');
  add('Sumadhwa Seva|Madhwa Sakha|Drik Panchang|Hari Sarvotthama Vaayu Jeevotthama|Choose a date in|All times are local to your selected city.|Aradhane could not be loaded for this date.|No Ekadashi observance today.',
      'सुमध्वसेवा|मध्वसखा|दृक्पञ्चाङ्गम्|हरिः सर्वोत्तमः वायुः जीवोत्तमः|दिनाङ्कं चिनोतु|सर्वे कालाः चितनगरस्य स्थानीयाः।|अस्य दिनाङ्कस्य आराधनाविवरणम् अनुपलब्धम्।|अद्य एकादशीव्रतं नास्ति।');
  add('Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec',
      'जनवरी|फरवरी|मार्च|अप्रैल|मई|जून|जुलाई|अगस्त|सितम्बर|अक्टूबर|नवम्बर|दिसम्बर');
  add('Chaandramaana Ugadi|Sauramaana Ugadi|Ugadi|Rama Navami|Hanuman Jayanti|Parashurama Jayanti|Akshaya Tritiya|Ganga Saptami|Ganga Utpatthi|Buddha Purnima|Kurma Jayanti|Narada Jayanti|Shani Jayanti|Bhagirathi Jayanthi|Guru Purnima|Narasimha Jayanti|Nag Panchami|Kalki Jayanti|Vara Mahalakshmi Vrat|Hayagriva Jayanti|Varaha Jayanti',
      'चान्द्रमानयुगादिः|सौरमानयुगादिः|युगादिः|श्रीरामनवमी|हनुमज्जयन्ती|परशुरामजयन्ती|अक्षयतृतीया|गङ्गासप्तमी|गङ्गोत्पत्तिः|बुद्धपूर्णिमा|कूर्मजयन्ती|नारदजयन्ती|शनिजयन्ती|भागीरथीजयन्ती|गुरुपूर्णिमा|नृसिंहजयन्ती|नागपञ्चमी|कल्किजयन्ती|वरमहालक्ष्मीव्रतम्|हयग्रीवजयन्ती|वराहजयन्ती');
  add('Ganesh Chaturthi|Gauri Tritiya|Saama Upakarma|Rig Upakarma|Yajur Upakarma|Rishi Panchami|Anant Chaturdashi|Vamana Jayanti|Navratri Begins|Saraswati Avahana|Saraswati Puja|Durga Ashtami|Maha Navami|Vijayadashami|Pitru Paksha Begins|Mahalaya Amavasya|Madhwa Jayanthi|Naraka Chaturdashi|Yama Tarpana|Lakshmi Puje|Deepavali|Bali Padyami|Govu Puje',
      'गणेशचतुर्थी|गौरीतृतीया|सामवेदोपाकर्म|ऋग्वेदोपाकर्म|यजुर्वेदोपाकर्म|ऋषिपञ्चमी|अनन्तचतुर्दशी|वामनजयन्ती|नवरात्रारम्भः|सरस्वत्यावाहनम्|सरस्वतीपूजा|दुर्गाष्टमी|महानवमी|विजयादशमी|पितृपक्षारम्भः|महालयामावास्या|मध्वजयन्ती|नरकचतुर्दशी|यमतर्पणम्|लक्ष्मीपूजा|दीपावली|बलिप्रतिपदा|गोपूजा');
  add('Dattatreya Jayanthi|Vasantha Panchami|Ratha Saptami|Bhishma Ashtami|Maha Shivaratri|Dhana Trayodashi|Yama Deepa|Yama Dwitiya|Skanda Shasthi|Vaikunta Chaturdashi|Dhanwantari Jayanthi|Madhwa Navami|Holika Dahan|Bhimana Amavasya|Krishna Janmashtami|Gita Jayanthi|Tulasi Pooje|Ellu Amavasya|Samudra Snaana|Surya Grahana|Chandra Grahana|Penumbral|Sankranthi',
      'दत्तात्रेयजयन्ती|वसन्तपञ्चमी|रथसप्तमी|भीष्माष्टमी|महाशिवरात्रिः|धनत्रयोदशी|यमदीपः|यमद्वितीया|स्कन्दषष्ठी|वैकुण्ठचतुर्दशी|धन्वन्तरिजयन्ती|मध्वनवमी|होलिकादहनम्|भीमामावास्या|श्रीकृष्णजन्माष्टमी|गीताजयन्ती|तुलसीपूजा|तिलामावास्या|समुद्रस्नानम्|सूर्यग्रहणम्|चन्द्रग्रहणम्|उपच्छायाग्रहणम्|संक्रान्तिः');
  add('Saphala|Putrada|Shattila|Jaya|Vijaya|Amalaki|Papamochani|Kamada|Varuthini|Mohini|Apara|Padmini|Parama|Nirjala|Yogini|Devshayani|Kamika|Aja|Parsva|Indira|Papankusha|Rama Ekadashi|Devutthana|Utpanna|Mokshada|Shravanopavaasa|Parana today|Parana|Upavaasa',
      'सफला|पुत्रदा|षट्तिला|जया|विजया|आमलकी|पापमोचनी|कामदा|वरूथिनी|मोहिनी|अपरा|पद्मिनी|परमा|निर्जला|योगिनी|देवशयनी|कामिका|अजा|पार्श्व|इन्दिरा|पापाङ्कुशा|रमा एकादशी|देवोत्थान|उत्पन्ना|मोक्षदा|श्रवणोपवासः|अद्य पारणम्|पारणम्|उपवासः');
  add('Taptha Mudra Dharana|Dadhi Vrata Begins|Payo Vrata begins|Dwidala Vrata|Chaaturmasya Vrata Ends|Chaaturmasya Vrata Begins|Shakha Vrata|Nishita Puja|Maha Punya Kala|Punya Kala|ingress|Parana after|Hari Vasara',
      'तप्तमुद्राधारणम्|दधिव्रतारम्भः|पयोव्रतारम्भः|द्विदलव्रतम्|चातुर्मास्यव्रतसमाप्तिः|चातुर्मास्यव्रतारम्भः|शाकव्रतम्|निशीथपूजा|महापुण्यकालः|पुण्यकालः|राशिप्रवेशः|पारणारम्भः|हरिवासरः');
  add("Observe Upavaasa today.|Perform Parana today.|Observe Upavaasa today. Ekadashi is valid at today's sunrise; the previous day was Dashami Viddha.|Observe Upavaasa on Dwadashi today because Ekadashi tithi was skipped (Tithi Kshaya).|Observe Upavaasa today on Dwadashi. The Ekadashi sunrise was Dashami Viddha.|Observe Upavaasa today and tomorrow. Ekadashi extends across two days.|Observe Upavaasa today and tomorrow. Dwadashi extends across two days, so this observance includes fasting on Ekadashi and the first Dwadashi day.|Observe Upavaasa today and tomorrow for the Shravanopavaasa observance.",
      'अद्य उपवासं करोतु।|अद्य पारणं करोतु।|अद्य उपवासं करोतु। अद्य सूर्योदयकाले शुद्धैकादशी वर्तते। ह्यः दशमीविद्धा आसीत्।|एकादशीतिथिक्षयात् अद्य द्वादश्याम् उपवासं करोतु।|एकादश्याः सूर्योदयकाले दशमीविद्धत्वात् अद्य द्वादश्याम् उपवासं करोतु।|एकादशी द्वौ दिवसौ व्याप्नोति। अतः अद्य श्वश्च उपवासं करोतु।|द्वादशी द्वौ दिवसौ व्याप्नोति। अतः अद्य एकादश्याम् श्वः प्रथमद्वादश्यां च उपवासं करोतु।|श्रवणोपवासार्थम् अद्य श्वश्च उपवासं करोतु।');
  add('Continue Upavaasa today. This is the second day of the two-day observance.|This is the Shravanopavaasa observance.|A valid Ekadashi sunrise is followed by Dwadashi at two consecutive sunrises.|Ekadashi is valid at two consecutive sunrises.|Observe Upavaasa today on Dwadashi.|Ekadashi did not occur at sunrise.|Note: Bhishma Panchaka Vrata starts today and runs through Kartika Purnima',
      'अद्यापि उपवासं करोतु। द्विदिनव्रतस्य द्वितीयो दिवसः।|इदं श्रवणोपवासव्रतम्।|शुद्धैकादश्यनन्तरं क्रमशः सूर्योदयद्वये द्वादशी वर्तते।|क्रमशः सूर्योदयद्वये शुद्धैकादशी वर्तते।|अद्य द्वादश्याम् उपवासं करोतु।|सूर्योदयकाले एकादशीतिथिः नासीत्।|सूचना — भीष्मपञ्चकव्रतम् अद्य आरभ्य कार्तिकपूर्णिमापर्यन्तं प्रचलति।');
  add('Observe Upavaasa today and continue tomorrow.|Observe Upavaasa today. Perform Nishita Puja tonight and break the fast after the regular morning Puja.',
      'अद्य श्वश्च उपवासं करोतु।|अद्य उपवासं करोतु। रात्रौ निशीथपूजां करोतु। श्वः प्रातर्नित्यपूजानन्तरं पारणं करोतु।');
  add('Sutaka begins|Sutaka ends|Grahana begins|Grahana ends|Grahana and Sutaka end|Not visible in your city. Sutaka is not applicable.|Penumbral lunar eclipse. Sutaka is not applicable.',
      'सूतकारम्भः|सूतकसमाप्तिः|ग्रहणारम्भः|ग्रहणसमाप्तिः|ग्रहणसूतकयोः समाप्तिः|भवतः नगरे इदं ग्रहणं न दृश्यते। सूतकं न प्रवर्तते।|इदम् उपच्छायाचन्द्रग्रहणम्। सूतकं न प्रवर्तते।');
  add('The usual Upakarma date is affected by a locally visible Chandra Grahana. Observe Yajur Upakarma today. You may also observe it on Bhadrapada Purnima.|The usual Upakarma date is affected by Sankramana. Observe Yajur Upakarma today. You may also observe it on Bhadrapada Purnima.|The usual Upakarma date is affected by Sankramana. Observe Rig Upakarma today.|If you already observed Yajur Upakarma on Shravana Shukla Panchami, you need not repeat it today.',
      'स्थानीयदृश्यचन्द्रग्रहणकारणात् उपाकर्मणः दिनाङ्कः परिवर्तितः। अद्य यजुर्वेदोपाकर्म करोतु। भाद्रपदपूर्णिमायामपि कर्तुं शक्यते।|संक्रमणकारणात् उपाकर्मणः दिनाङ्कः परिवर्तितः। अद्य यजुर्वेदोपाकर्म करोतु। भाद्रपदपूर्णिमायामपि कर्तुं शक्यते।|संक्रमणकारणात् उपाकर्मणः दिनाङ्कः परिवर्तितः। अद्य ऋग्वेदोपाकर्म करोतु।|श्रावणशुक्लपञ्चम्यां यजुर्वेदोपाकर्म कृतं चेत्, अद्य पुनः करणम् अनावश्यकम्।');
  add('Unable to load this Panchanga. Please refresh and try again.|Could not load the city list. Serve this folder through a local web server.|That city could not be found. Please choose your city below.|Permanent today link for this city copied.|City-specific link copied.|This browser cannot save your choice. Bookmark the city-specific link to return directly.',
      'पञ्चाङ्गम् अनुपलब्धम्। पृष्ठं नवीकृत्य पुनः प्रयतताम्।|नगरसूची अनुपलब्धा।|नगरं न प्राप्तम्। अधः स्वनगरं चिनोतु।|अस्य नगरस्य अद्यतनपञ्चाङ्गसङ्केतः प्रतिलिपीकृतः।|नगरस्य सङ्केतः प्रतिलिपीकृतः।|नगरचयनं सञ्चयितुं न शक्यते। पुनरागमनार्थं नगरसङ्केतं चिह्नितं करोतु।');
  add('Graha positions could not be loaded. Please refresh to try again.|Choose a valid date in 2026.|Choose a valid date in 2027.|Invalid date in link. Showing January 15, 2026.|Invalid date in link. Showing January 15, 2027.',
      'ग्रहस्थितयः अनुपलब्धाः। पृष्ठं नवीकृत्य पुनः प्रयतताम्।|2026-वर्षस्य वैधं दिनाङ्कं चिनोतु।|2027-वर्षस्य वैधं दिनाङ्कं चिनोतु।|अवैधो दिनाङ्कः। जनवरी 15, 2026 प्रदर्श्यते।|अवैधो दिनाङ्कः। जनवरी 15, 2027 प्रदर्श्यते।');

  const stars = new Map([['Jyeshtha', 'ज्येष्ठा'], ['Shravana', 'श्रवण'], ['Magha', 'मघा']]);
  const tokens = [...dictionary.keys()].sort((a, b) => b.length - a.length)
    .map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const phrases = new RegExp('\\b(?:' + tokens.join('|') + ')(?![A-Za-z])', 'g');
  const clock = String.raw`(\d{1,2}:\d{2}(?::\d{2})?)\s*([AP]M)(?:,\s*([A-Z][a-z]{2})\s+(\d{1,2}))?`;
  const clockText = (time, period, month, day) =>
    (month ? `${dictionary.get(month) ?? month} ${Number(day)}, ` : '') +
    `${dictionary.get(period)} ${time.replace(/^0/, '')}`;
  const dateText = (day, month, year) =>
    `${dictionary.get(month)} ${Number(day)}, ${year.length === 2 ? '20' + year : year}`;

  function timePhrases(text) {
    return text.replace(/\bupto Full Night\b/gi, 'सम्पूर्णरात्रौ')
      .replace(new RegExp(clock + String.raw`\s+(?:to|–)\s+(?:(\d{1,2})-([A-Z][a-z]{2})-(\d{2,4}),\s+)?` + clock, 'g'),
        (_, a, ap, am, ad, day, month, year, b, bp, bm, bd) =>
          `${clockText(a, ap, am, ad)} आरभ्य ${day ? dateText(day, month, year) + ', ' : ''}${clockText(b, bp, bm, bd)} पर्यन्तम्`)
      .replace(new RegExp(String.raw`\b(?:upto|until)\s+` + clock, 'gi'),
        (_, time, period, month, day) => `${clockText(time, period.toUpperCase(), month, day)} पर्यन्तम्`)
      .replace(new RegExp(clock, 'g'), (_, time, period, month, day) => clockText(time, period, month, day));
  }

  function translate(text, field) {
    const fast = /^Do not observe Upavaasa today\. Today is Dashami Viddha\. Observe Upavaasa on (\d{1,2})-([A-Z][a-z]{2})-(\d{2,4})( on Dwadashi)?\.$/.exec(text);
    if (fast) return `अद्य दशमीविद्धत्वात् उपवासं मा करोतु। ${dateText(...fast.slice(1, 4))}${fast[4] ? ' द्वादश्याम्' : ' दिनाङ्के'} उपवासं करोतु।`;
    const count = /^(\d+) matching places( · first 50 shown; type more to narrow the list)?$/.exec(text);
    if (count) return `${count[1]} स्थानानि प्राप्तानि${count[2] ? ' · प्रथमाणि 50 प्रदर्शितानि। अधिकानि अक्षराणि लिखतु।' : ''}`;
    const contextual = field === 'Nakshatra' ? stars : null;
    return dictionary.get(text) && !contextual ? dictionary.get(text) :
      timePhrases(text)
        .replace(/\b(\d{1,2})-([A-Z][a-z]{2})-(\d{2,4})\b/g, (_, ...args) => dateText(...args.slice(0, 3)))
        .replace(/(\d{2,4}) and (?=[A-Z][a-z]+|[\u0900-\u097f])/g, '$1 च ')
        .replace(phrases, key => contextual?.get(key) ?? dictionary.get(key));
  }

  function translateObservance(text) {
    const sankramana = /^Observe (.+ Sankramana) today\. Refer to the Punya Kala and Maha Punya Kala timings below for spiritual activities\.$/.exec(text);
    return dictionary.get(text) ?? (sankramana
      ? `अद्य ${translate(sankramana[1])} आचरतु। धार्मिकानुष्ठानार्थम् अधः प्रदत्तौ पुण्यकालं महापुण्यकालं च पश्यतु।`
      : translate(text));
  }

  // Names retain their established Kannada spellings, transcribed into Devanagari.
  function aradhaneName(text) {
    const name = /^\s*\((.+)\)$/.exec(text);
    const source = window.kannadaAradhane?.[name?.[1] ?? text];
    if (!source) return translate(text);
    const devanagari = source.replace(/[\u0c80-\u0cff]/g, char => {
      const mapped = String.fromCharCode(char.charCodeAt(0) - 0x380);
      return ({ '\u090e': 'ए', '\u0912': 'ओ', '\u0946': 'े', '\u094a': 'ो', '\u0933': 'ल' })[mapped] ?? mapped;
    }).replace(/ं(?=[कखगघ])/g, 'ङ्')
      .replace(/ं(?=[चछजझ])/g, 'ञ्')
      .replace(/ं(?=[टठडढ])/g, 'ण्')
      .replace(/ं(?=[तथदध])/g, 'न्')
      .replace(/ं(?=[पफबभ])/g, 'म्')
      .replace(/तीर्थरु(?=\s*-|$)/, 'तीर्थः')
      .replace(/दासरु$/, 'दासः')
      .replace(/आचार्यरु$/, 'आचार्यः')
      .replace(/- III$/, '- तृतीयः');
    return name ? ` (${devanagari})` : devanagari;
  }
  window.sanskritLanguage = { translate, translateObservance, aradhaneName };
})();
