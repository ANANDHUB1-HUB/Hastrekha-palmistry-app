// Hastrekha rulebook, lessons and sample reading. Every text is a pair: [English, Hindi].
// The rules are our own wording of commonly taught palmistry. They are tradition, not science.

const LINES = {
  heart:  {n:['Heart line','हृदय रेखा'], about:['Feelings and relationships','भावनाएँ और रिश्ते']},
  head:   {n:['Head line','मस्तिष्क रेखा'], about:['Thinking and decisions','सोच और निर्णय']},
  life:   {n:['Life line','जीवन रेखा'], about:['Energy and roots','ऊर्जा और जड़ें']},
  fate:   {n:['Fate line','भाग्य रेखा'], about:['Work and direction','काम और दिशा']},
  sun:    {n:['Sun line','सूर्य रेखा'], about:['Talent and recognition','प्रतिभा और पहचान']},
  bond:   {n:['Marriage line','विवाह रेखा'], about:['Close partnership','निकट साझेदारी']},
  shukra: {n:['Shukra mount','शुक्र पर्वत'], about:['Attraction and passion','आकर्षण और प्रेम']},
  kids:   {n:['Children lines','संतान रेखा'], about:['Family joy','पारिवारिक सुख']},
  shape:  {n:['Hand shape','हाथ का आकार'], about:['Basic nature','मूल स्वभाव']}
};

