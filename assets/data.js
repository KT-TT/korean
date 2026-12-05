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
        ['ㅅ', 's', '사', 's as in sun. Sounds like sh before the vowel i.'],
        ['ㅇ', 'silent / ng', '아', 'Silent at the start of a syllable, ng as in song at the end.'],
        ['ㅈ', 'j', '자', 'j as in jam.'],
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
        ['한국어를 잘 못해요', 'hangugeoreul jal mothaeyo', 'I cannot speak Korean well'],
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
  ]
};
