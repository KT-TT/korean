window.KR = {
  hangul: [
    {
      id: 'consonants',
      name: 'Basic consonants',
      note: 'Each consonant is played with the vowel a so you can hear it clearly.',
      items: [
        ['ㄱ', 'g / k', '가', 'Between g and k, like a soft g in go.'],
        ['ㄴ', 'n', '나', 'n as in no.'],
        ['ㄷ', 'd / t', '다', 'Between d and t, like a soft d in do.'],
        ['ㄹ', 'r / l', '라', 'A light tap between r and l. Sounds like l at the end of a syllable.'],
        ['ㅁ', 'm', '마', 'm as in mom.'],
        ['ㅂ', 'b / p', '바', 'Between b and p, like a soft b in boy.'],
        ['ㅅ', 's', '사', 's as in sun. Sounds like sh before i and the y vowels.'],
        ['ㅇ', 'silent / ng', '아', 'Silent at the start of a syllable, ng as in song at the end.'],
        ['ㅈ', 'j', '자', 'Between j and ch, like a soft j in jam.'],
        ['ㅊ', 'ch', '차', 'ch as in chair, with a puff of air.'],
        ['ㅋ', 'k', '카', 'k as in kite, with a strong puff of air.'],
        ['ㅌ', 't', '타', 't as in top, with a strong puff of air.'],
        ['ㅍ', 'p', '파', 'p as in pie, with a strong puff of air.'],
        ['ㅎ', 'h', '하', 'h as in hat.']
      ]
    },
    {
      id: 'vowels',
      name: 'Basic vowels',
      note: 'A vowel on its own is written with the silent ㅇ in front of it.',
      items: [
        ['ㅏ', 'a', '아', 'a as in father.'],
        ['ㅑ', 'ya', '야', 'ya as in yard.'],
        ['ㅓ', 'eo', '어', 'Like the u in sun or the aw in law.'],
        ['ㅕ', 'yeo', '여', 'Like yu in yummy.'],
        ['ㅗ', 'o', '오', 'o as in go, with rounded lips.'],
        ['ㅛ', 'yo', '요', 'yo as in yoga.'],
        ['ㅜ', 'u', '우', 'oo as in moon.'],
        ['ㅠ', 'yu', '유', 'you.'],
        ['ㅡ', 'eu', '으', 'Say oo with your lips pulled flat, not rounded.'],
        ['ㅣ', 'i', '이', 'ee as in see.']
      ]
    },
    {
      id: 'doubles',
      name: 'Double consonants',
      note: 'Tense versions of five consonants. Tighten your throat and release with no puff of air.',
      items: [
        ['ㄲ', 'kk', '까', 'A tight, sharp k, like the k in sky.'],
        ['ㄸ', 'tt', '따', 'A tight, sharp t, like the t in stop.'],
        ['ㅃ', 'pp', '빠', 'A tight, sharp p, like the p in spy.'],
        ['ㅆ', 'ss', '싸', 'A strong, hissing s.'],
        ['ㅉ', 'jj', '짜', 'A tight, sharp j.']
      ]
    },
    {
      id: 'compound',
      name: 'Compound vowels',
      note: 'Two basic vowels joined into one sound.',
      items: [
        ['ㅐ', 'ae', '애', 'e as in bed.'],
        ['ㅒ', 'yae', '얘', 'ye as in yes.'],
        ['ㅔ', 'e', '에', 'e as in bed. Sounds almost the same as ㅐ today.'],
        ['ㅖ', 'ye', '예', 'ye as in yes.'],
        ['ㅘ', 'wa', '와', 'wa as in want.'],
        ['ㅙ', 'wae', '왜', 'we as in wet.'],
        ['ㅚ', 'oe', '외', 'we as in wet.'],
        ['ㅝ', 'wo', '워', 'wo as in wonder.'],
        ['ㅞ', 'we', '웨', 'we as in wet.'],
        ['ㅟ', 'wi', '위', 'wee as in week.'],
        ['ㅢ', 'ui', '의', 'eu followed quickly by i.']
      ]
    }
  ],
  initials: [
    ['ㄱ', 'g'], ['ㄲ', 'kk'], ['ㄴ', 'n'], ['ㄷ', 'd'], ['ㄸ', 'tt'], ['ㄹ', 'r'], ['ㅁ', 'm'],
    ['ㅂ', 'b'], ['ㅃ', 'pp'], ['ㅅ', 's'], ['ㅆ', 'ss'], ['ㅇ', ''], ['ㅈ', 'j'], ['ㅉ', 'jj'],
    ['ㅊ', 'ch'], ['ㅋ', 'k'], ['ㅌ', 't'], ['ㅍ', 'p'], ['ㅎ', 'h']
  ],
  vowels: [
    ['ㅏ', 'a'], ['ㅐ', 'ae'], ['ㅑ', 'ya'], ['ㅒ', 'yae'], ['ㅓ', 'eo'], ['ㅔ', 'e'], ['ㅕ', 'yeo'],
    ['ㅖ', 'ye'], ['ㅗ', 'o'], ['ㅘ', 'wa'], ['ㅙ', 'wae'], ['ㅚ', 'oe'], ['ㅛ', 'yo'], ['ㅜ', 'u'],
    ['ㅝ', 'wo'], ['ㅞ', 'we'], ['ㅟ', 'wi'], ['ㅠ', 'yu'], ['ㅡ', 'eu'], ['ㅢ', 'ui'], ['ㅣ', 'i']
  ],
  finals: [
    ['none', '', 0], ['ㄱ', 'k', 1], ['ㄴ', 'n', 4], ['ㄷ', 't', 7], ['ㄹ', 'l', 8],
    ['ㅁ', 'm', 16], ['ㅂ', 'p', 17], ['ㅅ', 't', 19], ['ㅇ', 'ng', 21]
  ],
  mouth: {
    'ㄱ': 'Lift the back of your tongue against the soft roof at the back of your mouth, then let go gently. Only a light puff of air, much weaker than ㅋ, so it lands between g and k.',
    'ㄴ': 'Press the tip of your tongue behind your upper front teeth and let the sound come out through your nose.',
    'ㄷ': 'Press the tip of your tongue behind your upper front teeth, then let go gently. Only a light puff of air, much weaker than ㅌ, so it lands between d and t.',
    'ㄹ': 'Flick the tip of your tongue once against the ridge behind your upper teeth, a single quick tap like the r in Spanish "pero". Do not curl the tongue back like an English r.',
    'ㅁ': 'Close your lips and hum through your nose, then open into the vowel.',
    'ㅂ': 'Close your lips, then open them gently. Only a light puff of air, much weaker than ㅍ, so it lands between b and p.',
    'ㅅ': 'Bring the tip of your tongue close to the ridge behind your upper teeth and let air hiss through softly. It is lighter and breathier than an English s. Before ㅣ and the y vowels it sounds like sh.',
    'ㅇ': 'Silent at the start of a syllable. Just shape the vowel.',
    'ㅈ': 'Press the flat front of your tongue against the ridge behind your upper teeth, then release with a little friction. Keep your lips flat, not pushed out like an English j.',
    'ㅊ': 'Same tongue position as ㅈ, released with a strong puff of air. Hold a hand in front of your mouth and you should feel it.',
    'ㅋ': 'Same tongue position as ㄱ, released with a strong puff of air. Hold a hand in front of your mouth and you should feel it.',
    'ㅌ': 'Same tongue position as ㄷ, released with a strong puff of air. Hold a hand in front of your mouth and you should feel it.',
    'ㅍ': 'Close your lips as for ㅂ, then burst them open with a strong puff of air.',
    'ㅎ': 'Open your mouth in the shape of the next vowel and breathe out softly from your throat. It is weak, and nearly disappears between vowels in fast speech.',
    'ㄲ': 'Same tongue position as ㄱ, but press hard, tighten your throat as if holding your breath, and release sharply with no air at all.',
    'ㄸ': 'Same tongue position as ㄷ, but press hard, tighten your throat as if holding your breath, and release sharply with no air at all.',
    'ㅃ': 'Press your lips together hard, tighten your throat as if holding your breath, and release sharply with no air at all.',
    'ㅆ': 'Same tongue position as ㅅ, but tighten your throat and push the air through hard for a sharp, strong hiss.',
    'ㅉ': 'Same tongue position as ㅈ, but press hard, tighten your throat, and release sharply with no air at all.',
    'ㅏ': 'Drop your jaw and open wide. Tongue low and flat, lips relaxed.',
    'ㅐ': 'Open your mouth about halfway and spread your lips a little. Tongue forward and fairly low.',
    'ㅑ': 'Start with your tongue high and forward as for ㅣ, then drop quickly into ㅏ.',
    'ㅒ': 'Start with your tongue high and forward as for ㅣ, then slide quickly into ㅐ.',
    'ㅓ': 'Open your jaw about halfway and keep your lips relaxed and not rounded. Pull your tongue back a little.',
    'ㅔ': 'Open your mouth a little less than halfway and spread your lips slightly. Tongue forward. Most speakers now say this the same as ㅐ.',
    'ㅕ': 'Start with your tongue high and forward as for ㅣ, then drop quickly into ㅓ. Keep your lips unrounded.',
    'ㅖ': 'Start with your tongue high and forward as for ㅣ, then slide quickly into ㅔ.',
    'ㅗ': 'Round your lips into a small circle and push them forward. Tongue pulled back. Hold the shape still and do not slide into u as English "oh" does.',
    'ㅘ': 'Start with rounded lips as for ㅗ, then open quickly into ㅏ.',
    'ㅙ': 'Start with rounded lips as for ㅗ, then open quickly into ㅐ.',
    'ㅚ': 'Start with rounded lips, then open quickly into ㅔ. It sounds like "we" in wet.',
    'ㅛ': 'Start with your tongue high and forward as for ㅣ, then round your lips into ㅗ.',
    'ㅜ': 'Round your lips tightly and push them further forward than for ㅗ. Tongue high and pulled back.',
    'ㅝ': 'Start with tightly rounded lips as for ㅜ, then open quickly into ㅓ.',
    'ㅞ': 'Start with tightly rounded lips as for ㅜ, then open quickly into ㅔ.',
    'ㅟ': 'Start with tightly rounded lips as for ㅜ, then spread them quickly into ㅣ.',
    'ㅠ': 'Start with your tongue high and forward as for ㅣ, then round your lips tightly into ㅜ.',
    'ㅡ': 'Spread your lips flat as in a slight smile with your teeth nearly closed. Tongue high and pulled back. The lips must not round.',
    'ㅢ': 'Start with flat lips as for ㅡ, then slide quickly into ㅣ. Your lips never round.',
    'ㅣ': 'Spread your lips wide as in a smile. Tongue high and pushed forward.',
    'final:ㄱ': 'Lift the back of your tongue to the soft roof of your mouth and stop there. Do not release it, so there is no burst of air. The sound is cut short.',
    'final:ㄴ': 'End with the tip of your tongue behind your upper front teeth and the sound in your nose.',
    'final:ㄷ': 'Stop the sound by pressing the tip of your tongue behind your upper front teeth and holding it there. Do not release it.',
    'final:ㄹ': 'Lift the tip of your tongue to the ridge behind your upper teeth and hold it there for a light, clear l. Keep the back of your tongue low.',
    'final:ㅁ': 'End by closing your lips and letting the sound hum in your nose.',
    'final:ㅂ': 'Stop the sound by closing your lips and keeping them closed. Do not release it.',
    'final:ㅇ': 'Lift the back of your tongue to the soft roof of your mouth and let the sound ring in your nose, like ng in song.'
  },
  sounds: {
    '서울역': '서울력',
    '지하철역': '지하철력',
    '강남역': '강남녁'
  },
  decks: [
    {
      id: 'greetings',
      name: 'Greetings and basics',
      cards: [
        ['안녕하세요', 'annyeonghaseyo', 'Hello'],
        ['안녕', 'annyeong', 'Hi / Bye (casual)'],
        ['감사합니다', 'gamsahamnida', 'Thank you (formal)'],
        ['고마워요', 'gomawoyo', 'Thanks'],
        ['죄송합니다', 'joesonghamnida', 'I am sorry (formal)'],
        ['미안해요', 'mianhaeyo', 'Sorry'],
        ['네', 'ne', 'Yes'],
        ['아니요', 'aniyo', 'No'],
        ['안녕히 가세요', 'annyeonghi gaseyo', 'Goodbye (to someone leaving)'],
        ['안녕히 계세요', 'annyeonghi gyeseyo', 'Goodbye (to someone staying)'],
        ['괜찮아요', 'gwaenchanayo', 'It is okay'],
        ['잘 자요', 'jal jayo', 'Good night'],
        ['만나서 반갑습니다', 'mannaseo bangapseumnida', 'Nice to meet you'],
        ['주세요', 'juseyo', 'Please give me'],
        ['잠깐만요', 'jamkkanmanyo', 'Just a moment'],
        ['실례합니다', 'sillyehamnida', 'Excuse me']
      ]
    },
    {
      id: 'sino',
      name: 'Numbers: Sino-Korean',
      cards: [
        ['일', 'il', 'One (dates, money, minutes)'],
        ['이', 'i', 'Two (dates, money, minutes)'],
        ['삼', 'sam', 'Three (dates, money, minutes)'],
        ['사', 'sa', 'Four (dates, money, minutes)'],
        ['오', 'o', 'Five (dates, money, minutes)'],
        ['육', 'yuk', 'Six (dates, money, minutes)'],
        ['칠', 'chil', 'Seven (dates, money, minutes)'],
        ['팔', 'pal', 'Eight (dates, money, minutes)'],
        ['구', 'gu', 'Nine (dates, money, minutes)'],
        ['십', 'sip', 'Ten (dates, money, minutes)'],
        ['백', 'baek', 'Hundred'],
        ['천', 'cheon', 'Thousand'],
        ['만', 'man', 'Ten thousand']
      ]
    },
    {
      id: 'native',
      name: 'Numbers: native Korean',
      cards: [
        ['하나', 'hana', 'One (counting things, hours, age)'],
        ['둘', 'dul', 'Two (counting things, hours, age)'],
        ['셋', 'set', 'Three (counting things, hours, age)'],
        ['넷', 'net', 'Four (counting things, hours, age)'],
        ['다섯', 'daseot', 'Five (counting things, hours, age)'],
        ['여섯', 'yeoseot', 'Six (counting things, hours, age)'],
        ['일곱', 'ilgop', 'Seven (counting things, hours, age)'],
        ['여덟', 'yeodeol', 'Eight (counting things, hours, age)'],
        ['아홉', 'ahop', 'Nine (counting things, hours, age)'],
        ['열', 'yeol', 'Ten (counting things, hours, age)']
      ]
    },
    {
      id: 'people',
      name: 'People',
      cards: [
        ['사람', 'saram', 'Person'],
        ['친구', 'chingu', 'Friend'],
        ['가족', 'gajok', 'Family'],
        ['어머니', 'eomeoni', 'Mother'],
        ['아버지', 'abeoji', 'Father'],
        ['엄마', 'eomma', 'Mom'],
        ['아빠', 'appa', 'Dad'],
        ['남자', 'namja', 'Man'],
        ['여자', 'yeoja', 'Woman'],
        ['아이', 'ai', 'Child'],
        ['선생님', 'seonsaengnim', 'Teacher'],
        ['학생', 'haksaeng', 'Student'],
        ['저', 'jeo', 'I (polite)'],
        ['나', 'na', 'I (casual)'],
        ['우리', 'uri', 'We / our'],
        ['이름', 'ireum', 'Name']
      ]
    },
    {
      id: 'food',
      name: 'Food and drink',
      cards: [
        ['물', 'mul', 'Water'],
        ['밥', 'bap', 'Rice / meal'],
        ['김치', 'gimchi', 'Kimchi'],
        ['고기', 'gogi', 'Meat'],
        ['빵', 'ppang', 'Bread'],
        ['커피', 'keopi', 'Coffee'],
        ['차', 'cha', 'Tea'],
        ['우유', 'uyu', 'Milk'],
        ['과일', 'gwail', 'Fruit'],
        ['사과', 'sagwa', 'Apple'],
        ['계란', 'gyeran', 'Egg'],
        ['라면', 'ramyeon', 'Instant noodles'],
        ['맥주', 'maekju', 'Beer'],
        ['음식', 'eumsik', 'Food'],
        ['생선', 'saengseon', 'Fish (as food)'],
        ['닭고기', 'dakgogi', 'Chicken (meat)']
      ]
    },
    {
      id: 'places',
      name: 'Places and things',
      cards: [
        ['집', 'jip', 'House / home'],
        ['학교', 'hakgyo', 'School'],
        ['회사', 'hoesa', 'Company / office'],
        ['가게', 'gage', 'Shop'],
        ['식당', 'sikdang', 'Restaurant'],
        ['화장실', 'hwajangsil', 'Bathroom'],
        ['병원', 'byeongwon', 'Hospital'],
        ['역', 'yeok', 'Station'],
        ['한국', 'hanguk', 'Korea'],
        ['책', 'chaek', 'Book'],
        ['전화', 'jeonhwa', 'Phone'],
        ['돈', 'don', 'Money'],
        ['자동차', 'jadongcha', 'Car'],
        ['컴퓨터', 'keompyuteo', 'Computer'],
        ['문', 'mun', 'Door'],
        ['시간', 'sigan', 'Time']
      ]
    },
    {
      id: 'verbs',
      name: 'Verbs (polite present)',
      cards: [
        ['가요', 'gayo', 'Go'],
        ['와요', 'wayo', 'Come'],
        ['먹어요', 'meogeoyo', 'Eat'],
        ['마셔요', 'masyeoyo', 'Drink'],
        ['봐요', 'bwayo', 'See / watch'],
        ['해요', 'haeyo', 'Do'],
        ['있어요', 'isseoyo', 'There is / have'],
        ['없어요', 'eopseoyo', 'There is not / do not have'],
        ['좋아해요', 'joahaeyo', 'Like'],
        ['알아요', 'arayo', 'Know'],
        ['몰라요', 'mollayo', 'Do not know'],
        ['자요', 'jayo', 'Sleep'],
        ['사요', 'sayo', 'Buy'],
        ['읽어요', 'ilgeoyo', 'Read'],
        ['들어요', 'deureoyo', 'Listen'],
        ['말해요', 'malhaeyo', 'Speak'],
        ['배워요', 'baewoyo', 'Learn'],
        ['일해요', 'ilhaeyo', 'Work']
      ]
    },
    {
      id: 'adjectives',
      name: 'Describing words',
      cards: [
        ['좋아요', 'joayo', 'Good'],
        ['나빠요', 'nappayo', 'Bad'],
        ['커요', 'keoyo', 'Big'],
        ['작아요', 'jagayo', 'Small'],
        ['맛있어요', 'masisseoyo', 'Delicious'],
        ['비싸요', 'bissayo', 'Expensive'],
        ['싸요', 'ssayo', 'Cheap'],
        ['예뻐요', 'yeppeoyo', 'Pretty'],
        ['더워요', 'deowoyo', 'Hot (weather)'],
        ['추워요', 'chuwoyo', 'Cold (weather)'],
        ['재미있어요', 'jaemiisseoyo', 'Fun / interesting'],
        ['바빠요', 'bappayo', 'Busy'],
        ['어려워요', 'eoryeowoyo', 'Difficult'],
        ['쉬워요', 'swiwoyo', 'Easy']
      ]
    },
    {
      id: 'time',
      name: 'Time and days',
      cards: [
        ['오늘', 'oneul', 'Today'],
        ['내일', 'naeil', 'Tomorrow'],
        ['어제', 'eoje', 'Yesterday'],
        ['지금', 'jigeum', 'Now'],
        ['아침', 'achim', 'Morning'],
        ['저녁', 'jeonyeok', 'Evening'],
        ['밤', 'bam', 'Night'],
        ['주말', 'jumal', 'Weekend'],
        ['매일', 'maeil', 'Every day'],
        ['월요일', 'woryoil', 'Monday'],
        ['화요일', 'hwayoil', 'Tuesday'],
        ['수요일', 'suyoil', 'Wednesday'],
        ['목요일', 'mogyoil', 'Thursday'],
        ['금요일', 'geumyoil', 'Friday'],
        ['토요일', 'toyoil', 'Saturday'],
        ['일요일', 'iryoil', 'Sunday']
      ]
    },
    {
      id: 'questions',
      name: 'Question words',
      cards: [
        ['뭐', 'mwo', 'What'],
        ['누구', 'nugu', 'Who'],
        ['어디', 'eodi', 'Where'],
        ['언제', 'eonje', 'When'],
        ['왜', 'wae', 'Why'],
        ['어떻게', 'eotteoke', 'How'],
        ['얼마', 'eolma', 'How much'],
        ['몇', 'myeot', 'How many']
      ]
    },
    {
      id: 'phrases',
      name: 'Useful phrases',
      cards: [
        ['이름이 뭐예요?', 'ireumi mwoyeyo?', 'What is your name?'],
        ['저는 학생이에요', 'jeoneun haksaengieyo', 'I am a student'],
        ['한국어를 배워요', 'hangugeoreul baewoyo', 'I am learning Korean'],
        ['이거 얼마예요?', 'igeo eolmayeyo?', 'How much is this?'],
        ['화장실이 어디예요?', 'hwajangsiri eodiyeyo?', 'Where is the bathroom?'],
        ['물 주세요', 'mul juseyo', 'Water, please'],
        ['한국어를 잘 못해요', 'hangugeoreul jal motaeyo', 'I cannot speak Korean well'],
        ['다시 말해 주세요', 'dasi malhae juseyo', 'Please say that again'],
        ['천천히 말해 주세요', 'cheoncheonhi malhae juseyo', 'Please speak slowly'],
        ['이해했어요', 'ihaehaesseoyo', 'I understood'],
        ['모르겠어요', 'moreugesseoyo', 'I do not understand'],
        ['영어 할 수 있어요?', 'yeongeo hal su isseoyo?', 'Can you speak English?'],
        ['배고파요', 'baegopayo', 'I am hungry'],
        ['도와주세요', 'dowajuseyo', 'Please help me'],
        ['어디에서 왔어요?', 'eodieseo wasseoyo?', 'Where are you from?'],
        ['잘 지내요?', 'jal jinaeyo?', 'How are you?'],
        ['맛있게 드세요', 'masitge deuseyo', 'Enjoy your meal'],
        ['생일 축하해요', 'saengil chukahaeyo', 'Happy birthday'],
        ['사랑해요', 'saranghaeyo', 'I love you'],
        ['화이팅', 'hwaiting', 'You can do it!']
      ]
    }
  ],
  course: [
    {
      title: 'Meeting people',
      lessons: [
        {
          title: 'Hello, what is your name?',
          goal: 'Greet someone and exchange names.',
          note: 'To say "I am X" use 저는 X + 이에요 after a consonant (톰이에요) or 예요 after a vowel (민지예요).',
          lines: [
            ['A', '안녕하세요.', 'annyeonghaseyo.', 'Hello.'],
            ['B', '안녕하세요. 이름이 뭐예요?', 'annyeonghaseyo. ireumi mwoyeyo?', 'Hello. What is your name?'],
            ['A', '저는 민지예요.', 'jeoneun minjiyeyo.', 'I am Minji.'],
            ['B', '저는 톰이에요.', 'jeoneun tomieyo.', 'I am Tom.'],
            ['A', '만나서 반가워요.', 'mannaseo bangawoyo.', 'Nice to meet you.'],
            ['B', '저도 반가워요.', 'jeodo bangawoyo.', 'Nice to meet you too.']
          ],
          words: [
            ['이름', 'ireum', 'Name'],
            ['저', 'jeo', 'I (polite)'],
            ['네', 'ne', 'Yes'],
            ['아니요', 'aniyo', 'No']
          ]
        },
        {
          title: 'Where are you from?',
          goal: 'Say where you are from and where you live.',
          note: '에서 means from or at. Add 씨 after a name to be polite. X는요? means "how about X?".',
          lines: [
            ['A', '어디에서 왔어요?', 'eodieseo wasseoyo?', 'Where are you from?'],
            ['B', '저는 영국에서 왔어요.', 'jeoneun yeonggugeseo wasseoyo.', 'I am from the UK.'],
            ['A', '아, 그래요? 영국 사람이에요?', 'a, geuraeyo? yeongguk saramieyo?', 'Oh, really? Are you British?'],
            ['B', '네, 영국 사람이에요. 민지 씨는요?', 'ne, yeongguk saramieyo. minji ssineunyo?', 'Yes, I am British. How about you, Minji?'],
            ['A', '저는 한국 사람이에요.', 'jeoneun hanguk saramieyo.', 'I am Korean.'],
            ['B', '서울에 살아요?', 'seoure sarayo?', 'Do you live in Seoul?'],
            ['A', '네, 서울에 살아요.', 'ne, seoure sarayo.', 'Yes, I live in Seoul.']
          ],
          words: [
            ['미국', 'miguk', 'USA'],
            ['호주', 'hoju', 'Australia'],
            ['캐나다', 'kaenada', 'Canada'],
            ['나라', 'nara', 'Country']
          ]
        },
        {
          title: 'What do you do?',
          goal: 'Talk about jobs and where you work.',
          note: 'Place + 에서 + verb says where an action happens: 은행에서 일해요, I work at a bank.',
          lines: [
            ['A', '무슨 일을 해요?', 'museun ireul haeyo?', 'What work do you do?'],
            ['B', '저는 회사원이에요.', 'jeoneun hoesawonieyo.', 'I am an office worker.'],
            ['A', '어디에서 일해요?', 'eodieseo ilhaeyo?', 'Where do you work?'],
            ['B', '은행에서 일해요. 민지 씨는 학생이에요?', 'eunhaengeseo ilhaeyo. minji ssineun haksaengieyo?', 'I work at a bank. Are you a student, Minji?'],
            ['A', '아니요, 저는 선생님이에요.', 'aniyo, jeoneun seonsaengnimieyo.', 'No, I am a teacher.'],
            ['B', '와, 멋있어요!', 'wa, meosisseoyo!', 'Wow, that is cool!']
          ],
          words: [
            ['의사', 'uisa', 'Doctor'],
            ['요리사', 'yorisa', 'Cook'],
            ['대학생', 'daehaksaeng', 'University student'],
            ['직업', 'jigeop', 'Job']
          ]
        },
        {
          title: 'How have you been?',
          goal: 'Ask how someone is and say how you feel.',
          note: '도 means too: 저도, me too. 어때요? asks "how is it?" about anything.',
          lines: [
            ['A', '오랜만이에요! 잘 지냈어요?', 'oraenmanieyo! jal jinaesseoyo?', 'Long time no see! Have you been well?'],
            ['B', '네, 잘 지냈어요. 민지 씨는요?', 'ne, jal jinaesseoyo. minji ssineunyo?', 'Yes, I have been well. And you, Minji?'],
            ['A', '저도 잘 지냈어요. 요즘 바빠요?', 'jeodo jal jinaesseoyo. yojeum bappayo?', 'I have been well too. Are you busy these days?'],
            ['B', '네, 조금 바빠요.', 'ne, jogeum bappayo.', 'Yes, a little busy.'],
            ['A', '오늘 기분이 어때요?', 'oneul gibuni eottaeyo?', 'How do you feel today?'],
            ['B', '아주 좋아요.', 'aju joayo.', 'Very good.']
          ],
          words: [
            ['피곤해요', 'pigonhaeyo', 'I am tired'],
            ['행복해요', 'haengbokaeyo', 'I am happy'],
            ['요즘', 'yojeum', 'These days'],
            ['조금', 'jogeum', 'A little']
          ]
        },
        {
          title: 'Thanks, sorry and goodbye',
          goal: 'Apologise, thank someone and say goodbye.',
          note: '합니다 endings such as 감사합니다 are more formal than 요 endings. Both are polite.',
          lines: [
            ['A', '늦어서 죄송합니다.', 'neujeoseo joesonghamnida.', 'I am sorry I am late.'],
            ['B', '괜찮아요.', 'gwaenchanayo.', 'It is okay.'],
            ['A', '이거 선물이에요.', 'igeo seonmurieyo.', 'This is a present.'],
            ['B', '정말 감사합니다!', 'jeongmal gamsahamnida!', 'Thank you so much!'],
            ['A', '아니에요.', 'anieyo.', 'You are welcome.'],
            ['B', '그럼 내일 봐요.', 'geureom naeil bwayo.', 'Then see you tomorrow.'],
            ['A', '네, 안녕히 가세요.', 'ne, annyeonghi gaseyo.', 'Okay, goodbye.']
          ],
          words: [
            ['또 만나요', 'tto mannayo', 'See you again'],
            ['선물', 'seonmul', 'Present'],
            ['정말', 'jeongmal', 'Really'],
            ['안녕히 계세요', 'annyeonghi gyeseyo', 'Goodbye (to someone staying)']
          ]
        }
      ]
    },
    {
      title: 'Food and shopping',
      lessons: [
        {
          title: 'What is this?',
          goal: 'Ask what things are and describe them.',
          note: '이 is this, 그 is that near the listener, 저 is that over there. 이게 and 그건 are short spoken forms of 이것이 and 그것은.',
          lines: [
            ['A', '이게 뭐예요?', 'ige mwoyeyo?', 'What is this?'],
            ['B', '그건 김밥이에요.', 'geugeon gimbabieyo.', 'That is gimbap.'],
            ['A', '저건 뭐예요?', 'jeogeon mwoyeyo?', 'What is that over there?'],
            ['B', '저건 떡볶이예요.', 'jeogeon tteokbokkiyeyo.', 'That over there is tteokbokki.'],
            ['A', '떡볶이는 매워요?', 'tteokbokkineun maewoyo?', 'Is tteokbokki spicy?'],
            ['B', '네, 조금 매워요. 하지만 맛있어요.', 'ne, jogeum maewoyo. hajiman masisseoyo.', 'Yes, it is a little spicy. But it is delicious.']
          ],
          words: [
            ['이거', 'igeo', 'This thing'],
            ['그거', 'geugeo', 'That thing (near you)'],
            ['저거', 'jeogeo', 'That thing (over there)'],
            ['매워요', 'maewoyo', 'It is spicy']
          ]
        },
        {
          title: 'What do you like?',
          goal: 'Talk about what you like and do not like.',
          note: '을 after a consonant or 를 after a vowel marks the thing the verb acts on. Put 안 before a verb to make it negative.',
          lines: [
            ['A', '한국 음식 좋아해요?', 'hanguk eumsik joahaeyo?', 'Do you like Korean food?'],
            ['B', '네, 아주 좋아해요.', 'ne, aju joahaeyo.', 'Yes, I like it a lot.'],
            ['A', '뭐를 제일 좋아해요?', 'mworeul jeil joahaeyo?', 'What do you like the most?'],
            ['B', '불고기를 제일 좋아해요.', 'bulgogireul jeil joahaeyo.', 'I like bulgogi the most.'],
            ['A', '김치도 좋아해요?', 'gimchido joahaeyo?', 'Do you like kimchi too?'],
            ['B', '아니요, 김치는 안 좋아해요.', 'aniyo, gimchineun an joahaeyo.', 'No, I do not like kimchi.']
          ],
          words: [
            ['싫어해요', 'sireohaeyo', 'Dislike'],
            ['제일', 'jeil', 'The most'],
            ['안', 'an', 'Not'],
            ['음식', 'eumsik', 'Food']
          ]
        },
        {
          title: 'At a cafe',
          goal: 'Order a drink.',
          note: 'Thing + 주세요 is the simplest way to order. Count cups with native numbers: 한 잔, 두 잔, 세 잔.',
          lines: [
            ['A', '어서 오세요. 주문하시겠어요?', 'eoseo oseyo. jumunhasigesseoyo?', 'Welcome. Would you like to order?'],
            ['B', '아메리카노 한 잔 주세요.', 'amerikano han jan juseyo.', 'One americano, please.'],
            ['A', '따뜻한 걸로 드릴까요?', 'ttatteutan geollo deurilkkayo?', 'Would you like it hot?'],
            ['B', '아니요, 아이스로 주세요.', 'aniyo, aiseuro juseyo.', 'No, iced please.'],
            ['A', '여기서 드세요?', 'yeogiseo deuseyo?', 'Are you having it here?'],
            ['B', '아니요, 가져갈게요.', 'aniyo, gajyeogalgeyo.', 'No, I will take it out.']
          ],
          words: [
            ['커피', 'keopi', 'Coffee'],
            ['한 잔', 'han jan', 'One cup'],
            ['두 잔', 'du jan', 'Two cups'],
            ['차가운', 'chagaun', 'Cold (drink or food)'],
            ['따뜻한', 'ttatteutan', 'Warm']
          ]
        },
        {
          title: 'At a restaurant',
          goal: 'Get a table, order food and ask for the bill.',
          note: '하고 joins two nouns like "and". 좀 softens a request, a little like "could you".',
          lines: [
            ['A', '몇 분이세요?', 'myeot buniseyo?', 'How many people?'],
            ['B', '두 명이에요.', 'du myeongieyo.', 'Two people.'],
            ['A', '이쪽으로 앉으세요.', 'ijjogeuro anjeuseyo.', 'Please sit over here.'],
            ['B', '메뉴 좀 주세요.', 'menyu jom juseyo.', 'Please give me the menu.'],
            ['A', '뭐 드시겠어요?', 'mwo deusigesseoyo?', 'What would you like to eat?'],
            ['B', '비빔밥 하나하고 물 주세요.', 'bibimbap hanahago mul juseyo.', 'One bibimbap and water, please.'],
            ['B', '계산해 주세요.', 'gyesanhae juseyo.', 'The bill, please.']
          ],
          words: [
            ['여기요', 'yeogiyo', 'Excuse me (calling staff)'],
            ['맛있어요', 'masisseoyo', 'It is delicious'],
            ['하나 더 주세요', 'hana deo juseyo', 'One more, please'],
            ['메뉴', 'menyu', 'Menu']
          ]
        },
        {
          title: 'Shopping',
          goal: 'Ask the price and pay.',
          note: 'Prices use Sino-Korean numbers: 만 is 10,000 and 천 is 1,000, so 만 오천 원 is 15,000 won.',
          lines: [
            ['A', '어서 오세요. 뭐 찾으세요?', 'eoseo oseyo. mwo chajeuseyo?', 'Welcome. What are you looking for?'],
            ['B', '이 모자 얼마예요?', 'i moja eolmayeyo?', 'How much is this hat?'],
            ['A', '만 오천 원이에요.', 'man ocheon wonieyo.', 'It is 15,000 won.'],
            ['B', '너무 비싸요. 좀 깎아 주세요.', 'neomu bissayo. jom kkakka juseyo.', 'It is too expensive. Please give me a discount.'],
            ['A', '그럼 만 원에 드릴게요.', 'geureom man wone deurilgeyo.', 'Then I will give it to you for 10,000 won.'],
            ['B', '좋아요. 이거 주세요. 카드 돼요?', 'joayo. igeo juseyo. kadeu dwaeyo?', 'Good. I will take this. Can I pay by card?'],
            ['A', '네, 됩니다.', 'ne, doemnida.', 'Yes, you can.']
          ],
          words: [
            ['원', 'won', 'Won (Korean money)'],
            ['싸요', 'ssayo', 'It is cheap'],
            ['현금', 'hyeongeum', 'Cash'],
            ['영수증', 'yeongsujeung', 'Receipt']
          ]
        }
      ]
    },
    {
      title: 'Getting around and making plans',
      lessons: [
        {
          title: 'Where is it?',
          goal: 'Ask where places are and understand the answer.',
          note: 'Place + 에 있어요 says where something is. Position words go after the noun: 카페 옆에, next to the cafe.',
          lines: [
            ['B', '실례합니다. 화장실이 어디예요?', 'sillyehamnida. hwajangsiri eodiyeyo?', 'Excuse me. Where is the bathroom?'],
            ['A', '저기 있어요. 카페 옆에 있어요.', 'jeogi isseoyo. kape yeope isseoyo.', 'It is over there. It is next to the cafe.'],
            ['B', '지하철역은 어디에 있어요?', 'jihacheollyeogeun eodie isseoyo?', 'Where is the subway station?'],
            ['A', '은행 앞에 있어요.', 'eunhaeng ape isseoyo.', 'It is in front of the bank.'],
            ['B', '여기에서 멀어요?', 'yeogieseo meoreoyo?', 'Is it far from here?'],
            ['A', '아니요, 가까워요.', 'aniyo, gakkawoyo.', 'No, it is close.']
          ],
          words: [
            ['옆', 'yeop', 'Beside'],
            ['앞', 'ap', 'Front'],
            ['뒤', 'dwi', 'Behind'],
            ['편의점', 'pyeonuijeom', 'Convenience store']
          ]
        },
        {
          title: 'Taking a taxi',
          goal: 'Tell a driver where to go and ask how long it takes.',
          note: '으로 after a consonant, or 로 after a vowel or ㄹ, shows direction: 서울역으로, 학교로, 서울로. Verb + 주세요 asks someone to do something for you.',
          lines: [
            ['A', '어디로 가세요?', 'eodiro gaseyo?', 'Where are you going?'],
            ['B', '서울역으로 가 주세요.', 'seoullyeogeuro ga juseyo.', 'Please go to Seoul Station.'],
            ['A', '네, 알겠습니다.', 'ne, algetseumnida.', 'Okay, understood.'],
            ['B', '얼마나 걸려요?', 'eolmana geollyeoyo?', 'How long does it take?'],
            ['A', '이십 분쯤 걸려요.', 'isip bunjjeum geollyeoyo.', 'It takes about twenty minutes.'],
            ['B', '여기서 세워 주세요.', 'yeogiseo sewo juseyo.', 'Please stop here.']
          ],
          words: [
            ['왼쪽', 'oenjjok', 'Left'],
            ['오른쪽', 'oreunjjok', 'Right'],
            ['직진', 'jikjin', 'Straight ahead'],
            ['버스', 'beoseu', 'Bus'],
            ['지하철', 'jihacheol', 'Subway']
          ]
        },
        {
          title: 'What time is it?',
          goal: 'Ask and tell the time.',
          note: 'Hours use native numbers (한 시, 두 시, 세 시, 네 시) and minutes use Sino-Korean numbers (십 분, 이십 분). 반 means half past.',
          lines: [
            ['A', '지금 몇 시예요?', 'jigeum myeot siyeyo?', 'What time is it now?'],
            ['B', '세 시 반이에요.', 'se si banieyo.', 'It is half past three.'],
            ['A', '수업은 몇 시에 시작해요?', 'sueobeun myeot sie sijakaeyo?', 'What time does the class start?'],
            ['B', '네 시에 시작해요.', 'ne sie sijakaeyo.', 'It starts at four.'],
            ['A', '몇 시에 끝나요?', 'myeot sie kkeunnayo?', 'What time does it finish?'],
            ['B', '여섯 시에 끝나요.', 'yeoseot sie kkeunnayo.', 'It finishes at six.']
          ],
          words: [
            ['한 시', 'han si', 'One o\'clock'],
            ['두 시', 'du si', 'Two o\'clock'],
            ['분', 'bun', 'Minute'],
            ['오전', 'ojeon', 'Morning (a.m.)'],
            ['오후', 'ohu', 'Afternoon (p.m.)']
          ]
        },
        {
          title: 'What are you doing tomorrow?',
          goal: 'Talk about plans.',
          note: 'Verb stem + ㄹ 거예요 or 을 거예요 talks about the future: 보다 becomes 볼 거예요, I will watch.',
          lines: [
            ['A', '내일 뭐 해요?', 'naeil mwo haeyo?', 'What are you doing tomorrow?'],
            ['B', '친구를 만나요.', 'chingureul mannayo.', 'I am meeting a friend.'],
            ['A', '주말에는 뭐 할 거예요?', 'jumareneun mwo hal geoyeyo?', 'What will you do on the weekend?'],
            ['B', '집에서 쉴 거예요.', 'jibeseo swil geoyeyo.', 'I will rest at home.'],
            ['A', '저는 영화를 볼 거예요.', 'jeoneun yeonghwareul bol geoyeyo.', 'I am going to watch a movie.'],
            ['B', '재미있겠어요!', 'jaemiitgesseoyo!', 'That sounds fun!']
          ],
          words: [
            ['영화', 'yeonghwa', 'Movie'],
            ['쉬어요', 'swieoyo', 'Rest'],
            ['만나요', 'mannayo', 'Meet'],
            ['다음 주', 'daeum ju', 'Next week']
          ]
        },
        {
          title: 'Shall we meet?',
          goal: 'Invite someone and agree a time and place.',
          note: 'Verb stem + ㄹ까요? or 을까요? means "shall we?": 먹다 becomes 먹을까요?, shall we eat?',
          lines: [
            ['A', '토요일에 시간 있어요?', 'toyoire sigan isseoyo?', 'Do you have time on Saturday?'],
            ['B', '네, 있어요. 왜요?', 'ne, isseoyo. waeyo?', 'Yes, I do. Why?'],
            ['A', '같이 저녁 먹을까요?', 'gachi jeonyeok meogeulkkayo?', 'Shall we have dinner together?'],
            ['B', '좋아요! 어디에서 만날까요?', 'joayo! eodieseo mannalkkayo?', 'Sounds good! Where shall we meet?'],
            ['A', '강남역에서 일곱 시에 만나요.', 'gangnamnyeogeseo ilgop sie mannayo.', 'Let us meet at Gangnam Station at seven.'],
            ['B', '네, 그때 봐요.', 'ne, geuttae bwayo.', 'Okay, see you then.']
          ],
          words: [
            ['같이', 'gachi', 'Together'],
            ['약속', 'yaksok', 'Appointment / plans'],
            ['미안해요, 약속이 있어요', 'mianhaeyo, yaksogi isseoyo', 'Sorry, I have plans'],
            ['점심', 'jeomsim', 'Lunch']
          ]
        }
      ]
    },
    {
      title: 'Talking about yourself',
      lessons: [
        {
          title: 'Family',
          goal: 'Talk about your family and ages.',
          note: 'Count people with 명 and age with 살, both with native numbers: 네 명, four people. Twenty years old is 스무 살.',
          lines: [
            ['A', '가족이 몇 명이에요?', 'gajogi myeot myeongieyo?', 'How many people are in your family?'],
            ['B', '네 명이에요. 부모님하고 동생이 있어요.', 'ne myeongieyo. bumonimhago dongsaengi isseoyo.', 'Four people. I have my parents and a younger sibling.'],
            ['A', '동생은 몇 살이에요?', 'dongsaengeun myeot sarieyo?', 'How old is your younger sibling?'],
            ['B', '스무 살이에요.', 'seumu sarieyo.', 'Twenty years old.'],
            ['A', '결혼했어요?', 'gyeolhonhaesseoyo?', 'Are you married?'],
            ['B', '아니요, 아직 안 했어요.', 'aniyo, ajik an haesseoyo.', 'No, not yet.']
          ],
          words: [
            ['부모님', 'bumonim', 'Parents'],
            ['형제', 'hyeongje', 'Brothers / siblings'],
            ['남편', 'nampyeon', 'Husband'],
            ['아내', 'anae', 'Wife'],
            ['살', 'sal', 'Years old']
          ]
        },
        {
          title: 'Hobbies',
          goal: 'Talk about what you do in your free time.',
          note: '마다 means every: 주말마다, every weekend. Verb stem + 는 것 turns a verb into a noun: 요리하는 것, cooking.',
          lines: [
            ['A', '취미가 뭐예요?', 'chwimiga mwoyeyo?', 'What is your hobby?'],
            ['B', '저는 음악을 자주 들어요.', 'jeoneun eumageul jaju deureoyo.', 'I often listen to music.'],
            ['A', '운동도 해요?', 'undongdo haeyo?', 'Do you exercise too?'],
            ['B', '네, 주말마다 축구를 해요.', 'ne, jumalmada chukgureul haeyo.', 'Yes, I play football every weekend.'],
            ['A', '저는 요리하는 것을 좋아해요.', 'jeoneun yorihaneun geoseul joahaeyo.', 'I like cooking.'],
            ['B', '다음에 같이 요리해요!', 'daeume gachi yorihaeyo!', 'Let us cook together next time!']
          ],
          words: [
            ['취미', 'chwimi', 'Hobby'],
            ['운동', 'undong', 'Exercise'],
            ['여행', 'yeohaeng', 'Travel'],
            ['책을 읽어요', 'chaegeul ilgeoyo', 'I read books'],
            ['가끔', 'gakkeum', 'Sometimes']
          ]
        },
        {
          title: 'What did you do yesterday?',
          goal: 'Talk about the past.',
          note: 'For the past, 아요 becomes 았어요 and 어요 becomes 었어요: 먹어요 becomes 먹었어요, 봐요 becomes 봤어요, 해요 becomes 했어요.',
          lines: [
            ['A', '어제 뭐 했어요?', 'eoje mwo haesseoyo?', 'What did you do yesterday?'],
            ['B', '친구하고 영화를 봤어요.', 'chinguhago yeonghwareul bwasseoyo.', 'I watched a movie with a friend.'],
            ['A', '재미있었어요?', 'jaemiisseosseoyo?', 'Was it fun?'],
            ['B', '네, 정말 재미있었어요.', 'ne, jeongmal jaemiisseosseoyo.', 'Yes, it was really fun.'],
            ['A', '저녁은 뭐 먹었어요?', 'jeonyeogeun mwo meogeosseoyo?', 'What did you eat for dinner?'],
            ['B', '삼겹살을 먹었어요.', 'samgyeopsareul meogeosseoyo.', 'I ate grilled pork belly.']
          ],
          words: [
            ['갔어요', 'gasseoyo', 'Went'],
            ['샀어요', 'sasseoyo', 'Bought'],
            ['마셨어요', 'masyeosseoyo', 'Drank'],
            ['지난주', 'jinanju', 'Last week']
          ]
        },
        {
          title: 'The weather',
          goal: 'Make small talk about the weather.',
          note: '이 after a consonant or 가 after a vowel marks the subject: 비가 와요 is literally "rain comes".',
          lines: [
            ['A', '오늘 날씨가 어때요?', 'oneul nalssiga eottaeyo?', 'How is the weather today?'],
            ['B', '비가 와요. 조금 추워요.', 'biga wayo. jogeum chuwoyo.', 'It is raining. It is a little cold.'],
            ['A', '우산 있어요?', 'usan isseoyo?', 'Do you have an umbrella?'],
            ['B', '아니요, 없어요.', 'aniyo, eopseoyo.', 'No, I do not.'],
            ['A', '내일은 날씨가 좋을 거예요.', 'naeireun nalssiga joeul geoyeyo.', 'The weather will be good tomorrow.'],
            ['B', '다행이에요!', 'dahaengieyo!', 'That is a relief!']
          ],
          words: [
            ['날씨', 'nalssi', 'Weather'],
            ['눈이 와요', 'nuni wayo', 'It is snowing'],
            ['더워요', 'deowoyo', 'It is hot'],
            ['맑아요', 'malgayo', 'It is clear and sunny'],
            ['우산', 'usan', 'Umbrella']
          ]
        },
        {
          title: 'When you do not understand',
          goal: 'Keep a conversation going when it gets hard.',
          note: 'These rescue phrases are worth knowing by heart. 한국어로 means "in Korean".',
          lines: [
            ['A', '한국어를 잘하시네요!', 'hangugeoreul jalhasineyo!', 'You speak Korean well!'],
            ['B', '아니에요. 아직 잘 못해요.', 'anieyo. ajik jal motaeyo.', 'Not really. I still cannot speak it well.'],
            ['A', '한국어를 얼마나 공부했어요?', 'hangugeoreul eolmana gongbuhaesseoyo?', 'How long have you studied Korean?'],
            ['B', '한 달 공부했어요.', 'han dal gongbuhaesseoyo.', 'I have studied for one month.'],
            ['A', '한국 생활은 어때요?', 'hanguk saenghwareun eottaeyo?', 'How is life in Korea?'],
            ['B', '죄송해요, 천천히 말해 주세요.', 'joesonghaeyo, cheoncheonhi malhae juseyo.', 'Sorry, please speak slowly.']
          ],
          words: [
            ['다시 말해 주세요', 'dasi malhae juseyo', 'Please say that again'],
            ['무슨 뜻이에요?', 'museun tteusieyo?', 'What does it mean?'],
            ['한국어로 뭐예요?', 'hangugeoro mwoyeyo?', 'What is it in Korean?'],
            ['이해했어요', 'ihaehaesseoyo', 'I understood'],
            ['모르겠어요', 'moreugesseoyo', 'I do not understand']
          ]
        }
      ]
    }
  ]
};