// line, feature, Samudrik view, Western view
const RULES = {
  h_index:['heart',['Ends below the index finger','तर्जनी के नीचे समाप्त'],
    ['Reaches the Guru mount: affection with principles, loyal and generous.','गुरु पर्वत तक पहुँचती है: सिद्धांतों वाला प्रेम, निष्ठावान और उदार।'],
    ['An idealist in love who expects a lot from people, and gives a lot.','प्रेम में आदर्शवादी, जो लोगों से बहुत चाहता है और बहुत देता भी है।']],
  h_middle:['heart',['Ends below the middle finger','मध्यमा के नीचे समाप्त'],
    ['Reaches the Shani mount: reserved feelings, shown through duty more than words.','शनि पर्वत तक पहुँचती है: संयमित भावनाएँ, जो शब्दों से अधिक कर्तव्य में दिखती हैं।'],
    ['Practical in love and careful to protect personal space.','प्रेम में व्यावहारिक और अपनी निजी जगह को लेकर सजग।']],
  h_between:['heart',['Ends between index and middle finger','तर्जनी और मध्यमा के बीच समाप्त'],
    ['Guru and Shani in balance: warm, but steady.','गुरु और शनि का संतुलन: स्नेही, पर स्थिर।'],
    ['Often called the balanced heart: caring without losing good sense.','इसे संतुलित हृदय कहा जाता है: स्नेह भी, समझदारी भी।']],
  h_straight:['heart',['Runs nearly straight','लगभग सीधी चलती है'],
    ['A calm mind in relationships; feelings are held within.','रिश्तों में शांत मन; भावनाएँ भीतर रहती हैं।'],
    ['Thinks before showing emotion.','भावना दिखाने से पहले सोचता है।']],
  d_straight:['head',['Runs straight across the palm','हथेली के आर-पार सीधी'],
    ['Clear, practical judgement, good with facts and trade.','स्पष्ट, व्यावहारिक बुद्धि; तथ्यों और व्यापार में कुशल।'],
    ['A logical, realistic thinker.','तार्किक और यथार्थवादी सोच।']],
  d_slope:['head',['Slopes down towards the Moon mount','चंद्र पर्वत की ओर झुकती है'],
    ['Touched by Chandra: imagination, art and intuition.','चंद्र का प्रभाव: कल्पना, कला और अंतर्ज्ञान।'],
    ['A creative mind that thinks in pictures and stories.','रचनात्मक मन, जो चित्रों और कहानियों में सोचता है।']],
  d_joined:['head',['Starts joined to the life line','जीवन रेखा से जुड़कर शुरू'],
    ['Careful and respectful of family; thinks before acting.','सावधान और परिवार का सम्मान करने वाला; सोचकर कदम उठाता है।'],
    ['Cautious early in life, confidence grows with experience.','शुरू में सतर्क, अनुभव के साथ आत्मविश्वास बढ़ता है।']],
  d_apart:['head',['Starts apart from the life line','जीवन रेखा से अलग शुरू'],
    ['Independent will from a young age.','कम उम्र से ही स्वतंत्र इच्छाशक्ति।'],
    ['Quick to decide and comfortable with risk.','जल्दी निर्णय लेने वाला और जोखिम में सहज।']],
  l_wide:['life',['Sweeps wide around the thumb','अंगूठे के चारों ओर चौड़ा घेरा'],
    ['A full Shukra mount: warmth, stamina and love of company.','भरा हुआ शुक्र पर्वत: स्नेह, दमखम और लोगों का साथ पसंद।'],
    ['Plenty of energy, and an open, generous way of living.','भरपूर ऊर्जा और खुला, उदार जीवन।']],
  l_close:['life',['Stays close to the thumb','अंगूठे के पास रहती है'],
    ['A quiet nature that prefers a small, trusted circle.','शांत स्वभाव, जिसे छोटा और भरोसेमंद दायरा पसंद है।'],
    ['Saves energy, chooses commitments with care.','ऊर्जा बचाता है, ज़िम्मेदारियाँ सोचकर चुनता है।']],
  l_deep:['life',['Deep and unbroken','गहरी और अखंड'],
    ['Strong roots, and steady support from family.','मज़बूत जड़ें और परिवार का स्थिर सहारा।'],
    ['Steady energy. It does not show how long anyone lives.','स्थिर ऊर्जा। यह आयु नहीं बताती।']],
  f_strong:['fate',['Rises clearly from the wrist','कलाई से साफ़ ऊपर उठती है'],
    ['Direction found early; steady rise through own effort.','दिशा जल्दी मिलती है; अपने परिश्रम से निरंतर उन्नति।'],
    ['A strong sense of purpose in work.','काम में उद्देश्य की गहरी भावना।']],
  f_moon:['fate',['Rises from the Moon mount','चंद्र पर्वत से उठती है'],
    ['Growth through people, public work or places away from home.','लोगों, सार्वजनिक काम या घर से दूर स्थानों से उन्नति।'],
    ['A path shaped by other people and by change.','ऐसा रास्ता जिसे लोग और बदलाव आकार देते हैं।']],
  f_life:['fate',['Rises from the life line','जीवन रेखा से उठती है'],
    ['Success built by one’s own hands, with family at the start.','अपने हाथों बनाई सफलता, शुरुआत में परिवार का साथ।'],
    ['The self-made line.','स्वयं के बल पर बनने वाली रेखा।']],
  f_late:['fate',['Begins in the middle of the palm','हथेली के बीच से शुरू'],
    ['Purpose becomes clear after a time of searching.','खोज के एक दौर के बाद उद्देश्य स्पष्ट होता है।'],
    ['A career that finds its shape later than others.','करियर जो औरों से थोड़ा बाद में आकार लेता है।']],
  f_none:['fate',['No clear fate line','स्पष्ट भाग्य रेखा नहीं'],
    ['Not unlucky: the person writes their own path by action.','अशुभ नहीं: व्यक्ति कर्म से अपना रास्ता लिखता है।'],
    ['A free path with many possible directions.','खुला रास्ता, जिसमें कई दिशाएँ संभव हैं।']],
  s_clear:['sun',['A clear line below the ring finger','अनामिका के नीचे स्पष्ट रेखा'],
    ['Surya’s favour: talent that others notice.','सूर्य की कृपा: प्रतिभा जिसे लोग पहचानते हैं।'],
    ['Creative satisfaction and a good name.','रचनात्मक संतोष और अच्छा नाम।']],
  s_none:['sun',['No clear sun line','स्पष्ट सूर्य रेखा नहीं'],
    ['Works quietly; respect comes from the work itself.','चुपचाप काम करता है; सम्मान काम से मिलता है।'],
    ['Does not need applause to keep going.','आगे बढ़ने के लिए तालियों की ज़रूरत नहीं।']],
  b_clear:['bond',['A clear short line below the little finger','कनिष्ठा के नीचे छोटी स्पष्ट रेखा'],
    ['Takes partnership seriously and values commitment.','साझेदारी को गंभीरता से लेता है, वचन को महत्व देता है।'],
    ['Forms deep, lasting bonds. It gives no number or date.','गहरे, टिकाऊ संबंध। यह कोई संख्या या तारीख़ नहीं बताती।']],
  b_early:['bond',['Marriage line close to the heart line','विवाह रेखा हृदय रेखा के पास'],
    ['An early match: about 21 to 25.','जल्दी विवाह का योग: लगभग 21 से 25।'],['Commits early in life.','जीवन में जल्दी साथ चुनता है।']],
  b_mid:['bond',['Marriage line midway to the little finger','विवाह रेखा बीच में'],
    ['Marriage in the middle time: about 25 to 29.','मध्यम समय में विवाह: लगभग 25 से 29।'],['Settles down after finding direction.','दिशा मिलने के बाद घर बसाता है।']],
  b_late:['bond',['Marriage line close to the little finger','विवाह रेखा कनिष्ठा के पास'],
    ['A later, well-chosen match: about 29 to 34.','देर से, सोच-समझकर विवाह: लगभग 29 से 34।'],['Waits for the right person.','सही व्यक्ति की प्रतीक्षा करता है।']],
  v_full:['shukra',['A full pad at the base of the thumb','अंगूठे के नीचे भरा हुआ उभार'],
    ['Strong Shukra: charm, attraction and deep romance.','बलवान शुक्र: आकर्षण, सौंदर्य और गहरा प्रेम।'],['A warm, passionate nature.','स्नेही और भावुक स्वभाव।']],
  v_soft:['shukra',['A flatter pad at the base of the thumb','अंगूठे के नीचे हल्का उभार'],
    ['Quiet Shukra: love grows slowly, through trust.','शांत शुक्र: प्रेम भरोसे से धीरे-धीरे बढ़ता है।'],['Tender, slow to open up.','कोमल, धीरे खुलने वाला।']],
  k_lines:['kids',['Fine upright lines above the marriage line','विवाह रेखा के ऊपर महीन खड़ी रेखाएँ'],
    ['Santan rekha: the joy of children and a lively home.','संतान रेखा: संतान का सुख और चहल-पहल भरा घर।'],['A natural with children.','बच्चों के साथ सहज।']],
  p_earth:['shape',['Square palm, short fingers','चौकोर हथेली, छोटी उँगलियाँ'],
    ['Prithvi nature: dependable, patient, hands-on.','पृथ्वी स्वभाव: भरोसेमंद, धैर्यवान, कर्मठ।'],
    ['The earth hand: practical and grounded.','पृथ्वी हाथ: व्यावहारिक और ज़मीन से जुड़ा।']],
  p_air:['shape',['Square palm, long fingers','चौकोर हथेली, लंबी उँगलियाँ'],
    ['Vayu nature: curious, talkative, quick to learn.','वायु स्वभाव: जिज्ञासु, मिलनसार, जल्दी सीखने वाला।'],
    ['The air hand: ideas and conversation.','वायु हाथ: विचार और बातचीत।']],
  p_water:['shape',['Long palm, long fingers','लंबी हथेली, लंबी उँगलियाँ'],
    ['Jal nature: sensitive, kind, artistic.','जल स्वभाव: संवेदनशील, दयालु, कलाप्रिय।'],
    ['The water hand: feeling and imagination.','जल हाथ: भावना और कल्पना।']],
  p_fire:['shape',['Long palm, short fingers','लंबी हथेली, छोटी उँगलियाँ'],
    ['Agni nature: bold, warm, always starting something.','अग्नि स्वभाव: साहसी, उत्साही, हमेशा कुछ नया शुरू करने वाला।'],
    ['The fire hand: drive and enthusiasm.','अग्नि हाथ: जोश और पहल।']]
};

