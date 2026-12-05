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
  primer: [
    {
      title: 'Hangul 1: basic vowels',
      goal: 'Read and say the ten basic vowels.',
      note: 'Korean is written in blocks, one block per syllable. Every block starts with a consonant, so when a syllable begins with a vowel sound the silent ㅇ fills that spot: ㅏ on its own is written 아. Tall vowels sit to the right of the consonant (아, 이) and flat vowels sit underneath it (오, 우, 으). A second short stroke adds a y sound: ㅏ a becomes ㅑ ya.',
      letters: 'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ',
      words: [
        ['아이', 'ai', 'Child'],
        ['오이', 'oi', 'Cucumber'],
        ['우유', 'uyu', 'Milk'],
        ['여우', 'yeou', 'Fox'],
        ['이유', 'iyu', 'Reason'],
        ['여유', 'yeoyu', 'Time or room to spare']
      ]
    },
    {
      title: 'Hangul 2: first consonants',
      goal: 'Read blocks made of a consonant and a vowel.',
      note: 'A consonant sits to the left of a tall vowel (가, 니) or on top of a flat vowel (고, 누). Read each block left to right, then top to bottom. ㄱ, ㄷ and ㅂ are soft sounds that land between g and k, d and t, and b and p.',
      letters: 'ㄱㄴㄷㄹㅁㅂㅅㅇ',
      words: [
        ['나무', 'namu', 'Tree'],
        ['고기', 'gogi', 'Meat'],
        ['나라', 'nara', 'Country'],
        ['다리', 'dari', 'Leg / bridge'],
        ['머리', 'meori', 'Head'],
        ['바나나', 'banana', 'Banana'],
        ['어머니', 'eomeoni', 'Mother'],
        ['가수', 'gasu', 'Singer'],
        ['누구', 'nugu', 'Who'],
        ['버스', 'beoseu', 'Bus'],
        ['소리', 'sori', 'Sound'],
        ['요리', 'yori', 'Cooking']
      ]
    },
    {
      title: 'Hangul 3: more consonants',
      goal: 'Read the remaining basic consonants.',
      note: 'ㅋ, ㅌ and ㅊ are ㄱ, ㄷ and ㅈ with an extra stroke and a strong puff of air, and ㅍ is the strong partner of ㅂ. Hold a hand in front of your mouth: you should feel the air clearly on 카 and only lightly on 가.',
      letters: 'ㅈㅊㅋㅌㅍㅎ',
      words: [
        ['차', 'cha', 'Tea / car'],
        ['커피', 'keopi', 'Coffee'],
        ['토마토', 'tomato', 'Tomato'],
        ['포도', 'podo', 'Grapes'],
        ['하나', 'hana', 'One'],
        ['치마', 'chima', 'Skirt'],
        ['지도', 'jido', 'Map'],
        ['기차', 'gicha', 'Train'],
        ['코', 'ko', 'Nose'],
        ['휴지', 'hyuji', 'Tissue'],
        ['아버지', 'abeoji', 'Father'],
        ['피자', 'pija', 'Pizza']
      ]
    },
    {
      title: 'Hangul 4: final consonants',
      goal: 'Read blocks that end in a consonant.',
      note: 'A block can have a consonant at the bottom, called the final. Finals are cut short and not released. Only seven final sounds exist: k, n, t, l, m, p and ng. Other letters borrow one of these at the end of a syllable, so ㅅ, ㅈ, ㅊ and ㅌ all sound like t there. ㅇ is silent at the top of a block and ng at the bottom.',
      letters: '',
      words: [
        ['각', 'gak', 'Final ㄱ: k, cut short'],
        ['간', 'gan', 'Final ㄴ: n'],
        ['갇', 'gat', 'Final ㄷ: t, cut short'],
        ['갈', 'gal', 'Final ㄹ: l'],
        ['감', 'gam', 'Final ㅁ: m'],
        ['갑', 'gap', 'Final ㅂ: p, cut short'],
        ['강', 'gang', 'Final ㅇ: ng'],
        ['옷', 'ot', 'Clothes (final ㅅ sounds like t)'],
        ['낮', 'nat', 'Daytime (final ㅈ sounds like t)'],
        ['밥', 'bap', 'Rice / meal'],
        ['물', 'mul', 'Water'],
        ['집', 'jip', 'House'],
        ['사람', 'saram', 'Person'],
        ['한국', 'hanguk', 'Korea'],
        ['김치', 'gimchi', 'Kimchi'],
        ['선생님', 'seonsaengnim', 'Teacher']
      ]
    },
    {
      title: 'Hangul 5: double consonants and compound vowels',
      goal: 'Read the tense consonants and the combined vowels.',
      note: 'Double consonants are tense: tighten your throat and release sharply with no air. Compound vowels are two vowels written together. Most are said as one quick glide from the first into the second, but ㅐ and ㅔ are single plain sounds. ㅐ and ㅔ sound the same in modern speech, and ㅙ, ㅚ and ㅞ all sound like "we" in wet.',
      letters: 'ㄲㄸㅃㅆㅉㅐㅔㅒㅖㅘㅙㅚㅝㅞㅟㅢ',
      words: [
        ['빵', 'ppang', 'Bread'],
        ['아빠', 'appa', 'Dad'],
        ['싸요', 'ssayo', 'It is cheap'],
        ['딸기', 'ttalgi', 'Strawberry'],
        ['찌개', 'jjigae', 'Stew'],
        ['꼬리', 'kkori', 'Tail'],
        ['개', 'gae', 'Dog'],
        ['네', 'ne', 'Yes'],
        ['사과', 'sagwa', 'Apple'],
        ['왜', 'wae', 'Why'],
        ['회사', 'hoesa', 'Company'],
        ['뭐', 'mwo', 'What'],
        ['위', 'wi', 'Above'],
        ['의사', 'uisa', 'Doctor'],
        ['돼지', 'dwaeji', 'Pig'],
        ['예', 'ye', 'Yes (formal)'],
        ['얘기', 'yaegi', 'Story / chat']
      ]
    },
    {
      title: 'Hangul 6: reading practice',
      goal: 'Read whole words without the romanization.',
      note: 'Now put it together. Read each word block by block before you play it. When a final consonant is followed by a vowel it slides over to the next block, so 한국어 is said 한구거. Use Break it down on any word to see this.',
      letters: '',
      review: true,
      words: [
        ['안녕하세요', 'annyeonghaseyo', 'Hello'],
        ['감사합니다', 'gamsahamnida', 'Thank you'],
        ['한국어', 'hangugeo', 'Korean language'],
        ['서울', 'seoul', 'Seoul'],
        ['학교', 'hakgyo', 'School'],
        ['친구', 'chingu', 'Friend'],
        ['음식', 'eumsik', 'Food'],
        ['화장실', 'hwajangsil', 'Bathroom'],
        ['지하철', 'jihacheol', 'Subway'],
        ['맛있어요', 'masisseoyo', 'It is delicious'],
        ['컴퓨터', 'keompyuteo', 'Computer'],
        ['텔레비전', 'tellebijeon', 'Television'],
        ['아이스크림', 'aiseukeurim', 'Ice cream'],
        ['주세요', 'juseyo', 'Please give me']
      ]
    }
  ],
  pairs: [
    { set: ['가', '카', '까'], tip: '가 is soft with a light puff of air, 카 has a strong puff, and 까 is tight with no air.' },
    { set: ['다', '타', '따'], tip: '다 is soft with a light puff of air, 타 has a strong puff, and 따 is tight with no air.' },
    { set: ['바', '파', '빠'], tip: '바 is soft with a light puff of air, 파 has a strong puff, and 빠 is tight with no air.' },
    { set: ['자', '차', '짜'], tip: '자 is soft with a light puff of air, 차 has a strong puff, and 짜 is tight with no air.' },
    { set: ['사', '싸'], tip: '사 is light and breathy. 싸 is a hard, strong hiss.' },
    { set: ['달', '탈', '딸'], tip: '달 is moon, 탈 is mask and 딸 is daughter.' },
    { set: ['불', '풀', '뿔'], tip: '불 is fire, 풀 is grass and 뿔 is horn.' },
    { set: ['자다', '차다', '짜다'], tip: '자다 is to sleep, 차다 is to kick and 짜다 is to be salty.' },
    { set: ['사다', '싸다'], tip: '사다 is to buy and 싸다 is to be cheap.' },
    { set: ['굴', '꿀'], tip: '굴 is oyster and 꿀 is honey.' },
    { set: ['방', '빵'], tip: '방 is room and 빵 is bread.' },
    { set: ['어', '오'], tip: 'For 어 the jaw is open and the lips are relaxed. For 오 the lips are rounded into a small circle.' },
    { set: ['으', '우'], tip: 'For 으 the lips are flat. For 우 the lips are rounded and pushed forward.' },
    { set: ['서', '소'], tip: 'For 서 the lips are relaxed. For 소 the lips are rounded into a small circle.' },
    { set: ['거리', '고리'], tip: '거리 is street and 고리 is a loop or link. The lips are relaxed for 거 and rounded for 고.' },
    { set: ['들', '둘'], tip: '들 is field and 둘 is two. Flat lips for 들, rounded lips for 둘.' },
    { set: ['글', '굴'], tip: '글 is writing and 굴 is oyster. Flat lips for 글, rounded lips for 굴.' }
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
    },
    {
      title: 'Routines and needs',
      lessons: [
        {
          title: 'Your daily routine',
          goal: 'Describe an ordinary day.',
          note: 'Time + 에 marks when something happens: 일곱 시에, at seven. 보통 means usually. Verb stem + 고 links actions: 타고 가요, I ride and go.',
          lines: [
            ['A', '보통 몇 시에 일어나요?', 'botong myeot sie ireonayo?', 'What time do you usually get up?'],
            ['B', '일곱 시에 일어나요.', 'ilgop sie ireonayo.', 'I get up at seven.'],
            ['A', '아침을 먹어요?', 'achimeul meogeoyo?', 'Do you eat breakfast?'],
            ['B', '네, 빵하고 커피를 먹어요.', 'ne, ppanghago keopireul meogeoyo.', 'Yes, I have bread and coffee.'],
            ['A', '회사에 어떻게 가요?', 'hoesae eotteoke gayo?', 'How do you get to work?'],
            ['B', '지하철을 타고 가요.', 'jihacheoreul tago gayo.', 'I go by subway.']
          ],
          words: [
            ['일어나요', 'ireonayo', 'Get up'],
            ['샤워해요', 'syawohaeyo', 'Take a shower'],
            ['출근해요', 'chulgeunhaeyo', 'Go to work'],
            ['퇴근해요', 'toegeunhaeyo', 'Leave work'],
            ['보통', 'botong', 'Usually']
          ]
        },
        {
          title: 'Can you?',
          goal: 'Say what you can and cannot do.',
          note: 'Verb stem + ㄹ 수 있어요 or 을 수 있어요 means can. Swap 있어요 for 없어요 to say cannot.',
          lines: [
            ['A', '수영할 수 있어요?', 'suyeonghal su isseoyo?', 'Can you swim?'],
            ['B', '네, 할 수 있어요.', 'ne, hal su isseoyo.', 'Yes, I can.'],
            ['A', '운전도 할 수 있어요?', 'unjeondo hal su isseoyo?', 'Can you drive too?'],
            ['B', '아니요, 운전은 할 수 없어요.', 'aniyo, unjeoneun hal su eopseoyo.', 'No, I cannot drive.'],
            ['A', '한국 음식을 만들 수 있어요?', 'hanguk eumsigeul mandeul su isseoyo?', 'Can you make Korean food?'],
            ['B', '라면만 만들 수 있어요.', 'ramyeonman mandeul su isseoyo.', 'I can only make instant noodles.']
          ],
          words: [
            ['수영', 'suyeong', 'Swimming'],
            ['운전', 'unjeon', 'Driving'],
            ['만들어요', 'mandeureoyo', 'Make'],
            ['노래해요', 'noraehaeyo', 'Sing']
          ]
        },
        {
          title: 'What do you want to do?',
          goal: 'Say what you want to do.',
          note: 'Verb stem + 고 싶어요 means want to: 가다 becomes 가고 싶어요, I want to go.',
          lines: [
            ['A', '주말에 뭐 하고 싶어요?', 'jumare mwo hago sipeoyo?', 'What do you want to do on the weekend?'],
            ['B', '바다에 가고 싶어요.', 'badae gago sipeoyo.', 'I want to go to the sea.'],
            ['A', '저도 가고 싶어요. 뭐 먹고 싶어요?', 'jeodo gago sipeoyo. mwo meokgo sipeoyo?', 'I want to go too. What do you want to eat?'],
            ['B', '회를 먹고 싶어요.', 'hoereul meokgo sipeoyo.', 'I want to eat raw fish.'],
            ['A', '좋아요. 같이 가요!', 'joayo. gachi gayo!', 'Great. Let us go together!'],
            ['B', '네, 빨리 가고 싶어요!', 'ne, ppalli gago sipeoyo!', 'Yes, I want to go soon!']
          ],
          words: [
            ['바다', 'bada', 'Sea'],
            ['산', 'san', 'Mountain'],
            ['쉬고 싶어요', 'swigo sipeoyo', 'I want to rest'],
            ['집에 가고 싶어요', 'jibe gago sipeoyo', 'I want to go home']
          ]
        },
        {
          title: 'May I?',
          goal: 'Ask for permission and understand yes and no.',
          note: 'Verb stem + 아도 돼요? or 어도 돼요? asks "may I?". It is the 요 form without 요, plus 도 돼요: 앉아요 becomes 앉아도 돼요?, may I sit? Verb stem + 지 마세요 means please do not.',
          lines: [
            ['B', '여기 앉아도 돼요?', 'yeogi anjado dwaeyo?', 'May I sit here?'],
            ['A', '네, 앉으세요.', 'ne, anjeuseyo.', 'Yes, please sit.'],
            ['B', '사진을 찍어도 돼요?', 'sajineul jjigeodo dwaeyo?', 'May I take a photo?'],
            ['A', '죄송하지만 여기에서는 찍지 마세요.', 'joesonghajiman yeogieseoneun jjikji maseyo.', 'Sorry, but please do not take photos here.'],
            ['B', '아, 알겠어요. 화장실을 써도 돼요?', 'a, algesseoyo. hwajangsireul sseodo dwaeyo?', 'Oh, I see. May I use the bathroom?'],
            ['A', '네, 저쪽에 있어요.', 'ne, jeojjoge isseoyo.', 'Yes, it is over that way.']
          ],
          words: [
            ['사진', 'sajin', 'Photo'],
            ['들어가도 돼요?', 'deureogado dwaeyo?', 'May I go in?'],
            ['안 돼요', 'an dwaeyo', 'No, you may not'],
            ['잠깐만 기다리세요', 'jamkkanman gidariseyo', 'Please wait a moment']
          ]
        },
        {
          title: 'I have to',
          goal: 'Say what you have to do and turn down an invitation politely.',
          note: 'Verb stem + 아야 해요 or 어야 해요 means have to. Take the 요 form, drop 요 and add 야 해요: 가요 becomes 가야 해요, I have to go. Adding 서 the same way gives a reason: 있어요 becomes 있어서, because there is.',
          lines: [
            ['A', '오늘 저녁에 시간 있어요?', 'oneul jeonyeoge sigan isseoyo?', 'Do you have time this evening?'],
            ['B', '미안해요. 오늘은 일찍 집에 가야 해요.', 'mianhaeyo. oneureun iljjik jibe gaya haeyo.', 'Sorry. I have to go home early today.'],
            ['A', '왜요? 무슨 일 있어요?', 'waeyo? museun il isseoyo?', 'Why? Is something going on?'],
            ['B', '내일 시험이 있어서 공부해야 해요.', 'naeil siheomi isseoseo gongbuhaeya haeyo.', 'I have an exam tomorrow, so I have to study.'],
            ['A', '아, 그래요? 열심히 하세요!', 'a, geuraeyo? yeolsimhi haseyo!', 'Oh, really? Work hard!'],
            ['B', '고마워요. 다음에 같이 가요.', 'gomawoyo. daeume gachi gayo.', 'Thanks. Let us go together next time.']
          ],
          words: [
            ['시험', 'siheom', 'Exam'],
            ['숙제', 'sukje', 'Homework'],
            ['일찍', 'iljjik', 'Early'],
            ['늦게', 'neutge', 'Late'],
            ['약을 먹어야 해요', 'yageul meogeoya haeyo', 'I have to take medicine']
          ]
        }
      ]
    },
    {
      title: 'Out and about',
      lessons: [
        {
          title: 'At the convenience store',
          goal: 'Buy a few things and answer the cashier.',
          note: 'Count things with a native number and a counter after the noun: 개 for objects and 병 for bottles. 물 두 병 is two bottles of water.',
          lines: [
            ['B', '물 두 병하고 김밥 한 개 주세요.', 'mul du byeonghago gimbap han gae juseyo.', 'Two bottles of water and one gimbap, please.'],
            ['A', '사천오백 원입니다. 봉투 필요하세요?', 'sacheonobaek wonimnida. bongtu piryohaseyo?', 'That is 4,500 won. Do you need a bag?'],
            ['B', '아니요, 괜찮아요.', 'aniyo, gwaenchanayo.', 'No, I am fine.'],
            ['A', '데워 드릴까요?', 'dewo deurilkkayo?', 'Shall I heat it up for you?'],
            ['B', '네, 데워 주세요.', 'ne, dewo juseyo.', 'Yes, please heat it up.'],
            ['A', '여기 있습니다. 감사합니다.', 'yeogi itseumnida. gamsahamnida.', 'Here you are. Thank you.']
          ],
          words: [
            ['개', 'gae', 'Counter for things'],
            ['병', 'byeong', 'Bottle'],
            ['봉투', 'bongtu', 'Bag'],
            ['세 개', 'se gae', 'Three (things)'],
            ['젓가락', 'jeotgarak', 'Chopsticks']
          ]
        },
        {
          title: 'Taking the bus',
          goal: 'Check a bus goes where you want and find out where to get off.',
          note: '까지 means as far as or until: 명동까지, to Myeongdong. 번째 turns a native number into an order: 두 번째, the second, and 세 번째, the third. First is irregular: 첫 번째.',
          lines: [
            ['B', '이 버스 명동에 가요?', 'i beoseu myeongdonge gayo?', 'Does this bus go to Myeongdong?'],
            ['A', '네, 가요. 타세요.', 'ne, gayo. taseyo.', 'Yes, it does. Get on.'],
            ['B', '명동까지 얼마나 걸려요?', 'myeongdongkkaji eolmana geollyeoyo?', 'How long does it take to Myeongdong?'],
            ['A', '삼십 분쯤 걸려요.', 'samsip bunjjeum geollyeoyo.', 'It takes about thirty minutes.'],
            ['B', '어디에서 내려야 해요?', 'eodieseo naeryeoya haeyo?', 'Where do I have to get off?'],
            ['A', '세 번째 정류장에서 내리세요.', 'se beonjjae jeongnyujangeseo naeriseyo.', 'Get off at the third stop.']
          ],
          words: [
            ['타요', 'tayo', 'Get on / ride'],
            ['내려요', 'naeryeoyo', 'Get off'],
            ['갈아타요', 'garatayo', 'Transfer'],
            ['정류장', 'jeongnyujang', 'Bus stop'],
            ['교통카드', 'gyotongkadeu', 'Transit card']
          ]
        },
        {
          title: 'Checking in',
          goal: 'Check in to a hotel and ask for what you need.',
          note: 'Staff use very polite forms such as 하셨어요 and 입니다. You can answer in ordinary polite 요 style.',
          lines: [
            ['B', '안녕하세요. 체크인하고 싶어요.', 'annyeonghaseyo. chekeuinhago sipeoyo.', 'Hello. I would like to check in.'],
            ['A', '예약하셨어요? 성함이 어떻게 되세요?', 'yeyakasyeosseoyo? seonghami eotteoke doeseyo?', 'Do you have a reservation? May I have your name?'],
            ['B', '네, 톰으로 예약했어요.', 'ne, tomeuro yeyakaesseoyo.', 'Yes, I booked under Tom.'],
            ['A', '네, 확인했습니다. 방은 오 층입니다.', 'ne, hwaginhaetseumnida. bangeun o cheungimnida.', 'Yes, I have confirmed it. Your room is on the fifth floor.'],
            ['B', '와이파이 비밀번호가 뭐예요?', 'waipai bimilbeonhoga mwoyeyo?', 'What is the Wi-Fi password?'],
            ['A', '여기 카드에 있습니다.', 'yeogi kadeue itseumnida.', 'It is on this card.']
          ],
          words: [
            ['예약', 'yeyak', 'Reservation'],
            ['방', 'bang', 'Room'],
            ['열쇠', 'yeolsoe', 'Key'],
            ['층', 'cheung', 'Floor'],
            ['체크아웃', 'chekeuaut', 'Check-out']
          ]
        },
        {
          title: 'At the pharmacy',
          goal: 'Say what hurts and understand simple instructions.',
          note: 'Body part + 이 or 가 + 아파요 says what hurts: 머리가 아파요, my head hurts. The pharmacist uses the extra polite forms 아프세요 and 아프셨어요 about you. 부터 means since or from.',
          lines: [
            ['A', '어디가 아프세요?', 'eodiga apeuseyo?', 'Where does it hurt?'],
            ['B', '머리가 아프고 열이 있어요.', 'meoriga apeugo yeori isseoyo.', 'My head hurts and I have a fever.'],
            ['A', '언제부터 아프셨어요?', 'eonjebuteo apeusyeosseoyo?', 'Since when has it hurt?'],
            ['B', '어제부터 아팠어요.', 'eojebuteo apasseoyo.', 'It has hurt since yesterday.'],
            ['A', '감기에 걸리셨네요. 이 약을 하루에 세 번 드세요.', 'gamgie geollisyeonneyo. i yageul harue se beon deuseyo.', 'You have caught a cold. Take this medicine three times a day.'],
            ['B', '네, 감사합니다.', 'ne, gamsahamnida.', 'Okay, thank you.']
          ],
          words: [
            ['머리', 'meori', 'Head'],
            ['배', 'bae', 'Stomach'],
            ['목', 'mok', 'Throat / neck'],
            ['약국', 'yakguk', 'Pharmacy'],
            ['감기', 'gamgi', 'A cold']
          ]
        },
        {
          title: 'On the phone',
          goal: 'Answer the phone and say where you are.',
          note: '여보세요 is hello on the phone only. Verb stem + ㄹ게요 or 을게요 is a promise about what you will do: 기다릴게요, I will wait.',
          lines: [
            ['A', '여보세요?', 'yeoboseyo?', 'Hello? (on the phone)'],
            ['B', '여보세요? 민지 씨, 저 톰이에요.', 'yeoboseyo? minji ssi, jeo tomieyo.', 'Hello? Minji, it is Tom.'],
            ['A', '아, 톰 씨! 지금 어디예요?', 'a, tom ssi! jigeum eodiyeyo?', 'Oh, Tom! Where are you now?'],
            ['B', '지금 가고 있어요. 십 분 후에 도착해요.', 'jigeum gago isseoyo. sip bun hue dochakaeyo.', 'I am on my way. I will arrive in ten minutes.'],
            ['A', '알겠어요. 카페 앞에서 기다릴게요.', 'algesseoyo. kape apeseo gidarilgeyo.', 'Okay. I will wait in front of the cafe.'],
            ['B', '네, 이따 봐요.', 'ne, itta bwayo.', 'Okay, see you in a bit.']
          ],
          words: [
            ['전화번호', 'jeonhwabeonho', 'Phone number'],
            ['나중에 전화할게요', 'najunge jeonhwahalgeyo', 'I will call you later'],
            ['문자', 'munja', 'Text message'],
            ['통화 중이에요', 'tonghwa jungieyo', 'I am on a call']
          ]
        }
      ]
    },
    {
      title: 'Describing and giving opinions',
      lessons: [
        {
          title: 'What are they like?',
          goal: 'Describe a person.',
          note: '어떤 asks "what kind of". Verb stem + 고 joins two descriptions with "and", and 지만 joins them with "but".',
          lines: [
            ['A', '룸메이트는 어떤 사람이에요?', 'rummeiteuneun eotteon saramieyo?', 'What kind of person is your roommate?'],
            ['B', '키가 크고 아주 친절해요.', 'kiga keugo aju chinjeolhaeyo.', 'Tall and very kind.'],
            ['A', '성격은 어때요?', 'seonggyeogeun eottaeyo?', 'What is their personality like?'],
            ['B', '조용하지만 재미있어요.', 'joyonghajiman jaemiisseoyo.', 'Quiet but fun.'],
            ['A', '한국 사람이에요?', 'hanguk saramieyo?', 'Are they Korean?'],
            ['B', '아니요, 일본 사람이에요.', 'aniyo, ilbon saramieyo.', 'No, they are Japanese.']
          ],
          words: [
            ['키가 작아요', 'kiga jagayo', 'Short (in height)'],
            ['친절해요', 'chinjeolhaeyo', 'Kind'],
            ['조용해요', 'joyonghaeyo', 'Quiet'],
            ['똑똑해요', 'ttokttokaeyo', 'Smart'],
            ['머리가 길어요', 'meoriga gireoyo', 'Has long hair']
          ]
        },
        {
          title: 'Which do you prefer?',
          goal: 'Compare two things.',
          note: 'A보다 B가 더 좋아요 means "I like B more than A". 더 means more and 제일 means the most.',
          lines: [
            ['A', '커피하고 차 중에서 뭐가 더 좋아요?', 'keopihago cha jungeseo mwoga deo joayo?', 'Between coffee and tea, which do you like more?'],
            ['B', '커피보다 차가 더 좋아요.', 'keopiboda chaga deo joayo.', 'I like tea more than coffee.'],
            ['A', '여름하고 겨울 중에서는요?', 'yeoreumhago gyeoul jungeseoneunyo?', 'And between summer and winter?'],
            ['B', '겨울보다 여름을 더 좋아해요.', 'gyeoulboda yeoreumeul deo joahaeyo.', 'I like summer more than winter.'],
            ['A', '저는 겨울이 제일 좋아요.', 'jeoneun gyeouri jeil joayo.', 'I like winter the best.'],
            ['B', '진짜요? 겨울은 너무 추워요!', 'jinjjayo? gyeoureun neomu chuwoyo!', 'Really? Winter is too cold!']
          ],
          words: [
            ['봄', 'bom', 'Spring'],
            ['여름', 'yeoreum', 'Summer'],
            ['가을', 'gaeul', 'Autumn'],
            ['겨울', 'gyeoul', 'Winter'],
            ['더', 'deo', 'More']
          ]
        },
        {
          title: 'Why?',
          goal: 'Give reasons.',
          note: 'Verb stem + 아서 or 어서 gives a reason. Take the 요 form, drop 요 and add 서: 좋아해요 becomes 좋아해서, because I like it. The reason comes first and the result second.',
          lines: [
            ['A', '왜 한국어를 배워요?', 'wae hangugeoreul baewoyo?', 'Why are you learning Korean?'],
            ['B', '한국 드라마를 좋아해서 배워요.', 'hanguk deuramareul joahaeseo baewoyo.', 'I am learning because I like Korean dramas.'],
            ['A', '한국어가 어려워요?', 'hangugeoga eoryeowoyo?', 'Is Korean difficult?'],
            ['B', '네, 어렵지만 재미있어요.', 'ne, eoryeopjiman jaemiisseoyo.', 'Yes, it is difficult but fun.'],
            ['A', '매일 공부해요?', 'maeil gongbuhaeyo?', 'Do you study every day?'],
            ['B', '네, 바빠서 삼십 분만 공부해요.', 'ne, bappaseo samsip bunman gongbuhaeyo.', 'Yes, I am busy, so I only study for thirty minutes.']
          ],
          words: [
            ['왜냐하면', 'waenyahamyeon', 'Because'],
            ['그래서', 'geuraeseo', 'So / therefore'],
            ['드라마', 'deurama', 'Drama'],
            ['노래', 'norae', 'Song'],
            ['발음', 'bareum', 'Pronunciation']
          ]
        },
        {
          title: 'Have you ever?',
          goal: 'Talk about things you have tried.',
          note: 'The 요 form without 요, followed by 봤어요, means have tried or have been: 가요 becomes 가 봤어요, I have been there, and 먹어요 becomes 먹어 봤어요, I have tried eating it. 못 before the verb means could not or have not managed to.',
          lines: [
            ['A', '한국에 가 봤어요?', 'hanguge ga bwasseoyo?', 'Have you been to Korea?'],
            ['B', '네, 작년에 한 번 가 봤어요.', 'ne, jangnyeone han beon ga bwasseoyo.', 'Yes, I went once last year.'],
            ['A', '김치찌개를 먹어 봤어요?', 'gimchijjigaereul meogeo bwasseoyo?', 'Have you tried kimchi stew?'],
            ['B', '아니요, 아직 못 먹어 봤어요.', 'aniyo, ajik mot meogeo bwasseoyo.', 'No, I have not tried it yet.'],
            ['A', '다음에 꼭 먹어 보세요.', 'daeume kkok meogeo boseyo.', 'You must try it next time.'],
            ['B', '네, 꼭 먹어 볼게요.', 'ne, kkok meogeo bolgeyo.', 'Okay, I will definitely try it.']
          ],
          words: [
            ['작년', 'jangnyeon', 'Last year'],
            ['올해', 'olhae', 'This year'],
            ['내년', 'naenyeon', 'Next year'],
            ['한 번', 'han beon', 'Once'],
            ['꼭', 'kkok', 'Definitely']
          ]
        },
        {
          title: 'How was it?',
          goal: 'Say what you thought of something.',
          note: '어땠어요? asks "how was it?". Ending with 것 같아요 softens a statement into "I think" or "it seems".',
          lines: [
            ['A', '그 식당 어땠어요?', 'geu sikdang eottaesseoyo?', 'How was that restaurant?'],
            ['B', '음식은 맛있었어요. 그런데 좀 비쌌어요.', 'eumsigeun masisseosseoyo. geureonde jom bissasseoyo.', 'The food was delicious. But it was a bit expensive.'],
            ['A', '서비스는 어땠어요?', 'seobiseuneun eottaesseoyo?', 'How was the service?'],
            ['B', '아주 친절했어요.', 'aju chinjeolhaesseoyo.', 'They were very kind.'],
            ['A', '저도 가 보고 싶어요.', 'jeodo ga bogo sipeoyo.', 'I want to try going too.'],
            ['B', '주말에는 사람이 많은 것 같아요.', 'jumareneun sarami maneun geot gatayo.', 'I think it is crowded on weekends.']
          ],
          words: [
            ['좋았어요', 'joasseoyo', 'It was good'],
            ['별로였어요', 'byeolloyeosseoyo', 'It was not great'],
            ['그런데', 'geureonde', 'But / by the way'],
            ['제 생각에는', 'je saenggageneun', 'In my opinion'],
            ['그런 것 같아요', 'geureon geot gatayo', 'I think so']
          ]
        }
      ]
    },
    {
      title: 'Spending time together',
      lessons: [
        {
          title: 'Do you want to?',
          goal: 'Make and answer friendly suggestions.',
          note: 'Verb stem + ㄹ래요? or 을래요? asks "do you want to?" in a friendly way. Answer with the same ending: 마실래요, I will have some.',
          lines: [
            ['A', '커피 마실래요?', 'keopi masillaeyo?', 'Do you want some coffee?'],
            ['B', '좋아요. 저는 아이스 아메리카노 마실래요.', 'joayo. jeoneun aiseu amerikano masillaeyo.', 'Sure. I will have an iced americano.'],
            ['A', '케이크도 먹을래요?', 'keikeudo meogeullaeyo?', 'Do you want cake too?'],
            ['B', '아니요, 배불러요.', 'aniyo, baebulleoyo.', 'No, I am full.'],
            ['A', '그럼 산책할래요?', 'geureom sanchaekallaeyo?', 'Then do you want to take a walk?'],
            ['B', '네, 날씨가 좋으니까 걸어요.', 'ne, nalssiga joeunikka georeoyo.', 'Yes, the weather is nice, so let us walk.']
          ],
          words: [
            ['산책', 'sanchaek', 'A walk'],
            ['케이크', 'keikeu', 'Cake'],
            ['걸어요', 'georeoyo', 'Walk'],
            ['뭐 할래요?', 'mwo hallaeyo?', 'What do you want to do?']
          ]
        },
        {
          title: 'Visiting a home',
          goal: 'Be a good guest.',
          note: 'Ending a sentence with 네요 shows mild surprise or admiration. 잘 먹겠습니다 is said before eating and 잘 먹었습니다 after.',
          lines: [
            ['A', '어서 오세요. 들어오세요.', 'eoseo oseyo. deureooseyo.', 'Welcome. Come in.'],
            ['B', '초대해 주셔서 감사합니다. 집이 예쁘네요!', 'chodaehae jusyeoseo gamsahamnida. jibi yeppeuneyo!', 'Thank you for inviting me. Your home is pretty!'],
            ['A', '고마워요. 많이 드세요.', 'gomawoyo. mani deuseyo.', 'Thanks. Please eat plenty.'],
            ['B', '잘 먹겠습니다.', 'jal meokgetseumnida.', 'Thank you for the meal. (before eating)'],
            ['A', '음식이 입에 맞아요?', 'eumsigi ibe majayo?', 'Is the food to your taste?'],
            ['B', '네, 정말 맛있네요. 잘 먹었습니다.', 'ne, jeongmal masinneyo. jal meogeotseumnida.', 'Yes, it is really delicious. Thank you for the meal.']
          ],
          words: [
            ['초대', 'chodae', 'Invitation'],
            ['많이', 'mani', 'A lot'],
            ['앉으세요', 'anjeuseyo', 'Please sit'],
            ['편하게 계세요', 'pyeonhage gyeseyo', 'Make yourself comfortable']
          ]
        },
        {
          title: 'What are you doing?',
          goal: 'Say what is happening right now.',
          note: 'Verb stem + 고 있어요 means an action is in progress: 먹고 있어요, I am eating.',
          lines: [
            ['A', '지금 뭐 하고 있어요?', 'jigeum mwo hago isseoyo?', 'What are you doing right now?'],
            ['B', '집에서 저녁을 만들고 있어요.', 'jibeseo jeonyeogeul mandeulgo isseoyo.', 'I am making dinner at home.'],
            ['A', '뭐 만들고 있어요?', 'mwo mandeulgo isseoyo?', 'What are you making?'],
            ['B', '김치볶음밥을 만들고 있어요. 민지 씨는요?', 'gimchibokkeumbabeul mandeulgo isseoyo. minji ssineunyo?', 'I am making kimchi fried rice. How about you, Minji?'],
            ['A', '저는 친구를 기다리고 있어요.', 'jeoneun chingureul gidarigo isseoyo.', 'I am waiting for a friend.'],
            ['B', '그래요? 재미있게 놀아요!', 'geuraeyo? jaemiitge norayo!', 'Really? Have fun!']
          ],
          words: [
            ['기다려요', 'gidaryeoyo', 'Wait'],
            ['놀아요', 'norayo', 'Hang out / play'],
            ['청소하고 있어요', 'cheongsohago isseoyo', 'I am cleaning'],
            ['자고 있어요', 'jago isseoyo', 'I am sleeping']
          ]
        },
        {
          title: 'Birthdays and dates',
          goal: 'Ask and say dates.',
          note: 'Dates use Sino-Korean numbers with 월 for the month and 일 for the day. Two months are irregular: June is 유월 and October is 시월.',
          lines: [
            ['A', '생일이 언제예요?', 'saengiri eonjeyeyo?', 'When is your birthday?'],
            ['B', '시월 십오 일이에요.', 'siwol sibo irieyo.', 'It is October 15th.'],
            ['A', '다음 주네요! 생일에 뭐 할 거예요?', 'daeum juneyo! saengire mwo hal geoyeyo?', 'That is next week! What will you do on your birthday?'],
            ['B', '친구들하고 파티를 할 거예요.', 'chingudeulhago patireul hal geoyeyo.', 'I am going to have a party with friends.'],
            ['A', '오늘은 며칠이에요?', 'oneureun myeochirieyo?', 'What is the date today?'],
            ['B', '시월 팔 일이에요.', 'siwol pal irieyo.', 'It is October 8th.']
          ],
          words: [
            ['생일', 'saengil', 'Birthday'],
            ['일월', 'irwol', 'January'],
            ['유월', 'yuwol', 'June'],
            ['몇 월', 'myeot wol', 'Which month'],
            ['파티', 'pati', 'Party']
          ]
        },
        {
          title: 'Keeping in touch',
          goal: 'End an evening warmly and promise to stay in touch.',
          note: '조심히 가세요 is a warm goodbye to someone leaving. 연락할게요 promises to be in touch. 저도요 means "me too".',
          lines: [
            ['A', '벌써 가요?', 'beolsseo gayo?', 'Are you leaving already?'],
            ['B', '네, 내일 일찍 일어나야 해요.', 'ne, naeil iljjik ireonaya haeyo.', 'Yes, I have to get up early tomorrow.'],
            ['A', '오늘 정말 즐거웠어요.', 'oneul jeongmal jeulgeowosseoyo.', 'I really had a good time today.'],
            ['B', '저도요. 또 연락할게요.', 'jeodoyo. tto yeollakalgeyo.', 'Me too. I will be in touch again.'],
            ['A', '네, 조심히 가세요.', 'ne, josimhi gaseyo.', 'Okay, get home safely.'],
            ['B', '다음에 또 봐요!', 'daeume tto bwayo!', 'See you again next time!']
          ],
          words: [
            ['연락처', 'yeollakcheo', 'Contact details'],
            ['벌써', 'beolsseo', 'Already'],
            ['잘 가요', 'jal gayo', 'Goodbye (to someone leaving)'],
            ['보고 싶을 거예요', 'bogo sipeul geoyeyo', 'I will miss you']
          ]
        }
      ]
    }
  ]
};