// Four houses of our own, one for each hand shape: name, motto, funny truth, colour, emblem
const HOUSES = {
  p_earth:[['House Banyan','बरगद घराना'],['We were here first.','हम यहाँ सबसे पहले आए थे।'],['Carries a charger, safety pins and snacks for everyone. Has never once deleted a phone number.','सबके लिए चार्जर, सेफ़्टी पिन और नाश्ता रखता है। आज तक एक भी फ़ोन नंबर नहीं मिटाया।'],'#2f7a3a','<path d="M44 52h12v34H44zM30 50v30M70 50v30M37 50v20M63 50v20" fill="#8a4a22" stroke="#8a4a22" stroke-width="4"/><ellipse cx="50" cy="38" rx="36" ry="20" fill="#bfe08a"/>'],
  p_air:[['House Patang','पतंग घराना'],['We will reply later.','हम बाद में जवाब देंगे।'],['Has 47 tabs open and an opinion on each. Starts a story at 9, ends it at 11.','47 टैब खुले हैं और हर एक पर राय है। कहानी 9 बजे शुरू, 11 बजे ख़त्म।'],'#1b7fa6','<path d="M50 14l28 30-28 30-28-30z" fill="#f8b417"/><path d="M50 14v60M22 44h56" stroke="#c4221b" stroke-width="4"/><path d="M50 74q14 6 4 12t6 10" fill="none" stroke="#fff" stroke-width="4"/>'],
  p_water:[['House Barsaat','बरसात घराना'],['We are not crying. You are.','हम नहीं रो रहे। आप रो रहे हैं।'],['Cries at advertisements. Knows you are upset before you do, and has already ordered food.','विज्ञापन देखकर रोता है। आपसे पहले जान लेता है कि आप उदास हैं, और खाना मँगा चुका होता है।'],'#4a4f9c','<path d="M26 48a16 16 0 0 1 8-30 20 20 0 0 1 36 4 14 14 0 0 1 4 26z" fill="#fff"/><path d="M34 58l-5 14M50 58l-5 14M66 58l-5 14M42 76l-4 11M58 76l-4 11" stroke="#8fd3ee" stroke-width="6" stroke-linecap="round"/>'],
  p_fire:[['House Pataka','पटाखा घराना'],['Plan? What plan?','योजना? कौन सी योजना?'],['Says yes first and reads the message after. Walks fast even when there is nowhere to go.','पहले हाँ कहता है, संदेश बाद में पढ़ता है। कहीं जाना न हो तब भी तेज़ चलता है।'],'#b8390e','<path d="M36 46h28v40H36z" fill="#c4221b"/><path d="M36 58h28M36 72h28" stroke="#f8b417" stroke-width="5"/><path d="M50 46q0-12 10-14" fill="none" stroke="#fff" stroke-width="4"/><path d="M66 12l3 11 11 3-11 3-3 11-3-11-11-3 11-3z" fill="#f8b417"/>']
};
// famous for, best friend, friendly rival
const HOUSE_MORE = {
  p_earth:[['Turning up on time and fixing things quietly','समय पर पहुँचना और चुपचाप सब ठीक कर देना'],'p_water','p_air'],
  p_air:[['Talking their way out of anything','बातों से किसी भी मुश्किल से निकल आना'],'p_fire','p_earth'],
  p_water:[['The best hugs and the longest voice notes','सबसे अच्छी झप्पी और सबसे लंबे वॉइस नोट'],'p_earth','p_fire'],
  p_fire:[['Starting things nobody else dares to','वह शुरू करना जिसकी हिम्मत कोई नहीं करता'],'p_air','p_water']
};
const PARENT_LINES = {heart:['Heart','दिल'],head:['Brain','दिमाग़'],life:['Energy','ऊर्जा'],fate:['Ambition','महत्वाकांक्षा'],shape:['Hand shape','हाथ का आकार']};

// Ruling planet, by birth number: day, number and colour
const PLANETS = {
  guru:[['Guru','गुरु'],['Jupiter','बृहस्पति'],['The born teacher. People come to you for advice.','जन्मजात मार्गदर्शक। लोग आपसे सलाह लेने आते हैं।'],['Thursday','गुरुवार'],3,['Yellow','पीला'],'#f8c51c'],
  shani:[['Shani','शनि'],['Saturn','शनि ग्रह'],['The slow fire. You win when others get tired.','धीमी आग। जब बाक़ी थक जाते हैं, तब आप जीतते हैं।'],['Saturday','शनिवार'],8,['Dark blue','गहरा नीला'],'#243b78'],
  surya:[['Surya','सूर्य'],['Sun','सूर्य ग्रह'],['The one they look at. You were not made for the back row.','जिस पर नज़र टिकती है। आप पिछली क़तार के लिए नहीं बने।'],['Sunday','रविवार'],1,['Orange','नारंगी'],'#f07a13'],
  budh:[['Budh','बुध'],['Mercury','बुध ग्रह'],['The quick tongue. You can talk your way into any room.','तेज़ ज़ुबान। बातों से आप किसी भी दरवाज़े को खोल लेते हैं।'],['Wednesday','बुधवार'],5,['Green','हरा'],'#23894a'],
  shukra:[['Shukra','शुक्र'],['Venus','शुक्र ग्रह'],['The magnet. Charm follows you without effort.','चुंबक। आकर्षण बिना कोशिश आपके साथ चलता है।'],['Friday','शुक्रवार'],6,['Pink','गुलाबी'],'#e0679b'],
  mangal:[['Mangal','मंगल'],['Mars','मंगल ग्रह'],['The warrior. Say it cannot be done, and you start.','योद्धा। कोई कहे नहीं हो सकता, तो आप शुरू कर देते हैं।'],['Tuesday','मंगलवार'],9,['Red','लाल'],'#c4221b'],
  chandra:[['Chandra','चंद्र'],['Moon','चंद्रमा'],['The dreamer who feels everything before it happens.','स्वप्नद्रष्टा, जो सब कुछ होने से पहले महसूस कर लेता है।'],['Monday','सोमवार'],2,['White','सफ़ेद'],'#e9edf2'],
  rahu:[['Rahu','राहु'],['North node of the Moon','छाया ग्रह'],['The rule breaker. You see the way out that others miss.','नियम तोड़ने वाला। आपको वह रास्ता दिखता है जो औरों को नहीं दिखता।'],['Saturday','शनिवार'],4,['Smoky blue','धुएँ जैसा नीला'],'#46607c'],
  ketu:[['Ketu','केतु'],['South node of the Moon','छाया ग्रह'],['The old soul. You know things nobody taught you.','पुरानी आत्मा। आप वह जानते हैं जो किसी ने सिखाया नहीं।'],['Tuesday','मंगलवार'],7,['Grey','स्लेटी'],'#666a73']
};
// Birth number (mulank): add the digits of the birth day until one is left. Each number has one planet.
const mulank = day => (day - 1) % 9 + 1;
const planetOf = day => Object.keys(PLANETS).find(k => PLANETS[k][4] === mulank(day));

const MOUNTS = [
  ['Guru',['Jupiter','गुरु'],136,300],['Shani',['Saturn','शनि'],190,290],['Surya',['Sun','सूर्य'],243,294],
  ['Budh',['Mercury','बुध'],292,308],['Shukra',['Venus','शुक्र'],138,428],['Mangal',['Mars','मंगल'],290,372],['Chandra',['Moon','चंद्र'],272,452]
];

const LESSONS = [
 {id:'hand',show:['shape'],t:['The hand itself','हाथ की पहचान'],
  p:[['Start with the shape, before any line. Compare the palm’s length with its width, then the middle finger’s length with the palm.','किसी रेखा से पहले आकार देखें। हथेली की लंबाई और चौड़ाई की तुलना करें, फिर मध्यमा और हथेली की।'],
     ['Four types are taught: earth, air, water and fire. Most real hands are a mix.','चार प्रकार सिखाए जाते हैं: पृथ्वी, वायु, जल और अग्नि। अधिकतर हाथ मिले-जुले होते हैं।'],
     ['Which hand? Many Indian teachers read the right hand for men and the left for women. Many modern readers use both: the less used hand for nature, the writing hand for what you made of it.','कौन सा हाथ? कई भारतीय आचार्य पुरुष का दायाँ और स्त्री का बायाँ हाथ देखते हैं। आज कई लोग दोनों देखते हैं: कम उपयोग वाला हाथ स्वभाव के लिए, लिखने वाला हाथ कर्म के लिए।']],
  q:[[['What should you look at first?','सबसे पहले क्या देखना चाहिए?'],[['The marriage line','विवाह रेखा'],['The shape of the hand','हाथ का आकार'],['The nails','नाखून']],1],
     [['Square palm with long fingers is called','चौकोर हथेली और लंबी उँगलियाँ कहलाती हैं'],[['Air hand','वायु हाथ'],['Fire hand','अग्नि हाथ'],['Earth hand','पृथ्वी हाथ']],0]]},
 {id:'heart',show:['heart'],t:['Heart line','हृदय रेखा'],
  p:[['The highest of the three big lines. It starts at the edge below the little finger and runs towards the index finger.','तीन बड़ी रेखाओं में सबसे ऊपर। यह कनिष्ठा के नीचे किनारे से शुरू होकर तर्जनी की ओर जाती है।'],
     ['Its ending matters most. Below the index finger means idealism; below the middle finger means reserve.','इसका अंत सबसे महत्वपूर्ण है। तर्जनी के नीचे अंत आदर्शवाद, मध्यमा के नीचे अंत संयम बताता है।'],
     ['A point where traditions differ: several older Indian texts call this the ayu rekha and read life from it, not love.','यहाँ परंपराएँ अलग हैं: कई पुराने भारतीय ग्रंथ इसे आयु रेखा कहते हैं और इससे प्रेम नहीं, जीवन देखते हैं।']],
  q:[[['Where does the heart line start?','हृदय रेखा कहाँ से शुरू होती है?'],[['Below the little finger, at the edge','कनिष्ठा के नीचे किनारे से'],['At the wrist','कलाई से'],['At the thumb tip','अंगूठे की नोक से']],0],
     [['Ending below the index finger suggests','तर्जनी के नीचे अंत का अर्थ है'],[['A reserved nature','संयमित स्वभाव'],['Love of trade','व्यापार से लगाव'],['An idealist in love','प्रेम में आदर्शवादी']],2]]},
 {id:'head',show:['head'],t:['Head line','मस्तिष्क रेखा'],
  p:[['It begins between the thumb and index finger and crosses the middle of the palm.','यह अंगूठे और तर्जनी के बीच से शुरू होकर हथेली के बीच से गुज़रती है।'],
     ['Straight means practical thinking. Sloping down towards the Moon mount means imagination.','सीधी रेखा व्यावहारिक सोच बताती है। चंद्र पर्वत की ओर झुकी रेखा कल्पना बताती है।'],
     ['Look at the start. Joined to the life line means caution; a gap means independence.','शुरुआत देखें। जीवन रेखा से जुड़ी हो तो सावधानी; अलग हो तो स्वतंत्रता।']],
  q:[[['A head line sloping to the Moon mount suggests','चंद्र पर्वत की ओर झुकी मस्तिष्क रेखा बताती है'],[['Imagination','कल्पना'],['Strict logic','कठोर तर्क'],['Caution','सावधानी']],0],
     [['A gap between head and life line suggests','मस्तिष्क और जीवन रेखा के बीच दूरी बताती है'],[['Shyness','संकोच'],['Independence','स्वतंत्रता'],['Poor memory','कमज़ोर याददाश्त']],1]]},
 {id:'life',show:['life'],t:['Life line','जीवन रेखा'],
  p:[['It curves around the base of the thumb, down towards the wrist.','यह अंगूठे के आधार के चारों ओर मुड़ती हुई कलाई की ओर जाती है।'],
     ['A wide curve means warmth and energy. A close curve means a quiet, careful nature.','चौड़ा घेरा स्नेह और ऊर्जा बताता है। पास का घेरा शांत और सावधान स्वभाव।'],
     ['The biggest myth in palmistry: a short life line does not mean a short life. Never tell anyone that it does.','सबसे बड़ा भ्रम: छोटी जीवन रेखा का मतलब छोटा जीवन नहीं है। किसी से ऐसा कभी न कहें।']],
  q:[[['A short life line means','छोटी जीवन रेखा का अर्थ है'],[['A short life','छोटा जीवन'],['Bad luck','दुर्भाग्य'],['Nothing about lifespan','आयु के बारे में कुछ नहीं']],2],
     [['The life line curves around','जीवन रेखा किसके चारों ओर मुड़ती है?'],[['The little finger','कनिष्ठा'],['The base of the thumb','अंगूठे का आधार'],['The middle finger','मध्यमा']],1]]},
 {id:'fate',show:['fate','sun'],t:['Fate and sun lines','भाग्य और सूर्य रेखा'],
  p:[['The fate line climbs from near the wrist towards the middle finger. It is read for work and direction.','भाग्य रेखा कलाई के पास से मध्यमा की ओर चढ़ती है। इससे काम और दिशा देखी जाती है।'],
     ['Where it starts tells the story: the wrist for early direction, the Moon mount for help from people, mid-palm for purpose found later.','इसकी शुरुआत कहानी बताती है: कलाई से हो तो जल्दी दिशा, चंद्र पर्वत से हो तो लोगों का सहयोग, बीच हथेली से हो तो बाद में मिला उद्देश्य।'],
     ['The sun line runs beside it, up to the ring finger. Many people have neither line, and tradition does not call that unlucky.','सूर्य रेखा इसके पास अनामिका की ओर जाती है। बहुत से लोगों में दोनों नहीं होतीं, और परंपरा इसे अशुभ नहीं मानती।']],
  q:[[['The fate line climbs towards the','भाग्य रेखा किस ओर चढ़ती है?'],[['Middle finger','मध्यमा'],['Thumb','अंगूठा'],['Little finger','कनिष्ठा']],0],
     [['No fate line means','भाग्य रेखा न होने का अर्थ है'],[['No career','करियर नहीं'],['Bad fate','बुरा भाग्य'],['You make your own path','आप अपना रास्ता बनाते हैं']],2]]},
 {id:'mounts',show:['mounts'],t:['Mounts and signs','पर्वत और चिह्न'],
  p:[['Mounts are the raised pads of the palm, named after planets. A fuller mount means that planet’s quality is stronger.','हथेली के उभरे हिस्से पर्वत कहलाते हैं और ग्रहों के नाम पर हैं। अधिक उभरा पर्वत उस ग्रह के गुण को प्रबल बताता है।'],
     ['Guru: ambition. Shani: discipline. Surya: talent. Budh: speech and trade. Shukra: warmth. Mangal: courage. Chandra: imagination.','गुरु: महत्वाकांक्षा। शनि: अनुशासन। सूर्य: प्रतिभा। बुध: वाणी और व्यापार। शुक्र: स्नेह। मंगल: साहस। चंद्र: कल्पना।'],
     ['Samudrik Shastra also reads signs made by small lines. The fish (matsya) and trident (trishul) are considered very lucky.','सामुद्रिक शास्त्र छोटी रेखाओं से बने चिह्न भी देखता है। मत्स्य (मछली) और त्रिशूल बहुत शुभ माने जाते हैं।']],
  q:[[['Which mount is at the base of the thumb?','अंगूठे के आधार पर कौन सा पर्वत है?'],[['Guru (Jupiter)','गुरु'],['Shukra (Venus)','शुक्र'],['Chandra (Moon)','चंद्र']],1],
     [['Budh (Mercury) is read for','बुध पर्वत से देखा जाता है'],[['Speech and trade','वाणी और व्यापार'],['Courage','साहस'],['Discipline','अनुशासन']],0]]}
];

// Shapes on the illustrated hand (viewBox 0 0 400 560, a left hand seen by its owner)
const ART = {
  heart:[[318,344],[268,352],[214,338],[172,316],[150,292]],
  head:[[116,344],[166,348],[214,364],[258,392],[288,420]],
  life:[[116,342],[160,362],[188,408],[192,460],[176,512]],
  fate:[[216,512],[212,450],[206,390],[199,330],[194,284]],
  sun:[[250,436],[252,390],[250,340],[246,290]],
  bond:[[322,322],[308,320],[294,319]]
};
const VARIANTS = {
  heart:{h_index:[[318,344],[268,352],[206,338],[160,314],[134,290]],h_middle:[[318,344],[276,350],[238,338],[208,316],[194,290]],h_straight:[[318,344],[260,340],[200,334],[134,328]]},
  head:{d_straight:[[116,350],[170,358],[230,366],[298,376]],d_slope:[[116,350],[166,362],[214,390],[252,430],[272,468]]},
  life:{l_wide:[[116,346],[168,366],[202,412],[206,466],[188,514]],l_close:[[116,346],[142,372],[156,416],[158,466],[152,512]]},
  fate:{f_strong:[[218,514],[214,450],[206,380],[194,284]],f_late:[[212,404],[206,360],[199,318],[194,284]],f_none:null}
};

const SAMPLE = {
  headline:['A thinker with a warm heart, who builds slowly and keeps what they build.','स्नेही हृदय वाला विचारक, जो धीरे बनाता है और बनाए हुए को सँभालता है।'],
  strengths:[['Loyal','निष्ठावान'],['Imaginative','कल्पनाशील'],['Steady','स्थिर']],
  element:'p_air',
  seen:{heart:['A long curve that ends near the index finger.','एक लंबा घुमाव जो तर्जनी के पास समाप्त होता है।'],head:['It starts with the life line, then slopes down.','जीवन रेखा के साथ शुरू होकर नीचे झुकती है।'],life:['A full, unbroken arc around the thumb.','अंगूठे के चारों ओर पूरा, अखंड घेरा।'],fate:['A clear climb from the wrist to the middle finger.','कलाई से मध्यमा तक साफ़ चढ़ाव।'],sun:['A lighter line below the ring finger.','अनामिका के नीचे एक हल्की रेखा।'],shape:['A square palm with long fingers.','चौकोर हथेली और लंबी उँगलियाँ।']},
  age:21,
  // line: rule, nature, before, ahead, short
  says:{
   heart:['h_index',['You love fully, and you never play games.','आप पूरे दिल से प्रेम करते हैं, खेल नहीं खेलते।'],['Someone you trusted did not value you. You learned from it.','किसी अपने ने आपकी कद्र नहीं की। आपने उससे सीखा।'],['The one who matches your loyalty is coming.','आपकी निष्ठा के बराबर का साथी आने वाला है।'],['True love, one person','सच्चा प्रेम, एक ही साथी']],
   head:['d_slope',['You think in pictures. Ideas come to you at night.','आप चित्रों में सोचते हैं। विचार रात को आते हैं।'],['People called you a dreamer.','लोगों ने आपको सपने देखने वाला कहा।'],['One of those ideas will become your work.','उन्हीं में से एक विचार आपका काम बनेगा।'],['Creative mind, big idea','रचनात्मक मन, बड़ा विचार']],
   life:['l_wide',['You have more stamina than you show.','आपमें जितना दिखता है उससे अधिक दम है।'],['Family stood behind you in a hard year.','कठिन साल में परिवार साथ खड़ा रहा।'],['A move to a new city opens your life up.','नए शहर में जाना आपका जीवन खोल देगा।'],['Strong energy, new city','भरपूर ऊर्जा, नया शहर']],
   fate:['f_strong',['You cannot sit idle. You need a goal.','आप खाली नहीं बैठ सकते। आपको लक्ष्य चाहिए।'],['You worked hard and others took the credit.','मेहनत आपने की, श्रेय औरों ने लिया।'],['Your big rise comes between 28 and 33.','बड़ी उन्नति 28 से 33 के बीच आती है।'],['Big rise at 28 to 33','28 से 33 में बड़ी उन्नति']],
   sun:['s_clear',['People notice you when you enter a room.','आप कमरे में आते हैं तो लोग देखते हैं।'],['Your talent was seen late.','आपकी प्रतिभा देर से पहचानी गई।'],['Your name will be known in your field.','आपके क्षेत्र में आपका नाम होगा।'],['Name and respect','नाम और सम्मान']]
  },
  topics:[
   ['love','h_index',['One deep love, not many small ones. It starts as friendship.','कई छोटे नहीं, एक गहरा प्रेम। शुरुआत दोस्ती से होगी।']],
   ['partner','f_strong',['Calm, clever and a little stubborn. You meet through work or study.','शांत, समझदार और थोड़ा ज़िद्दी। मुलाकात काम या पढ़ाई से होगी।']],
   ['marriage','b_mid',['A love match that the family blesses. The bond grows stronger after the second year.','प्रेम विवाह, जिसे परिवार का आशीर्वाद मिलेगा। दूसरे साल के बाद रिश्ता और गहरा होगा।']],
   ['children','k_lines',['Santan rekha shows a lively home and a child who takes after you.','संतान रेखा चहल-पहल भरा घर और आप जैसा बच्चा दिखाती है।']],
   ['career','f_strong',['You will lead people. Your own venture suits you more than a desk job.','आप लोगों का नेतृत्व करेंगे। नौकरी से अधिक अपना काम आपको जँचता है।']],
   ['money','s_clear',['Slow at first, then steady. Money follows your name.','पहले धीरे, फिर लगातार। धन आपके नाम के पीछे आएगा।']]
  ],
  planet:'guru', day:12,
  film:[['Der Se, Dhoom Se','देर से, धूम से'],['They laughed at the interval. They stood up at the end.','इंटरवल में सब हँसे थे। अंत में सब खड़े हो गए।']],
  meters:{love:5,luck:3,fame:4,courage:4,money:3},
  secrets:{hide:['You say “I am fine” when you are not. Only one person knows it.','आप ठीक न होने पर भी कहते हैं "मैं ठीक हूँ"। यह सिर्फ़ एक इंसान जानता है।'],weak:['You forgive too fast. The same person has hurt you twice.','आप जल्दी माफ़ कर देते हैं। एक ही इंसान ने दो बार दुख दिया है।'],notice:['Your eyes. People remember how you listened to them.','आपकी आँखें। लोग याद रखते हैं कि आपने उन्हें कैसे सुना।'],scene:['Rain, a late train, one shared umbrella. You will argue first and laugh later.','बारिश, देर से आई ट्रेन, एक साझा छाता। पहले बहस होगी, फिर हँसी।']},
  ages:{meet:[23,25],marry:[26,29],rise:[28,33]},
  timeline:[[21,23,['A new skill changes your direction','नया हुनर दिशा बदलता है']],[23,25,['You meet someone who stays','कोई मिलता है जो साथ रहता है']],[26,29,['Marriage and a new home','विवाह और नया घर']],[28,33,['The big rise in your work','काम में बड़ी उन्नति']]],
  upay:[['Finish one idea before you start the next','नया शुरू करने से पहले एक विचार पूरा करें'],['Say what you feel within the day','जो महसूस करें, उसी दिन कह दें'],['Rise early on Sundays, the day of Surya','सूर्य के दिन, रविवार को जल्दी उठें']],
  extra:{
   secrets:{past:['A goodbye from years ago still visits you at night. You have forgiven them. Now forgive yourself.','बरसों पुरानी एक विदाई आज भी रात को याद आती है। उन्हें माफ़ कर दिया, अब ख़ुद को भी कर दीजिए।'],admirer:['Someone reads your messages twice and pretends they did not. They are closer than you think.','कोई आपके संदेश दो बार पढ़ता है और दिखाता नहीं। वह आपकी सोच से ज़्यादा पास है।'],soon:['An old contact returns with an offer. Say yes to the meeting, and take your time on the rest.','एक पुराना परिचित प्रस्ताव लेकर लौटेगा। मिलने के लिए हाँ कहिए, बाक़ी पर समय लीजिए।'],twist:['The thing you do for fun will one day pay you better than the thing you studied.','जो काम आप शौक़ से करते हैं, वह एक दिन पढ़ाई से ज़्यादा कमाकर देगा।']},
   today:{doit:[['Send the message you have been drafting in your head','वह संदेश भेजिए जो मन में कब से लिख रहे हैं'],['Work on your big idea for 30 minutes before you open any app','कोई ऐप खोलने से पहले 30 मिनट अपने बड़े विचार पर काम करें'],['Thank one person who helped you quietly','चुपचाप मदद करने वाले एक इंसान को धन्यवाद कहें']],avoid:['Saying yes just to be nice','सिर्फ़ अच्छा दिखने के लिए हाँ कहना'],time:['9 to 11 in the morning','सुबह 9 से 11 बजे']},
   change:[[['Starting five ideas at once','एक साथ पाँच विचार शुरू करना'],['One idea, finished and shown to people','एक विचार, पूरा करके लोगों को दिखाना']],[['Hiding it when you are hurt','दुख होने पर छिपाना'],['Saying it calmly the same day','उसी दिन शांति से कह देना']],[['Waiting to be noticed','पहचाने जाने का इंतज़ार'],['Showing your work every week','हर हफ़्ते अपना काम दिखाना']]],
   steps:[['Write your one goal on paper and keep it where you sleep','अपना एक लक्ष्य काग़ज़ पर लिखकर सोने की जगह रखें'],['Show a rough version of your idea to three people','अपने विचार का कच्चा रूप तीन लोगों को दिखाएँ'],['Learn the one skill your idea is missing','वह एक हुनर सीखें जिसकी आपके विचार को ज़रूरत है'],['Lead one real project with your name on it','अपने नाम से एक असली प्रोजेक्ट का नेतृत्व करें']],
   practice:[[10,['Sit quietly and plan the day','शांत बैठकर दिन की योजना बनाएँ']],[30,['Deep work on your one goal, phone away','फ़ोन दूर रखकर एक लक्ष्य पर गहरा काम']],[5,['Write one win and one lesson at night','रात को एक जीत और एक सीख लिखें']]]
  },
  verdict:{
   agree:[['A loyal heart that puts principles first','निष्ठावान दिल, जो सिद्धांतों को पहले रखता है'],['A creative mind with strong ideas','मज़बूत विचारों वाला रचनात्मक मन'],['Success built by their own effort','अपने परिश्रम से बनी सफलता']],
   differ:[[['The top line','सबसे ऊपर की रेखा'],['Ayu rekha: it speaks of life','आयु रेखा: यह जीवन की बात करती है'],['Heart line: it speaks of love','हृदय रेखा: यह प्रेम की बात करती है']],[['Imagination beside a strong fate line','मज़बूत भाग्य रेखा के साथ कल्पना'],['A blessing: the dream gets built','वरदान: सपना साकार होता है'],['A pull between dreaming and doing','सपने और काम के बीच खिंचाव']]],
   final:['Love with your whole heart, but give your best idea a deadline. That idea is your rise.','पूरे दिल से प्रेम कीजिए, पर अपने सबसे अच्छे विचार को एक समय-सीमा दीजिए। वही विचार आपकी उन्नति है।']
  },
  debate:[
   ['s',['This line that you call the heart line, several of our older texts call ayu rekha. We read life from it, not romance.','जिसे आप हृदय रेखा कहते हैं, हमारे कई पुराने ग्रंथ उसे आयु रेखा कहते हैं। हम इससे प्रेम नहीं, जीवन देखते हैं।']],
   ['w',['And we read affection. But look where it ends: below the index finger. An idealist, I say.','और हम स्नेह देखते हैं। पर देखिए यह कहाँ समाप्त होती है: तर्जनी के नीचे। मैं कहूँगा, आदर्शवादी।']],
   ['s',['There we agree. That is Guru’s mount. Principles come first for this person.','यहाँ हम सहमत हैं। वह गुरु पर्वत है। इस व्यक्ति के लिए सिद्धांत पहले हैं।']],
   ['w',['But that sloping head line worries me. So much imagination beside so strong a fate line?','पर यह झुकी मस्तिष्क रेखा मुझे सोच में डालती है। इतनी कल्पना, और साथ में इतनी मज़बूत भाग्य रेखा?']],
   ['s',['Chandra dreams, Shani works. When both are present, the dream gets built.','चंद्र स्वप्न देखता है, शनि परिश्रम करता है। दोनों हों तो स्वप्न साकार होता है।']]
  ]
};
// Palm Match: six areas, six points each, 36 in all
const AREAS = {heart:['Heart','दिल'],mind:['Mind','सोच'],energy:['Energy','ऊर्जा'],goals:['Goals','लक्ष्य'],fun:['Fun','मस्ती'],peace:['Making up','सुलह']};
const MATCH = {sample:true, names:['Asha','Kabir'], type:'friends', title:['Chai and Thunder','चाय और तूफ़ान'],
  line:['You two can turn a missed bus into the best evening of the year.','आप दोनों छूटी हुई बस को भी साल की सबसे अच्छी शाम बना सकते हैं।'],
  areas:{heart:[5,['Two loyal heart lines. Neither forgets a birthday.','दो निष्ठावान हृदय रेखाएँ। कोई जन्मदिन नहीं भूलता।']],mind:[3,['One dreams, one counts. You need each other.','एक सपने देखता है, एक हिसाब। दोनों को एक-दूसरे की ज़रूरत है।']],energy:[6,['Two wide life lines. Sleep is optional.','दो चौड़ी जीवन रेखाएँ। नींद ज़रूरी नहीं।']],goals:[4,['Different roads, same hunger.','रास्ते अलग, भूख एक।']],fun:[6,['Your inside jokes need a dictionary.','आपके मज़ाक़ समझने को शब्दकोश चाहिए।']],peace:[4,['A fight lasts one evening, never two.','झगड़ा एक शाम चलता है, दो नहीं।']]},
  who:[[['Says sorry first','पहले सॉरी कौन कहता है'],0],[['Spends more','ज़्यादा ख़र्च कौन करता है'],1],[['Plans the trip','घूमने की योजना कौन बनाता है'],0],[['Arrives late','देर से कौन आता है'],1],[['Remembers everything','सब कुछ किसे याद रहता है'],0]],
  clash:['Kabir says “leaving now” from his bed. Asha is already there.','कबीर बिस्तर से कहता है "निकल गया"। आशा पहुँच चुकी होती है।'],
  soon:['A small plan made as a joke becomes a real trip.','मज़ाक़ में बनी छोटी योजना सच की यात्रा बनेगी।'],
  tip:['Once a week, one full hour with both phones face down.','हफ़्ते में एक बार, एक पूरा घंटा, दोनों फ़ोन उलटे रखकर।']};

// Invented characters for the "Whose hand is this?" game. No real people.
// name, who they are (the clue), story after solving, lines, colour, emblem
const CHARS = {
  star:[['The film star','फ़िल्मी सितारा'],['All heart and imagination. Years of struggle, then sudden fame.','दिल और कल्पना से भरा। बरसों का संघर्ष, फिर अचानक शोहरत।'],['Played a tree in his first film. Now the whole cinema whistles when he walks in.','पहली फ़िल्म में पेड़ बना था। अब उसके आते ही पूरा हॉल सीटी बजाता है।'],['h_index','d_slope','l_wide','f_late'],'#7a1f6b','<path d="M50 14l10 24 26 2-20 17 7 26-23-14-23 14 7-26-20-17 26-2z" fill="#f8b417"/>'],
  captain:[['The cricket captain','क्रिकेट कप्तान'],['Cool feelings, sharp planning, endless energy. Knew the goal since childhood.','ठंडा दिमाग, पैनी योजना, अटूट ऊर्जा। बचपन से लक्ष्य पता था।'],['Needs 12 off the last over? She yawns, adjusts her gloves and finishes it in two balls.','आख़िरी ओवर में 12 चाहिए? वह जम्हाई लेती है, दस्ताने ठीक करती है और दो गेंदों में खेल ख़त्म।'],['h_middle','d_straight','l_wide','f_strong'],'#1c5c3a','<path d="M62 12l12 6-30 56-14-7z" fill="#e8c48a"/><path d="M62 12l12 6 5-11-11-5z" fill="#2d0a10"/><circle cx="72" cy="70" r="12" fill="#c4221b" stroke="#fff" stroke-width="2"/>'],
  founder:[['The startup founder','स्टार्टअप संस्थापक'],['Hides feelings, loves numbers, never tired. No fixed path at all.','भावनाएँ छिपाता है, आँकड़ों से प्यार, कभी थकता नहीं। कोई तय रास्ता नहीं।'],['Four ideas failed. The fifth delivers hot chai in eight minutes, and nobody laughs now.','चार आइडिया फ़ेल हुए। पाँचवाँ आठ मिनट में गर्म चाय पहुँचाता है, अब कोई नहीं हँसता।'],['h_straight','d_straight','l_wide','f_none'],'#12507a','<path d="M50 8q20 20 14 50H36Q30 28 50 8z" fill="#fff"/><circle cx="50" cy="34" r="7" fill="#12507a"/><path d="M36 46L22 66l15-6zM64 46l14 20-15-6z" fill="#c4221b"/><path d="M42 62h16l-8 26z" fill="#f8b417"/>'],
  poet:[['The poet','कवि'],['Loves deeply, dreams all day, keeps to a small circle. Follows no plan.','गहरा प्रेम, दिन भर सपने, छोटा सा दायरा। कोई योजना नहीं।'],['Missed three trains while finishing one line. The line was worth it.','एक पंक्ति पूरी करने में तीन ट्रेनें छूट गईं। पंक्ति इसके लायक़ थी।'],['h_index','d_slope','l_close','f_none'],'#3a3f8f','<path d="M80 12Q40 20 28 62l8 6Q74 56 80 12z" fill="#fff"/><path d="M72 22L20 88" stroke="#2d0a10" stroke-width="4" stroke-linecap="round"/>'],
  scientist:[['The space scientist','अंतरिक्ष वैज्ञानिक'],['Calm, logical, private. One mission from the very start.','शांत, तार्किक, अपने में रहने वाली। शुरू से एक ही लक्ष्य।'],['Counted stars on the terrace at six. Now counts down launches.','छह साल की उम्र में छत पर तारे गिनती थी। अब लॉन्च की उलटी गिनती करती है।'],['h_straight','d_straight','l_close','f_strong'],'#1b2a55','<circle cx="50" cy="50" r="20" fill="#f8b417"/><ellipse cx="50" cy="50" rx="42" ry="12" fill="none" stroke="#fff" stroke-width="5" transform="rotate(-20 50 50)"/>'],
  chef:[['The dhaba queen','ढाबे की रानी'],['Loves people, counts every rupee, never sits. Found her calling late.','लोगों से प्यार, हर रुपये का हिसाब, कभी बैठती नहीं। मंज़िल देर से मिली।'],['Left a bank job at 38 to fry parathas. Trucks now change their route for her.','38 में बैंक छोड़कर पराठे बनाने लगी। अब ट्रक उसके लिए रास्ता बदलते हैं।'],['h_index','d_straight','l_wide','f_late'],'#a4480f','<ellipse cx="46" cy="58" rx="34" ry="18" fill="#2d0a10"/><ellipse cx="46" cy="54" rx="26" ry="12" fill="#f0c268"/><path d="M78 52l18-12" stroke="#2d0a10" stroke-width="8" stroke-linecap="round"/><path d="M36 30q-6-8 0-16M52 30q-6-8 0-16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'],
  spy:[['The detective','जासूस'],['Guards the heart, imagines every angle, trusts few. Purpose came midway.','दिल पर पहरा, हर पहलू की कल्पना, कम लोगों पर भरोसा। उद्देश्य बीच में मिला।'],['Solved the case of the missing mangoes. It was grandfather. It is always grandfather.','ग़ायब आमों का केस सुलझाया। दादाजी निकले। हमेशा दादाजी ही होते हैं।'],['h_middle','d_slope','l_close','f_late'],'#3d3a36','<circle cx="42" cy="42" r="24" fill="#cfe8f2" stroke="#f8b417" stroke-width="8"/><path d="M60 60l26 26" stroke="#f8b417" stroke-width="11" stroke-linecap="round"/>'],
  singer:[['The classical singer','शास्त्रीय गायिका'],['A devoted heart, a dreaming mind, a quiet life. Destined from childhood.','समर्पित दिल, स्वप्निल मन, शांत जीवन। बचपन से तय रास्ता।'],['Practises at four every morning. The neighbours stopped buying alarm clocks.','रोज़ सुबह चार बजे रियाज़। पड़ोसियों ने अलार्म घड़ी ख़रीदना छोड़ दिया।'],['h_index','d_slope','l_close','f_strong'],'#8f1f3d','<path d="M38 74V24l36-10v50" fill="none" stroke="#fff" stroke-width="7"/><ellipse cx="29" cy="75" rx="13" ry="10" fill="#f8b417"/><ellipse cx="65" cy="65" rx="13" ry="10" fill="#f8b417"/>']
};
if (typeof module !== 'undefined') module.exports = {LINES,RULES,LESSONS,ART,VARIANTS,SAMPLE};
