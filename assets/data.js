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
  why: {
    'ㄱ': 'A side view of the tongue: its back rises to touch the roof of the mouth and bends like the corner of this letter. That is where the sound is made.',
    'ㄴ': 'A side view of the tongue with its tip lifted to touch the ridge behind the upper teeth, which is how you make n.',
    'ㄷ': 'ㄴ with a line added on top. The tongue is in the same place as ㄴ, but the air is stopped and then released, so n becomes d.',
    'ㄹ': 'A member of the tongue tip family with ㄴ and ㄷ, though its shape is an exception to the add a stroke pattern. Think of the winding line as the tongue flicking.',
    'ㅁ': 'A picture of the mouth: a closed box, like your lips pressed shut for m.',
    'ㅂ': 'ㅁ with its two side strokes extended upward. The lips are closed as for ㅁ, but the air bursts out through them, so m becomes b.',
    'ㅅ': 'A picture of a tooth. The s sound is air hissing past the teeth.',
    'ㅇ': 'A picture of the open throat. At the start of a block it is an empty placeholder with no sound. At the bottom of a block it is ng.',
    'ㅈ': 'ㅅ with a line on top. It is made in the same area as ㅅ, but the air is stopped first and then released, so s becomes j.',
    'ㅊ': 'ㅈ with one more stroke on top. The extra stroke means extra air: j becomes ch.',
    'ㅋ': 'ㄱ with one more stroke. The extra stroke means extra air: g becomes k.',
    'ㅌ': 'ㄷ with one more stroke. The extra stroke means extra air: d becomes t.',
    'ㅍ': 'The airy member of the lips family ㅁ, ㅂ, ㅍ. In the original design it is ㅂ with a stroke added, and the extra stroke means extra air: b becomes p. It still looks like the ㅁ box with its lines extended outward.',
    'ㅎ': 'The throat circle ㅇ with strokes added on top, like a hat. Breath pushed through the open throat makes h.',
    'ㄲ': 'ㄱ written twice. A doubled letter is the same sound made tense: tighten your throat and release it with no puff of air.',
    'ㄸ': 'ㄷ written twice. A doubled letter is the same sound made tense: tighten your throat and release it with no puff of air.',
    'ㅃ': 'ㅂ written twice. A doubled letter is the same sound made tense: tighten your throat and release it with no puff of air.',
    'ㅆ': 'ㅅ written twice. A doubled letter is the same sound made tense: a sharper, stronger s.',
    'ㅉ': 'ㅈ written twice. A doubled letter is the same sound made tense: tighten your throat and release it with no puff of air.',
    'ㅣ': 'A standing line, which stands for a person. It is one of the three strokes every vowel is built from.',
    'ㅡ': 'A flat line, which stands for the flat earth. It is one of the three strokes every vowel is built from.',
    'ㅏ': 'The person line ㅣ with a short stroke on the right. The short stroke began as a dot standing for heaven, the sky, the third building block. Stroke on the right: a.',
    'ㅓ': 'ㅣ with the short stroke on the left. It is the mirror image of ㅏ, and the sound is its darker partner: eo.',
    'ㅗ': 'The earth line ㅡ with the short stroke above it, like the sun over the horizon: o.',
    'ㅜ': 'ㅡ with the short stroke below it. It is the mirror image of ㅗ, and the sound is its darker partner: u.',
    'ㅑ': 'ㅏ with a second short stroke. A doubled stroke always adds a y sound in front: a becomes ya.',
    'ㅕ': 'ㅓ with a second short stroke. A doubled stroke always adds a y sound in front: eo becomes yeo.',
    'ㅛ': 'ㅗ with a second short stroke. A doubled stroke always adds a y sound in front: o becomes yo.',
    'ㅠ': 'ㅜ with a second short stroke. A doubled stroke always adds a y sound in front: u becomes yu.',
    'ㅐ': 'ㅏ and ㅣ written together. It began as a glide from a to i and settled into the single sound ae.',
    'ㅔ': 'ㅓ and ㅣ written together. It began as a glide from eo to i and settled into the single sound e. Today it sounds almost the same as ㅐ.',
    'ㅒ': 'ㅑ and ㅣ written together: ㅐ with a y in front, yae.',
    'ㅖ': 'ㅕ and ㅣ written together: ㅔ with a y in front, ye.',
    'ㅘ': 'ㅗ and ㅏ written together and said quickly as one sound: o plus a is wa.',
    'ㅙ': 'ㅗ and ㅐ written together: o plus ae is wae.',
    'ㅚ': 'ㅗ and ㅣ written together. Today most people say it as we.',
    'ㅝ': 'ㅜ and ㅓ written together and said quickly as one sound: u plus eo is wo.',
    'ㅞ': 'ㅜ and ㅔ written together: u plus e is we.',
    'ㅟ': 'ㅜ and ㅣ written together: u plus i is wi.',
    'ㅢ': 'ㅡ and ㅣ written together: eu gliding into i is ui.'
  },
  guide: [
    {
      title: 'How the alphabet works',
      parts: [
        {
          h: 'The letters are not random',
          q: [
            ['What do the shapes of Hangul consonants show?', ['What your mouth is doing', 'The meaning of the word', 'How loud to speak', 'Nothing, they are arbitrary'], 0]
          ],
          p: [
            'Hangul was designed on purpose in the 1440s so that ordinary people could learn to read. The letters are diagrams. A consonant shows what your mouth is doing, and a vowel is built from three simple strokes.',
            'That means you do not have to memorise 40 unrelated shapes. Learn five consonant shapes and three vowel strokes, and every other letter is one of those with something added.'
          ]
        },
        {
          h: 'Five shapes, five places in the mouth',
          q: [
            ['Which part of the mouth is ㅁ a picture of?', ['The closed lips', 'The tip of the tongue', 'A tooth', 'The throat'], 0],
            ['ㄴ is a picture of the tongue touching where?', ['Behind the upper teeth', 'The back of the mouth', 'The lips', 'Nothing at all'], 0]
          ],
          pic: true,
          p: ['Each of these is a picture of the part of the mouth that makes the sound. Say each one and notice where the action is.', 'Each drawing is the inside of the mouth seen from the side, with the face looking left. The coloured part is what the letter draws. Compare it with the letter in the corner.'],
          rows: [
            ['ㄱ', 'The back of the tongue lifted against the roof of the mouth. g', '가'],
            ['ㄴ', 'The tip of the tongue touching behind the upper teeth. n', '나'],
            ['ㅁ', 'The lips closed, drawn as a box. m', '마'],
            ['ㅅ', 'A tooth, with air hissing past it. s', '사'],
            ['ㅇ', 'The open throat. Silent at the start of a block.', '아']
          ]
        },
        {
          h: 'Add a stroke, add force',
          q: [
            ['What does adding a stroke to a consonant do, as in ㄱ to ㅋ?', ['Makes the sound stronger, with more air', 'Makes it silent', 'Turns it into a vowel', 'Makes it last longer'], 0],
            ['ㄷ and ㅌ are built from which basic shape?', ['ㄴ', 'ㅁ', 'ㅅ', 'ㅇ'], 0]
          ],
          pic: true,
          p: ['Every other consonant comes from one of those five. Adding a stroke makes the sound stronger, and in modern Korean writing a letter twice makes it tense. Play each row and listen to the same mouth position getting stronger.'],
          rows: [
            ['ㄱ ㅋ ㄲ', 'Back of the tongue: g, then airy k, then tense kk', '가, 카, 까'],
            ['ㄴ ㄷ ㅌ ㄸ', 'Tongue tip: n, then d, then airy t, then tense tt. ㄹ belongs here too.', '나, 다, 타, 따'],
            ['ㅁ ㅂ ㅍ ㅃ', 'Lips: m, then b, then airy p, then tense pp', '마, 바, 파, 빠'],
            ['ㅅ ㅈ ㅊ ㅆ ㅉ', 'Teeth: s, then j, then airy ch, then tense ss and jj', '사, 자, 차, 싸, 짜'],
            ['ㅇ ㅎ', 'Throat: silent, then breathy h', '아, 하']
          ]
        },
        {
          h: 'Three strengths of the same sound',
          q: [
            ['How many strengths does Korean have for a sound like g or k?', ['Three: plain, airy and tense', 'Two: soft and hard', 'Only one', 'Four'], 0],
            ['What marks a tense consonant such as ㄲ?', ['A tight throat and no puff of air', 'A strong puff of air', 'A longer vowel after it', 'A rising voice'], 0]
          ],
          p: [
            'English has two strengths, such as b and p. Korean has three, and this is the hardest part of the alphabet for English speakers.',
            'Plain (ㄱ ㄷ ㅂ ㅈ): relaxed, with only a light puff of air. Airy (ㅋ ㅌ ㅍ ㅊ): a strong puff. Hold your hand in front of your mouth and you should feel it clearly. Tense (ㄲ ㄸ ㅃ ㅉ ㅆ): tighten your throat and let go with no puff at all.',
            'A useful comparison: the p in "pin" has a strong puff like ㅍ, while the p in "spin" has almost none and is close to ㅃ, though the Korean sound is tighter. The Sound drill on the Hangul page trains your ear on these.'
          ],
          rows: [
            ['달 탈 딸', 'Moon, mask, daughter. Only the strength of the first sound differs.', '달, 탈, 딸'],
            ['불 풀 뿔', 'Fire, grass, horn.', '불, 풀, 뿔']
          ]
        },
        {
          h: 'Vowels are built from three strokes',
          q: [
            ['Which three strokes are all vowels built from?', ['A standing line, a flat line and a short stroke', 'A circle, a square and a triangle', 'Three dots', 'Two crossed lines and a dot'], 0],
            ['What do two short strokes add to a vowel, as in ㅏ to ㅑ?', ['A y sound in front', 'A w sound in front', 'A longer sound', 'Nothing'], 0]
          ],
          pic: true,
          p: [
            'A standing line ㅣ for a person, a flat line ㅡ for the earth, and a short stroke that began as a dot for heaven, the sky. Where the short stroke sits tells you the vowel.',
            'Unlike the consonants, the vowel strokes are not pictures of the mouth, so do not look for one. They do follow a pattern you can check in a mirror, though. The drawings below show the lips from the front.',
            'Say ㅡ with your lips flat. Now keep your tongue where it is and round your lips: that is ㅜ. So ㅜ is not a line that means u. It is the flat ㅡ with a stroke added. Every vowel with a stroke on the flat line (ㅗ ㅜ ㅛ ㅠ) is said with rounded lips, and every vowel with a stroke on the standing line (ㅏ ㅓ ㅑ ㅕ) is said with the mouth open and the lips not rounded.'
          ],
          rows: [
            ['ㅣ ㅡ', 'The two base lines: i and eu', '이, 으'],
            ['ㅏ ㅓ', 'Short stroke to the right is a, to the left is eo', '아, 어'],
            ['ㅗ ㅜ', 'Short stroke above is o, below is u', '오, 우'],
            ['ㅑ ㅕ ㅛ ㅠ', 'Two short strokes add a y in front: ya, yeo, yo, yu', '야, 여, 요, 유'],
            ['ㅐ ㅔ', 'A vowel joined with ㅣ: ae and e, which sound almost the same today', '애, 에'],
            ['ㅘ ㅝ', 'Two vowels said quickly as one: o plus a is wa, u plus eo is wo', '와, 워']
          ]
        },
        {
          h: 'Bright and dark vowels',
          q: [
            ['Which vowels are called bright?', ['ㅏ and ㅗ', 'ㅓ and ㅜ', 'ㅡ and ㅣ', 'ㅐ and ㅔ'], 0]
          ],
          p: [
            'ㅏ and ㅗ, with the stroke pointing right or up, are called bright vowels. ㅓ and ㅜ, with the stroke pointing left or down, are called dark vowels.',
            'This matters later. When you put a verb into the polite form, a stem whose last vowel is ㅏ or ㅗ takes 아요 and every other stem takes 어요. The one big exception is 하다, to do, which becomes 해요.'
          ],
          rows: [
            ['좋아요', 'The stem 좋 has the bright vowel ㅗ, so it takes 아요. "It is good."', '좋아요'],
            ['먹어요', 'The stem 먹 has the dark vowel ㅓ, so it takes 어요. "I eat."', '먹어요']
          ]
        },
        {
          h: 'Letters are stacked into blocks',
          q: [
            ['What does one block of Hangul stand for?', ['One syllable', 'One letter', 'One word', 'One sentence'], 0],
            ['A syllable starts with a vowel sound. What fills the first spot in its block?', ['The silent ㅇ', 'Nothing', 'ㅎ', 'ㅡ'], 0],
            ['Where does a flat vowel such as ㅗ go in a block?', ['Under the consonant', 'To the right of the consonant', 'Above the consonant', 'To the left of the consonant'], 0]
          ],
          p: [
            'Letters are not written in a row. They are packed into square blocks, and each block is one syllable, one beat. Inside a block you read left to right, then top to bottom.',
            'A block always starts with a consonant. If the syllable starts with a vowel sound, the silent ㅇ fills the first spot. Tall vowels go to the right of the consonant and flat vowels go underneath it. A final consonant, if there is one, goes at the bottom.'
          ],
          rows: [
            ['ㄴ + ㅏ = 나', 'Tall vowel, so it sits on the right. "na"', '나'],
            ['ㄴ + ㅗ = 노', 'Flat vowel, so it sits underneath. "no"', '노'],
            ['ㅎ + ㅏ + ㄴ = 한', 'A final consonant goes at the bottom. "han"', '한'],
            ['ㄱ + ㅡ + ㄹ = 글', 'Stacked top to bottom. "geul"', '글'],
            ['한글', 'Two blocks, two beats: Hangul', '한글']
          ]
        },
        {
          h: 'Sounds that do not match English',
          q: [
            ['Korean has no f sound. Which letter replaces it in borrowed words?', ['ㅍ', 'ㅂ', 'ㅎ', 'ㅅ'], 0],
            ['How is ㄹ said between two vowels?', ['A quick tap of the tongue', 'A long l', 'A rolled r', 'It is silent'], 0]
          ],
          p: [
            'Korean has no f, v, z or th. Borrowed words use the nearest sound, so f becomes ㅍ and v becomes ㅂ.',
            'ㄹ is one letter for both r and l. Between vowels it is a quick tap of the tongue. At the end of a syllable it is closer to l.',
            'ㅓ and ㅡ have no English letter. ㅓ is like the vowel in "son" with the mouth open and lips relaxed. ㅡ is like saying "oo" while smiling, with the lips pulled flat.',
            'A stop sound at the bottom of a block (the k, t and p sounds) is cut off, not released, when it ends a word or comes before another consonant. In 밥 your lips close for the last ㅂ and stay closed. When a vowel follows, the consonant slides over to the next block instead: 밥이 is said 바비.',
            'English stresses one syllable in a word and squashes the rest. Korean gives every block about the same weight, so say each beat evenly.'
          ],
          rows: [
            ['커피', 'Coffee. The f becomes ㅍ.', '커피'],
            ['비디오', 'Video. The v becomes ㅂ.', '비디오'],
            ['라디오', 'Radio. ㄹ at the start is the tapped sound.', '라디오'],
            ['밥', 'Cooked rice. The lips close on the last sound and stay closed.', '밥']
          ]
        }
      ]
    },
    {
      title: 'How Korean differs from English',
      parts: [
        {
          h: 'The verb comes last',
          q: [
            ['Where does the verb go in a Korean sentence?', ['At the end', 'At the start', 'In second place', 'Anywhere'], 0]
          ],
          p: ['English order is subject, verb, object. Korean order is subject, object, verb. Whatever else moves, the verb ends the sentence.'],
          rows: [
            ['저는 커피를 마셔요.', 'Word for word: I, coffee, drink. "I drink coffee."'],
            ['저는 학교에 가요.', 'Word for word: I, school to, go. "I go to school."']
          ]
        },
        {
          h: 'Small tags after nouns show who does what',
          q: [
            ['What shows who does what in a Korean sentence?', ['Small tags called particles after each noun', 'Word order alone', 'Capital letters', 'The tone of voice'], 0],
            ['Which particle marks the object, the thing the action is done to?', ['을 or 를', '은 or 는', '에', '에서'], 0]
          ],
          p: [
            'English uses word order to show who did what to whom. Korean attaches a short tag, called a particle, to the end of each noun instead.',
            '은 or 는 marks the topic, 이 or 가 the subject, 을 or 를 the object, 에 a destination or time, and 에서 the place where something happens. Each pair has one form for after a consonant and one for after a vowel.'
          ],
          rows: [
            ['친구가 저를 봐요.', 'Friend plus 가, me plus 를. "My friend sees me."'],
            ['제가 친구를 봐요.', 'I plus 가 (저 changes to 제 before 가), friend plus 를. "I see my friend."']
          ]
        },
        {
          h: 'Words that are obvious get dropped',
          q: [
            ['먹었어요? is only the verb "ate" with a rising voice. What does it mean?', ['Did you eat?', 'Who ate?', 'What is eating?', 'Eat!'], 0]
          ],
          p: ['If everyone knows who or what you mean, you leave it out. "I" and "you" are dropped most of the time, so a whole sentence can be a single verb.'],
          rows: [
            ['먹었어요?', 'Just the verb "ate" as a question. "Did you eat?"'],
            ['네, 먹었어요.', '"Yes, I ate."']
          ]
        },
        {
          h: 'Verbs change for time and politeness, not for the person',
          q: [
            ['How does 가요 change between "I go" and "she goes"?', ['It does not change', 'It adds 는', 'It becomes 갑니다', 'It moves to the front'], 0]
          ],
          p: ['English says I go but she goes. A Korean verb is the same for everyone. Its ending changes to show when something happens and how polite you are being.'],
          rows: [
            ['가요', '"I go", "you go", "she goes", "they go". All the same.'],
            ['갔어요', 'Past: "went"'],
            ['갈 거예요', 'Future: "will go"']
          ]
        },
        {
          h: 'Politeness is built into the grammar',
          q: [
            ['Which style does this course teach for everyday use?', ['The polite 요 style', 'The casual style', 'The formal 니다 style', 'No particular style'], 0]
          ],
          p: ['Every sentence shows how you relate to the listener through the verb ending. This course teaches the polite 요 style, which is right for strangers, shops, colleagues and anyone older. You will meet the others in reading.'],
          rows: [
            ['가', 'Casual, for close friends your own age and younger people'],
            ['가요', 'Polite, for everyday use'],
            ['갑니다', 'Formal, for announcements, the news and presentations']
          ]
        },
        {
          h: 'No "a" or "the", and plurals are optional',
          q: [
            ['How does Korean say "a" and "the"?', ['It has no words for them', 'With 이 and 가', 'With 은 and 는', 'With 하나'], 0]
          ],
          p: ['Korean has no articles and no grammatical gender. A noun on its own can mean one or many, and context decides.'],
          rows: [
            ['사과가 있어요.', '"There is an apple", "there are apples" or "I have the apples", depending on the situation.']
          ]
        },
        {
          h: 'Describing words behave like verbs',
          q: [
            ['In 날씨가 좋아요, which word does the job of "is good"?', ['좋아요', '날씨가', 'Both words together', 'Neither word'], 0]
          ],
          p: ['In English you need "is" before an adjective. In Korean the describing word is itself a kind of verb and takes almost all the same endings, including every polite ending in this course.'],
          rows: [
            ['날씨가 좋아요.', 'Word for word: weather, is good. "The weather is good."'],
            ['커피가 뜨거워요.', 'Word for word: coffee, is hot. "The coffee is hot."']
          ]
        },
        {
          h: '"To be" and "to have" work differently',
          q: [
            ['Which ending says "I have" or "there is"?', ['있어요', '이에요', '없어요', '가요'], 0],
            ['저는 학생___. Which ending means "am"?', ['이에요', '있어요', '없어요', '해요'], 0]
          ],
          p: ['Saying that one thing is another uses 이에요 after a consonant or 예요 after a vowel, attached to the noun. Saying that something exists, or that you have it, uses 있어요. The opposite is 없어요.'],
          rows: [
            ['저는 학생이에요.', '"I am a student."'],
            ['시간이 있어요.', 'Word for word: time exists. "I have time."'],
            ['시간이 없어요.', '"I have no time."']
          ]
        },
        {
          h: 'Questions keep the same word order',
          q: [
            ['How do you turn 집에 가요 into a question?', ['Raise your voice at the end', 'Move the verb to the front', 'Add a new word at the start', 'Swap the two words'], 0]
          ],
          p: ['English rearranges a sentence to ask a question. In the polite style Korean changes nothing except the voice, which rises at the end. Question words stay where the answer would go.'],
          rows: [
            ['집에 가요.', 'Falling voice: "I am going home."'],
            ['집에 가요?', 'Rising voice: "Are you going home?"'],
            ['뭐 먹어요?', 'Word for word: what, eat? "What are you eating?"']
          ]
        },
        {
          h: 'Descriptions come before, markers come after',
          q: [
            ['English says "at school". Where does the Korean marker 에서 go?', ['After the noun: 학교에서', 'Before the noun', 'At the end of the sentence', 'It is left out'], 0]
          ],
          p: ['English puts "at", "to" and "from" before a noun. Korean puts them after. English puts a long description after a noun, as in "the book that I read". Korean puts all of it before.'],
          rows: [
            ['학교에서', 'Word for word: school at. "At school."'],
            ['제가 읽은 책', 'Word for word: I read, book. "The book that I read."']
          ]
        },
        {
          h: 'Two sets of numbers',
          q: [
            ['Which numbers count things and tell the hour?', ['Native numbers: 하나, 둘, 셋', 'The set from Chinese: 일, 이, 삼', 'Either set', 'English numbers'], 0]
          ],
          p: ['Korean has native numbers and a second set that came from Chinese. Native numbers count things, people, hours and age. The second set is for dates, money, minutes and phone numbers.'],
          rows: [
            ['하나, 둘, 셋', 'Native: one, two, three'],
            ['일, 이, 삼', 'From Chinese: one, two, three']
          ]
        },
        {
          h: 'Many words are borrowed from English',
          q: [
            ['Sound it out: what does 버스 mean?', ['Bus', 'Bath', 'Boss', 'Verse'], 0]
          ],
          p: ['Once you can read Hangul you already know hundreds of words. Sound them out block by block.'],
          rows: [
            ['버스', 'Bus'],
            ['컴퓨터', 'Computer'],
            ['아이스크림', 'Ice cream']
          ]
        }
      ]
    },
    {
      title: 'How Korean children learn it',
      parts: [
        {
          h: 'The 가나다 chant',
          p: ['English speaking children sing A, B, C. Korean children chant 가, 나, 다: the fourteen basic consonants in dictionary order, each one said with the vowel ㅏ. Koreans even call alphabetical order 가나다 order.', 'Play each row and chant along in the same rhythm, then try the whole line. Once a day is enough. When it runs by itself you will never again wonder what sound a consonant makes: start the chant and you arrive at it.'],
          rows: [
            ['가 나 다 라', 'ㄱ ㄴ ㄷ ㄹ, each with ㅏ', '가, 나, 다, 라'],
            ['마 바 사', 'ㅁ ㅂ ㅅ, each with ㅏ', '마, 바, 사'],
            ['아 자 차 카', 'ㅇ ㅈ ㅊ ㅋ, each with ㅏ. ㅇ is silent here.', '아, 자, 차, 카'],
            ['타 파 하', 'ㅌ ㅍ ㅎ, each with ㅏ', '타, 파, 하'],
            ['가나다라 마바사 아자차카 타파하', 'The whole chant in one go.', '가나다라, 마바사, 아자차카, 타파하']
          ]
        },
        {
          h: 'The vowel chant',
          p: ['The ten basic vowels have a chant too. They go in pairs: a plain vowel, then the same vowel with a y sound in front. Each one is written with the silent ㅇ, because a block cannot start with a vowel.'],
          rows: [
            ['아 야 어 여', 'ㅏ ㅑ ㅓ ㅕ', '아, 야, 어, 여'],
            ['오 요 우 유', 'ㅗ ㅛ ㅜ ㅠ', '오, 요, 우, 유'],
            ['으 이', 'ㅡ ㅣ', '으, 이'],
            ['아야어여 오요우유 으이', 'All ten in one go.', '아야어여, 오요우유, 으이']
          ]
        },
        {
          h: 'Reading along a row: 가 갸 거 겨',
          p: ['Korean classrooms have a chart on the wall with the consonants down the side and the vowels along the top, showing every block you can build from them. Children read it one row at a time, keeping the consonant and changing only the vowel.', 'It is the quickest way to stop decoding letter by letter and start seeing whole blocks. Read a row aloud before you play it, then check yourself. The Builder page lets you make any other row.'],
          rows: [
            ['가 갸 거 겨 고 교 구 규 그 기', 'ㄱ with each of the ten basic vowels.', '가, 갸, 거, 겨, 고, 교, 구, 규, 그, 기'],
            ['나 냐 너 녀 노 뇨 누 뉴 느 니', 'ㄴ with each of the ten basic vowels.', '나, 냐, 너, 녀, 노, 뇨, 누, 뉴, 느, 니'],
            ['마 먀 머 며 모 묘 무 뮤 므 미', 'ㅁ with each of the ten basic vowels.', '마, 먀, 머, 며, 모, 묘, 무, 뮤, 므, 미'],
            ['사 샤 서 셔 소 쇼 수 슈 스 시', 'ㅅ with each of the ten basic vowels.', '사, 샤, 서, 셔, 소, 쇼, 수, 슈, 스, 시']
          ]
        },
        {
          h: 'One word for every letter',
          p: ['Alphabet posters for children put each consonant next to a picture of something that begins with it. This set uses only simple blocks with no final consonant, so you can read all of it after Hangul day 3.', 'Say the letter sound, then the word, and picture the thing itself rather than the English word. A sound tied to a picture is much harder to forget than a sound on its own.'],
          rows: [
            ['ㄱ 거미', 'Spider', '거미'],
            ['ㄴ 나비', 'Butterfly', '나비'],
            ['ㄷ 다리', 'Leg', '다리'],
            ['ㄹ 라디오', 'Radio', '라디오'],
            ['ㅁ 모자', 'Hat', '모자'],
            ['ㅂ 바나나', 'Banana', '바나나'],
            ['ㅅ 사자', 'Lion', '사자'],
            ['ㅇ 오리', 'Duck', '오리'],
            ['ㅈ 자두', 'Plum', '자두'],
            ['ㅊ 치마', 'Skirt', '치마'],
            ['ㅋ 쿠키', 'Cookie', '쿠키'],
            ['ㅌ 토마토', 'Tomato', '토마토'],
            ['ㅍ 포도', 'Grapes', '포도'],
            ['ㅎ 하마', 'Hippo', '하마']
          ]
        },
        {
          h: 'Every letter has a name',
          p: ['Children also learn what each consonant is called. The name has the letter at both ends: 니은 begins with ㄴ and ends with ㄴ, so it teaches the sound at the start of a block and the sound at the bottom of one. Three names are irregular: 기역, 디귿 and 시옷.', 'You do not need the names to read, so leave these until the letters themselves feel easy. They are useful for spelling a word aloud. A vowel is simply called by its sound: ㅏ is 아.'],
          rows: [
            ['ㄱ 기역', 'Irregular name.', '기역'],
            ['ㄴ 니은', 'ㄴ at both ends.', '니은'],
            ['ㄷ 디귿', 'Irregular name.', '디귿'],
            ['ㄹ 리을', 'ㄹ at both ends.', '리을'],
            ['ㅁ 미음', 'ㅁ at both ends.', '미음'],
            ['ㅂ 비읍', 'ㅂ at both ends.', '비읍'],
            ['ㅅ 시옷', 'Irregular name.', '시옷'],
            ['ㅇ 이응', 'Silent at the start, ng at the end.', '이응'],
            ['ㅈ 지읒', 'ㅈ at both ends. At the end it sounds like t.', '지읒'],
            ['ㅊ 치읓', 'ㅊ at both ends. At the end it sounds like t.', '치읓'],
            ['ㅋ 키읔', 'ㅋ at both ends. At the end it sounds like k.', '키읔'],
            ['ㅌ 티읕', 'ㅌ at both ends. At the end it sounds like t.', '티읕'],
            ['ㅍ 피읖', 'ㅍ at both ends. At the end it sounds like p.', '피읖'],
            ['ㅎ 히읗', 'ㅎ at both ends. At the end it sounds like t.', '히읗']
          ]
        },
        {
          h: 'First words',
          p: ['These are among the first words a Korean child says and hears. They are short, they come up every day, and you can use them at home straight away. Say them to a person, not to the screen.'],
          rows: [
            ['엄마', 'Mum'],
            ['아빠', 'Dad'],
            ['아기', 'Baby'],
            ['물', 'Water'],
            ['밥', 'Rice, or a meal'],
            ['우유', 'Milk'],
            ['네', 'Yes'],
            ['아니요', 'No'],
            ['주세요', 'Please give me'],
            ['물 주세요', 'Water, please.']
          ]
        },
        {
          h: 'Animal sounds',
          p: ['Small children learn the animals through the noises they make, and Korean animals do not say what English ones say. Most of the sounds are doubled, so they are easy to remember and good practice for the tense double consonants.', 'Guess the animal from the sound before you read the answer.'],
          rows: [
            ['멍멍', 'A dog: woof woof'],
            ['야옹', 'A cat: miaow'],
            ['꿀꿀', 'A pig: oink oink'],
            ['음매', 'A cow: moo'],
            ['꽥꽥', 'A duck: quack quack'],
            ['꼬끼오', 'A rooster: cock-a-doodle-doo'],
            ['개굴개굴', 'A frog: ribbit ribbit'],
            ['짹짹', 'A small bird: tweet tweet'],
            ['어흥', 'A tiger: roar']
          ]
        },
        {
          h: 'Head, shoulders, knees and feet',
          p: ['Korean children sing the parts of the body to the tune of "Head, Shoulders, Knees and Toes", touching each part as they name it. Do the same. Moving while you speak gives your memory something more than the page to hold on to.'],
          rows: [
            ['머리 어깨 무릎 발', 'Head, shoulders, knees, feet. Touch each one as you say it.', '머리, 어깨, 무릎, 발'],
            ['눈 코 입 귀', 'Eyes, nose, mouth, ears.', '눈, 코, 입, 귀'],
            ['머리', 'Head'],
            ['어깨', 'Shoulder'],
            ['무릎', 'Knee'],
            ['발', 'Foot'],
            ['눈', 'Eye'],
            ['코', 'Nose'],
            ['입', 'Mouth'],
            ['귀', 'Ear']
          ]
        }
      ]
    }
  ],
  verbRules: {
    bright: 'The last vowel of the stem is ㅏ or ㅗ, so the present ending is 아요.',
    dark: 'The last vowel of the stem is not ㅏ or ㅗ, so the present ending is 어요.',
    ha: '하다 is irregular: 하 plus the ending becomes 해요.',
    merge: 'The stem ends in a vowel, so it merges with the ending: ㅏ + 아 stays ㅏ, ㅗ + 아 becomes ㅘ, ㅜ + 어 becomes ㅝ, and ㅣ + 어 becomes ㅕ.',
    eu: 'The stem ends in ㅡ, which drops before the ending. If the vowel before it is ㅏ or ㅗ the ending uses ㅏ (바쁘 becomes 바빠요), otherwise ㅓ. If there is no vowel before it the ending uses ㅓ (쓰 becomes 써요).',
    d: 'ㄷ irregular: in these verbs the final ㄷ of the stem changes to ㄹ before a vowel. In the future it keeps 을: 들을 거예요. This is unlike true ㄹ stems such as 살다.',
    b: 'ㅂ irregular: in these verbs the final ㅂ of the stem changes to 우 before a vowel, so 춥 + 어요 becomes 추워요. In the future the stem then ends in a vowel, so it takes ㄹ 거예요: 추울 거예요.',
    reu: '르 irregular: ㅡ drops and ㄹ doubles, giving ㄹ라 after ㅏ or ㅗ and ㄹ러 otherwise, so 모르 + 아요 becomes 몰라요.',
    l: 'The stem ends in ㄹ. The present and past are regular: 아요 after ㅏ or ㅗ, otherwise 어요. In the future the ㄹ of the stem serves as the ㄹ of the ending, so no 을 is added.',
    past: 'For the past, take the present form, drop 요 and add ㅆ어요.',
    future: 'For the future, add ㄹ 거예요 to a stem ending in a vowel and 을 거예요 to a stem ending in a consonant.'
  },
  verbs: [
    ['가다', 'to go', '가요', '갔어요', '갈 거예요', 'merge'],
    ['오다', 'to come', '와요', '왔어요', '올 거예요', 'merge'],
    ['먹다', 'to eat', '먹어요', '먹었어요', '먹을 거예요', 'dark'],
    ['마시다', 'to drink', '마셔요', '마셨어요', '마실 거예요', 'merge'],
    ['하다', 'to do', '해요', '했어요', '할 거예요', 'ha'],
    ['보다', 'to see, to watch', '봐요', '봤어요', '볼 거예요', 'merge'],
    ['읽다', 'to read', '읽어요', '읽었어요', '읽을 거예요', 'dark'],
    ['자다', 'to sleep', '자요', '잤어요', '잘 거예요', 'merge'],
    ['사다', 'to buy', '사요', '샀어요', '살 거예요', 'merge'],
    ['만나다', 'to meet', '만나요', '만났어요', '만날 거예요', 'merge'],
    ['배우다', 'to learn', '배워요', '배웠어요', '배울 거예요', 'merge'],
    ['주다', 'to give', '줘요', '줬어요', '줄 거예요', 'merge'],
    ['기다리다', 'to wait', '기다려요', '기다렸어요', '기다릴 거예요', 'merge'],
    ['앉다', 'to sit', '앉아요', '앉았어요', '앉을 거예요', 'bright'],
    ['좋다', 'to be good', '좋아요', '좋았어요', '좋을 거예요', 'bright'],
    ['있다', 'to exist, to have', '있어요', '있었어요', '있을 거예요', 'dark'],
    ['없다', 'to not exist, to not have', '없어요', '없었어요', '없을 거예요', 'dark'],
    ['일하다', 'to work', '일해요', '일했어요', '일할 거예요', 'ha'],
    ['공부하다', 'to study', '공부해요', '공부했어요', '공부할 거예요', 'ha'],
    ['좋아하다', 'to like', '좋아해요', '좋아했어요', '좋아할 거예요', 'ha'],
    ['살다', 'to live', '살아요', '살았어요', '살 거예요', 'l'],
    ['만들다', 'to make', '만들어요', '만들었어요', '만들 거예요', 'l'],
    ['알다', 'to know', '알아요', '알았어요', '알 거예요', 'l'],
    ['쓰다', 'to write', '써요', '썼어요', '쓸 거예요', 'eu'],
    ['바쁘다', 'to be busy', '바빠요', '바빴어요', '바쁠 거예요', 'eu'],
    ['크다', 'to be big', '커요', '컸어요', '클 거예요', 'eu'],
    ['듣다', 'to listen', '들어요', '들었어요', '들을 거예요', 'd'],
    ['걷다', 'to walk', '걸어요', '걸었어요', '걸을 거예요', 'd'],
    ['춥다', 'to be cold', '추워요', '추웠어요', '추울 거예요', 'b'],
    ['덥다', 'to be hot (weather)', '더워요', '더웠어요', '더울 거예요', 'b'],
    ['맵다', 'to be spicy', '매워요', '매웠어요', '매울 거예요', 'b'],
    ['모르다', 'to not know', '몰라요', '몰랐어요', '모를 거예요', 'reu']
  ],
  particles: [
    ['저{는} 학생이에요.', 'I am a student.', ['은', '를', '에'], '은/는 marks the topic. 저 ends in a vowel, so it takes 는.'],
    ['오늘{은} 바빠요.', 'Today I am busy.', ['는', '을', '에서'], '은/는 marks the topic. 오늘 ends in a consonant, so it takes 은.'],
    ['이것{은} 뭐예요?', 'What is this?', ['는', '을', '에'], '은/는 marks the topic. 이것 ends in a consonant, so it takes 은.'],
    ['이름{이} 뭐예요?', 'What is your name?', ['가', '을', '에'], '이/가 marks the subject. 이름 ends in a consonant, so it takes 이.'],
    ['친구{가} 와요.', 'A friend is coming.', ['이', '를', '에'], '이/가 marks the subject. 친구 ends in a vowel, so it takes 가.'],
    ['물{이} 없어요.', 'There is no water.', ['가', '을', '에서'], 'With 있어요 and 없어요, the thing that exists takes 이/가. 물 ends in a consonant, so it takes 이.'],
    ['날씨{가} 좋아요.', 'The weather is good.', ['이', '를', '에'], 'The thing being described takes 이/가. 날씨 ends in a vowel, so it takes 가.'],
    ['생일{이} 언제예요?', 'When is your birthday?', ['가', '을', '에'], '이/가 marks the subject. 생일 ends in a consonant, so it takes 이.'],
    ['커피{를} 마셔요.', 'I drink coffee.', ['을', '가', '에'], '을/를 marks the object, the thing the action is done to. 커피 ends in a vowel, so it takes 를.'],
    ['밥{을} 먹어요.', 'I eat rice.', ['를', '이', '에서'], '을/를 marks the object. 밥 ends in a consonant, so it takes 을.'],
    ['한국어{를} 공부해요.', 'I study Korean.', ['을', '가', '에'], '을/를 marks the object. 한국어 ends in a vowel, so it takes 를.'],
    ['버스{를} 타요.', 'I take the bus.', ['을', '가', '에서'], 'To take or ride a vehicle is 을/를 타요, so the bus is marked with 를.'],
    ['친구{를} 만나요.', 'I meet a friend.', ['을', '가', '에'], '을/를 marks the object. 친구 ends in a vowel, so it takes 를.'],
    ['저는 김치{를} 좋아해요.', 'I like kimchi.', ['을', '가', '에'], '좋아해요 takes an object, so the thing you like is marked with 을/를.'],
    ['학교{에} 가요.', 'I go to school.', ['에서', '가', '은'], '에 marks the place you are going to.'],
    ['집{에} 있어요.', 'I am at home.', ['에서', '을', '는'], '에 marks where something is, with 있어요 and 없어요.'],
    ['세 시{에} 만나요.', 'Let us meet at three.', ['에서', '를', '가'], '에 also marks a point in time.'],
    ['주말{에} 뭐 해요?', 'What do you do at the weekend?', ['에서', '을', '이'], '에 marks a point in time.'],
    ['도서관{에서} 공부해요.', 'I study at the library.', ['에', '을', '이'], '에서 marks the place where an action happens.'],
    ['식당{에서} 밥을 먹어요.', 'I eat at a restaurant.', ['에', '을', '이'], '에서 marks the place where an action happens.'],
    ['회사{에서} 일해요.', 'I work at a company.', ['에', '를', '가'], '에서 marks the place where an action happens.'],
    ['저는 영국{에서} 왔어요.', 'I came from the UK.', ['에', '을', '이'], '에서 also marks where something starts from.'],
    ['친구{하고} 영화를 봐요.', 'I watch a film with a friend.', ['를', '에', '는'], '하고 after a person means "with".'],
    ['저{도} 좋아해요.', 'I like it too.', ['는', '를', '에'], '도 means "too" and takes the place of 은/는, 이/가 or 을/를.']
  ],
  mistakes: [
    ['저는 톰예요.', '저는 톰이에요.', 'I am Tom.', '톰 ends in a consonant, so it takes 이에요.'],
    ['저는 민지이에요.', '저는 민지예요.', 'I am Minji.', '민지 ends in a vowel, so it takes 예요.'],
    ['커피을 마셔요.', '커피를 마셔요.', 'I drink coffee.', '커피 ends in a vowel, so the object particle is 를.'],
    ['책를 읽어요.', '책을 읽어요.', 'I read a book.', '책 ends in a consonant, so the object particle is 을.'],
    ['친구이 와요.', '친구가 와요.', 'A friend is coming.', '친구 ends in a vowel, so the subject particle is 가.'],
    ['물가 없어요.', '물이 없어요.', 'There is no water.', '물 ends in a consonant, so the subject particle is 이.'],
    ['저는 학교에서 가요.', '저는 학교에 가요.', 'I go to school.', 'The place you are going to takes 에. 에서 is for where an action happens.'],
    ['저는 도서관에 공부해요.', '저는 도서관에서 공부해요.', 'I study at the library.', 'The place where an action happens takes 에서.'],
    ['어제 영화를 봐요.', '어제 영화를 봤어요.', 'I watched a film yesterday.', '어제 means yesterday, so the verb must be in the past.'],
    ['내일 친구를 만났어요.', '내일 친구를 만나요.', 'I am meeting a friend tomorrow.', '내일 means tomorrow, so the verb cannot be in the past.'],
    ['사과 삼 개 주세요.', '사과 세 개 주세요.', 'Three apples, please.', 'Counting things uses native numbers: 하나, 둘, 셋, which shorten to 한, 두, 세 before a counter.'],
    ['지금 이 시예요.', '지금 두 시예요.', 'It is two o\'clock now.', 'Hours use native numbers, so two o\'clock is 두 시.'],
    ['저는 한국어를 공부하요.', '저는 한국어를 공부해요.', 'I study Korean.', '하다 is irregular and becomes 해요.'],
    ['날씨가 춥어요.', '날씨가 추워요.', 'The weather is cold.', '춥다 is a ㅂ irregular: ㅂ changes to 우, giving 추워요.'],
    ['음악을 듣어요.', '음악을 들어요.', 'I listen to music.', '듣다 is a ㄷ irregular: ㄷ changes to ㄹ before a vowel, giving 들어요.'],
    ['저는 커피를 마시아요.', '저는 커피를 마셔요.', 'I drink coffee.', 'The last vowel of 마시 is ㅣ, so the ending is 어요, not 아요, and ㅣ + 어 merge into ㅕ: 마셔요.']
  ],
  basics: [
    {
      title: 'How Korean sentences work',
      goal: 'See how a Korean sentence is put together before you start speaking.',
      parts: [0, 1, 2, 3, 4, 5]
    },
    {
      title: 'How Korean differs from English',
      goal: 'Six more differences that explain most beginner mistakes.',
      parts: [6, 7, 8, 9, 10, 11]
    }
  ],
  primer: [
    {
      title: 'Hangul 1: basic vowels',
      guide: [0, 4, 6],
      goal: 'Read and say the ten basic vowels.',
      note: 'Korean is written in blocks, one block per syllable. Every block starts with a consonant, so when a syllable begins with a vowel sound the silent ㅇ fills that spot: ㅏ on its own is written 아. Tall vowels sit to the right of the consonant (아, 이) and flat vowels sit underneath it (오, 우, 으). A second short stroke adds a y sound: ㅏ a becomes ㅑ ya.',
      letters: 'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ',
      sets: ['ㅏㅑㅓㅕ', 'ㅗㅛㅜㅠ', 'ㅡㅣ'],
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
      guide: [1, 2],
      goal: 'Read blocks made of a consonant and a vowel.',
      note: 'A consonant sits to the left of a tall vowel (가, 니) or on top of a flat vowel (고, 누). Read each block left to right, then top to bottom. ㄱ, ㄷ and ㅂ are soft sounds that land between g and k, d and t, and b and p.',
      letters: 'ㄱㄴㄷㄹㅁㅂㅅㅇ',
      sets: ['ㄱㄴㄷㄹ', 'ㅁㅂㅅㅇ'],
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
      guide: [3],
      goal: 'Read the remaining basic consonants.',
      note: 'ㅋ, ㅌ and ㅊ are ㄱ, ㄷ and ㅈ with an extra stroke and a strong puff of air, and ㅍ is the strong partner of ㅂ. Hold a hand in front of your mouth: you should feel the air clearly on 카 and only lightly on 가.',
      letters: 'ㅈㅊㅋㅌㅍㅎ',
      sets: ['ㅈㅊㅋ', 'ㅌㅍㅎ'],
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
      guide: [7],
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
      guide: [5],
      goal: 'Read the tense consonants and the combined vowels.',
      note: 'Double consonants are tense: tighten your throat and release sharply with no air. Compound vowels are two vowels written together. Most are said as one quick glide from the first into the second, but ㅐ and ㅔ are single plain sounds. ㅐ and ㅔ sound the same in modern speech, and ㅙ, ㅚ and ㅞ all sound like "we" in wet.',
      letters: 'ㄲㄸㅃㅆㅉㅐㅔㅒㅖㅘㅙㅚㅝㅞㅟㅢ',
      sets: ['ㄲㄸㅃㅆㅉ', 'ㅐㅔㅒㅖ', 'ㅘㅙㅚ', 'ㅝㅞㅟㅢ'],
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
  hooks: {
    'ㄱ': 'It looks like a gun pointing down. G for gun.',
    'ㄴ': 'It looks like a nose seen from the side. N for nose.',
    'ㄷ': 'It looks like a door frame with the door open. D for door.',
    'ㄹ': 'It looks like a winding road. R for road.',
    'ㅁ': 'It looks like a square mouth. M for mouth.',
    'ㅂ': 'It looks like a bucket. B for bucket.',
    'ㅅ': 'It looks like a mountain summit. S for summit.',
    'ㅇ': 'It looks like a zero: zero sound at the start of a block. At the bottom it is a ring, and it says the ng in ring.',
    'ㅈ': 'It looks like a jug with a flat lid. J for jug.',
    'ㅊ': 'It is ㅈ with one more stroke on top, like a church with a steeple. Ch for church.',
    'ㅋ': 'It is ㄱ with one more stroke, like a key with a tooth cut in it. K for key.',
    'ㅌ': 'It looks like two rows of teeth seen from the side. T for teeth.',
    'ㅍ': 'It looks like the pi sign, or a pillar with a top and a base. P for pi and pillar.',
    'ㅎ': 'It looks like a head wearing a hat. H for hat.',
    'ㄲ': 'Two of ㄱ pressed together. Double the letter, squeeze the sound: a tight g with no air.',
    'ㄸ': 'Two of ㄷ pressed together. Double the letter, squeeze the sound: a tight d with no air.',
    'ㅃ': 'Two of ㅂ pressed together. Double the letter, squeeze the sound: a tight b with no air.',
    'ㅆ': 'Two of ㅅ pressed together. Double the letter, squeeze the sound: a hard hissing s.',
    'ㅉ': 'Two of ㅈ pressed together. Double the letter, squeeze the sound: a tight j with no air.',
    'ㅏ': 'The short stroke points to the right, far away from the stem. A as in far.',
    'ㅑ': 'It is ㅏ with a second short stroke. Two strokes add a y: ya.',
    'ㅓ': 'The short stroke points left, back the way you came. "Uh, I left something behind."',
    'ㅕ': 'It is ㅓ with a second short stroke. Two strokes add a y: yuh.',
    'ㅗ': 'The short stroke points up, over the line. O as in over.',
    'ㅛ': 'It is ㅗ with a second short stroke. Two strokes add a y: yo.',
    'ㅜ': 'The short stroke points down, like a root under the ground. Oo as in root.',
    'ㅠ': 'It is ㅜ with a second short stroke. Two strokes add a y: you.',
    'ㅡ': 'A flat line like the horizon. Say "oo" with a flat smile instead of round lips.',
    'ㅣ': 'A tall straight tree. Ee as in tree.',
    'ㅐ': 'It is ㅏ and ㅣ squeezed side by side. The sound is the e in bed.',
    'ㅔ': 'It is ㅓ and ㅣ squeezed side by side. It sounds the same as ㅐ: the e in bed.',
    'ㅒ': 'It is ㅐ with a second short stroke. Two strokes add a y: yeh.',
    'ㅖ': 'It is ㅔ with a second short stroke. Two strokes add a y: yeh.',
    'ㅘ': 'It is ㅗ then ㅏ. Say o then a quickly and you get wa.',
    'ㅙ': 'It is ㅗ then ㅐ. Said quickly it comes out as the we in wet.',
    'ㅚ': 'It is ㅗ then ㅣ, but do not read it as oy. It is one of the three that sound like the we in wet.',
    'ㅝ': 'It is ㅜ then ㅓ. Say oo then uh quickly and you get wuh, as in wonder.',
    'ㅞ': 'It is ㅜ then ㅔ. Say oo then e quickly and you get the we in wet.',
    'ㅟ': 'It is ㅜ then ㅣ. Say oo then ee quickly and you get the English word we.',
    'ㅢ': 'It is ㅡ then ㅣ. Start with the flat smile and slide to ee.'
  },
  tonight: [
    ['안녕', 'Hi, or bye', 'The casual hello and goodbye, for family and close friends.'],
    ['고마워요', 'Thank you', 'A warm, polite thank you for someone close to you.'],
    ['맛있어요', 'It is delicious', 'Say it at the first bite of anything someone has cooked for you.'],
    ['잘 자요', 'Sleep well', 'Good night, said to someone close.'],
    ['사랑해요', 'I love you', 'Polite and warm. Dropping the 요 makes it casual: 사랑해.'],
    ['괜찮아요?', 'Are you okay?', 'With a rising voice it is a question. With a falling voice it means "it is okay".'],
    ['배고파요', 'I am hungry', 'Korean leaves out "I am" when it is obvious who you mean.'],
    ['잘 먹겠습니다', 'Thank you for the meal (before eating)', 'Said just before you start eating. Word for word, "I will eat well".'],
    ['잘 먹었습니다', 'Thank you for the meal (after eating)', 'Said when you finish. Word for word, "I ate well".'],
    ['미안해요', 'I am sorry', 'For someone close to you. To a stranger you would say 죄송합니다.'],
    ['예뻐요', 'You look pretty', 'Also used for things: a pretty dress, a pretty view.'],
    ['수고했어요', 'Well done, you worked hard', 'Said at the end of a long day or after someone finishes a job.'],
    ['보고 싶었어요', 'I missed you', 'Word for word, "I wanted to see you".'],
    ['뭐 해요?', 'What are you doing?', 'An easy way to start a chat.'],
    ['같이 가요', 'Let us go together', '같이 means together. Watch the sound: it is said gachi.'],
    ['좋아요', 'Good, I like it', 'Works as "sounds good" when someone suggests something.'],
    ['피곤해요?', 'Are you tired?', 'Without the rising voice it means "I am tired".'],
    ['다녀왔어요', 'I am home', 'Said as you walk in the door. Word for word, "I went and came back".'],
    ['잘 다녀와요', 'See you later, have a good day', 'Said to the person who is leaving the house.'],
    ['오늘 어땠어요?', 'How was your day?', '오늘 is today. Word for word, "how was today?"'],
    ['물 주세요', 'Water, please', 'Swap 물 for anything you want: 커피 주세요.']
  ],
  same: { 'ㅐ': 'ㅔ', 'ㅔ': 'ㅐ', 'ㅒ': 'ㅖ', 'ㅖ': 'ㅒ', 'ㅙ': 'ㅚ and ㅞ', 'ㅚ': 'ㅙ and ㅞ', 'ㅞ': 'ㅙ and ㅚ' },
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
    },
    {
      title: 'Yesterday and today',
      lessons: [
        {
          title: 'How was your day?',
          goal: 'Say how your day went using describing words in the past.',
          note: 'Describing words take the past too. 바빠요 becomes 바빴어요, was busy, 배고파요 becomes 배고팠어요, was hungry, and 없어요 becomes 없었어요, there was none.',
          lines: [
            ['A', '오늘 하루 어땠어요?', 'oneul haru eottaesseoyo?', 'How was your day today?'],
            ['B', '아침부터 일이 많아서 정말 바빴어요.', 'achimbuteo iri manaseo jeongmal bappasseoyo.', 'I had a lot of work from the morning, so I was really busy.'],
            ['A', '점심은 먹었어요?', 'jeomsimeun meogeosseoyo?', 'Did you have lunch?'],
            ['B', '아니요, 시간이 없어서 못 먹었어요.', 'aniyo, sigani eopseoseo mot meogeosseoyo.', 'No, I had no time, so I could not eat.'],
            ['A', '저런, 많이 배고팠어요?', 'jeoreon, mani baegopasseoyo?', 'Oh dear, were you very hungry?'],
            ['B', '네, 아주 배고팠어요. 그래서 저녁을 많이 먹었어요.', 'ne, aju baegopasseoyo. geuraeseo jeonyeogeul mani meogeosseoyo.', 'Yes, I was very hungry. So I ate a lot for dinner.']
          ],
          words: [
            ['하루', 'haru', 'A day'],
            ['배고파요', 'baegopayo', 'I am hungry'],
            ['힘들었어요', 'himdeureosseoyo', 'It was hard'],
            ['심심했어요', 'simsimhaesseoyo', 'I was bored'],
            ['회의', 'hoeui', 'Meeting (at work)']
          ]
        },
        {
          title: 'What did you do after work?',
          goal: 'Tell what you did in order, one thing after another.',
          note: 'Verb stem + 고 joins two actions in the order they happened, like "and then". Only the last verb shows the past: 씻고 잤어요, I washed and then slept.',
          lines: [
            ['A', '어제 퇴근하고 뭐 했어요?', 'eoje toegeunhago mwo haesseoyo?', 'What did you do after work yesterday?'],
            ['B', '마트에서 장을 보고 저녁을 만들었어요.', 'mateueseo jangeul bogo jeonyeogeul mandeureosseoyo.', 'I did the grocery shopping at the supermarket and made dinner.'],
            ['A', '저녁 먹고 뭐 했어요?', 'jeonyeok meokgo mwo haesseoyo?', 'What did you do after dinner?'],
            ['B', '설거지를 하고 텔레비전을 봤어요.', 'seolgeojireul hago tellebijeoneul bwasseoyo.', 'I washed the dishes and watched television.'],
            ['A', '몇 시에 잤어요?', 'myeot sie jasseoyo?', 'What time did you go to sleep?'],
            ['B', '열한 시에 씻고 바로 잤어요.', 'yeolhan sie ssitgo baro jasseoyo.', 'At eleven I washed and went straight to sleep.']
          ],
          words: [
            ['장을 봐요', 'jangeul bwayo', 'I do the grocery shopping'],
            ['설거지', 'seolgeoji', 'Washing the dishes'],
            ['씻어요', 'ssiseoyo', 'I wash'],
            ['바로', 'baro', 'Right away'],
            ['텔레비전', 'tellebijeon', 'Television']
          ]
        },
        {
          title: 'It was good, but',
          goal: 'Give a mixed opinion about something you saw.',
          note: '지만 means but. For something in the past, add it after 았 or 었: 재미있었지만, it was fun but. For now, add it to the stem: 길지만, it is long but.',
          lines: [
            ['A', '어제 영화 봤어요? 어땠어요?', 'eoje yeonghwa bwasseoyo? eottaesseoyo?', 'Did you see the film yesterday? How was it?'],
            ['B', '재미있었지만 조금 길었어요.', 'jaemiisseotjiman jogeum gireosseoyo.', 'It was fun but a bit long.'],
            ['A', '몇 시간이었어요?', 'myeot siganieosseoyo?', 'How many hours was it?'],
            ['B', '세 시간이었어요. 배우들은 멋있었지만 이야기가 어려웠어요.', 'se siganieosseoyo. baeudeureun meosisseotjiman iyagiga eoryeowosseoyo.', 'It was three hours. The actors were great, but the story was difficult.'],
            ['A', '그래요? 저는 내일 볼 거예요.', 'geuraeyo? jeoneun naeil bol geoyeyo.', 'Really? I am going to see it tomorrow.'],
            ['B', '조금 길지만 꼭 보세요.', 'jogeum giljiman kkok boseyo.', 'It is a bit long, but do see it.']
          ],
          words: [
            ['배우', 'baeu', 'Actor'],
            ['이야기', 'iyagi', 'Story'],
            ['지루했어요', 'jiruhaesseoyo', 'It was boring'],
            ['슬펐어요', 'seulpeosseoyo', 'It was sad'],
            ['무서웠어요', 'museowosseoyo', 'It was scary']
          ]
        },
        {
          title: 'When I was leaving home',
          goal: 'Say what happens or happened when you do something.',
          note: 'Verb stem + ㄹ 때 or 을 때 means when: 나오다 becomes 나올 때, when I come out, and 먹다 becomes 먹을 때, when I eat. It works with describing words too: 바쁠 때, when I am busy.',
          lines: [
            ['A', '오늘 아침에 왜 늦었어요?', 'oneul achime wae neujeosseoyo?', 'Why were you late this morning?'],
            ['B', '집에서 나올 때 지갑을 못 찾았어요.', 'jibeseo naol ttae jigabeul mot chajasseoyo.', 'When I was leaving home, I could not find my wallet.'],
            ['A', '지갑이 어디에 있었어요?', 'jigabi eodie isseosseoyo?', 'Where was the wallet?'],
            ['B', '침대 밑에 있었어요. 그래서 버스를 놓쳤어요.', 'chimdae mite isseosseoyo. geuraeseo beoseureul notchyeosseoyo.', 'It was under the bed. So I missed the bus.'],
            ['A', '저도 바쁠 때 물건을 자주 잃어버려요.', 'jeodo bappeul ttae mulgeoneul jaju ireobeoryeoyo.', 'I often lose things too when I am busy.'],
            ['B', '맞아요. 저는 피곤할 때 더 그래요.', 'majayo. jeoneun pigonhal ttae deo geuraeyo.', 'Right. I am even more like that when I am tired.']
          ],
          words: [
            ['지갑', 'jigap', 'Wallet'],
            ['침대', 'chimdae', 'Bed'],
            ['찾았어요', 'chajasseoyo', 'I found it'],
            ['놓쳤어요', 'notchyeosseoyo', 'I missed it'],
            ['잃어버렸어요', 'ireobeoryeosseoyo', 'I lost it']
          ]
        },
        {
          title: 'When was that?',
          goal: 'Say exactly when something happened with time words.',
          note: '아까 is a little while ago, 방금 is just now, 그저께 is the day before yesterday and 어젯밤 is last night. A length of time + 전에 means ago: 한 시간 전에, an hour ago.',
          lines: [
            ['A', '톰 씨, 아까 전화했어요?', 'tom ssi, akka jeonhwahaesseoyo?', 'Tom, did you call a little while ago?'],
            ['B', '네, 한 시간 전에 전화했지만 안 받았어요.', 'ne, han sigan jeone jeonhwahaetjiman an badasseoyo.', 'Yes, I called an hour ago, but you did not answer.'],
            ['A', '미안해요. 그때 회의 중이었어요.', 'mianhaeyo. geuttae hoeui jungieosseoyo.', 'Sorry. I was in a meeting then.'],
            ['B', '괜찮아요. 방금 민지 씨 책을 다 읽었어요.', 'gwaenchanayo. banggeum minji ssi chaegeul da ilgeosseoyo.', 'It is okay. I just finished reading your book.'],
            ['A', '벌써 다 읽었어요? 그저께 빌려줬어요!', 'beolsseo da ilgeosseoyo? geujeokke billyeojwosseoyo!', 'You have finished it already? I lent it to you the day before yesterday!'],
            ['B', '네, 재미있어서 어젯밤에 늦게까지 읽었어요.', 'ne, jaemiisseoseo eojetbame neutgekkaji ilgeosseoyo.', 'Yes, it was fun, so I read until late last night.']
          ],
          words: [
            ['아까', 'akka', 'A little while ago'],
            ['방금', 'banggeum', 'Just now'],
            ['그저께', 'geujeokke', 'The day before yesterday'],
            ['어젯밤', 'eojetbam', 'Last night'],
            ['전에', 'jeone', 'Ago, before']
          ]
        }
      ]
    },
    {
      title: 'Last weekend',
      lessons: [
        {
          title: 'How was your weekend?',
          goal: 'Talk about your weekend using verbs that change shape in the past.',
          note: 'Some verbs change in the past. 걷다 becomes 걸었어요, walked, 듣다 becomes 들었어요, listened, and 춥다 becomes 추웠어요, was cold.',
          lines: [
            ['A', '주말 잘 보냈어요?', 'jumal jal bonaesseoyo?', 'Did you have a good weekend?'],
            ['B', '네, 토요일에 친구하고 공원에서 많이 걸었어요.', 'ne, toyoire chinguhago gongwoneseo mani georeosseoyo.', 'Yes, on Saturday I walked a lot in the park with a friend.'],
            ['A', '날씨가 추웠어요?', 'nalssiga chuwosseoyo?', 'Was the weather cold?'],
            ['B', '조금 추웠지만 하늘이 맑아서 좋았어요.', 'jogeum chuwotjiman haneuri malgaseo joasseoyo.', 'It was a bit cold, but the sky was clear, so it was nice.'],
            ['A', '공원에서 또 뭐 했어요?', 'gongwoneseo tto mwo haesseoyo?', 'What else did you do in the park?'],
            ['B', '음악을 들었어요. 그리고 라면도 먹었어요.', 'eumageul deureosseoyo. geurigo ramyeondo meogeosseoyo.', 'We listened to music. And we ate ramyeon too.']
          ],
          words: [
            ['토요일', 'toyoil', 'Saturday'],
            ['일요일', 'iryoil', 'Sunday'],
            ['공원', 'gongwon', 'Park'],
            ['음악', 'eumak', 'Music'],
            ['들었어요', 'deureosseoyo', 'I listened']
          ]
        },
        {
          title: 'A trip to Busan',
          goal: 'Describe a short trip and what a place was like.',
          note: '고 also joins two descriptions: 사람이 많고 시끄러웠어요, it was crowded and noisy. 기차를 타고 갔어요 means went by train, literally "rode the train and went".',
          lines: [
            ['A', '지난 주말에 뭐 했어요?', 'jinan jumare mwo haesseoyo?', 'What did you do last weekend?'],
            ['B', '기차를 타고 부산에 갔어요.', 'gichareul tago busane gasseoyo.', 'I went to Busan by train.'],
            ['A', '부산에서 뭐 했어요?', 'busaneseo mwo haesseoyo?', 'What did you do in Busan?'],
            ['B', '바다를 구경하고 시장에서 생선을 먹었어요.', 'badareul gugyeonghago sijangeseo saengseoneul meogeosseoyo.', 'I looked at the sea and ate fish at the market.'],
            ['A', '시장은 어땠어요?', 'sijangeun eottaesseoyo?', 'How was the market?'],
            ['B', '사람이 많고 시끄러웠지만 재미있었어요.', 'sarami manko sikkeureowotjiman jaemiisseosseoyo.', 'It was crowded and noisy, but it was fun.']
          ],
          words: [
            ['기차', 'gicha', 'Train'],
            ['구경했어요', 'gugyeonghaesseoyo', 'I looked around'],
            ['시장', 'sijang', 'Market'],
            ['생선', 'saengseon', 'Fish (as food)'],
            ['시끄러워요', 'sikkeureowoyo', 'It is noisy']
          ]
        },
        {
          title: 'A weekend at home',
          goal: 'Say what you wanted to do and what you did instead.',
          note: '고 싶었지만 means "wanted to, but": 가고 싶었지만 비가 왔어요, I wanted to go, but it rained.',
          lines: [
            ['A', '일요일에는 뭐 했어요?', 'iryoireneun mwo haesseoyo?', 'What did you do on Sunday?'],
            ['B', '집에 있었어요. 등산을 가고 싶었지만 비가 왔어요.', 'jibe isseosseoyo. deungsaneul gago sipeotjiman biga wasseoyo.', 'I stayed at home. I wanted to go hiking, but it rained.'],
            ['A', '집에서 심심했어요?', 'jibeseo simsimhaesseoyo?', 'Were you bored at home?'],
            ['B', '아니요, 빨래를 하고 방을 청소했어요.', 'aniyo, ppallaereul hago bangeul cheongsohaesseoyo.', 'No, I did the laundry and cleaned my room.'],
            ['A', '그럼 못 쉬었어요?', 'geureom mot swieosseoyo?', 'So you could not rest?'],
            ['B', '조금 힘들었지만 방이 깨끗해서 기분이 좋아요.', 'jogeum himdeureotjiman bangi kkaekkeutaeseo gibuni joayo.', 'It was a bit tiring, but my room is clean, so I feel good.']
          ],
          words: [
            ['등산', 'deungsan', 'Hiking'],
            ['빨래', 'ppallae', 'Laundry'],
            ['집안일', 'jibanil', 'Housework'],
            ['깨끗해요', 'kkaekkeutaeyo', 'It is clean'],
            ['더러워요', 'deoreowoyo', 'It is dirty']
          ]
        },
        {
          title: 'When I went there',
          goal: 'Say what happened at the moment you went or arrived somewhere.',
          note: 'For "when" about something that already happened, put 았 or 었 before 을 때: 갔을 때, when I went, and 도착했을 때, when I arrived.',
          lines: [
            ['A', '부산에 갔을 때 사진을 많이 찍었어요?', 'busane gasseul ttae sajineul mani jjigeosseoyo?', 'Did you take a lot of photos when you went to Busan?'],
            ['B', '네, 바다에 도착했을 때 제일 많이 찍었어요.', 'ne, badae dochakaesseul ttae jeil mani jjigeosseoyo.', 'Yes, I took the most when I arrived at the sea.'],
            ['A', '저도 작년에 부산에 갔을 때 그 바다를 봤어요.', 'jeodo jangnyeone busane gasseul ttae geu badareul bwasseoyo.', 'I saw that sea too when I went to Busan last year.'],
            ['B', '그래요? 그때 날씨가 좋았어요?', 'geuraeyo? geuttae nalssiga joasseoyo?', 'Really? Was the weather good then?'],
            ['A', '아니요, 제가 갔을 때는 바람이 많이 불었어요.', 'aniyo, jega gasseul ttaeneun barami mani bureosseoyo.', 'No, when I went, it was very windy.'],
            ['B', '저는 운이 좋았어요. 하늘이 아주 맑았어요.', 'jeoneun uni joasseoyo. haneuri aju malgasseoyo.', 'I was lucky. The sky was very clear.']
          ],
          words: [
            ['찍었어요', 'jjigeosseoyo', 'I took (a photo)'],
            ['도착했어요', 'dochakaesseoyo', 'I arrived'],
            ['바람이 불어요', 'barami bureoyo', 'The wind blows'],
            ['운이 좋았어요', 'uni joasseoyo', 'I was lucky'],
            ['그때', 'geuttae', 'Then, at that time']
          ]
        },
        {
          title: 'How long were you there?',
          goal: 'Say from when until when, and for how long.',
          note: '부터 means from and 까지 means until. 동안 after a length of time means for: 이틀 동안, for two days. 하루 is one day and 이틀 is two days.',
          lines: [
            ['A', '부산에 얼마 동안 있었어요?', 'busane eolma dongan isseosseoyo?', 'How long were you in Busan?'],
            ['B', '토요일 아침부터 일요일 저녁까지 이틀 동안 있었어요.', 'toyoil achimbuteo iryoil jeonyeokkkaji iteul dongan isseosseoyo.', 'I was there for two days, from Saturday morning until Sunday evening.'],
            ['A', '어디에서 잤어요?', 'eodieseo jasseoyo?', 'Where did you sleep?'],
            ['B', '바다 근처 호텔에서 하룻밤 잤어요.', 'bada geuncheo hotereseo harutbam jasseoyo.', 'I slept one night at a hotel near the sea.'],
            ['A', '서울에는 언제 돌아왔어요?', 'seoureneun eonje dorawasseoyo?', 'When did you come back to Seoul?'],
            ['B', '일요일 밤늦게 돌아왔어요. 그래서 월요일에 피곤했어요.', 'iryoil bamneutge dorawasseoyo. geuraeseo woryoire pigonhaesseoyo.', 'I came back late on Sunday night. So I was tired on Monday.']
          ],
          words: [
            ['얼마 동안', 'eolma dongan', 'How long'],
            ['이틀', 'iteul', 'Two days'],
            ['하룻밤', 'harutbam', 'One night'],
            ['근처', 'geuncheo', 'Nearby'],
            ['돌아왔어요', 'dorawasseoyo', 'I came back']
          ]
        }
      ]
    },
    {
      title: 'When I was young',
      lessons: [
        {
          title: 'Where did you grow up?',
          goal: 'Say where you were born and raised and what you used to be.',
          note: 'The past of 이에요 is 이었어요 after a consonant and 였어요 after a vowel: 학생이었어요, I was a student, and 선수였어요, I was a player. 뭐였어요? means "what was it?".',
          lines: [
            ['A', '톰 씨는 어디에서 태어났어요?', 'tom ssineun eodieseo taeeonasseoyo?', 'Where were you born, Tom?'],
            ['B', '런던에서 태어났지만 바닷가 마을에서 자랐어요.', 'reondeoneseo taeeonatjiman badatga maeureseo jarasseoyo.', 'I was born in London but grew up in a seaside village.'],
            ['A', '그 마을은 어땠어요?', 'geu maeureun eottaesseoyo?', 'What was that village like?'],
            ['B', '조용하고 사람들이 친절했어요. 학교도 아주 작았어요.', 'joyonghago saramdeuri chinjeolhaesseoyo. hakgyodo aju jagasseoyo.', 'It was quiet and the people were kind. The school was very small too.'],
            ['A', '그때 꿈이 뭐였어요?', 'geuttae kkumi mwoyeosseoyo?', 'What was your dream back then?'],
            ['B', '제 꿈은 축구 선수였어요. 지금은 회사원이에요.', 'je kkumeun chukgu seonsuyeosseoyo. jigeumeun hoesawonieyo.', 'My dream was to be a football player. Now I am an office worker.']
          ],
          words: [
            ['태어났어요', 'taeeonasseoyo', 'I was born'],
            ['자랐어요', 'jarasseoyo', 'I grew up'],
            ['마을', 'maeul', 'Village'],
            ['꿈', 'kkum', 'Dream'],
            ['선수', 'seonsu', 'Player, athlete']
          ]
        },
        {
          title: 'School days',
          goal: 'Describe what you did at school and after school.',
          note: '끝나고 means "after it finished": 수업이 끝나고, after class. 잘했어요 means was good at and 못했어요 means was bad at.',
          lines: [
            ['A', '초등학생 때 학교에 어떻게 갔어요?', 'chodeunghaksaeng ttae hakgyoe eotteoke gasseoyo?', 'How did you get to school when you were in primary school?'],
            ['B', '매일 친구들하고 걸어서 갔어요.', 'maeil chingudeulhago georeoseo gasseoyo.', 'I walked there with my friends every day.'],
            ['A', '수업이 끝나고 뭐 했어요?', 'sueobi kkeunnago mwo haesseoyo?', 'What did you do after class finished?'],
            ['B', '운동장에서 축구를 하고 집에서 숙제를 했어요.', 'undongjangeseo chukgureul hago jibeseo sukjereul haesseoyo.', 'I played football on the school field and did my homework at home.'],
            ['A', '공부를 잘했어요?', 'gongbureul jalhaesseoyo?', 'Were you good at studying?'],
            ['B', '수학은 잘했지만 미술은 못했어요.', 'suhageun jalhaetjiman misureun motaesseoyo.', 'I was good at maths but bad at art.']
          ],
          words: [
            ['초등학교', 'chodeunghakgyo', 'Primary school'],
            ['수업', 'sueop', 'Class, lesson'],
            ['운동장', 'undongjang', 'School field'],
            ['수학', 'suhak', 'Maths'],
            ['미술', 'misul', 'Art']
          ]
        },
        {
          title: 'What were you like as a child?',
          goal: 'Describe yourself as a child and compare with now.',
          note: '어렸을 때 means "when I was young", from 어리다, to be young. It is the usual way to start talking about your childhood.',
          lines: [
            ['A', '톰 씨는 어렸을 때 어떤 아이였어요?', 'tom ssineun eoryeosseul ttae eotteon aiyeosseoyo?', 'What kind of child were you when you were young, Tom?'],
            ['B', '저는 어렸을 때 아주 활발하고 장난을 많이 쳤어요.', 'jeoneun eoryeosseul ttae aju hwalbalhago jangnaneul mani chyeosseoyo.', 'When I was young, I was very lively and played a lot of pranks.'],
            ['A', '정말요? 지금은 조용해요!', 'jeongmaryo? jigeumeun joyonghaeyo!', 'Really? You are quiet now!'],
            ['B', '네, 많이 변했어요. 민지 씨는 어렸을 때 어땠어요?', 'ne, mani byeonhaesseoyo. minji ssineun eoryeosseul ttae eottaesseoyo?', 'Yes, I have changed a lot. What were you like when you were young, Minji?'],
            ['A', '저는 부끄러움이 많아서 친구가 별로 없었어요.', 'jeoneun bukkeureoumi manaseo chinguga byeollo eopseosseoyo.', 'I was very shy, so I did not have many friends.'],
            ['B', '그래요? 지금은 친구가 정말 많아요!', 'geuraeyo? jigeumeun chinguga jeongmal manayo!', 'Really? You have so many friends now!']
          ],
          words: [
            ['아이', 'ai', 'Child'],
            ['장난', 'jangnan', 'Prank, mischief'],
            ['활발해요', 'hwalbalhaeyo', 'Lively'],
            ['변했어요', 'byeonhaesseoyo', 'I have changed'],
            ['부끄러움이 많아요', 'bukkeureoumi manayo', 'I am very shy']
          ]
        },
        {
          title: 'Then and now',
          goal: 'Contrast what you were like before with what you are like now.',
          note: '지만 is good for comparing then and now: 그때는 고기만 먹었지만 지금은 다 좋아해요. 하지만 starts a new sentence with "but". 이제 means now, after a change.',
          lines: [
            ['A', '어렸을 때 무슨 음식을 싫어했어요?', 'eoryeosseul ttae museun eumsigeul sireohaesseoyo?', 'What food did you dislike when you were young?'],
            ['B', '채소를 싫어했어요. 하지만 지금은 잘 먹어요.', 'chaesoreul sireohaesseoyo. hajiman jigeumeun jal meogeoyo.', 'I disliked vegetables. But now I eat them well.'],
            ['A', '저는 어렸을 때 우유를 못 마셨지만 지금은 매일 마셔요.', 'jeoneun eoryeosseul ttae uyureul mot masyeotjiman jigeumeun maeil masyeoyo.', 'I could not drink milk when I was young, but now I drink it every day.'],
            ['B', '저는 옛날에는 김치를 못 먹었지만 이제는 아주 좋아해요.', 'jeoneun yennareneun gimchireul mot meogeotjiman ijeneun aju joahaeyo.', 'In the old days I could not eat kimchi, but now I really like it.'],
            ['A', '입맛이 많이 바뀌었어요!', 'immasi mani bakkwieosseoyo!', 'Your taste has changed a lot!'],
            ['B', '네, 그때는 고기만 먹었지만 지금은 다 좋아해요.', 'ne, geuttaeneun gogiman meogeotjiman jigeumeun da joahaeyo.', 'Yes, back then I only ate meat, but now I like everything.']
          ],
          words: [
            ['채소', 'chaeso', 'Vegetables'],
            ['우유', 'uyu', 'Milk'],
            ['고기', 'gogi', 'Meat'],
            ['옛날', 'yennal', 'The old days, long ago'],
            ['입맛', 'immat', 'Taste in food']
          ]
        },
        {
          title: 'The first time',
          goal: 'Say how old you were or how long ago something first happened.',
          note: 'Age + 살 때 means "when I was that age": 열다섯 살 때, when I was fifteen. Number + 년 전에 means years ago, with Sino-Korean numbers: 십 년 전에. 처음 means for the first time.',
          lines: [
            ['A', '한국어를 언제 처음 들었어요?', 'hangugeoreul eonje cheoeum deureosseoyo?', 'When did you first hear Korean?'],
            ['B', '열다섯 살 때 한국 노래를 처음 들었어요.', 'yeoldaseot sal ttae hanguk noraereul cheoeum deureosseoyo.', 'I first heard a Korean song when I was fifteen.'],
            ['A', '그럼 십 년 전이에요?', 'geureom sip nyeon jeonieyo?', 'So that is ten years ago?'],
            ['B', '네, 맞아요. 그때부터 한국에 오고 싶었어요.', 'ne, majayo. geuttaebuteo hanguge ogo sipeosseoyo.', 'Yes, that is right. I wanted to come to Korea from then on.'],
            ['A', '한국에는 언제 왔어요?', 'hangugeneun eonje wasseoyo?', 'When did you come to Korea?'],
            ['B', '이 년 전에 처음 왔어요. 지금까지 계속 서울에 살고 있어요.', 'i nyeon jeone cheoeum wasseoyo. jigeumkkaji gyesok seoure salgo isseoyo.', 'I first came two years ago. I have been living in Seoul ever since.']
          ],
          words: [
            ['처음', 'cheoeum', 'For the first time'],
            ['계속', 'gyesok', 'Continuously'],
            ['지금까지', 'jigeumkkaji', 'Until now'],
            ['오래전에', 'oraejeone', 'A long time ago'],
            ['얼마 전에', 'eolma jeone', 'Not long ago']
          ]
        }
      ]
    },
    {
      title: 'Telling a story',
      lessons: [
        {
          title: 'A terrible morning',
          goal: 'Tell a run of events in order with story words.',
          note: 'Story words keep events in order: 먼저, first, 그다음에, after that, 그리고, and, 결국, in the end. 무슨 일이 있었어요? asks "what happened?".',
          lines: [
            ['A', '오늘 아침에 무슨 일이 있었어요?', 'oneul achime museun iri isseosseoyo?', 'What happened this morning?'],
            ['B', '먼저 알람을 못 들어서 늦게 일어났어요.', 'meonjeo allameul mot deureoseo neutge ireonasseoyo.', 'First, I did not hear my alarm, so I got up late.'],
            ['A', '그다음에는요?', 'geudaeumeneunyo?', 'And after that?'],
            ['B', '그다음에 급하게 나왔지만 지하철이 늦게 왔어요.', 'geudaeume geupage nawatjiman jihacheori neutge wasseoyo.', 'After that I left in a hurry, but the subway came late.'],
            ['A', '저런! 회사에 늦었어요?', 'jeoreon! hoesae neujeosseoyo?', 'Oh dear! Were you late for work?'],
            ['B', '네, 결국 삼십 분 늦었어요. 그리고 휴대폰도 집에 두고 왔어요.', 'ne, gyeolguk samsip bun neujeosseoyo. geurigo hyudaepondo jibe dugo wasseoyo.', 'Yes, in the end I was thirty minutes late. And I left my phone at home too.']
          ],
          words: [
            ['먼저', 'meonjeo', 'First'],
            ['그다음에', 'geudaeume', 'After that'],
            ['결국', 'gyeolguk', 'In the end'],
            ['알람', 'allam', 'Alarm'],
            ['급하게', 'geupage', 'In a hurry']
          ]
        },
        {
          title: 'I left my phone in a taxi',
          goal: 'Tell the story of losing something and getting it back.',
          note: '두고 내렸어요 means "left it behind and got off". 고 joins the steps of a story in order: 전화하고 기다렸어요, I called and waited.',
          lines: [
            ['A', '지난주에 휴대폰을 잃어버렸어요?', 'jinanjue hyudaeponeul ireobeoryeosseoyo?', 'Did you lose your phone last week?'],
            ['B', '네, 택시에서 내릴 때 휴대폰을 두고 내렸어요.', 'ne, taeksieseo naeril ttae hyudaeponeul dugo naeryeosseoyo.', 'Yes, when I got out of the taxi, I left my phone behind.'],
            ['A', '그래서 어떻게 했어요?', 'geuraeseo eotteoke haesseoyo?', 'So what did you do?'],
            ['B', '택시 회사에 전화하고 길에서 기다렸어요.', 'taeksi hoesae jeonhwahago gireseo gidaryeosseoyo.', 'I called the taxi company and waited in the street.'],
            ['A', '휴대폰을 찾았어요?', 'hyudaeponeul chajasseoyo?', 'Did you get your phone back?'],
            ['B', '네, 삼십 분 후에 그 택시가 다시 왔어요. 정말 고마웠어요.', 'ne, samsip bun hue geu taeksiga dasi wasseoyo. jeongmal gomawosseoyo.', 'Yes, that taxi came back thirty minutes later. I was really grateful.']
          ],
          words: [
            ['휴대폰', 'hyudaepon', 'Mobile phone'],
            ['두고 내렸어요', 'dugo naeryeosseoyo', 'I left it behind (getting off)'],
            ['길', 'gil', 'Street, road'],
            ['후에', 'hue', 'After, later'],
            ['고마웠어요', 'gomawosseoyo', 'I was grateful']
          ]
        },
        {
          title: 'A funny mistake',
          goal: 'Tell a short story about something that went wrong.',
          note: '지만 marks the turn in a story: 물을 주문했지만, I ordered water, but. 어떻게 됐어요? asks "how did it turn out?".',
          lines: [
            ['A', '한국어로 실수를 많이 했어요?', 'hangugeoro silsureul mani haesseoyo?', 'Have you made a lot of mistakes in Korean?'],
            ['B', '네, 지난달에 식당에서 실수를 했어요.', 'ne, jinandare sikdangeseo silsureul haesseoyo.', 'Yes, I made a mistake at a restaurant last month.'],
            ['A', '무슨 일이 있었어요?', 'museun iri isseosseoyo?', 'What happened?'],
            ['B', '물을 주문했지만 발음이 나빠서 직원이 못 알아들었어요.', 'mureul jumunhaetjiman bareumi nappaseo jigwoni mot aradeureosseoyo.', 'I ordered water, but my pronunciation was bad, so the staff member could not understand.'],
            ['A', '그래서 어떻게 됐어요?', 'geuraeseo eotteoke dwaesseoyo?', 'So how did it turn out?'],
            ['B', '직원이 맥주를 가져왔어요. 창피했지만 그냥 마셨어요.', 'jigwoni maekjureul gajyeowasseoyo. changpihaetjiman geunyang masyeosseoyo.', 'The staff member brought beer. I was embarrassed, but I just drank it.']
          ],
          words: [
            ['실수', 'silsu', 'Mistake'],
            ['직원', 'jigwon', 'Staff member'],
            ['주문했어요', 'jumunhaesseoyo', 'I ordered'],
            ['창피했어요', 'changpihaesseoyo', 'I was embarrassed'],
            ['알아들었어요', 'aradeureosseoyo', 'I understood (what was said)']
          ]
        },
        {
          title: 'My first day in Korea',
          goal: 'Set the scene for a story with "when I first".',
          note: '처음 왔을 때 means "when I first came". Use 았을 때 or 었을 때 to set the scene: 도착했을 때, when I arrived, and 물어봤을 때, when I asked.',
          lines: [
            ['A', '한국에 처음 왔을 때 어땠어요?', 'hanguge cheoeum wasseul ttae eottaesseoyo?', 'What was it like when you first came to Korea?'],
            ['B', '공항에 도착했을 때 한국어를 하나도 몰랐어요.', 'gonghange dochakaesseul ttae hangugeoreul hanado mollasseoyo.', 'When I arrived at the airport, I did not know any Korean at all.'],
            ['A', '그때 누가 도와줬어요?', 'geuttae nuga dowajwosseoyo?', 'Who helped you then?'],
            ['B', '길을 물어봤을 때 한 학생이 영어로 알려 줬어요.', 'gireul mureobwasseul ttae han haksaengi yeongeoro allyeo jwosseoyo.', 'When I asked the way, a student told me in English.'],
            ['A', '많이 무서웠어요?', 'mani museowosseoyo?', 'Were you very scared?'],
            ['B', '조금 무서웠지만 사람들이 친절해서 괜찮았어요.', 'jogeum museowotjiman saramdeuri chinjeolhaeseo gwaenchanasseoyo.', 'I was a bit scared, but people were kind, so I was fine.']
          ],
          words: [
            ['공항', 'gonghang', 'Airport'],
            ['몰랐어요', 'mollasseoyo', 'I did not know'],
            ['물어봤어요', 'mureobwasseoyo', 'I asked'],
            ['도와줬어요', 'dowajwosseoyo', 'They helped me'],
            ['금방', 'geumbang', 'Soon, quickly']
          ]
        },
        {
          title: 'Retelling a story',
          goal: 'Retell the story of a drama from beginning to end.',
          note: 'To retell a story, say when it happened first, link events with 고 and 지만, and finish with 마지막에, at the end. 그다음에 어떻게 됐어요? asks "what happened next?".',
          lines: [
            ['A', '어제 드라마 봤어요? 무슨 이야기였어요?', 'eoje deurama bwasseoyo? museun iyagiyeosseoyo?', 'Did you watch the drama yesterday? What was the story?'],
            ['B', '주인공이 어렸을 때 가족하고 헤어졌어요.', 'juingongi eoryeosseul ttae gajokago heeojyeosseoyo.', 'The main character was separated from her family when she was young.'],
            ['A', '슬퍼요. 그다음에 어떻게 됐어요?', 'seulpeoyo. geudaeume eotteoke dwaesseoyo?', 'That is sad. What happened next?'],
            ['B', '혼자 서울에서 살고 식당에서 일했어요. 힘들었지만 열심히 살았어요.', 'honja seoureseo salgo sikdangeseo ilhaesseoyo. himdeureotjiman yeolsimhi sarasseoyo.', 'She lived alone in Seoul and worked at a restaurant. It was hard, but she lived diligently.'],
            ['A', '마지막에는 가족을 다시 만났어요?', 'majimageneun gajogeul dasi mannasseoyo?', 'Did she meet her family again at the end?'],
            ['B', '네, 이십 년 후에 만났어요. 그래서 마지막에 저도 울었어요.', 'ne, isip nyeon hue mannasseoyo. geuraeseo majimage jeodo ureosseoyo.', 'Yes, she met them twenty years later. So I cried too at the end.']
          ],
          words: [
            ['주인공', 'juingong', 'Main character'],
            ['헤어졌어요', 'heeojyeosseoyo', 'They parted'],
            ['혼자', 'honja', 'Alone'],
            ['열심히', 'yeolsimhi', 'Hard, diligently'],
            ['울었어요', 'ureosseoyo', 'I cried']
          ]
        }
      ]
    },
    {
      title: 'Making plans with a friend',
      lessons: [
        {
          title: 'Are you free this weekend?',
          goal: 'Suggest doing something together and agree on a time and place.',
          note: 'Verb stem + 을까요 (after a consonant) or ㄹ까요 (after a vowel) asks "shall we?": 만날까요? Shall we meet? With a question word it asks the other person to choose: 뭐 할까요? What shall we do?',
          lines: [
            ['A', '톰 씨, 이번 주말에 시간 있어요?', 'tom ssi, ibeon jumare sigan isseoyo?', 'Tom, do you have time this weekend?'],
            ['B', '네, 토요일에 시간이 있어요. 같이 뭐 할까요?', 'ne, toyoire sigani isseoyo. gachi mwo halkkayo?', 'Yes, I have time on Saturday. What shall we do together?'],
            ['A', '날씨가 좋아서 한강에 가고 싶어요.', 'nalssiga joaseo hangange gago sipeoyo.', 'The weather is nice, so I want to go to the Han River.'],
            ['B', '좋아요. 몇 시에 만날까요?', 'joayo. myeot sie mannalkkayo?', 'Sounds good. What time shall we meet?'],
            ['A', '두 시에 지하철역 앞에서 만날까요?', 'du sie jihacheollyeok apeseo mannalkkayo?', 'Shall we meet at two o\'clock in front of the subway station?'],
            ['B', '네, 좋아요. 그럼 토요일에 봐요.', 'ne, joayo. geureom toyoire bwayo.', 'Yes, sounds good. See you on Saturday, then.']
          ],
          words: [
            ['이번 주말', 'ibeon jumal', 'This weekend'],
            ['시간이 있어요', 'sigani isseoyo', 'I have time'],
            ['시간이 없어요', 'sigani eopseoyo', 'I do not have time'],
            ['지하철역', 'jihacheollyeok', 'Subway station'],
            ['한강', 'hangang', 'The Han River']
          ]
        },
        {
          title: 'I will book the tickets',
          goal: 'Offer to do something and promise to do it.',
          note: 'Verb stem + 을게요 (after a consonant) or ㄹ게요 (after a vowel) is a promise or an offer to the person you are talking to: 제가 살게요, I will buy it. Only use it about yourself. 제가 stresses that "I" am the one doing it.',
          lines: [
            ['A', '토요일에 영화를 볼까요?', 'toyoire yeonghwareul bolkkayo?', 'Shall we watch a movie on Saturday?'],
            ['B', '좋아요. 제가 표를 예매할게요.', 'joayo. jega pyoreul yemaehalgeyo.', 'Sounds good. I will book the tickets.'],
            ['A', '고마워요. 그럼 제가 팝콘을 살게요.', 'gomawoyo. geureom jega papkoneul salgeyo.', 'Thank you. Then I will buy the popcorn.'],
            ['B', '영화가 몇 시에 시작해요?', 'yeonghwaga myeot sie sijakaeyo?', 'What time does the movie start?'],
            ['A', '일곱 시에 시작해요. 여섯 시 반에 만날까요?', 'ilgop sie sijakaeyo. yeoseot si bane mannalkkayo?', 'It starts at seven. Shall we meet at half past six?'],
            ['B', '네, 늦지 않을게요.', 'ne, neutji aneulgeyo.', 'Okay, I will not be late.']
          ],
          words: [
            ['표', 'pyo', 'Ticket'],
            ['예매해요', 'yemaehaeyo', 'Book (tickets) in advance'],
            ['시작해요', 'sijakaeyo', 'Start'],
            ['끝나요', 'kkeunnayo', 'End / finish'],
            ['자리', 'jari', 'Seat']
          ]
        },
        {
          title: 'Going out to eat',
          goal: 'Say where you are going and what you are going there to do.',
          note: 'Verb stem + 으러 (after a consonant) or 러 (after a vowel or ㄹ) + 가요 means you go somewhere in order to do something: 먹으러 가요, I am going to eat. 제가 살게요 can also mean "it is my treat".',
          lines: [
            ['A', '톰 씨, 지금 어디에 가요?', 'tom ssi, jigeum eodie gayo?', 'Tom, where are you going now?'],
            ['B', '점심을 먹으러 식당에 가요.', 'jeomsimeul meogeureo sikdange gayo.', 'I am going to a restaurant to eat lunch.'],
            ['A', '저도 배가 고파요. 같이 갈까요?', 'jeodo baega gopayo. gachi galkkayo?', 'I am hungry too. Shall we go together?'],
            ['B', '좋아요. 뭐 먹으러 갈까요?', 'joayo. mwo meogeureo galkkayo?', 'Sounds good. What shall we go and eat?'],
            ['A', '냉면을 먹으러 가요. 이 근처에 맛집이 있어요.', 'naengmyeoneul meogeureo gayo. i geuncheoe matjibi isseoyo.', 'Let\'s go and eat cold noodles. There is a really good place near here.'],
            ['B', '와, 좋아요. 오늘은 제가 살게요.', 'wa, joayo. oneureun jega salgeyo.', 'Wow, great. It is my treat today.']
          ],
          words: [
            ['배가 고파요', 'baega gopayo', 'I am hungry'],
            ['배가 불러요', 'baega bulleoyo', 'I am full'],
            ['맛집', 'matjip', 'A restaurant known for good food'],
            ['냉면', 'naengmyeon', 'Cold noodles'],
            ['저녁', 'jeonyeok', 'Evening / dinner']
          ]
        },
        {
          title: 'Before we meet',
          goal: 'Say what you will do before something else happens.',
          note: 'Verb stem + 기 전에 means "before doing": 만나기 전에, before meeting. The stem never changes, so it works the same way for every verb. After a noun use 전에 on its own: 점심 전에, before lunch.',
          lines: [
            ['A', '내일 만나기 전에 뭐 할 거예요?', 'naeil mannagi jeone mwo hal geoyeyo?', 'What are you going to do before we meet tomorrow?'],
            ['B', '아침에 운동하러 갈 거예요.', 'achime undonghareo gal geoyeyo.', 'I am going to go and exercise in the morning.'],
            ['A', '저는 만나기 전에 은행에 갈 거예요.', 'jeoneun mannagi jeone eunhaenge gal geoyeyo.', 'I am going to go to the bank before we meet.'],
            ['B', '그럼 조금 늦게 만날까요?', 'geureom jogeum neutge mannalkkayo?', 'Then shall we meet a little later?'],
            ['A', '괜찮아요. 출발하기 전에 전화할게요.', 'gwaenchanayo. chulbalhagi jeone jeonhwahalgeyo.', 'It is fine. I will call you before I set off.'],
            ['B', '네, 저도 집에서 나가기 전에 문자를 보낼게요.', 'ne, jeodo jibeseo nagagi jeone munjareul bonaelgeyo.', 'Okay, I will send you a text before I leave home too.']
          ],
          words: [
            ['출발해요', 'chulbalhaeyo', 'Set off / depart'],
            ['도착해요', 'dochakaeyo', 'Arrive'],
            ['나가요', 'nagayo', 'Go out'],
            ['보내요', 'bonaeyo', 'Send'],
            ['준비해요', 'junbihaeyo', 'Get ready / prepare']
          ]
        },
        {
          title: 'After the movie',
          goal: 'Put plans in order by saying what happens after what.',
          note: 'Verb stem + 은 후에 (after a consonant) or ㄴ 후에 (after a vowel) means "after doing": 먹은 후에, after eating; 본 후에, after watching. After a noun use 후에 on its own: 수업 후에, after class.',
          lines: [
            ['A', '영화가 다섯 시에 끝나요. 영화를 본 후에 뭐 할까요?', 'yeonghwaga daseot sie kkeunnayo. yeonghwareul bon hue mwo halkkayo?', 'The movie ends at five. What shall we do after watching the movie?'],
            ['B', '저녁을 먹으러 갈까요?', 'jeonyeogeul meogeureo galkkayo?', 'Shall we go and eat dinner?'],
            ['A', '좋아요. 저녁을 먹은 후에 공원에서 산책도 해요.', 'joayo. jeonyeogeul meogeun hue gongwoneseo sanchaekdo haeyo.', 'Sounds good. After eating dinner, let\'s take a walk in the park too.'],
            ['B', '네, 좋아요. 집에 가기 전에 커피도 마셔요.', 'ne, joayo. jibe gagi jeone keopido masyeoyo.', 'Yes, sounds good. Let\'s have coffee too before going home.'],
            ['A', '집에 도착한 후에 연락해 주세요.', 'jibe dochakan hue yeollakae juseyo.', 'Please get in touch after you get home.'],
            ['B', '네, 도착한 후에 꼭 연락할게요.', 'ne, dochakan hue kkok yeollakalgeyo.', 'Okay, I will definitely get in touch after I arrive.']
          ],
          words: [
            ['공원', 'gongwon', 'Park'],
            ['연락해요', 'yeollakaeyo', 'Get in touch'],
            ['먼저', 'meonjeo', 'First'],
            ['그다음에', 'geudaeume', 'After that / next'],
            ['이따가', 'ittaga', 'A little later (today)']
          ]
        }
      ]
    },
    {
      title: 'Planning a trip',
      lessons: [
        {
          title: 'Where shall we go?',
          goal: 'Suggest a trip and decide where to go and for how long.',
          note: '어디로 갈까요? means "where shall we go?". 로 after a place shows the direction you are heading. X은 어때요? or X는 어때요? means "how about X?".',
          lines: [
            ['A', '다음 달에 휴가가 있어요. 같이 여행을 갈까요?', 'daeum dare hyugaga isseoyo. gachi yeohaengeul galkkayo?', 'I have time off next month. Shall we go on a trip together?'],
            ['B', '좋아요! 어디로 갈까요?', 'joayo! eodiro galkkayo?', 'Sounds great! Where shall we go?'],
            ['A', '부산은 어때요? 바다가 예쁘고 음식도 맛있어요.', 'busaneun eottaeyo? badaga yeppeugo eumsikdo masisseoyo.', 'How about Busan? The sea is pretty and the food is delicious too.'],
            ['B', '부산 좋아요. 며칠 동안 갈까요?', 'busan joayo. myeochil dongan galkkayo?', 'Busan sounds good. How many days shall we go for?'],
            ['A', '이 박 삼 일은 어때요?', 'i bak sam ireun eottaeyo?', 'How about two nights and three days?'],
            ['B', '좋아요. 금요일에 출발할까요?', 'joayo. geumyoire chulbalhalkkayo?', 'Sounds good. Shall we set off on Friday?']
          ],
          words: [
            ['휴가', 'hyuga', 'Holiday / time off work'],
            ['다음 달', 'daeum dal', 'Next month'],
            ['며칠 동안', 'myeochil dongan', 'For how many days'],
            ['이 박 삼 일', 'i bak sam il', 'Two nights and three days'],
            ['여행을 가요', 'yeohaengeul gayo', 'Go on a trip']
          ]
        },
        {
          title: 'Who does what?',
          goal: 'Share out the jobs for a trip by offering to do them.',
          note: 'Use 을게요 to take on a job: 제가 기차표를 예매할게요, I will book the train tickets. 알려 줄게요 means "I will let you know".',
          lines: [
            ['A', '부산에 어떻게 갈까요?', 'busane eotteoke galkkayo?', 'How shall we get to Busan?'],
            ['B', '기차가 빠르고 편해요. 제가 기차표를 예매할게요.', 'gichaga ppareugo pyeonhaeyo. jega gichapyoreul yemaehalgeyo.', 'The train is fast and comfortable. I will book the train tickets.'],
            ['A', '그럼 저는 호텔을 찾을게요.', 'geureom jeoneun hotereul chajeulgeyo.', 'Then I will look for a hotel.'],
            ['B', '고마워요. 호텔은 바다 근처가 좋아요.', 'gomawoyo. hotereun bada geuncheoga joayo.', 'Thank you. For the hotel, near the sea is good.'],
            ['A', '네, 오늘 저녁에 알아본 후에 알려 줄게요.', 'ne, oneul jeonyeoge arabon hue allyeo julgeyo.', 'Okay, I will look into it this evening and then let you know.'],
            ['B', '저도 표를 예매한 후에 연락할게요.', 'jeodo pyoreul yemaehan hue yeollakalgeyo.', 'I will get in touch after I book the tickets too.']
          ],
          words: [
            ['기차', 'gicha', 'Train'],
            ['비행기', 'bihaenggi', 'Airplane'],
            ['근처', 'geuncheo', 'Nearby / the area near'],
            ['찾아요', 'chajayo', 'Look for / find'],
            ['알려 주세요', 'allyeo juseyo', 'Please let me know']
          ]
        },
        {
          title: 'What shall we go and see?',
          goal: 'Say what you want to go and do at a place.',
          note: '으러 가다 joins with other endings you know: 보러 가고 싶어요, I want to go and see; 보러 갈까요? Shall we go and see? 보다 becomes 보러 and 사다 becomes 사러.',
          lines: [
            ['A', '부산에서 뭐 하고 싶어요?', 'busaneseo mwo hago sipeoyo?', 'What do you want to do in Busan?'],
            ['B', '해운대에 바다를 보러 가고 싶어요.', 'haeundaee badareul boreo gago sipeoyo.', 'I want to go to Haeundae to see the sea.'],
            ['A', '저는 시장에 회를 먹으러 가고 싶어요.', 'jeoneun sijange hoereul meogeureo gago sipeoyo.', 'I want to go to the market to eat raw fish.'],
            ['B', '좋아요. 저녁에는 야경을 보러 갈까요?', 'joayo. jeonyeogeneun yagyeongeul boreo galkkayo?', 'Sounds good. In the evening, shall we go and see the night view?'],
            ['A', '네, 좋아요. 사진도 많이 찍어요.', 'ne, joayo. sajindo mani jjigeoyo.', 'Yes, sounds good. Let\'s take a lot of photos too.'],
            ['B', '네, 그리고 저는 기념품도 사러 가고 싶어요.', 'ne, geurigo jeoneun ginyeompumdo sareo gago sipeoyo.', 'Yes, and I want to go and buy souvenirs too.']
          ],
          words: [
            ['시장', 'sijang', 'Market'],
            ['야경', 'yagyeong', 'Night view'],
            ['기념품', 'ginyeompum', 'Souvenir'],
            ['구경해요', 'gugyeonghaeyo', 'Look around / sightsee'],
            ['찍어요', 'jjigeoyo', 'Take (a photo)']
          ]
        },
        {
          title: 'Before we leave',
          goal: 'Talk about what to get done before a trip.',
          note: 'You can put an amount of time inside 기 전에: 기차를 타기 삼십 분 전에 means "thirty minutes before getting on the train".',
          lines: [
            ['A', '여행을 가기 전에 뭐 준비할까요?', 'yeohaengeul gagi jeone mwo junbihalkkayo?', 'What shall we get ready before we go on the trip?'],
            ['B', '떠나기 전에 제가 날씨를 확인할게요.', 'tteonagi jeone jega nalssireul hwaginhalgeyo.', 'I will check the weather before we leave.'],
            ['A', '좋아요. 저는 짐을 싸기 전에 새 옷을 살 거예요.', 'joayo. jeoneun jimeul ssagi jeone sae oseul sal geoyeyo.', 'Good. I am going to buy new clothes before I pack.'],
            ['B', '기차를 타기 전에 도시락을 살까요?', 'gichareul tagi jeone dosirageul salkkayo?', 'Shall we buy packed lunches before we get on the train?'],
            ['A', '네, 역에서 같이 사요.', 'ne, yeogeseo gachi sayo.', 'Yes, let\'s buy them together at the station.'],
            ['B', '그럼 기차를 타기 삼십 분 전에 역에서 만나요.', 'geureom gichareul tagi samsip bun jeone yeogeseo mannayo.', 'Then let\'s meet at the station thirty minutes before we get on the train.']
          ],
          words: [
            ['짐을 싸요', 'jimeul ssayo', 'Pack (your bags)'],
            ['확인해요', 'hwaginhaeyo', 'Check'],
            ['떠나요', 'tteonayo', 'Leave'],
            ['도시락', 'dosirak', 'Packed lunch'],
            ['역', 'yeok', 'Station']
          ]
        },
        {
          title: 'After we arrive',
          goal: 'Plan the order of a day on a trip.',
          note: 'Chain a day together with 은 후에: 도착한 후에, after arriving; 맡긴 후에, after leaving something with someone. 기대돼요 means "I am looking forward to it".',
          lines: [
            ['A', '부산에 도착한 후에 먼저 뭐 할까요?', 'busane dochakan hue meonjeo mwo halkkayo?', 'What shall we do first after we arrive in Busan?'],
            ['B', '호텔에 짐을 맡긴 후에 점심을 먹으러 가요.', 'hotere jimeul matgin hue jeomsimeul meogeureo gayo.', 'After leaving our bags at the hotel, let\'s go and eat lunch.'],
            ['A', '좋아요. 점심을 먹은 후에 바다에 갈까요?', 'joayo. jeomsimeul meogeun hue badae galkkayo?', 'Sounds good. Shall we go to the sea after eating lunch?'],
            ['B', '네. 바다를 구경한 후에 카페에서 쉬어요.', 'ne. badareul gugyeonghan hue kapeeseo swieoyo.', 'Yes. After looking at the sea, let\'s rest at a cafe.'],
            ['A', '저녁에는 제가 맛집을 찾을게요.', 'jeonyeogeneun jega matjibeul chajeulgeyo.', 'For the evening, I will find a good restaurant.'],
            ['B', '고마워요. 정말 기대돼요!', 'gomawoyo. jeongmal gidaedwaeyo!', 'Thank you. I am really looking forward to it!']
          ],
          words: [
            ['맡겨요', 'matgyeoyo', 'Leave (something) with someone'],
            ['기대돼요', 'gidaedwaeyo', 'I am looking forward to it'],
            ['계획', 'gyehoek', 'Plan'],
            ['일정', 'iljeong', 'Schedule'],
            ['여행 가방', 'yeohaeng gabang', 'Travel bag / suitcase']
          ]
        }
      ]
    },
    {
      title: 'Appointments and reservations',
      lessons: [
        {
          title: 'Shall I make a reservation?',
          goal: 'Offer to book a table and settle the details.',
          note: '제가 with 을까요 asks "shall I?": 제가 예약할까요? Shall I make a reservation? 로 after a time or a choice means "for" or "as": 일곱 시로, for seven o\'clock.',
          lines: [
            ['A', '금요일 저녁에는 그 식당에 사람이 많아요.', 'geumyoil jeonyeogeneun geu sikdange sarami manayo.', 'That restaurant is crowded on Friday evenings.'],
            ['B', '그래요? 그럼 제가 예약할까요?', 'geuraeyo? geureom jega yeyakalkkayo?', 'Really? Then shall I make a reservation?'],
            ['A', '네, 부탁해요. 일곱 시로 예약할까요?', 'ne, butakaeyo. ilgop siro yeyakalkkayo?', 'Yes, please. Shall we book it for seven o\'clock?'],
            ['B', '좋아요. 몇 명이 가요?', 'joayo. myeot myeongi gayo?', 'Sounds good. How many people are going?'],
            ['A', '네 명이 가요. 창가 자리로 부탁해요.', 'ne myeongi gayo. changga jariro butakaeyo.', 'Four people are going. A seat by the window, please.'],
            ['B', '네, 지금 전화해서 예약할게요.', 'ne, jigeum jeonhwahaeseo yeyakalgeyo.', 'Okay, I will call now and make the reservation.']
          ],
          words: [
            ['부탁해요', 'butakaeyo', 'Please do that for me'],
            ['명', 'myeong', 'Counter for people'],
            ['창가', 'changga', 'By the window'],
            ['사람이 많아요', 'sarami manayo', 'It is crowded'],
            ['식당', 'sikdang', 'Restaurant']
          ]
        },
        {
          title: 'Which day is good?',
          goal: 'Find a day that works for both of you and promise to confirm it.',
          note: '무슨 요일 means "which day of the week". To promise firmly, add 꼭 before the verb with 을게요: 꼭 연락할게요, I will definitely get in touch.',
          lines: [
            ['A', '다음 주에 같이 저녁을 먹을까요? 무슨 요일이 좋아요?', 'daeum jue gachi jeonyeogeul meogeulkkayo? museun yoiri joayo?', 'Shall we have dinner together next week? Which day is good?'],
            ['B', '월요일하고 화요일은 바빠요. 수요일은 어때요?', 'woryoilhago hwayoireun bappayo. suyoireun eottaeyo?', 'I am busy on Monday and Tuesday. How about Wednesday?'],
            ['A', '수요일에는 병원 예약이 있어요. 목요일은 괜찮아요?', 'suyoireneun byeongwon yeyagi isseoyo. mogyoireun gwaenchanayo?', 'I have a hospital appointment on Wednesday. Is Thursday okay?'],
            ['B', '네, 목요일은 괜찮아요. 달력에 적을게요.', 'ne, mogyoireun gwaenchanayo. dallyeoge jeogeulgeyo.', 'Yes, Thursday is fine. I will write it on my calendar.'],
            ['A', '저는 약속을 자주 잊어버려요. 수요일에 다시 연락해 주세요.', 'jeoneun yaksogeul jaju ijeobeoryeoyo. suyoire dasi yeollakae juseyo.', 'I often forget plans. Please contact me again on Wednesday.'],
            ['B', '네, 수요일 저녁에 꼭 연락할게요.', 'ne, suyoil jeonyeoge kkok yeollakalgeyo.', 'Okay, I will definitely contact you on Wednesday evening.']
          ],
          words: [
            ['무슨 요일', 'museun yoil', 'Which day of the week'],
            ['바빠요', 'bappayo', 'Busy'],
            ['달력', 'dallyeok', 'Calendar'],
            ['적어요', 'jeogeoyo', 'Write down'],
            ['잊어버려요', 'ijeobeoryeoyo', 'Forget']
          ]
        },
        {
          title: 'Going to the dentist',
          goal: 'Say you are going somewhere to get something done.',
          note: '받다 ends in a consonant, so it takes 으러: 진료를 받으러 가요, I am going to see the doctor. 진료를 받아요 is the usual way to say you are seen by a doctor or dentist.',
          lines: [
            ['A', '톰 씨, 어디 아파요?', 'tom ssi, eodi apayo?', 'Tom, does something hurt?'],
            ['B', '네, 어제부터 이가 아파요.', 'ne, eojebuteo iga apayo.', 'Yes, my tooth has been hurting since yesterday.'],
            ['A', '치과에 갔어요?', 'chigwae gasseoyo?', 'Did you go to the dentist?'],
            ['B', '아니요, 아직 안 갔어요. 내일 진료를 받으러 갈 거예요.', 'aniyo, ajik an gasseoyo. naeil jillyoreul badeureo gal geoyeyo.', 'No, I have not gone yet. I am going to go and get it looked at tomorrow.'],
            ['A', '제가 좋은 치과를 알아요. 전화번호를 알려 줄게요.', 'jega joeun chigwareul arayo. jeonhwabeonhoreul allyeo julgeyo.', 'I know a good dentist. I will give you the phone number.'],
            ['B', '고마워요. 오늘 전화해서 예약할게요.', 'gomawoyo. oneul jeonhwahaeseo yeyakalgeyo.', 'Thank you. I will call today and make an appointment.']
          ],
          words: [
            ['치과', 'chigwa', 'Dentist / dental clinic'],
            ['이', 'i', 'Tooth'],
            ['병원', 'byeongwon', 'Hospital / clinic'],
            ['진료를 받아요', 'jillyoreul badayo', 'See a doctor / get treated'],
            ['아파요', 'apayo', 'It hurts / I am sick']
          ]
        },
        {
          title: 'Before the appointment',
          goal: 'Get ready for an appointment and ask for advice about timing.',
          note: 'When you ask about yourself, 을까요 means "shall I?" or "should I?": 몇 시에 출발할까요? What time shall I leave? 걱정하지 마세요 is a set phrase meaning "do not worry".',
          lines: [
            ['A', '내일 치과 예약이 몇 시예요?', 'naeil chigwa yeyagi myeot siyeyo?', 'What time is your dentist appointment tomorrow?'],
            ['B', '오후 세 시예요. 그런데 길을 잘 몰라요.', 'ohu se siyeyo. geureonde gireul jal mollayo.', 'It is at three in the afternoon. But I do not know the way well.'],
            ['A', '걱정하지 마세요. 가기 전에 제가 지도를 보낼게요.', 'geokjeonghaji maseyo. gagi jeone jega jidoreul bonaelgeyo.', 'Do not worry. I will send you a map before you go.'],
            ['B', '고마워요. 몇 시에 출발할까요?', 'gomawoyo. myeot sie chulbalhalkkayo?', 'Thank you. What time shall I leave?'],
            ['A', '두 시가 좋아요. 보통 진료를 받기 전에 십 분쯤 기다려요.', 'du siga joayo. botong jillyoreul batgi jeone sip bunjjeum gidaryeoyo.', 'Two o\'clock is good. You usually wait about ten minutes before you are seen.'],
            ['B', '알겠어요. 치과에 가기 전에 이도 닦을게요.', 'algesseoyo. chigwae gagi jeone ido dakkeulgeyo.', 'Got it. I will brush my teeth too before I go to the dentist.']
          ],
          words: [
            ['지도', 'jido', 'Map'],
            ['길', 'gil', 'Way / road'],
            ['걱정하지 마세요', 'geokjeonghaji maseyo', 'Do not worry'],
            ['이를 닦아요', 'ireul dakkayo', 'Brush your teeth'],
            ['쯤', 'jjeum', 'About / around']
          ]
        },
        {
          title: 'After the appointment',
          goal: 'Say what happened after something and when the next appointment is.',
          note: '은 후에 works for the past too. The last verb shows the time: 진료를 받은 후에 약을 받았어요, after I was seen, I got medicine. 끝나다 becomes 끝난 후에, after it finishes.',
          lines: [
            ['A', '치과는 어땠어요?', 'chigwaneun eottaesseoyo?', 'How was the dentist?'],
            ['B', '괜찮았어요. 진료를 받은 후에 약도 받았어요.', 'gwaenchanasseoyo. jillyoreul badeun hue yakdo badasseoyo.', 'It was okay. After I was seen, I got some medicine too.'],
            ['A', '다행이에요. 약은 언제 먹어요?', 'dahaengieyo. yageun eonje meogeoyo?', 'That is a relief. When do you take the medicine?'],
            ['B', '밥을 먹은 후에 먹어요. 하루에 세 번이에요.', 'babeul meogeun hue meogeoyo. harue se beonieyo.', 'I take it after eating. It is three times a day.'],
            ['A', '다음 예약은 언제예요?', 'daeum yeyageun eonjeyeyo?', 'When is your next appointment?'],
            ['B', '다음 주 화요일이에요. 일이 끝난 후에 갈 거예요.', 'daeum ju hwayoirieyo. iri kkeunnan hue gal geoyeyo.', 'It is next Tuesday. I am going to go after work finishes.']
          ],
          words: [
            ['다행이에요', 'dahaengieyo', 'That is a relief'],
            ['하루에 세 번', 'harue se beon', 'Three times a day'],
            ['아직', 'ajik', 'Not yet / still'],
            ['주사', 'jusa', 'Injection'],
            ['건강', 'geongang', 'Health']
          ]
        }
      ]
    },
    {
      title: 'Phone calls and changing plans',
      lessons: [
        {
          title: 'Can we change the time?',
          goal: 'Phone a friend and suggest a new time to meet.',
          note: 'On the phone, say who you are with 저 톰이에요, "it is Tom". 지금 통화 괜찮아요? checks that it is a good time to talk. 약속 시간을 바꿀까요? suggests changing the time.',
          lines: [
            ['A', '여보세요?', 'yeoboseyo?', 'Hello?'],
            ['B', '여보세요, 민지 씨. 저 톰이에요. 지금 통화 괜찮아요?', 'yeoboseyo, minji ssi. jeo tomieyo. jigeum tonghwa gwaenchanayo?', 'Hello, Minji. It is Tom. Is it okay to talk now?'],
            ['A', '네, 괜찮아요. 무슨 일이에요?', 'ne, gwaenchanayo. museun irieyo?', 'Yes, it is fine. What is the matter?'],
            ['B', '미안해요. 내일 일이 늦게 끝나요. 약속 시간을 바꿀까요?', 'mianhaeyo. naeil iri neutge kkeunnayo. yaksok siganeul bakkulkkayo?', 'I am sorry. Work finishes late tomorrow. Shall we change the time we are meeting?'],
            ['A', '괜찮아요. 그럼 여덟 시에 만날까요?', 'gwaenchanayo. geureom yeodeol sie mannalkkayo?', 'That is fine. Then shall we meet at eight?'],
            ['B', '네, 여덟 시가 좋아요. 고마워요.', 'ne, yeodeol siga joayo. gomawoyo.', 'Yes, eight o\'clock is good. Thank you.']
          ],
          words: [
            ['여보세요', 'yeoboseyo', 'Hello (on the phone)'],
            ['바꿔요', 'bakkwoyo', 'Change'],
            ['무슨 일이에요?', 'museun irieyo?', 'What is the matter?'],
            ['한 시간', 'han sigan', 'One hour'],
            ['갑자기', 'gapjagi', 'Suddenly']
          ]
        },
        {
          title: 'I will call you back',
          goal: 'Deal with a bad line and promise to call back.',
          note: 'A length of time + 후에 means "in" that much time: 십 분 후에, in ten minutes. 기다릴게요 means "I will wait".',
          lines: [
            ['A', '여보세요? 톰 씨, 지금 어디예요?', 'yeoboseyo? tom ssi, jigeum eodiyeyo?', 'Hello? Tom, where are you now?'],
            ['B', '미안해요. 지금 지하철 안이에요. 잘 안 들려요.', 'mianhaeyo. jigeum jihacheol anieyo. jal an deullyeoyo.', 'I am sorry. I am on the subway now. I cannot hear you well.'],
            ['A', '그래요? 그럼 제가 이따가 다시 전화할까요?', 'geuraeyo? geureom jega ittaga dasi jeonhwahalkkayo?', 'Really? Then shall I call again a little later?'],
            ['B', '아니요, 지하철에서 내린 후에 제가 바로 전화할게요.', 'aniyo, jihacheoreseo naerin hue jega baro jeonhwahalgeyo.', 'No, I will call you right after I get off the subway.'],
            ['A', '네, 기다릴게요.', 'ne, gidarilgeyo.', 'Okay, I will wait.'],
            ['B', '고마워요. 십 분 후에 전화할게요.', 'gomawoyo. sip bun hue jeonhwahalgeyo.', 'Thank you. I will call in ten minutes.']
          ],
          words: [
            ['잘 안 들려요', 'jal an deullyeoyo', 'I cannot hear you well'],
            ['끊어요', 'kkeuneoyo', 'Hang up'],
            ['바로', 'baro', 'Right away'],
            ['전화를 받아요', 'jeonhwareul badayo', 'Answer the phone'],
            ['배터리', 'baeteori', 'Battery']
          ]
        },
        {
          title: 'Come and join us',
          goal: 'Accept a last-minute invitation by phone.',
          note: '으러 also goes with 와요, come: 놀러 와요, come and hang out. 놀다 ends in ㄹ, so it takes 러, not 으러. When you are heading to where the other person is, Korean says 갈게요, "I will go", where English says "I will come".',
          lines: [
            ['A', '톰 씨, 지금 뭐 해요?', 'tom ssi, jigeum mwo haeyo?', 'Tom, what are you doing now?'],
            ['B', '집에서 쉬고 있어요. 왜요?', 'jibeseo swigo isseoyo. waeyo?', 'I am resting at home. Why?'],
            ['A', '친구들하고 홍대에 있어요. 톰 씨도 놀러 와요!', 'chingudeulhago hongdaee isseoyo. tom ssido nolleo wayo!', 'I am in Hongdae with friends. Come and hang out too, Tom!'],
            ['B', '좋아요! 지금 바로 갈게요.', 'joayo! jigeum baro galgeyo.', 'Great! I will come right now.'],
            ['A', '저녁은 먹었어요? 우리는 치킨을 먹으러 갈 거예요.', 'jeonyeogeun meogeosseoyo? urineun chikineul meogeureo gal geoyeyo.', 'Have you had dinner? We are going to go and eat fried chicken.'],
            ['B', '아직 안 먹었어요. 삼십 분 후에 도착할게요.', 'ajik an meogeosseoyo. samsip bun hue dochakalgeyo.', 'I have not eaten yet. I will be there in thirty minutes.']
          ],
          words: [
            ['놀러 와요', 'nolleo wayo', 'Come and hang out'],
            ['왜요?', 'waeyo?', 'Why?'],
            ['치킨', 'chikin', 'Fried chicken'],
            ['금방', 'geumbang', 'Soon / in a moment'],
            ['데리러 가요', 'derireo gayo', 'Go to pick (someone) up']
          ]
        },
        {
          title: 'Running late',
          goal: 'Apologise for being late and say when you will call.',
          note: '기 전에 can have its own subject marked with 이 or 가: 톰 씨가 오기 전에, before Tom comes. 천천히 와요 tells someone to take their time.',
          lines: [
            ['A', '톰 씨, 어디예요? 저는 벌써 도착했어요.', 'tom ssi, eodiyeyo? jeoneun beolsseo dochakaesseoyo.', 'Tom, where are you? I have already arrived.'],
            ['B', '정말 미안해요. 길이 막혀서 조금 늦을 거예요.', 'jeongmal mianhaeyo. giri makyeoseo jogeum neujeul geoyeyo.', 'I am really sorry. The traffic is bad, so I will be a little late.'],
            ['A', '괜찮아요. 천천히 와요. 카페에서 기다릴게요.', 'gwaenchanayo. cheoncheonhi wayo. kapeeseo gidarilgeyo.', 'It is okay. Take your time. I will wait in the cafe.'],
            ['B', '고마워요. 버스에서 내리기 전에 다시 전화할게요.', 'gomawoyo. beoseueseo naerigi jeone dasi jeonhwahalgeyo.', 'Thank you. I will call again before I get off the bus.'],
            ['A', '네. 톰 씨가 오기 전에 제가 커피를 주문할까요?', 'ne. tom ssiga ogi jeone jega keopireul jumunhalkkayo?', 'Okay. Shall I order the coffee before you come?'],
            ['B', '네, 아이스 아메리카노로 부탁해요.', 'ne, aiseu amerikanoro butakaeyo.', 'Yes, an iced Americano, please.']
          ],
          words: [
            ['길이 막혀요', 'giri makyeoyo', 'The traffic is jammed'],
            ['늦어요', 'neujeoyo', 'Be late'],
            ['천천히', 'cheoncheonhi', 'Slowly'],
            ['주문해요', 'jumunhaeyo', 'Order'],
            ['아이스 아메리카노', 'aiseu amerikano', 'Iced Americano']
          ]
        },
        {
          title: 'Another day, then',
          goal: 'Respond kindly when plans are cancelled and move them to another day.',
          note: '낫다, to get better, drops its ㅅ before a vowel: 나은 후에, after getting better. 다음 주로 미룰까요? means "shall we put it off until next week?". 빨리 나으세요 is the set phrase for "get well soon".',
          lines: [
            ['A', '톰 씨, 정말 미안해요. 몸이 안 좋아서 오늘 못 나가요.', 'tom ssi, jeongmal mianhaeyo. momi an joaseo oneul mot nagayo.', 'Tom, I am really sorry. I do not feel well, so I cannot come out today.'],
            ['B', '괜찮아요. 많이 아파요?', 'gwaenchanayo. mani apayo?', 'That is okay. Are you very sick?'],
            ['A', '조금요. 약을 먹은 후에 일찍 잘 거예요.', 'jogeumyo. yageul meogeun hue iljjik jal geoyeyo.', 'A little. I am going to go to sleep early after taking some medicine.'],
            ['B', '네, 푹 쉬어요. 약속은 다음 주로 미룰까요?', 'ne, puk swieoyo. yaksogeun daeum juro mirulkkayo?', 'Okay, get a good rest. Shall we put our plans off until next week?'],
            ['A', '네, 고마워요. 다 나은 후에 제가 연락할게요.', 'ne, gomawoyo. da naeun hue jega yeollakalgeyo.', 'Yes, thank you. I will contact you after I am completely better.'],
            ['B', '네, 연락 기다릴게요. 빨리 나으세요!', 'ne, yeollak gidarilgeyo. ppalli naeuseyo!', 'Okay, I will wait to hear from you. Get well soon!']
          ],
          words: [
            ['취소해요', 'chwisohaeyo', 'Cancel'],
            ['미뤄요', 'mirwoyo', 'Put off / postpone'],
            ['몸이 안 좋아요', 'momi an joayo', 'I do not feel well'],
            ['푹', 'puk', 'Deeply / well (resting or sleeping)'],
            ['빨리 나으세요', 'ppalli naeuseyo', 'Get well soon']
          ]
        }
      ]
    },
    {
      title: 'From polite to casual',
      lessons: [
        {
          title: 'Shall we speak casually?',
          goal: 'Agree with a friend to switch from polite speech to casual speech.',
          note: '말 놓을까요? offers to drop polite speech, which close friends of the same age do only after both agree. To speak casually, take 요 off the ending: 괜찮아요 becomes 괜찮아. 응 is the casual yes.',
          lines: [
            ['A', '톰 씨, 우리 동갑이에요. 말 놓을까요?', 'tom ssi, uri donggabieyo. mal noeulkkayo?', 'Tom, we are the same age. Shall we speak casually?'],
            ['B', '네, 좋아요. 편하게 말해요.', 'ne, joayo. pyeonhage malhaeyo.', 'Yes, sure. Let us speak comfortably.'],
            ['A', '그럼 지금부터 말 놓을게. 괜찮아?', 'geureom jigeumbuteo mal noeulge. gwaenchana?', 'Then I will speak casually from now on. Is that okay?'],
            ['B', '응, 괜찮아. 나도 말 놓을게.', 'eung, gwaenchana. nado mal noeulge.', 'Yeah, it is fine. I will speak casually too.'],
            ['A', '좋아! 톰, 오늘 뭐 해?', 'joa! tom, oneul mwo hae?', 'Great! Tom, what are you doing today?'],
            ['B', '오늘은 집에서 쉬어.', 'oneureun jibeseo swieo.', 'Today I am resting at home.']
          ],
          words: [
            ['반말', 'banmal', 'Casual speech'],
            ['존댓말', 'jondaenmal', 'Polite speech'],
            ['동갑', 'donggap', 'The same age'],
            ['말을 놓아요', 'mareul noayo', 'Drop polite speech'],
            ['친한 친구', 'chinhan chingu', 'Close friend']
          ]
        },
        {
          title: 'I and you',
          goal: 'Talk about yourself and your friend with the casual words for I and you.',
          note: 'In casual speech 저 becomes 나 and a friend is 너, with 내 for my. Before 가, 나 also changes to 내: 내가, just as 저 becomes 제가. 이에요 and 예요 become 이야 after a consonant and 야 after a vowel: 십오 분이야, 친구야. Never call an older person or a stranger 너.',
          lines: [
            ['A', '톰, 너는 어디에 살아?', 'tom, neoneun eodie sara?', 'Tom, where do you live?'],
            ['B', '나는 홍대 근처에 살아. 너는?', 'naneun hongdae geuncheoe sara. neoneun?', 'I live near Hongdae. How about you?'],
            ['A', '나는 신촌에 살아. 진짜 가깝네!', 'naneun sinchone sara. jinjja gakkamne!', 'I live in Sinchon. That is really close!'],
            ['B', '맞아. 걸어서 십오 분이야.', 'maja. georeoseo sibo buniya.', 'Right. It is fifteen minutes on foot.'],
            ['A', '혼자 살아?', 'honja sara?', 'Do you live alone?'],
            ['B', '아니, 룸메이트하고 살아. 내 친구야.', 'ani, rummeiteuhago sara. nae chinguya.', 'No, I live with a roommate. He is my friend.']
          ],
          words: [
            ['나', 'na', 'I (casual)'],
            ['너', 'neo', 'You (casual)'],
            ['내', 'nae', 'My (casual)'],
            ['근처', 'geuncheo', 'Nearby / the area around'],
            ['혼자', 'honja', 'Alone']
          ]
        },
        {
          title: 'Yes and no with friends',
          goal: 'Answer a friend\'s questions with the casual yes and no.',
          note: '응 is the casual yes and 아니 is the casual no. Keep 네 and 아니요 for anyone you speak politely to. A casual question is just the statement said with a rising tone: 배고파?',
          lines: [
            ['A', '톰, 밥 먹었어?', 'tom, bap meogeosseo?', 'Tom, have you eaten?'],
            ['B', '아니, 아직 안 먹었어.', 'ani, ajik an meogeosseo.', 'No, I have not eaten yet.'],
            ['A', '배고파?', 'baegopa?', 'Are you hungry?'],
            ['B', '응, 진짜 배고파. 너도 배고파?', 'eung, jinjja baegopa. neodo baegopa?', 'Yeah, I am really hungry. Are you hungry too?'],
            ['A', '응, 나도. 같이 라면 먹을까?', 'eung, nado. gachi ramyeon meogeulkka?', 'Yeah, me too. Shall we have instant noodles together?'],
            ['B', '응, 좋아. 나 라면 진짜 좋아해.', 'eung, joa. na ramyeon jinjja joahae.', 'Yeah, sounds good. I really like instant noodles.']
          ],
          words: [
            ['응', 'eung', 'Yes (casual)'],
            ['아니', 'ani', 'No (casual)'],
            ['배고파요', 'baegopayo', 'I am hungry'],
            ['목말라요', 'mongmallayo', 'I am thirsty'],
            ['진짜', 'jinjja', 'Really (casual)']
          ]
        },
        {
          title: 'Let\'s go',
          goal: 'Suggest doing something together with a friend.',
          note: 'Verb stem + 자 means let\'s in casual speech: 가다 becomes 가자 and 먹다 becomes 먹자. It is only for friends. With anyone else keep saying 가요 or 갈까요?',
          lines: [
            ['A', '배고파. 우리 뭐 먹을까?', 'baegopa. uri mwo meogeulkka?', 'I am hungry. What shall we eat?'],
            ['B', '떡볶이 먹자. 내가 맛집을 알아.', 'tteokbokki meokja. naega matjibeul ara.', 'Let us eat tteokbokki. I know a good place.'],
            ['A', '좋아, 거기로 가자. 여기에서 멀어?', 'joa, geogiro gaja. yeogieseo meoreo?', 'Okay, let us go there. Is it far from here?'],
            ['B', '아니, 가까워. 걸어서 가자.', 'ani, gakkawo. georeoseo gaja.', 'No, it is close. Let us walk.'],
            ['A', '그래. 밥 먹은 후에 커피도 마시자.', 'geurae. bap meogeun hue keopido masija.', 'Okay. After we eat, let us have coffee too.'],
            ['B', '좋아. 커피는 내가 살게.', 'joa. keopineun naega salge.', 'Sounds good. I will buy the coffee.']
          ],
          words: [
            ['맛집', 'matjip', 'A good place to eat'],
            ['그래', 'geurae', 'Okay / sure (casual)'],
            ['가자', 'gaja', 'Let us go (casual)'],
            ['내가 살게', 'naega salge', 'I will pay (casual)'],
            ['빨리', 'ppalli', 'Quickly']
          ]
        },
        {
          title: 'It is good, right?',
          goal: 'Check that a friend agrees with you and react to what you notice.',
          note: 'Ending with 지? asks a friend to agree, like right? or isn\'t it?: 맛있지? 네요 without 요 is 네, for something you have just noticed: 맛있네!',
          lines: [
            ['A', '이 집 떡볶이 맛있지?', 'i jip tteokbokki masitji?', 'The tteokbokki here is good, right?'],
            ['B', '응, 진짜 맛있네! 그런데 좀 매워.', 'eung, jinjja masinne! geureonde jom maewo.', 'Yeah, it is really good! But it is a bit spicy.'],
            ['A', '많이 맵지? 물 마셔.', 'mani maepji? mul masyeo.', 'It is very spicy, right? Drink some water.'],
            ['B', '고마워. 너는 안 매워?', 'gomawo. neoneun an maewo?', 'Thanks. Is it not spicy for you?'],
            ['A', '나는 괜찮아. 자주 먹어서 안 매워.', 'naneun gwaenchana. jaju meogeoseo an maewo.', 'I am fine. I eat it often, so it is not spicy for me.'],
            ['B', '와, 너 대단하네!', 'wa, neo daedanhane!', 'Wow, you are amazing!']
          ],
          words: [
            ['맞아요', 'majayo', 'That is right'],
            ['대단해요', 'daedanhaeyo', 'Amazing / impressive'],
            ['달아요', 'darayo', 'It is sweet'],
            ['짜요', 'jjayo', 'It is salty'],
            ['싱거워요', 'singgeowoyo', 'It is bland']
          ]
        }
      ]
    },
    {
      title: 'Plans with friends',
      lessons: [
        {
          title: 'What are you up to?',
          goal: 'Call a friend by name and ask what they are doing.',
          note: 'Call a friend by adding 아 after a consonant or 야 after a vowel: 톰아, 민지야. 뭐 해? is the everyday way to ask what a friend is doing.',
          lines: [
            ['A', '톰아, 지금 뭐 해?', 'toma, jigeum mwo hae?', 'Tom, what are you doing now?'],
            ['B', '집에서 그냥 쉬고 있어. 왜?', 'jibeseo geunyang swigo isseo. wae?', 'I am just resting at home. Why?'],
            ['A', '심심해서 전화했어. 바빠?', 'simsimhaeseo jeonhwahaesseo. bappa?', 'I called because I am bored. Are you busy?'],
            ['B', '아니, 안 바빠. 나도 심심해.', 'ani, an bappa. nado simsimhae.', 'No, I am not busy. I am bored too.'],
            ['A', '그럼 우리 집 앞 카페에서 만나자.', 'geureom uri jip ap kapeeseo mannaja.', 'Then let us meet at the cafe in front of my place.'],
            ['B', '응, 좋아. 삼십 분 후에 갈게.', 'eung, joa. samsip bun hue galge.', 'Yeah, sounds good. I will be there in thirty minutes.']
          ],
          words: [
            ['심심해요', 'simsimhaeyo', 'I am bored'],
            ['그냥', 'geunyang', 'Just / for no special reason'],
            ['한가해요', 'hangahaeyo', 'I am free / not busy'],
            ['이따가', 'ittaga', 'A little later'],
            ['전화해요', 'jeonhwahaeyo', 'Call / phone']
          ]
        },
        {
          title: 'How was your weekend?',
          goal: 'Tell a friend what you did and ask what they did.',
          note: 'The past drops 요 the same way: 했어요 becomes 했어 and 갔어요 becomes 갔어. 잘 보냈어? asks whether a friend had a good time.',
          lines: [
            ['A', '주말 잘 보냈어? 뭐 했어?', 'jumal jal bonaesseo? mwo haesseo?', 'Did you have a good weekend? What did you do?'],
            ['B', '토요일에 친구들하고 한강에 갔어.', 'toyoire chingudeulhago hangange gasseo.', 'On Saturday I went to the Han River with friends.'],
            ['A', '와, 재미있었지? 거기에서 뭐 했어?', 'wa, jaemiisseotji? geogieseo mwo haesseo?', 'Wow, it was fun, right? What did you do there?'],
            ['B', '자전거를 타고 치킨도 먹었어. 너는?', 'jajeongeoreul tago chikindo meogeosseo. neoneun?', 'We rode bikes and ate fried chicken too. And you?'],
            ['A', '나는 집에서 드라마만 봤어.', 'naneun jibeseo deuramaman bwasseo.', 'I just watched dramas at home.'],
            ['B', '그것도 좋네. 나도 이번 주말에는 집에서 쉬고 싶어.', 'geugeotdo jonne. nado ibeon jumareneun jibeseo swigo sipeo.', 'That is nice too. I want to rest at home this weekend too.']
          ],
          words: [
            ['자전거', 'jajeongeo', 'Bicycle'],
            ['치킨', 'chikin', 'Fried chicken'],
            ['보내요', 'bonaeyo', 'Spend (time)'],
            ['하루 종일', 'haru jongil', 'All day'],
            ['이번 주말', 'ibeon jumal', 'This weekend']
          ]
        },
        {
          title: 'Holiday plans',
          goal: 'Talk with a friend about what you are going to do.',
          note: '거예요 becomes 거야 in casual speech: 갈 거예요 becomes 갈 거야. Other endings just drop 요: 할게요 becomes 할게 and 갈래요? becomes 갈래?',
          lines: [
            ['A', '이번 휴가 때 뭐 할 거야?', 'ibeon hyuga ttae mwo hal geoya?', 'What are you going to do this holiday?'],
            ['B', '부산에 갈 거야. 바다를 보고 싶어.', 'busane gal geoya. badareul bogo sipeo.', 'I am going to Busan. I want to see the sea.'],
            ['A', '와, 부럽네! 누구하고 갈 거야?', 'wa, bureomne! nuguhago gal geoya?', 'Wow, I am jealous! Who are you going with?'],
            ['B', '혼자 갈 거야. 너도 같이 갈래?', 'honja gal geoya. neodo gachi gallae?', 'I am going alone. Do you want to come too?'],
            ['A', '정말? 그럼 나도 갈래!', 'jeongmal? geureom nado gallae!', 'Really? Then I will come too!'],
            ['B', '좋아. 기차표는 내가 예매할게.', 'joa. gichapyoneun naega yemaehalge.', 'Great. I will book the train tickets.']
          ],
          words: [
            ['휴가', 'hyuga', 'Holiday / time off'],
            ['부러워요', 'bureowoyo', 'I am jealous'],
            ['기차표', 'gichapyo', 'Train ticket'],
            ['예매해요', 'yemaehaeyo', 'Book (tickets)'],
            ['계획', 'gyehoek', 'Plan']
          ]
        },
        {
          title: 'Let\'s not',
          goal: 'Suggest not doing something and offer another idea.',
          note: 'To say let\'s not, use verb stem + 지 말자: 가지 말자, let\'s not go. Follow it with another 자 to suggest something else.',
          lines: [
            ['A', '비가 많이 오네. 우리 오늘 등산 가지 말자.', 'biga mani one. uri oneul deungsan gaji malja.', 'It is raining a lot. Let us not go hiking today.'],
            ['B', '그래, 다음 주에 가자. 그럼 오늘은 뭐 할까?', 'geurae, daeum jue gaja. geureom oneureun mwo halkka?', 'Okay, let us go next week. Then what shall we do today?'],
            ['A', '집에서 영화 보자. 어때?', 'jibeseo yeonghwa boja. eottae?', 'Let us watch a movie at home. How about it?'],
            ['B', '좋아. 피자도 시키자.', 'joa. pijado sikija.', 'Sounds good. Let us order pizza too.'],
            ['A', '응, 그러자. 공포 영화는 보지 말자.', 'eung, geureoja. gongpo yeonghwaneun boji malja.', 'Yeah, let us do that. Let us not watch a horror movie.'],
            ['B', '왜? 무서워? 그럼 코미디 보자.', 'wae? museowo? geureom komidi boja.', 'Why? Are you scared? Then let us watch a comedy.']
          ],
          words: [
            ['등산', 'deungsan', 'Hiking'],
            ['시켜요', 'sikyeoyo', 'Order (food)'],
            ['공포 영화', 'gongpo yeonghwa', 'Horror movie'],
            ['무서워요', 'museowoyo', 'It is scary / I am scared'],
            ['그러자', 'geureoja', 'Let us do that (casual)']
          ]
        },
        {
          title: 'You are coming, right?',
          goal: 'Check plans with a friend and say of course.',
          note: '지 at the end of a statement means you are sure the listener agrees: 당연하지, of course. 네 marks something you have just noticed: 벌써 다섯 시네.',
          lines: [
            ['A', '내일 내 생일 파티에 올 거지?', 'naeil nae saengil patie ol geoji?', 'You are coming to my birthday party tomorrow, right?'],
            ['B', '당연하지! 몇 시에 시작해?', 'dangyeonhaji! myeot sie sijakae?', 'Of course! What time does it start?'],
            ['A', '일곱 시에 시작해. 장소는 알지?', 'ilgop sie sijakae. jangsoneun alji?', 'It starts at seven. You know the place, right?'],
            ['B', '응, 알아. 강남역 근처 식당이지?', 'eung, ara. gangnamnyeok geuncheo sikdangiji?', 'Yeah, I know. It is the restaurant near Gangnam Station, right?'],
            ['A', '맞아. 어, 벌써 다섯 시네! 나 먼저 갈게.', 'maja. eo, beolsseo daseot sine! na meonjeo galge.', 'Right. Oh, it is already five! I am heading off first.'],
            ['B', '그래, 내일 봐!', 'geurae, naeil bwa!', 'Okay, see you tomorrow!']
          ],
          words: [
            ['당연하지', 'dangyeonhaji', 'Of course (casual)'],
            ['장소', 'jangso', 'Place'],
            ['먼저', 'meonjeo', 'First / ahead'],
            ['식당', 'sikdang', 'Restaurant'],
            ['내일 봐', 'naeil bwa', 'See you tomorrow (casual)']
          ]
        }
      ]
    },
    {
      title: 'Friends helping friends',
      lessons: [
        {
          title: 'Do me a favour',
          goal: 'Ask a friend to do something for you.',
          note: '주세요 becomes 줘 with friends: 도와줘, help me, and 빌려줘, lend me. Adding 좀 makes the request softer.',
          lines: [
            ['A', '톰아, 나 좀 도와줘.', 'toma, na jom dowajwo.', 'Tom, help me out.'],
            ['B', '응, 무슨 일이야?', 'eung, museun iriya?', 'Yeah, what is it?'],
            ['A', '이 영어 문장이 어려워. 좀 가르쳐 줘.', 'i yeongeo munjangi eoryeowo. jom gareuchyeo jwo.', 'This English sentence is hard. Teach me, please.'],
            ['B', '알았어. 어느 문장이야? 보여 줘.', 'arasseo. eoneu munjangiya? boyeo jwo.', 'Okay. Which sentence is it? Show me.'],
            ['A', '여기야. 그리고 펜도 좀 빌려줘.', 'yeogiya. geurigo pendo jom billyeojwo.', 'Here. And lend me a pen too.'],
            ['B', '응, 여기 있어. 같이 천천히 하자.', 'eung, yeogi isseo. gachi cheoncheonhi haja.', 'Sure, here you go. Let us do it slowly together.']
          ],
          words: [
            ['도와줘', 'dowajwo', 'Help me (casual)'],
            ['빌려줘', 'billyeojwo', 'Lend me (casual)'],
            ['문장', 'munjang', 'Sentence'],
            ['부탁', 'butak', 'A favour / request'],
            ['가르쳐요', 'gareuchyeoyo', 'Teach']
          ]
        },
        {
          title: 'Do not worry',
          goal: 'Cheer up a nervous friend and tell them not to worry.',
          note: '지 마세요 becomes 지 마 with friends: 걱정하지 마, do not worry. It can sound strong, so say it gently. 아니야 is the casual 아니에요.',
          lines: [
            ['A', '톰, 얼굴이 안 좋네. 무슨 일 있어?', 'tom, eolguri an jonne. museun il isseo?', 'Tom, you do not look well. Is something wrong?'],
            ['B', '내일 한국어로 발표해. 너무 떨려.', 'naeil hangugeoro balpyohae. neomu tteollyeo.', 'I am giving a presentation in Korean tomorrow. I am so nervous.'],
            ['A', '걱정하지 마. 너 한국어 잘해.', 'geokjeonghaji ma. neo hangugeo jalhae.', 'Do not worry. You speak Korean well.'],
            ['B', '아니야, 아직 많이 틀려.', 'aniya, ajik mani teullyeo.', 'No, I still make a lot of mistakes.'],
            ['A', '괜찮아. 포기하지 마. 내가 도와줄게.', 'gwaenchana. pogihaji ma. naega dowajulge.', 'It is okay. Do not give up. I will help you.'],
            ['B', '고마워. 그럼 오늘 같이 연습하자.', 'gomawo. geureom oneul gachi yeonseupaja.', 'Thanks. Then let us practise together today.']
          ],
          words: [
            ['걱정해요', 'geokjeonghaeyo', 'Worry'],
            ['떨려요', 'tteollyeoyo', 'I am nervous'],
            ['발표', 'balpyo', 'Presentation'],
            ['포기해요', 'pogihaeyo', 'Give up'],
            ['연습해요', 'yeonseupaeyo', 'Practise']
          ]
        },
        {
          title: 'Thanks and sorry',
          goal: 'Thank a friend and apologise in casual speech.',
          note: 'With friends 감사합니다 becomes 고마워 and 죄송합니다 becomes 미안해, or just 미안. Answer with 괜찮아 or 아니야.',
          lines: [
            ['A', '톰아, 어제 도와줘서 정말 고마워.', 'toma, eoje dowajwoseo jeongmal gomawo.', 'Tom, thank you so much for helping yesterday.'],
            ['B', '아니야. 이사는 잘 끝났어?', 'aniya. isaneun jal kkeunnasseo?', 'No problem. Did the move go well?'],
            ['A', '응, 덕분에 빨리 끝났어.', 'eung, deokbune ppalli kkeunnasseo.', 'Yeah, thanks to you it finished quickly.'],
            ['B', '다행이네. 그런데 미안해, 내가 컵을 하나 깼어.', 'dahaengine. geureonde mianhae, naega keobeul hana kkaesseo.', 'That is a relief. But sorry, I broke one cup.'],
            ['A', '괜찮아. 안 다쳤지?', 'gwaenchana. an dachyeotji?', 'It is okay. You did not get hurt, right?'],
            ['B', '응, 안 다쳤어. 다음에 내가 밥 살게.', 'eung, an dachyeosseo. daeume naega bap salge.', 'Yeah, I did not get hurt. I will buy you a meal next time.']
          ],
          words: [
            ['고마워', 'gomawo', 'Thanks (casual)'],
            ['미안해', 'mianhae', 'Sorry (casual)'],
            ['덕분에', 'deokbune', 'Thanks to you'],
            ['이사', 'isa', 'Moving house'],
            ['다쳐요', 'dachyeoyo', 'Get hurt']
          ]
        },
        {
          title: 'Oh, look at that!',
          goal: 'React to a friend\'s photos as you look at them.',
          note: 'Ending with 네 shows you have just noticed something or are mildly surprised: 예쁘네, oh, that is pretty. It is 네요 without 요, and it is a different word from 네 meaning yes.',
          lines: [
            ['A', '이거 봐. 지난주에 제주도에서 찍었어.', 'igeo bwa. jinanjue jejudoeseo jjigeosseo.', 'Look at this. I took it in Jeju last week.'],
            ['B', '와, 바다가 정말 예쁘네!', 'wa, badaga jeongmal yeppeune!', 'Wow, the sea is really pretty!'],
            ['A', '그렇지? 이 사진은 한라산이야.', 'geureochi? i sajineun hallasaniya.', 'Right? This photo is Hallasan.'],
            ['B', '산이 높네. 여기까지 올라갔어?', 'sani nomne. yeogikkaji ollagasseo?', 'The mountain is high. Did you climb all the way up here?'],
            ['A', '응, 다섯 시간 걸렸어. 다리가 너무 아팠어.', 'eung, daseot sigan geollyeosseo. dariga neomu apasseo.', 'Yeah, it took five hours. My legs hurt so much.'],
            ['B', '너 진짜 건강하네! 나도 가고 싶어.', 'neo jinjja geonganghane! nado gago sipeo.', 'You are really fit! I want to go too.']
          ],
          words: [
            ['제주도', 'jejudo', 'Jeju Island'],
            ['높아요', 'nopayo', 'It is high / tall'],
            ['올라가요', 'ollagayo', 'Go up / climb'],
            ['다리', 'dari', 'Leg'],
            ['건강해요', 'geonganghaeyo', 'Healthy / fit']
          ]
        },
        {
          title: 'A quick call',
          goal: 'Phone a friend to say where you are and when you will arrive.',
          note: 'On the phone with a friend, 어디야? asks where they are and 끊을게 says you are hanging up. 여보세요 stays the same in casual speech.',
          lines: [
            ['A', '여보세요? 톰, 어디야?', 'yeoboseyo? tom, eodiya?', 'Hello? Tom, where are you?'],
            ['B', '지금 버스 안이야. 거의 다 왔어.', 'jigeum beoseu aniya. geoui da wasseo.', 'I am on the bus now. I am almost there.'],
            ['A', '나는 벌써 도착했어. 영화관 앞에 있을게.', 'naneun beolsseo dochakaesseo. yeonghwagwan ape isseulge.', 'I have already arrived. I will be in front of the cinema.'],
            ['B', '미안, 길이 많이 막히네. 십 분만 기다려 줘.', 'mian, giri mani makine. sip bunman gidaryeo jwo.', 'Sorry, the traffic is really bad. Wait just ten minutes for me.'],
            ['A', '알았어, 천천히 와. 그럼 끊을게.', 'arasseo, cheoncheonhi wa. geureom kkeuneulge.', 'Okay, take your time. I will hang up then.'],
            ['B', '응, 고마워. 내려서 바로 전화할게.', 'eung, gomawo. naeryeoseo baro jeonhwahalge.', 'Yeah, thanks. I will call as soon as I get off.']
          ],
          words: [
            ['끊어요', 'kkeuneoyo', 'Hang up'],
            ['길이 막혀요', 'giri makyeoyo', 'The traffic is bad'],
            ['거의', 'geoui', 'Almost'],
            ['영화관', 'yeonghwagwan', 'Cinema'],
            ['바로', 'baro', 'Right away']
          ]
        }
      ]
    },
    {
      title: 'A day out together',
      lessons: [
        {
          title: 'Shall we go out on Saturday?',
          goal: 'Plan a day out with a friend and settle the time.',
          note: '을까요? becomes 을까? with friends, and a friend can answer with 자: 갈까? 가자. 어때? asks what a friend thinks of an idea.',
          lines: [
            ['A', '토요일에 뭐 해? 같이 놀이공원에 갈까?', 'toyoire mwo hae? gachi norigongwone galkka?', 'What are you doing on Saturday? Shall we go to the amusement park together?'],
            ['B', '놀이공원? 좋지! 몇 시에 만날까?', 'norigongwon? jochi! myeot sie mannalkka?', 'The amusement park? Sounds great! What time shall we meet?'],
            ['A', '토요일에는 사람이 많아. 일찍 가자. 아홉 시 어때?', 'toyoireneun sarami mana. iljjik gaja. ahop si eottae?', 'It is crowded on Saturdays. Let us go early. How about nine?'],
            ['B', '아홉 시는 너무 일러. 열 시에 만나자.', 'ahop sineun neomu illeo. yeol sie mannaja.', 'Nine is too early. Let us meet at ten.'],
            ['A', '알았어. 그럼 열 시에 지하철역에서 봐.', 'arasseo. geureom yeol sie jihacheollyeogeseo bwa.', 'Got it. Then see you at the subway station at ten.'],
            ['B', '응, 토요일에 봐!', 'eung, toyoire bwa!', 'Yeah, see you on Saturday!']
          ],
          words: [
            ['놀이공원', 'norigongwon', 'Amusement park'],
            ['일러요', 'illeoyo', 'It is early'],
            ['어때?', 'eottae?', 'How about it? (casual)'],
            ['입장권', 'ipjanggwon', 'Admission ticket'],
            ['사람이 많아요', 'sarami manayo', 'It is crowded']
          ]
        },
        {
          title: 'Did you wait long?',
          goal: 'Meet up with a friend and check what you already guess.',
          note: '지? is good for checking what you already guess: 많이 기다렸지? means you waited a long time, didn\'t you? In the past it is 았지 or 었지.',
          lines: [
            ['A', '톰아, 여기야!', 'toma, yeogiya!', 'Tom, over here!'],
            ['B', '미안해. 많이 기다렸지?', 'mianhae. mani gidaryeotji?', 'Sorry. You waited a long time, right?'],
            ['A', '아니야, 나도 방금 왔어. 버스 탔지?', 'aniya, nado banggeum wasseo. beoseu tatji?', 'No, I just got here too. You took the bus, right?'],
            ['B', '응, 그런데 버스를 잘못 탔어.', 'eung, geureonde beoseureul jalmot tasseo.', 'Yeah, but I got on the wrong bus.'],
            ['A', '정말? 고생했네. 그럼 빨리 들어가자.', 'jeongmal? gosaenghaenne. geureom ppalli deureogaja.', 'Really? That was rough. Then let us go in quickly.'],
            ['B', '그래, 가자. 뭐부터 탈까?', 'geurae, gaja. mwobuteo talkka?', 'Okay, let us go. What shall we ride first?']
          ],
          words: [
            ['방금', 'banggeum', 'Just now'],
            ['잘못', 'jalmot', 'Wrongly / by mistake'],
            ['고생했어', 'gosaenghaesseo', 'That was rough (casual)'],
            ['늦어요', 'neujeoyo', 'Be late'],
            ['놀이 기구', 'nori gigu', 'Ride (at an amusement park)']
          ]
        },
        {
          title: 'What do you want to eat?',
          goal: 'Decide what to eat and drink with a friend.',
          note: '을래요? drops 요 too: 뭐 먹을래? asks a friend what they want, and 먹을래 says what you will have. 아무거나 means anything is fine.',
          lines: [
            ['A', '배고프지? 점심 뭐 먹을래?', 'baegopeuji? jeomsim mwo meogeullae?', 'You are hungry, right? What do you want for lunch?'],
            ['B', '나는 아무거나 좋아. 너는 뭐 먹고 싶어?', 'naneun amugeona joa. neoneun mwo meokgo sipeo?', 'Anything is fine with me. What do you want to eat?'],
            ['A', '나는 돈가스 먹을래. 너도 돈가스 먹을래?', 'naneun dongaseu meogeullae. neodo dongaseu meogeullae?', 'I will have pork cutlet. Do you want pork cutlet too?'],
            ['B', '아니, 나는 우동 먹을래. 음료수도 마실래?', 'ani, naneun udong meogeullae. eumnyosudo masillae?', 'No, I will have udon. Do you want a drink too?'],
            ['A', '응, 콜라 마실래. 주문은 내가 할게.', 'eung, kolla masillae. jumuneun naega halge.', 'Yeah, I will have cola. I will order.'],
            ['B', '그럼 나는 자리를 잡을게.', 'geureom naneun jarireul jabeulge.', 'Then I will grab a table.']
          ],
          words: [
            ['아무거나', 'amugeona', 'Anything'],
            ['돈가스', 'dongaseu', 'Pork cutlet'],
            ['음료수', 'eumnyosu', 'Soft drink'],
            ['자리', 'jari', 'Seat / table'],
            ['주문해요', 'jumunhaeyo', 'Order']
          ]
        },
        {
          title: 'On the roller coaster',
          goal: 'Keep a casual chat going by reacting to what happens.',
          note: '네 is handy for reacting as things happen: 높네, 무섭네, 벌써 우리 차례네. Verbs with ㄹ drop it before 네, so 길다 becomes 기네.',
          lines: [
            ['A', '저 롤러코스터 진짜 높네! 탈래?', 'jeo rolleokoseuteo jinjja nomne! tallae?', 'That roller coaster is really high! Do you want to ride it?'],
            ['B', '응, 타자! 그런데 줄이 기네.', 'eung, taja! geureonde juri gine.', 'Yeah, let us ride it! But the queue is long.'],
            ['A', '삼십 분쯤 걸릴 거야. 괜찮지?', 'samsip bunjjeum geollil geoya. gwaenchanchi?', 'It will take about thirty minutes. That is okay, right?'],
            ['B', '괜찮아. 그럼 줄 서자.', 'gwaenchana. geureom jul seoja.', 'It is fine. Then let us queue up.'],
            ['A', '와, 벌써 우리 차례네! 떨려?', 'wa, beolsseo uri charyene! tteollyeo?', 'Wow, it is already our turn! Are you nervous?'],
            ['B', '응, 조금 무섭네. 그래도 타자!', 'eung, jogeum museomne. geuraedo taja!', 'Yeah, it is a little scary. Let us ride it anyway!']
          ],
          words: [
            ['롤러코스터', 'rolleokoseuteo', 'Roller coaster'],
            ['차례', 'charye', 'Turn'],
            ['줄을 서요', 'jureul seoyo', 'Queue up'],
            ['그래도', 'geuraedo', 'Even so / anyway'],
            ['신나요', 'sinnayo', 'I am excited']
          ]
        },
        {
          title: 'Bye, get home safely',
          goal: 'End a day out and say goodbye to a friend in casual speech.',
          note: 'Casual goodbyes are 잘 가 to someone leaving, 안녕 for both hi and bye, and 잘 자 for good night. Casual speech is only for close friends: with strangers, older people, staff and people at work, go back to 요.',
          lines: [
            ['A', '오늘 진짜 재미있었지?', 'oneul jinjja jaemiisseotji?', 'Today was really fun, right?'],
            ['B', '응, 최고였어. 다음에 또 오자.', 'eung, choegoyeosseo. daeume tto oja.', 'Yeah, it was the best. Let us come again next time.'],
            ['A', '그래. 집에 도착해서 연락해.', 'geurae. jibe dochakaeseo yeollakae.', 'Okay. Message me when you get home.'],
            ['B', '알았어. 너도 조심해서 가.', 'arasseo. neodo josimhaeseo ga.', 'Got it. You get home safely too.'],
            ['A', '응, 잘 가. 푹 쉬어.', 'eung, jal ga. puk swieo.', 'Yeah, bye. Rest well.'],
            ['B', '안녕! 잘 자!', 'annyeong! jal ja!', 'Bye! Good night!']
          ],
          words: [
            ['안녕', 'annyeong', 'Hi / bye (casual)'],
            ['잘 있어', 'jal isseo', 'Bye (casual, to someone staying)'],
            ['잘 자', 'jal ja', 'Good night (casual)'],
            ['최고', 'choego', 'The best'],
            ['푹 쉬어', 'puk swieo', 'Rest well (casual)']
          ]
        }
      ]
    },
    {
      title: 'Moods and feelings',
      lessons: [
        {
          title: 'What puts you in a good mood?',
          goal: 'Say what makes you feel good or down, and what you do about it.',
          note: 'Add 으면 after a consonant or 면 after a vowel to say "if" or "when": 날씨가 좋으면 (when the weather is nice), 비가 오면 (when it rains). The result comes second.',
          lines: [
            ['A', '톰 씨, 오늘 기분이 좋아요?', 'tom ssi, oneul gibuni joayo?', 'Tom, are you in a good mood today?'],
            ['B', '네, 날씨가 좋으면 기분이 좋아요.', 'ne, nalssiga joeumyeon gibuni joayo.', 'Yes, when the weather is nice, I feel good.'],
            ['A', '저는 비가 오면 조금 우울해요.', 'jeoneun biga omyeon jogeum uulhaeyo.', 'When it rains, I feel a little down.'],
            ['B', '우울하면 보통 뭐 해요?', 'uulhamyeon botong mwo haeyo?', 'What do you usually do when you feel down?'],
            ['A', '집에서 음악을 듣고 일찍 자요.', 'jibeseo eumageul deutgo iljjik jayo.', 'I listen to music at home and go to bed early.'],
            ['B', '저는 우울하면 친구한테 전화해요.', 'jeoneun uulhamyeon chinguhante jeonhwahaeyo.', 'When I feel down, I call a friend.']
          ],
          words: [
            ['기분', 'gibun', 'Mood'],
            ['우울해요', 'uulhaeyo', 'To feel down'],
            ['기뻐요', 'gippeoyo', 'To be glad'],
            ['슬퍼요', 'seulpeoyo', 'To be sad'],
            ['신나요', 'sinnayo', 'To be excited']
          ]
        },
        {
          title: 'I have to give a presentation',
          goal: 'Say what you have to do and that you are nervous about it.',
          note: 'Verb + 아야 해요 or 어야 해요 means "have to": 연습해야 해요 (I have to practise). 해야 돼요 means the same and is just as common. 안 해도 돼요 means "you do not have to".',
          lines: [
            ['A', '톰 씨, 무슨 일 있어요?', 'tom ssi, museun il isseoyo?', 'Tom, is something wrong?'],
            ['B', '내일 회사에서 발표를 해야 해요. 너무 긴장돼요.', 'naeil hoesaeseo balpyoreul haeya haeyo. neomu ginjangdwaeyo.', 'I have to give a presentation at work tomorrow. I am so nervous.'],
            ['A', '한국어로 해야 해요?', 'hangugeoro haeya haeyo?', 'Do you have to do it in Korean?'],
            ['B', '네, 그래서 오늘 밤에 연습해야 해요.', 'ne, geuraeseo oneul bame yeonseupaeya haeyo.', 'Yes, so I have to practise tonight.'],
            ['A', '걱정 안 해도 돼요. 톰 씨는 한국어를 잘해요.', 'geokjeong an haedo dwaeyo. tom ssineun hangugeoreul jalhaeyo.', 'You do not have to worry. Your Korean is good.'],
            ['B', '고마워요. 그래도 열심히 준비해야 돼요.', 'gomawoyo. geuraedo yeolsimhi junbihaeya dwaeyo.', 'Thanks. Even so, I have to prepare hard.']
          ],
          words: [
            ['발표', 'balpyo', 'Presentation'],
            ['긴장돼요', 'ginjangdwaeyo', 'To be nervous'],
            ['걱정해요', 'geokjeonghaeyo', 'To worry'],
            ['면접', 'myeonjeop', 'Job interview'],
            ['떨려요', 'tteollyeoyo', 'To be shaky with nerves']
          ]
        },
        {
          title: 'May I ask what happened?',
          goal: 'Ask permission politely and talk about being upset.',
          note: 'Verb + 아도 돼요 or 어도 돼요 asks or gives permission: 물어봐도 돼요? (may I ask?). 사과하면 어때요? means "how about apologising?".',
          lines: [
            ['A', '톰 씨, 잠깐 이야기해도 돼요?', 'tom ssi, jamkkan iyagihaedo dwaeyo?', 'Tom, may I talk to you for a moment?'],
            ['B', '네, 그럼요. 무슨 일이에요?', 'ne, geureomyo. museun irieyo?', 'Yes, of course. What is it?'],
            ['A', '어제 친구하고 싸워서 기분이 안 좋아요.', 'eoje chinguhago ssawoseo gibuni an joayo.', 'I had a fight with a friend yesterday, so I feel bad.'],
            ['B', '속상하겠어요. 이유를 물어봐도 돼요?', 'soksanghagesseoyo. iyureul mureobwado dwaeyo?', 'You must be upset. May I ask the reason?'],
            ['A', '제가 약속 시간에 한 시간 늦었어요.', 'jega yaksok sigane han sigan neujeosseoyo.', 'I was an hour late for our meeting.'],
            ['B', '그럼 오늘 전화해서 사과하면 어때요?', 'geureom oneul jeonhwahaeseo sagwahamyeon eottaeyo?', 'Then how about calling today and apologising?']
          ],
          words: [
            ['싸워요', 'ssawoyo', 'To fight, to argue'],
            ['속상해요', 'soksanghaeyo', 'To be upset'],
            ['사과해요', 'sagwahaeyo', 'To apologise'],
            ['화가 나요', 'hwaga nayo', 'To get angry'],
            ['그럼요', 'geureomyo', 'Of course']
          ]
        },
        {
          title: 'You must not keep it to yourself',
          goal: 'Tell someone what they must not do when they are stressed.',
          note: 'Verb + 으면 안 돼요 means "must not". It is 으면 (if) plus 안 돼요 (it is not okay): 늦게 자면 안 돼요, you must not go to bed late.',
          lines: [
            ['A', '톰 씨, 요즘 스트레스가 많아요?', 'tom ssi, yojeum seuteureseuga manayo?', 'Tom, are you under a lot of stress these days?'],
            ['B', '네, 일이 많아서 매일 밤 열두 시에 자요.', 'ne, iri manaseo maeil bam yeoldu sie jayo.', 'Yes, I have a lot of work, so I go to bed at twelve every night.'],
            ['A', '그렇게 늦게 자면 안 돼요.', 'geureoke neutge jamyeon an dwaeyo.', 'You must not go to bed that late.'],
            ['B', '알아요. 하지만 일을 끝내야 해요.', 'arayo. hajiman ireul kkeunnaeya haeyo.', 'I know. But I have to finish the work.'],
            ['A', '스트레스를 받을 때 혼자 참으면 안 돼요.', 'seuteureseureul badeul ttae honja chameumyeon an dwaeyo.', 'When you are stressed, you must not put up with it alone.'],
            ['B', '네, 이번 주말에는 꼭 쉴게요.', 'ne, ibeon jumareneun kkok swilgeyo.', 'Okay, I will definitely rest this weekend.']
          ],
          words: [
            ['스트레스를 받아요', 'seuteureseureul badayo', 'To get stressed'],
            ['참아요', 'chamayo', 'To put up with, to hold back'],
            ['혼자', 'honja', 'Alone'],
            ['끝내요', 'kkeunnaeyo', 'To finish (something)'],
            ['힘들어요', 'himdeureoyo', 'To be hard, to be having a hard time']
          ]
        },
        {
          title: 'How was your day?',
          goal: 'Describe your day and say how you felt.',
          note: '오늘 하루 어땠어요? asks about someone\'s whole day. 일이 끝나면 means "when work is over". 안 해도 돼요 means "you do not have to do it".',
          lines: [
            ['A', '오늘 하루 어땠어요?', 'oneul haru eottaesseoyo?', 'How was your day today?'],
            ['B', '아침에는 일이 많아서 좀 힘들었어요.', 'achimeneun iri manaseo jom himdeureosseoyo.', 'In the morning I had a lot of work, so it was a bit tough.'],
            ['A', '지금은 괜찮아요?', 'jigeumeun gwaenchanayo?', 'Are you okay now?'],
            ['B', '네, 일이 끝나면 항상 기분이 좋아요.', 'ne, iri kkeunnamyeon hangsang gibuni joayo.', 'Yes, I always feel good when work is over.'],
            ['A', '그럼 오늘은 아무것도 안 해도 돼요. 푹 쉬어요.', 'geureom oneureun amugeotdo an haedo dwaeyo. puk swieoyo.', 'Then you do not have to do anything today. Rest well.'],
            ['B', '고마워요. 오늘은 일찍 자고 내일 다시 열심히 할게요.', 'gomawoyo. oneureun iljjik jago naeil dasi yeolsimhi halgeyo.', 'Thanks. I will go to bed early today and work hard again tomorrow.']
          ],
          words: [
            ['하루', 'haru', 'A day'],
            ['항상', 'hangsang', 'Always'],
            ['푹', 'puk', 'Deeply (rest or sleep)'],
            ['아무것도', 'amugeotdo', 'Nothing, not anything'],
            ['지쳤어요', 'jichyeosseoyo', 'I am worn out']
          ]
        }
      ]
    },
    {
      title: 'Feeling unwell',
      lessons: [
        {
          title: 'You have to see a doctor',
          goal: 'Describe a cough or sore throat and say what you have to do.',
          note: '병원에 가야 해요 means "you have to go to the doctor". 병원 is used for any clinic, not only a big hospital. 아플 때는 means "when you are ill".',
          lines: [
            ['A', '톰 씨, 어디 아파요? 기침을 많이 하네요.', 'tom ssi, eodi apayo? gichimeul mani haneyo.', 'Tom, are you ill? You are coughing a lot.'],
            ['B', '네, 어제부터 기침이 나고 목이 아파요.', 'ne, eojebuteo gichimi nago mogi apayo.', 'Yes, since yesterday I have had a cough and a sore throat.'],
            ['A', '병원에 가야 해요. 약은 먹었어요?', 'byeongwone gaya haeyo. yageun meogeosseoyo?', 'You have to go to the doctor. Have you taken any medicine?'],
            ['B', '아니요, 아직 안 먹었어요. 오늘은 회사에 가야 해요.', 'aniyo, ajik an meogeosseoyo. oneureun hoesae gaya haeyo.', 'No, not yet. I have to go to work today.'],
            ['A', '안 돼요. 아플 때는 쉬어야 해요.', 'an dwaeyo. apeul ttaeneun swieoya haeyo.', 'No. When you are ill, you have to rest.'],
            ['B', '알겠어요. 점심시간에 병원에 갈게요.', 'algesseoyo. jeomsimsigane byeongwone galgeyo.', 'All right. I will go to the doctor at lunchtime.']
          ],
          words: [
            ['기침', 'gichim', 'Cough'],
            ['병원', 'byeongwon', 'Hospital, clinic'],
            ['콧물', 'konmul', 'Runny nose'],
            ['열이 나요', 'yeori nayo', 'To have a fever'],
            ['몸이 안 좋아요', 'momi an joayo', 'To feel unwell']
          ]
        },
        {
          title: 'At the clinic',
          goal: 'Tell a doctor what is wrong and understand what happens if it does not get better.',
          note: 'A doctor often starts with 어떻게 오셨어요?, literally "how did you come?", meaning "what brings you here?". 이 약을 먹으면 means "if you take this medicine".',
          lines: [
            ['A', '어떻게 오셨어요?', 'eotteoke osyeosseoyo?', 'What brings you here?'],
            ['B', '어제 저녁부터 배가 아프고 열도 나요.', 'eoje jeonyeokbuteo baega apeugo yeoldo nayo.', 'Since yesterday evening my stomach has hurt and I have a fever too.'],
            ['A', '어제 뭘 먹었어요?', 'eoje mwol meogeosseoyo?', 'What did you eat yesterday?'],
            ['B', '점심에 회를 먹었어요. 먹은 후에 계속 아팠어요.', 'jeomsime hoereul meogeosseoyo. meogeun hue gyesok apasseoyo.', 'I had raw fish for lunch. After eating it, it kept hurting.'],
            ['A', '이 약을 먹으면 괜찮을 거예요. 내일도 아프면 다시 와야 해요.', 'i yageul meogeumyeon gwaenchaneul geoyeyo. naeildo apeumyeon dasi waya haeyo.', 'If you take this medicine, you will be fine. If it still hurts tomorrow, you have to come again.'],
            ['B', '네, 알겠습니다. 감사합니다.', 'ne, algetseumnida. gamsahamnida.', 'Yes, I understand. Thank you.']
          ],
          words: [
            ['간호사', 'ganhosa', 'Nurse'],
            ['주사를 맞아요', 'jusareul majayo', 'To get an injection'],
            ['처방전', 'cheobangjeon', 'Prescription'],
            ['계속', 'gyesok', 'Continuously, still'],
            ['배탈이 났어요', 'baetari nasseoyo', 'I have an upset stomach']
          ]
        },
        {
          title: 'Am I allowed to?',
          goal: 'Ask a doctor what you may do while you are ill.',
          note: 'Ask with 아도 돼요? or 어도 돼요?: 샤워해도 돼요? (may I shower?). Adding 는 to the thing, as in 샤워는 해도 돼요, means "showering, at least, is fine".',
          lines: [
            ['A', '이 약은 밥을 먹은 후에 먹어야 해요.', 'i yageun babeul meogeun hue meogeoya haeyo.', 'You have to take this medicine after eating.'],
            ['B', '네. 선생님, 오늘 샤워해도 돼요?', 'ne. seonsaengnim, oneul syawohaedo dwaeyo?', 'Okay. Doctor, may I take a shower today?'],
            ['A', '네, 샤워는 해도 돼요.', 'ne, syawoneun haedo dwaeyo.', 'Yes, you may shower.'],
            ['B', '내일 회사에 가도 돼요?', 'naeil hoesae gado dwaeyo?', 'May I go to work tomorrow?'],
            ['A', '열이 없으면 가도 돼요. 하지만 일찍 집에 가서 쉬어야 해요.', 'yeori eopseumyeon gado dwaeyo. hajiman iljjik jibe gaseo swieoya haeyo.', 'If you have no fever, you may go. But you have to go home early and rest.'],
            ['B', '다행이에요. 그럼 오늘은 집에서 쉴게요.', 'dahaengieyo. geureom oneureun jibeseo swilgeyo.', 'That is a relief. Then I will rest at home today.']
          ],
          words: [
            ['식후', 'siku', 'After meals'],
            ['식전', 'sikjeon', 'Before meals'],
            ['알약', 'aryak', 'Pill, tablet'],
            ['하루에 두 번', 'harue du beon', 'Twice a day'],
            ['증상', 'jeungsang', 'Symptom']
          ]
        },
        {
          title: 'I must not drink',
          goal: 'Turn down food or drink because you are not allowed to have it.',
          note: 'Use 으면 안 돼요 about yourself too: 술을 마시면 안 돼요, I must not drink alcohol. 다 나았어요 means "I am all better".',
          lines: [
            ['A', '톰 씨, 오늘 저녁에 같이 치킨하고 맥주 어때요?', 'tom ssi, oneul jeonyeoge gachi chikinhago maekju eottaeyo?', 'Tom, how about chicken and beer together this evening?'],
            ['B', '미안해요. 약을 먹고 있어서 술을 마시면 안 돼요.', 'mianhaeyo. yageul meokgo isseoseo sureul masimyeon an dwaeyo.', 'Sorry. I am taking medicine, so I must not drink alcohol.'],
            ['A', '아, 맞아요. 아직 아파요?', 'a, majayo. ajik apayo?', 'Oh, that is right. Are you still ill?'],
            ['B', '거의 다 나았어요. 하지만 치킨도 아직 먹으면 안 돼요.', 'geoui da naasseoyo. hajiman chikindo ajik meogeumyeon an dwaeyo.', 'I am almost all better. But I must not eat fried chicken yet either.'],
            ['A', '그럼 죽을 먹으러 갈까요?', 'geureom jugeul meogeureo galkkayo?', 'Then shall we go and eat rice porridge?'],
            ['B', '좋아요. 죽은 먹어도 돼요.', 'joayo. jugeun meogeodo dwaeyo.', 'Sounds good. I am allowed to eat porridge.']
          ],
          words: [
            ['술', 'sul', 'Alcohol'],
            ['죽', 'juk', 'Rice porridge'],
            ['담배를 피워요', 'dambaereul piwoyo', 'To smoke'],
            ['거의', 'geoui', 'Almost'],
            ['나았어요', 'naasseoyo', 'I got better']
          ]
        },
        {
          title: 'I was ill all day',
          goal: 'Describe a day when you were ill and say how you feel now.',
          note: '아무것도 못 했어요 means "I could not do anything". 힘들면 집에 가도 돼요 puts two patterns together: "if it is hard, you may go home".',
          lines: [
            ['A', '톰 씨, 어제 왜 수업에 안 왔어요?', 'tom ssi, eoje wae sueobe an wasseoyo?', 'Tom, why did you not come to class yesterday?'],
            ['B', '몸이 안 좋아서 하루 종일 집에 있었어요.', 'momi an joaseo haru jongil jibe isseosseoyo.', 'I felt unwell, so I stayed at home all day.'],
            ['A', '저런, 많이 아팠어요?', 'jeoreon, mani apasseoyo?', 'Oh no, were you very ill?'],
            ['B', '네, 열이 나고 머리가 아파서 아무것도 못 했어요.', 'ne, yeori nago meoriga apaseo amugeotdo mot haesseoyo.', 'Yes, I had a fever and a headache, so I could not do anything.'],
            ['A', '오늘도 힘들면 집에 가도 돼요.', 'oneuldo himdeulmyeon jibe gado dwaeyo.', 'If it is hard today too, you may go home.'],
            ['B', '괜찮아요. 약을 먹고 푹 자서 지금은 기분이 좋아요.', 'gwaenchanayo. yageul meokgo puk jaseo jigeumeun gibuni joayo.', 'I am fine. I took medicine and slept well, so I feel good now.']
          ],
          words: [
            ['하루 종일', 'haru jongil', 'All day'],
            ['저런', 'jeoreon', 'Oh no, oh dear'],
            ['빨리 나으세요', 'ppalli naeuseyo', 'Get well soon'],
            ['기운이 없어요', 'giuni eopseoyo', 'To have no energy'],
            ['어지러워요', 'eojireowoyo', 'To feel dizzy']
          ]
        }
      ]
    },
    {
      title: 'Everyday problems',
      lessons: [
        {
          title: 'I lost my wallet',
          goal: 'Say you have lost something and what has to be done.',
          note: '잃어버렸어요 means "I lost it". Use 아야 해요 or 어야 해요 for the next steps: 전화해야 해요, you have to call.',
          lines: [
            ['A', '톰 씨, 뭐 찾고 있어요?', 'tom ssi, mwo chatgo isseoyo?', 'Tom, what are you looking for?'],
            ['B', '지갑을 잃어버렸어요. 가방에 없어요.', 'jigabeul ireobeoryeosseoyo. gabange eopseoyo.', 'I have lost my wallet. It is not in my bag.'],
            ['A', '정말요? 어디에서 잃어버렸어요?', 'jeongmaryo? eodieseo ireobeoryeosseoyo?', 'Really? Where did you lose it?'],
            ['B', '잘 모르겠어요. 아침에 지하철을 탈 때는 있었어요.', 'jal moreugesseoyo. achime jihacheoreul tal ttaeneun isseosseoyo.', 'I am not sure. I had it when I got on the subway this morning.'],
            ['A', '그럼 지하철역에 전화해야 해요. 카드 회사에도 전화해야 해요.', 'geureom jihacheollyeoge jeonhwahaeya haeyo. kadeu hoesaedo jeonhwahaeya haeyo.', 'Then you have to call the subway station. You have to call the card company too.'],
            ['B', '맞아요. 지금 바로 전화할게요.', 'majayo. jigeum baro jeonhwahalgeyo.', 'You are right. I will call right now.']
          ],
          words: [
            ['지갑', 'jigap', 'Wallet'],
            ['잃어버렸어요', 'ireobeoryeosseoyo', 'I lost (it)'],
            ['찾았어요', 'chajasseoyo', 'I found (it)'],
            ['분실물 센터', 'bunsilmul senteo', 'Lost and found office'],
            ['바로', 'baro', 'Right away']
          ]
        },
        {
          title: 'My phone is broken',
          goal: 'Explain that something is broken and talk about what happens if.',
          note: '고장 났어요 means "it is broken". 비싸면 어떡해요? means "what if it is expensive?"; 어떡해요 is "what do I do?".',
          lines: [
            ['A', '톰 씨, 왜 전화를 안 받았어요?', 'tom ssi, wae jeonhwareul an badasseoyo?', 'Tom, why did you not answer your phone?'],
            ['B', '미안해요. 휴대폰이 고장 났어요.', 'mianhaeyo. hyudaeponi gojang nasseoyo.', 'Sorry. My mobile phone is broken.'],
            ['A', '저런. 서비스 센터에 가면 금방 고쳐 줘요.', 'jeoreon. seobiseu senteoe gamyeon geumbang gochyeo jwoyo.', 'Oh no. If you go to the service centre, they fix it quickly.'],
            ['B', '비싸면 어떡해요?', 'bissamyeon eotteokaeyo?', 'What if it is expensive?'],
            ['A', '많이 비싸면 새 휴대폰을 사야 해요.', 'mani bissamyeon sae hyudaeponeul saya haeyo.', 'If it is very expensive, you have to buy a new phone.'],
            ['B', '알겠어요. 수업이 끝나면 바로 갈게요.', 'algesseoyo. sueobi kkeunnamyeon baro galgeyo.', 'Okay. I will go right after class finishes.']
          ],
          words: [
            ['고장 났어요', 'gojang nasseoyo', 'It is broken'],
            ['고쳐요', 'gochyeoyo', 'To fix'],
            ['휴대폰', 'hyudaepon', 'Mobile phone'],
            ['배터리', 'baeteori', 'Battery'],
            ['충전해요', 'chungjeonhaeyo', 'To charge']
          ]
        },
        {
          title: 'May I borrow this?',
          goal: 'Ask to borrow or use something and promise to give it back.',
          note: '빌려도 돼요? means "may I borrow it?" and 써도 돼요? means "may I use it?". 돌려줘야 해요 means "you have to give it back".',
          lines: [
            ['A', '톰 씨, 왜 그래요?', 'tom ssi, wae geuraeyo?', 'Tom, what is the matter?'],
            ['B', '휴대폰 배터리가 없어요. 충전기를 빌려도 돼요?', 'hyudaepon baeteoriga eopseoyo. chungjeongireul billyeodo dwaeyo?', 'My phone battery is dead. May I borrow your charger?'],
            ['A', '네, 여기 있어요. 써도 돼요.', 'ne, yeogi isseoyo. sseodo dwaeyo.', 'Yes, here it is. You may use it.'],
            ['B', '고마워요. 이 노트북도 잠깐 써도 돼요?', 'gomawoyo. i noteubukdo jamkkan sseodo dwaeyo?', 'Thanks. May I use this laptop for a moment too?'],
            ['A', '그럼요. 하지만 세 시 전에 돌려줘야 해요.', 'geureomyo. hajiman se si jeone dollyeojwoya haeyo.', 'Of course. But you have to give it back before three o\'clock.'],
            ['B', '네, 십 분만 쓰고 바로 돌려줄게요.', 'ne, sip bunman sseugo baro dollyeojulgeyo.', 'Okay, I will use it for just ten minutes and give it straight back.']
          ],
          words: [
            ['충전기', 'chungjeongi', 'Charger'],
            ['빌려요', 'billyeoyo', 'To borrow'],
            ['돌려줘요', 'dollyeojwoyo', 'To give back'],
            ['빌려줘요', 'billyeojwoyo', 'To lend'],
            ['노트북', 'noteubuk', 'Laptop']
          ]
        },
        {
          title: 'You must not throw that away here',
          goal: 'Understand a rule you broke and ask what you should do instead.',
          note: '버리면 안 돼요 means "you must not throw it away". Ask what is right with 어디에 버려야 해요? (where do I have to throw it away?).',
          lines: [
            ['A', '톰 씨, 쓰레기를 여기에 버리면 안 돼요.', 'tom ssi, sseuregireul yeogie beorimyeon an dwaeyo.', 'Tom, you must not throw rubbish away here.'],
            ['B', '아, 죄송해요. 몰랐어요. 어디에 버려야 해요?', 'a, joesonghaeyo. mollasseoyo. eodie beoryeoya haeyo?', 'Oh, I am sorry. I did not know. Where do I have to throw it away?'],
            ['A', '건물 뒤에 버려야 해요.', 'geonmul dwie beoryeoya haeyo.', 'You have to throw it away behind the building.'],
            ['B', '병하고 종이도 같이 버려도 돼요?', 'byeonghago jongido gachi beoryeodo dwaeyo?', 'May I throw bottles and paper away together too?'],
            ['A', '아니요, 같이 버리면 안 돼요. 따로 버려야 해요.', 'aniyo, gachi beorimyeon an dwaeyo. ttaro beoryeoya haeyo.', 'No, you must not throw them away together. You have to throw them away separately.'],
            ['B', '알겠습니다. 다음부터 조심할게요.', 'algetseumnida. daeumbuteo josimhalgeyo.', 'I understand. I will be careful from now on.']
          ],
          words: [
            ['쓰레기', 'sseuregi', 'Rubbish'],
            ['버려요', 'beoryeoyo', 'To throw away'],
            ['따로', 'ttaro', 'Separately'],
            ['분리수거', 'bullisugeo', 'Sorting rubbish for recycling'],
            ['조심해요', 'josimhaeyo', 'To be careful']
          ]
        },
        {
          title: 'A bad day',
          goal: 'Tell the story of a day when things went wrong and how it felt.',
          note: '짜증 났어요 means "it was annoying" or "I was annoyed". 힘들었겠어요 means "that must have been hard" and shows sympathy.',
          lines: [
            ['A', '오늘 무슨 일 있었어요?', 'oneul museun il isseosseoyo?', 'Did something happen today?'],
            ['B', '아침에 늦게 일어나서 버스를 놓쳤어요.', 'achime neutge ireonaseo beoseureul notchyeosseoyo.', 'I got up late this morning, so I missed the bus.'],
            ['A', '그래서 회사에 지각했어요?', 'geuraeseo hoesae jigakaesseoyo?', 'So were you late for work?'],
            ['B', '네, 그리고 비가 올 때 우산도 없었어요. 정말 짜증 났어요.', 'ne, geurigo biga ol ttae usando eopseosseoyo. jeongmal jjajeung nasseoyo.', 'Yes, and I had no umbrella when it rained either. It was really annoying.'],
            ['A', '힘들었겠어요. 내일은 십 분 일찍 나가야 해요.', 'himdeureotgesseoyo. naeireun sip bun iljjik nagaya haeyo.', 'That must have been hard. Tomorrow you have to leave ten minutes early.'],
            ['B', '네, 알람이 울리면 바로 일어날게요.', 'ne, allami ullimyeon baro ireonalgeyo.', 'Yes, when the alarm rings, I will get up right away.']
          ],
          words: [
            ['놓쳤어요', 'notchyeosseoyo', 'I missed (a bus or train)'],
            ['지각했어요', 'jigakaesseoyo', 'I was late (for work or school)'],
            ['짜증 나요', 'jjajeung nayo', 'To be annoyed'],
            ['알람', 'allam', 'Alarm'],
            ['잊어버렸어요', 'ijeobeoryeosseoyo', 'I forgot']
          ]
        }
      ]
    },
    {
      title: 'Talking about your day',
      lessons: [
        {
          title: 'I had to work late',
          goal: 'Explain what you had to do yesterday.',
          note: 'For "had to", put 해요 in the past: 일해야 했어요 (I had to work). 피곤했겠어요 means "you must have been tired".',
          lines: [
            ['A', '어제 저녁 모임에 왜 안 왔어요?', 'eoje jeonyeok moime wae an wasseoyo?', 'Why did you not come to the get-together yesterday evening?'],
            ['B', '미안해요. 어제는 밤 아홉 시까지 일해야 했어요.', 'mianhaeyo. eojeneun bam ahop sikkaji ilhaeya haesseoyo.', 'Sorry. Yesterday I had to work until nine at night.'],
            ['A', '그렇게 늦게까지요? 저녁은 먹었어요?', 'geureoke neutgekkajiyo? jeonyeogeun meogeosseoyo?', 'That late? Did you have dinner?'],
            ['B', '네, 하지만 시간이 없어서 김밥만 먹었어요.', 'ne, hajiman sigani eopseoseo gimbamman meogeosseoyo.', 'Yes, but I had no time, so I only had kimbap.'],
            ['A', '많이 피곤했겠어요.', 'mani pigonhaetgesseoyo.', 'You must have been very tired.'],
            ['B', '네, 집에 가서 바로 잤어요. 오늘도 일찍 출근해야 했어요.', 'ne, jibe gaseo baro jasseoyo. oneuldo iljjik chulgeunhaeya haesseoyo.', 'Yes, I went home and went straight to sleep. I had to go to work early today too.']
          ],
          words: [
            ['모임', 'moim', 'Get-together'],
            ['야근해요', 'yageunhaeyo', 'To work late at night'],
            ['회의', 'hoeui', 'Meeting (at work)'],
            ['늦게까지', 'neutgekkaji', 'Until late'],
            ['졸려요', 'jollyeoyo', 'To be sleepy']
          ]
        },
        {
          title: 'When work is over',
          goal: 'Talk about what you will do if and when something happens.',
          note: '으면 covers both "when" and "if": 일이 끝나면 (when work finishes), 날씨가 좋으면 (if the weather is nice). 으면 좋겠어요 means "I wish" or "I hope".',
          lines: [
            ['A', '톰 씨, 오늘 일이 끝나면 뭐 할 거예요?', 'tom ssi, oneul iri kkeunnamyeon mwo hal geoyeyo?', 'Tom, what are you going to do when work finishes today?'],
            ['B', '너무 피곤해서 집에 가면 바로 잘 거예요.', 'neomu pigonhaeseo jibe gamyeon baro jal geoyeyo.', 'I am so tired that I am going to sleep as soon as I get home.'],
            ['A', '주말에도 일해요?', 'jumaredo ilhaeyo?', 'Do you work at the weekend too?'],
            ['B', '아니요. 주말에 날씨가 좋으면 한강에 가고 싶어요.', 'aniyo. jumare nalssiga joeumyeon hangange gago sipeoyo.', 'No. If the weather is nice at the weekend, I want to go to the Han River.'],
            ['A', '저도 같이 가도 돼요?', 'jeodo gachi gado dwaeyo?', 'May I come along too?'],
            ['B', '물론이죠. 같이 가면 더 재미있을 거예요.', 'mullonijyo. gachi gamyeon deo jaemiisseul geoyeyo.', 'Of course. It will be more fun if we go together.']
          ],
          words: [
            ['물론이죠', 'mullonijyo', 'Of course'],
            ['자전거', 'jajeongeo', 'Bicycle'],
            ['소풍', 'sopung', 'Picnic, outing'],
            ['낮잠', 'natjam', 'Nap'],
            ['주말이면 좋겠어요', 'jumarimyeon jokesseoyo', 'I wish it were the weekend']
          ]
        },
        {
          title: 'Is it all right if I do not come?',
          goal: 'Ask whether you can skip something and say you are excited.',
          note: 'Put 안 before the verb to ask if you can skip it: 안 와도 돼요? (is it all right if I do not come?). The answer 안 와도 돼요 means "you do not have to come".',
          lines: [
            ['A', '톰 씨, 질문 있어요?', 'tom ssi, jilmun isseoyo?', 'Tom, do you have a question?'],
            ['B', '네, 선생님. 내일 수업에 안 와도 돼요?', 'ne, seonsaengnim. naeil sueobe an wado dwaeyo?', 'Yes, teacher. Is it all right if I do not come to class tomorrow?'],
            ['A', '왜요? 무슨 일 있어요?', 'waeyo? museun il isseoyo?', 'Why? Is something going on?'],
            ['B', '친구가 영국에서 와서 공항에 가야 해요.', 'chinguga yeonggugeseo waseo gonghange gaya haeyo.', 'A friend is coming from the UK, so I have to go to the airport.'],
            ['A', '그럼 안 와도 돼요. 숙제는 다음 주에 내도 돼요.', 'geureom an wado dwaeyo. sukjeneun daeum jue naedo dwaeyo.', 'Then you do not have to come. You may hand in the homework next week.'],
            ['B', '감사합니다. 오랜만에 친구를 만날 거예요. 정말 설레요.', 'gamsahamnida. oraenmane chingureul mannal geoyeyo. jeongmal seolleyo.', 'Thank you. I am going to see my friend for the first time in ages. I am really excited.']
          ],
          words: [
            ['공항', 'gonghang', 'Airport'],
            ['설레요', 'seolleyo', 'To be excited (looking forward to something)'],
            ['질문', 'jilmun', 'Question'],
            ['결석해요', 'gyeolseokaeyo', 'To be absent'],
            ['숙제를 내요', 'sukjereul naeyo', 'To hand in homework']
          ]
        },
        {
          title: 'I must not eat at night',
          goal: 'Refuse a tempting offer and give your reason.',
          note: '아무것도 먹으면 안 돼요 means "I must not eat anything". 조금만 먹어도 돼요 means "you can have just a little". 오늘 먹으면 means "if I eat today".',
          lines: [
            ['A', '톰 씨, 배고프지요? 라면 먹을까요?', 'tom ssi, baegopeujiyo? ramyeon meogeulkkayo?', 'Tom, you are hungry, aren\'t you? Shall we have ramyeon?'],
            ['B', '지금 밤 열한 시예요. 이 시간에 먹으면 안 돼요.', 'jigeum bam yeolhan siyeyo. i sigane meogeumyeon an dwaeyo.', 'It is eleven at night. I must not eat at this hour.'],
            ['A', '왜요? 다이어트해요?', 'waeyo? daieoteuhaeyo?', 'Why? Are you on a diet?'],
            ['B', '네, 요즘 살이 쪄서 밤에는 아무것도 먹으면 안 돼요.', 'ne, yojeum sari jjyeoseo bameneun amugeotdo meogeumyeon an dwaeyo.', 'Yes, I have put on weight lately, so I must not eat anything at night.'],
            ['A', '하루는 괜찮아요. 조금만 먹어도 돼요.', 'haruneun gwaenchanayo. jogeumman meogeodo dwaeyo.', 'One day is fine. You can have just a little.'],
            ['B', '안 돼요. 오늘 먹으면 내일 후회할 거예요.', 'an dwaeyo. oneul meogeumyeon naeil huhoehal geoyeyo.', 'No. If I eat today, I will regret it tomorrow.']
          ],
          words: [
            ['배고파요', 'baegopayo', 'To be hungry'],
            ['살이 쪄요', 'sari jjyeoyo', 'To put on weight'],
            ['살이 빠져요', 'sari ppajyeoyo', 'To lose weight'],
            ['후회해요', 'huhoehaeyo', 'To regret'],
            ['야식', 'yasik', 'Late-night snack']
          ]
        },
        {
          title: 'Writing a diary',
          goal: 'Describe your day and your feelings as you would in a diary.',
          note: '틀려도 돼요 means "it is fine to get it wrong". In a diary, Koreans end sentences with 다 instead of 요: 행복했어요 is written 행복했다. When speaking, keep 요.',
          lines: [
            ['A', '톰 씨, 뭐 쓰고 있어요?', 'tom ssi, mwo sseugo isseoyo?', 'Tom, what are you writing?'],
            ['B', '한국어로 일기를 쓰고 있어요. 그런데 너무 어려워요.', 'hangugeoro ilgireul sseugo isseoyo. geureonde neomu eoryeowoyo.', 'I am writing a diary in Korean. But it is so hard.'],
            ['A', '일기는 조금 틀려도 돼요. 매일 쓰면 한국어 실력이 늘어요.', 'ilgineun jogeum teullyeodo dwaeyo. maeil sseumyeon hangugeo sillyeogi neureoyo.', 'It is fine to make a few mistakes in a diary. If you write every day, your Korean improves.'],
            ['B', '오늘은 이렇게 썼어요. 아침에는 화가 났지만 저녁에는 행복했어요.', 'oneureun ireoke sseosseoyo. achimeneun hwaga natjiman jeonyeogeneun haengbokaesseoyo.', 'Today I wrote this. In the morning I was angry, but in the evening I was happy.'],
            ['A', '잘 썼어요! 저녁에는 왜 행복했어요?', 'jal sseosseoyo! jeonyeogeneun wae haengbokaesseoyo?', 'Well written! Why were you happy in the evening?'],
            ['B', '친구들하고 같이 저녁을 먹고 많이 웃었어요.', 'chingudeulhago gachi jeonyeogeul meokgo mani useosseoyo.', 'I had dinner with my friends and laughed a lot.']
          ],
          words: [
            ['일기', 'ilgi', 'Diary'],
            ['틀려요', 'teullyeoyo', 'To be wrong, to make a mistake'],
            ['웃어요', 'useoyo', 'To laugh, to smile'],
            ['울어요', 'ureoyo', 'To cry'],
            ['실력이 늘어요', 'sillyeogi neureoyo', 'To improve (at a skill)']
          ]
        }
      ]
    },
    {
      title: 'Around the house',
      lessons: [
        {
          title: 'The home I live in',
          goal: 'Describe your home by saying what you do in each place.',
          note: 'Verb stem + 는 before a noun describes it with an action happening now: 쉬는 곳 is "the place where I rest" and 좋아하는 곳 is "the place I like". A stem ending in ㄹ drops it: 살다 becomes 사는 집, the home I live in.',
          lines: [
            ['A', '톰 씨가 사는 집은 어때요?', 'tom ssiga saneun jibeun eottaeyo?', 'What is the home you live in like, Tom?'],
            ['B', '작지만 조용해서 좋아요.', 'jakjiman joyonghaeseo joayo.', 'It is small, but it is quiet, so I like it.'],
            ['A', '집에서 제일 좋아하는 곳은 어디예요?', 'jibeseo jeil joahaneun goseun eodiyeyo?', 'Where is the place you like the most at home?'],
            ['B', '거실이에요. 거실은 제가 매일 쉬는 곳이에요.', 'geosirieyo. geosireun jega maeil swineun gosieyo.', 'The living room. The living room is the place where I rest every day.'],
            ['A', '저는 부엌이 제일 좋아요. 요리하는 시간이 즐거워요.', 'jeoneun bueoki jeil joayo. yorihaneun sigani jeulgeowoyo.', 'I like the kitchen the most. The time I spend cooking is enjoyable.'],
            ['B', '그럼 민지 씨는 요리를 잘하는 사람이네요!', 'geureom minji ssineun yorireul jalhaneun saramineyo!', 'Then you are a person who cooks well, Minji!']
          ],
          words: [
            ['거실', 'geosil', 'Living room'],
            ['부엌', 'bueok', 'Kitchen'],
            ['화장실', 'hwajangsil', 'Bathroom / toilet'],
            ['침실', 'chimsil', 'Bedroom'],
            ['깨끗해요', 'kkaekkeutaeyo', 'It is clean']
          ]
        },
        {
          title: 'The film I watched',
          goal: 'Talk about things you watched, made or learned.',
          note: 'For an action that is already finished, add ㄴ after a vowel or 은 after a consonant: 본 영화 is "the film I watched" and 먹은 음식 is "the food I ate". A stem ending in ㄹ drops it: 만들다 becomes 만든 음식, the food I made.',
          lines: [
            ['A', '주말에 집에서 뭐 했어요?', 'jumare jibeseo mwo haesseoyo?', 'What did you do at home at the weekend?'],
            ['B', '청소를 하고 친구가 추천한 영화를 봤어요.', 'cheongsoreul hago chinguga chucheonhan yeonghwareul bwasseoyo.', 'I cleaned and watched a film that my friend recommended.'],
            ['A', '톰 씨가 본 영화는 재미있었어요?', 'tom ssiga bon yeonghwaneun jaemiisseosseoyo?', 'Was the film you watched fun?'],
            ['B', '네, 정말 재미있었어요. 영화를 본 후에 저녁도 만들었어요.', 'ne, jeongmal jaemiisseosseoyo. yeonghwareul bon hue jeonyeokdo mandeureosseoyo.', 'Yes, it was really fun. After watching the film, I made dinner too.'],
            ['A', '와, 톰 씨가 만든 음식은 뭐였어요?', 'wa, tom ssiga mandeun eumsigeun mwoyeosseoyo?', 'Wow, what was the food you made?'],
            ['B', '김치찌개였어요. 지난주에 배운 요리예요.', 'gimchijjigaeyeosseoyo. jinanjue baeun yoriyeyo.', 'It was kimchi stew. It is a dish I learned last week.']
          ],
          words: [
            ['추천해요', 'chucheonhaeyo', 'Recommend'],
            ['배워요', 'baewoyo', 'Learn'],
            ['저녁', 'jeonyeok', 'Dinner / evening'],
            ['김치찌개', 'gimchijjigae', 'Kimchi stew'],
            ['재미있어요', 'jaemiisseoyo', 'It is fun / interesting']
          ]
        },
        {
          title: 'Things to do',
          goal: 'Say what you have to do, eat or buy later.',
          note: 'For something that has not happened yet, add ㄹ after a vowel or 을 after a consonant: 할 일 is "things to do", 먹을 것 is "something to eat" and 마실 물 is "water to drink".',
          lines: [
            ['A', '오늘 바빠요?', 'oneul bappayo?', 'Are you busy today?'],
            ['B', '네, 오늘 할 일이 많아요.', 'ne, oneul hal iri manayo.', 'Yes, I have a lot of things to do today.'],
            ['A', '무슨 일을 해야 해요?', 'museun ireul haeya haeyo?', 'What do you have to do?'],
            ['B', '빨래도 해야 하고 저녁에 먹을 것도 사야 해요.', 'ppallaedo haeya hago jeonyeoge meogeul geotdo saya haeyo.', 'I have to do the laundry and also buy something to eat this evening.'],
            ['A', '냉장고에 먹을 것이 없어요?', 'naengjanggoe meogeul geosi eopseoyo?', 'Is there nothing to eat in the fridge?'],
            ['B', '네, 마실 물도 없어요. 그래서 마트에 가야 해요.', 'ne, masil muldo eopseoyo. geuraeseo mateue gaya haeyo.', 'Right, there is not even water to drink. So I have to go to the supermarket.']
          ],
          words: [
            ['할 일', 'hal il', 'Things to do'],
            ['빨래', 'ppallae', 'Laundry'],
            ['냉장고', 'naengjanggo', 'Fridge'],
            ['마트', 'mateu', 'Supermarket'],
            ['바빠요', 'bappayo', 'I am busy']
          ]
        },
        {
          title: 'How do I use this?',
          goal: 'Ask how to use something and follow simple steps.',
          note: 'Verb stem + 는 법 means "how to": 쓰는 법 is how to use, 돌리는 법 is how to run a machine. Use it with 알아요 or 몰라요 to say you know or do not know how.',
          lines: [
            ['A', '톰 씨, 무슨 일 있어요?', 'tom ssi, museun il isseoyo?', 'Tom, is something the matter?'],
            ['B', '이 세탁기 쓰는 법을 몰라요. 좀 가르쳐 주세요.', 'i setakgi sseuneun beobeul mollayo. jom gareuchyeo juseyo.', 'I do not know how to use this washing machine. Please teach me.'],
            ['A', '쉬워요. 먼저 빨래를 넣고 문을 닫으세요.', 'swiwoyo. meonjeo ppallaereul neoko muneul dadeuseyo.', 'It is easy. First put the laundry in and close the door.'],
            ['B', '네, 닫았어요. 세제는 어디에 넣어요?', 'ne, dadasseoyo. sejeneun eodie neoeoyo?', 'Okay, I closed it. Where do I put the detergent?'],
            ['A', '세제는 왼쪽 위에 있는 통에 넣으세요. 그리고 이 버튼을 누르세요.', 'sejeneun oenjjok wie inneun tonge neoeuseyo. geurigo i beoteuneul nureuseyo.', 'Put the detergent in the container at the top left. Then press this button.'],
            ['B', '아, 이제 세탁기 돌리는 법을 알겠어요. 고마워요.', 'a, ije setakgi dollineun beobeul algesseoyo. gomawoyo.', 'Ah, now I know how to run the washing machine. Thank you.']
          ],
          words: [
            ['세탁기', 'setakgi', 'Washing machine'],
            ['세제', 'seje', 'Detergent'],
            ['버튼', 'beoteun', 'Button'],
            ['눌러요', 'nulleoyo', 'Press'],
            ['닫아요', 'dadayo', 'Close']
          ]
        },
        {
          title: 'House rules',
          goal: 'Understand what you should and should not do in a shared home.',
          note: 'Verb stem + 세요 after a vowel or 으세요 after a consonant politely tells someone to do something: 내놓으세요, please put it out. Verb stem + 지 마세요 tells them not to: 돌리지 마세요, please do not run it.',
          lines: [
            ['A', '톰 씨, 이 집에서 지켜야 하는 규칙이 몇 가지 있어요.', 'tom ssi, i jibeseo jikyeoya haneun gyuchigi myeot gaji isseoyo.', 'Tom, there are a few rules you have to keep in this house.'],
            ['B', '네, 알려 주세요.', 'ne, allyeo juseyo.', 'Okay, please tell me.'],
            ['A', '쓰레기는 목요일 저녁에 밖에 내놓으세요.', 'sseuregineun mogyoil jeonyeoge bakke naenoeuseyo.', 'Put the rubbish outside on Thursday evening.'],
            ['B', '알겠어요. 밤에 빨래를 해도 돼요?', 'algesseoyo. bame ppallaereul haedo dwaeyo?', 'Understood. May I do laundry at night?'],
            ['A', '밤 열 시 이후에는 세탁기를 돌리지 마세요. 소리가 커서 이웃이 못 자요.', 'bam yeol si ihueneun setakgireul dolliji maseyo. soriga keoseo iusi mot jayo.', 'Please do not run the washing machine after ten at night. The noise is loud, so the neighbours cannot sleep.'],
            ['B', '걱정하지 마세요. 빨래는 아침에 할게요.', 'geokjeonghaji maseyo. ppallaeneun achime halgeyo.', 'Do not worry. I will do the laundry in the morning.']
          ],
          words: [
            ['규칙', 'gyuchik', 'Rule'],
            ['쓰레기', 'sseuregi', 'Rubbish'],
            ['이웃', 'iut', 'Neighbour'],
            ['시끄러워요', 'sikkeureowoyo', 'It is noisy'],
            ['걱정하지 마세요', 'geokjeonghaji maseyo', 'Please do not worry']
          ]
        }
      ]
    },
    {
      title: 'In the kitchen',
      lessons: [
        {
          title: 'Spicy food, salty food',
          goal: 'Describe food and kitchen things with words like big, spicy and fresh.',
          note: 'Describing words go before a noun with ㄴ or 은: 크다 becomes 큰 프라이팬, a big frying pan, and 짜다 becomes 짠 음식, salty food. 맵다 changes to 매운. Words ending in 있다 or 없다 take 는: 맛있는 볶음밥.',
          lines: [
            ['A', '톰 씨, 저녁에 뭐 먹을까요?', 'tom ssi, jeonyeoge mwo meogeulkkayo?', 'Tom, what shall we eat this evening?'],
            ['B', '냉장고에 신선한 채소하고 달걀이 있어요.', 'naengjanggoe sinseonhan chaesohago dalgyari isseoyo.', 'There are fresh vegetables and eggs in the fridge.'],
            ['A', '좋아요. 매운 음식을 좋아해요?', 'joayo. maeun eumsigeul joahaeyo?', 'Good. Do you like spicy food?'],
            ['B', '네, 매운 음식을 좋아해요. 하지만 너무 짠 음식은 싫어요.', 'ne, maeun eumsigeul joahaeyo. hajiman neomu jjan eumsigeun sireoyo.', 'Yes, I like spicy food. But I do not like food that is too salty.'],
            ['A', '그럼 맛있는 볶음밥을 만들까요?', 'geureom masinneun bokkeumbabeul mandeulkkayo?', 'Then shall we make some delicious fried rice?'],
            ['B', '좋아요! 큰 프라이팬은 제가 꺼낼게요.', 'joayo! keun peuraipaeneun jega kkeonaelgeyo.', 'Sounds good! I will get the big frying pan out.']
          ],
          words: [
            ['채소', 'chaeso', 'Vegetables'],
            ['달걀', 'dalgyal', 'Egg'],
            ['짜요', 'jjayo', 'It is salty'],
            ['볶음밥', 'bokkeumbap', 'Fried rice'],
            ['프라이팬', 'peuraipaen', 'Frying pan']
          ]
        },
        {
          title: 'Do you know how to make it?',
          goal: 'Say which dishes you know how to make and ask someone to teach you.',
          note: '만드는 법 means "how to make" (만들다 drops its ㄹ before 는) and 끓이는 법 is how to boil or cook something in water. The dish goes in front: 라면 끓이는 법, how to cook ramyeon.',
          lines: [
            ['A', '톰 씨, 라면 끓이는 법을 알아요?', 'tom ssi, ramyeon kkeurineun beobeul arayo?', 'Tom, do you know how to cook ramyeon?'],
            ['B', '네, 알아요. 하지만 된장찌개 만드는 법은 몰라요.', 'ne, arayo. hajiman doenjangjjigae mandeuneun beobeun mollayo.', 'Yes, I do. But I do not know how to make soybean paste stew.'],
            ['A', '안 어려워요. 제가 가르쳐 줄게요.', 'an eoryeowoyo. jega gareuchyeo julgeyo.', 'It is not difficult. I will teach you.'],
            ['B', '정말요? 저는 한국 음식 만드는 법을 배우고 싶어요.', 'jeongmaryo? jeoneun hanguk eumsik mandeuneun beobeul baeugo sipeoyo.', 'Really? I want to learn how to make Korean food.'],
            ['A', '그럼 이번 토요일에 우리 집에서 같이 만들까요?', 'geureom ibeon toyoire uri jibeseo gachi mandeulkkayo?', 'Then shall we make it together at my place this Saturday?'],
            ['B', '좋아요! 필요한 재료는 제가 사 갈게요.', 'joayo! piryohan jaeryoneun jega sa galgeyo.', 'Great! I will buy the ingredients we need and bring them.']
          ],
          words: [
            ['라면', 'ramyeon', 'Ramyeon (instant noodles)'],
            ['된장찌개', 'doenjangjjigae', 'Soybean paste stew'],
            ['재료', 'jaeryo', 'Ingredients'],
            ['끓여요', 'kkeuryeoyo', 'Boil / cook in water'],
            ['필요해요', 'piryohaeyo', 'Be needed / necessary']
          ]
        },
        {
          title: 'Following a recipe',
          goal: 'Follow cooking steps as someone tells you what to do.',
          note: 'A recipe is a chain of 으세요: 넣으세요, put it in, and 끓이세요, boil it. Two verbs here are irregular: 썰다 drops ㄹ and becomes 써세요, please slice, and 젓다 drops ㅅ and becomes 저으세요, please stir.',
          lines: [
            ['A', '먼저 양파하고 두부를 작게 써세요.', 'meonjeo yangpahago dubureul jakge sseoseyo.', 'First, cut the onion and tofu into small pieces.'],
            ['B', '네, 다 썰었어요. 다음에는 뭐 해요?', 'ne, da sseoreosseoyo. daeumeneun mwo haeyo?', 'Okay, I have cut them all. What do I do next?'],
            ['A', '냄비에 물을 넣고 끓이세요.', 'naembie mureul neoko kkeuriseyo.', 'Put water in the pot and boil it.'],
            ['B', '물이 끓어요. 이제 된장을 넣어요?', 'muri kkeureoyo. ije doenjangeul neoeoyo?', 'The water is boiling. Do I put the soybean paste in now?'],
            ['A', '네, 된장을 넣고 잘 저으세요. 그다음에 양파하고 두부를 넣으세요.', 'ne, doenjangeul neoko jal jeoeuseyo. geudaeume yangpahago dubureul neoeuseyo.', 'Yes, put the soybean paste in and stir well. After that, put in the onion and tofu.'],
            ['B', '와, 벌써 맛있는 냄새가 나요!', 'wa, beolsseo masinneun naemsaega nayo!', 'Wow, it already smells delicious!']
          ],
          words: [
            ['양파', 'yangpa', 'Onion'],
            ['두부', 'dubu', 'Tofu'],
            ['냄비', 'naembi', 'Pot'],
            ['썰어요', 'sseoreoyo', 'Slice / chop'],
            ['저어요', 'jeoeoyo', 'Stir']
          ]
        },
        {
          title: 'Careful, it is hot',
          goal: 'Understand and give safety warnings in the kitchen.',
          note: '지 마세요 is how warnings are given: 만지지 마세요, do not touch it. 자른 칼 is "a knife that has cut", the finished-action form of 자르다. 조심하세요 means "be careful".',
          lines: [
            ['A', '조심하세요! 그 냄비는 뜨거워요. 손으로 만지지 마세요.', 'josimhaseyo! geu naembineun tteugeowoyo. soneuro manjiji maseyo.', 'Be careful! That pot is hot. Do not touch it with your hand.'],
            ['B', '아, 고마워요. 이 칼은 써도 돼요?', 'a, gomawoyo. i kareun sseodo dwaeyo?', 'Oh, thank you. May I use this knife?'],
            ['A', '네, 하지만 고기를 자른 칼로 채소를 자르지 마세요.', 'ne, hajiman gogireul jareun kallo chaesoreul jareuji maseyo.', 'Yes, but do not cut vegetables with a knife that has cut meat.'],
            ['B', '알겠어요. 그럼 칼을 먼저 씻을게요.', 'algesseoyo. geureom kareul meonjeo ssiseulgeyo.', 'I see. Then I will wash the knife first.'],
            ['A', '그리고 불을 켠 후에는 부엌에서 나가지 마세요.', 'geurigo bureul kyeon hueneun bueokeseo nagaji maseyo.', 'And do not leave the kitchen after you turn on the heat.'],
            ['B', '네, 요리가 끝날 때까지 여기 있을게요.', 'ne, yoriga kkeunnal ttaekkaji yeogi isseulgeyo.', 'Okay, I will stay here until the cooking is finished.']
          ],
          words: [
            ['조심하세요', 'josimhaseyo', 'Be careful'],
            ['뜨거워요', 'tteugeowoyo', 'It is hot (to touch)'],
            ['칼', 'kal', 'Knife'],
            ['만져요', 'manjyeoyo', 'Touch'],
            ['잘라요', 'jallayo', 'Cut']
          ]
        },
        {
          title: 'Time to eat',
          goal: 'Talk about food to eat now, drinks to have and food to take home.',
          note: '먹을 준비 is "ready to eat", 마실 것 is "something to drink" and 내일 먹을 음식 is "food to eat tomorrow". 만든 거예요 is a short spoken form of 만든 것이에요, "it is something I made".',
          lines: [
            ['A', '찌개가 다 됐어요. 먹을 준비가 됐어요?', 'jjigaega da dwaesseoyo. meogeul junbiga dwaesseoyo?', 'The stew is done. Are you ready to eat?'],
            ['B', '네! 제가 숟가락하고 젓가락을 놓을게요.', 'ne! jega sutgarakago jeotgarageul noeulgeyo.', 'Yes! I will set out the spoons and chopsticks.'],
            ['A', '고마워요. 마실 것은 뭐가 좋아요?', 'gomawoyo. masil geoseun mwoga joayo?', 'Thank you. What would you like to drink?'],
            ['B', '물이 좋아요. 이 반찬도 민지 씨가 만든 거예요?', 'muri joayo. i banchando minji ssiga mandeun geoyeyo?', 'Water is good. Did you make these side dishes too, Minji?'],
            ['A', '네, 어제 만든 반찬이에요. 남은 찌개는 톰 씨가 가져가세요.', 'ne, eoje mandeun banchanieyo. nameun jjigaeneun tom ssiga gajyeogaseyo.', 'Yes, they are side dishes I made yesterday. Take the leftover stew home with you, Tom.'],
            ['B', '고마워요. 내일 먹을 음식이 생겼네요!', 'gomawoyo. naeil meogeul eumsigi saenggyeonneyo!', 'Thank you. Now I have food to eat tomorrow!']
          ],
          words: [
            ['반찬', 'banchan', 'Side dish'],
            ['숟가락', 'sutgarak', 'Spoon'],
            ['남은 음식', 'nameun eumsik', 'Leftover food'],
            ['가져가요', 'gajyeogayo', 'Take (with you)'],
            ['다 됐어요', 'da dwaesseoyo', 'It is done / ready']
          ]
        }
      ]
    },
    {
      title: 'Housework and helping out',
      lessons: [
        {
          title: 'Who does what?',
          goal: 'Say who does which job at home and which jobs you dislike.',
          note: 'Verb + 는 사람 means "the person who does it": 요리하는 사람, the person who cooks. In the same way 싫어하는 집안일 is "the housework I dislike".',
          lines: [
            ['A', '톰 씨 집에서는 누가 요리해요?', 'tom ssi jibeseoneun nuga yorihaeyo?', 'Who cooks at your place, Tom?'],
            ['B', '요리하는 사람은 저예요. 설거지하는 사람은 룸메이트예요.', 'yorihaneun sarameun jeoyeyo. seolgeojihaneun sarameun rummeiteuyeyo.', 'The person who cooks is me. The person who does the dishes is my roommate.'],
            ['A', '좋네요. 톰 씨가 제일 싫어하는 집안일은 뭐예요?', 'jonneyo. tom ssiga jeil sireohaneun jibanireun mwoyeyo?', 'That is nice. What is the housework you dislike the most?'],
            ['B', '화장실 청소예요. 민지 씨는요?', 'hwajangsil cheongsoyeyo. minji ssineunyo?', 'Cleaning the bathroom. How about you, Minji?'],
            ['A', '저는 빨래 개는 것이 싫어요. 시간이 많이 걸려요.', 'jeoneun ppallae gaeneun geosi sireoyo. sigani mani geollyeoyo.', 'I do not like folding laundry. It takes a lot of time.'],
            ['B', '저는 괜찮아요. 제가 좋아하는 음악을 틀고 해요.', 'jeoneun gwaenchanayo. jega joahaneun eumageul teulgo haeyo.', 'I do not mind it. I put on music that I like and do it.']
          ],
          words: [
            ['집안일', 'jibanil', 'Housework'],
            ['설거지', 'seolgeoji', 'Washing the dishes'],
            ['룸메이트', 'rummeiteu', 'Roommate'],
            ['빨래를 개요', 'ppallaereul gaeyo', 'Fold the laundry'],
            ['시간이 걸려요', 'sigani geollyeoyo', 'It takes time']
          ]
        },
        {
          title: 'It is broken',
          goal: 'Explain a problem with something you bought.',
          note: '산 청소기 is "the vacuum cleaner I bought" and 산 가게 is "the shop where I bought it". 고장 났어요 means it broke down, so 고장 난 청소기 is "the broken vacuum cleaner".',
          lines: [
            ['A', '왜 그래요? 무슨 문제가 있어요?', 'wae geuraeyo? museun munjega isseoyo?', 'What is wrong? Is there a problem?'],
            ['B', '지난주에 산 청소기가 고장 났어요.', 'jinanjue san cheongsogiga gojang nasseoyo.', 'The vacuum cleaner I bought last week has broken down.'],
            ['A', '정말요? 청소기를 산 가게에 전화했어요?', 'jeongmaryo? cheongsogireul san gagee jeonhwahaesseoyo?', 'Really? Did you call the shop where you bought the vacuum cleaner?'],
            ['B', '아니요, 아직 안 했어요. 영수증도 잃어버렸어요.', 'aniyo, ajik an haesseoyo. yeongsujeungdo ireobeoryeosseoyo.', 'No, not yet. I lost the receipt too.'],
            ['A', '괜찮아요. 카드로 계산한 물건은 영수증이 없어도 돼요.', 'gwaenchanayo. kadeuro gyesanhan mulgeoneun yeongsujeungi eopseodo dwaeyo.', 'It is all right. For things you paid for by card, it is okay not to have the receipt.'],
            ['B', '다행이에요. 그럼 고장 난 청소기를 가지고 내일 가게에 갈게요.', 'dahaengieyo. geureom gojang nan cheongsogireul gajigo naeil gagee galgeyo.', 'That is a relief. Then I will take the broken vacuum cleaner to the shop tomorrow.']
          ],
          words: [
            ['청소기', 'cheongsogi', 'Vacuum cleaner'],
            ['고장 났어요', 'gojang nasseoyo', 'It broke down'],
            ['잃어버렸어요', 'ireobeoryeosseoyo', 'Lost (something)'],
            ['물건', 'mulgeon', 'Thing / item'],
            ['다행이에요', 'dahaengieyo', 'That is a relief']
          ]
        },
        {
          title: 'A big clean',
          goal: 'Sort out things to throw away, wash and keep.',
          note: '버릴 옷 is "clothes to throw away" and 세탁할 옷 is "clothes to be washed", both things that have not been done yet. Compare 안 입는 옷, "clothes I do not wear", which is about now.',
          lines: [
            ['A', '오늘 대청소를 할까요?', 'oneul daecheongsoreul halkkayo?', 'Shall we do a big clean today?'],
            ['B', '좋아요. 저는 버릴 옷이 많아요.', 'joayo. jeoneun beoril osi manayo.', 'Good. I have a lot of clothes to throw away.'],
            ['A', '버리지 마세요. 안 입는 옷은 필요한 사람에게 주세요.', 'beoriji maseyo. an imneun oseun piryohan saramege juseyo.', 'Do not throw them away. Give the clothes you do not wear to people who need them.'],
            ['B', '좋은 생각이에요. 그럼 세탁할 옷은 어디에 놓아요?', 'joeun saenggagieyo. geureom setakal oseun eodie noayo?', 'Good idea. Then where do I put the clothes to be washed?'],
            ['A', '세탁할 옷은 이 바구니에 넣으세요. 제가 세탁기를 돌릴게요.', 'setakal oseun i bagunie neoeuseyo. jega setakgireul dollilgeyo.', 'Put the clothes to be washed in this basket. I will run the washing machine.'],
            ['B', '고마워요. 저는 창문을 열고 바닥을 닦을게요.', 'gomawoyo. jeoneun changmuneul yeolgo badageul dakkeulgeyo.', 'Thank you. I will open the windows and wipe the floor.']
          ],
          words: [
            ['대청소', 'daecheongso', 'A big clean'],
            ['옷', 'ot', 'Clothes'],
            ['바구니', 'baguni', 'Basket'],
            ['창문', 'changmun', 'Window'],
            ['바닥을 닦아요', 'badageul dakkayo', 'Wipe the floor']
          ]
        },
        {
          title: 'How to sort the rubbish',
          goal: 'Ask and explain how rubbish and recycling are sorted in Korea.',
          note: '버리는 법 is "how to throw away" and 분리수거하는 법 is "how to sort the recycling". 버리는 날 uses the same 는 to mean "the day when you throw it out".',
          lines: [
            ['A', '톰 씨, 한국에서 쓰레기 버리는 법을 알아요?', 'tom ssi, hangugeseo sseuregi beorineun beobeul arayo?', 'Tom, do you know how to throw away rubbish in Korea?'],
            ['B', '아니요, 잘 몰라요. 분리수거하는 법이 어려워요.', 'aniyo, jal mollayo. bullisugeohaneun beobi eoryeowoyo.', 'No, I do not really know. How to sort the recycling is difficult.'],
            ['A', '병하고 종이는 따로 버려야 해요. 음식물 쓰레기도 따로 버리세요.', 'byeonghago jongineun ttaro beoryeoya haeyo. eumsingmul sseuregido ttaro beoriseyo.', 'Bottles and paper have to be thrown away separately. Throw food waste away separately too.'],
            ['B', '플라스틱은 어떻게 해요?', 'peullaseutigeun eotteoke haeyo?', 'What do I do with plastic?'],
            ['A', '깨끗하게 씻은 후에 저기 있는 통에 넣으세요.', 'kkaekkeutage ssiseun hue jeogi inneun tonge neoeuseyo.', 'After washing it clean, put it in the bin over there.'],
            ['B', '이제 알겠어요. 쓰레기 버리는 날도 알려 주세요.', 'ije algesseoyo. sseuregi beorineun naldo allyeo juseyo.', 'Now I understand. Please tell me the day for throwing out the rubbish too.']
          ],
          words: [
            ['분리수거', 'bullisugeo', 'Sorting the recycling'],
            ['종이', 'jongi', 'Paper'],
            ['플라스틱', 'peullaseutik', 'Plastic'],
            ['음식물 쓰레기', 'eumsingmul sseuregi', 'Food waste'],
            ['따로', 'ttaro', 'Separately']
          ]
        },
        {
          title: 'While I am away',
          goal: 'Understand a list of things to do and not to do for someone.',
          note: '주다 becomes 주세요, so 물을 주세요 means "please water it" and 주지 마세요 means "please do not give". To join "do not" to another request, use 지 말고: 걱정하지 말고 잘 다녀오세요, do not worry and have a good trip.',
          lines: [
            ['A', '저는 내일부터 일주일 동안 여행을 가요. 부탁이 하나 있어요.', 'jeoneun naeilbuteo iljuil dongan yeohaengeul gayo. butagi hana isseoyo.', 'I am going on a trip for a week from tomorrow. I have one favour to ask.'],
            ['B', '네, 말씀하세요. 뭐든지 도와줄게요.', 'ne, malsseumhaseyo. mwodeunji dowajulgeyo.', 'Sure, go ahead. I will help with anything.'],
            ['A', '이틀에 한 번 화분에 물을 주세요. 물을 너무 많이 주지 마세요.', 'iteure han beon hwabune mureul juseyo. mureul neomu mani juji maseyo.', 'Please water the plant pots once every two days. Do not give them too much water.'],
            ['B', '알겠어요. 고양이 밥은 어떻게 해요?', 'algesseoyo. goyangi babeun eotteoke haeyo?', 'Understood. What do I do about the cat\'s food?'],
            ['A', '아침하고 저녁에 한 번씩 주세요. 그리고 창문은 열지 마세요.', 'achimhago jeonyeoge han beonssik juseyo. geurigo changmuneun yeolji maseyo.', 'Give it once in the morning and once in the evening. And do not open the windows.'],
            ['B', '걱정하지 말고 잘 다녀오세요.', 'geokjeonghaji malgo jal danyeooseyo.', 'Do not worry, and have a good trip.']
          ],
          words: [
            ['화분', 'hwabun', 'Plant pot'],
            ['고양이', 'goyangi', 'Cat'],
            ['부탁', 'butak', 'A favour / request'],
            ['이틀', 'iteul', 'Two days'],
            ['잘 다녀오세요', 'jal danyeooseyo', 'Have a good trip']
          ]
        }
      ]
    },
    {
      title: 'Explaining step by step',
      lessons: [
        {
          title: 'The app I use',
          goal: 'Explain how to order food for delivery.',
          note: '자주 쓰는 앱 is "an app I use often". 고 싶다 behaves like a describing word, so it takes 은: 먹고 싶은 음식, the food you want to eat. 시켜요 and 주문해요 both mean to order.',
          lines: [
            ['A', '톰 씨, 배달 음식을 자주 시켜요?', 'tom ssi, baedal eumsigeul jaju sikyeoyo?', 'Tom, do you often order delivery food?'],
            ['B', '네, 제가 자주 쓰는 앱이 있어요.', 'ne, jega jaju sseuneun aebi isseoyo.', 'Yes, there is an app that I use often.'],
            ['A', '저도 쓰고 싶어요. 주문하는 법이 어려워요?', 'jeodo sseugo sipeoyo. jumunhaneun beobi eoryeowoyo?', 'I want to use it too. Is it difficult to order?'],
            ['B', '아니요, 쉬워요. 먼저 먹고 싶은 음식을 고르세요.', 'aniyo, swiwoyo. meonjeo meokgo sipeun eumsigeul goreuseyo.', 'No, it is easy. First choose the food you want to eat.'],
            ['A', '골랐어요. 그다음에는요?', 'gollasseoyo. geudaeumeneunyo?', 'I have chosen. And after that?'],
            ['B', '집 주소를 쓰고 주문 버튼을 누르세요. 삼십 분 후에 음식이 와요.', 'jip jusoreul sseugo jumun beoteuneul nureuseyo. samsip bun hue eumsigi wayo.', 'Write your home address and press the order button. The food comes thirty minutes later.']
          ],
          words: [
            ['배달', 'baedal', 'Delivery'],
            ['앱', 'aep', 'App'],
            ['주문해요', 'jumunhaeyo', 'Order'],
            ['골라요', 'gollayo', 'Choose'],
            ['주소', 'juso', 'Address']
          ]
        },
        {
          title: 'How did you make this?',
          goal: 'Explain what you put in a dish you made.',
          note: 'The finished-action form lets you describe each step afterwards: 본 방법, a method I saw, 넣은 재료, the ingredients I put in, and 볶은 고기, stir-fried meat. 처음 만든 김밥 is "the first kimbap I made".',
          lines: [
            ['A', '이 김밥은 톰 씨가 만든 거예요? 정말 맛있어요!', 'i gimbabeun tom ssiga mandeun geoyeyo? jeongmal masisseoyo!', 'Is this kimbap something you made, Tom? It is really delicious!'],
            ['B', '네, 어제 인터넷에서 본 방법으로 만들었어요.', 'ne, eoje inteoneseseo bon bangbeobeuro mandeureosseoyo.', 'Yes, I made it using a method I saw on the internet yesterday.'],
            ['A', '안에 넣은 재료가 뭐예요?', 'ane neoeun jaeryoga mwoyeyo?', 'What are the ingredients you put inside?'],
            ['B', '달걀하고 당근, 그리고 볶은 고기를 넣었어요.', 'dalgyalhago danggeun, geurigo bokkeun gogireul neoeosseoyo.', 'I put in egg, carrot and stir-fried meat.'],
            ['A', '밥에는 뭘 넣었어요? 맛이 특별해요.', 'babeneun mwol neoeosseoyo? masi teukbyeolhaeyo.', 'What did you put in the rice? The taste is special.'],
            ['B', '참기름하고 소금을 조금 넣었어요. 제가 처음 만든 김밥이에요.', 'chamgireumhago sogeumeul jogeum neoeosseoyo. jega cheoeum mandeun gimbabieyo.', 'I put in a little sesame oil and salt. It is the first kimbap I have made.']
          ],
          words: [
            ['김밥', 'gimbap', 'Kimbap (seaweed rice roll)'],
            ['당근', 'danggeun', 'Carrot'],
            ['참기름', 'chamgireum', 'Sesame oil'],
            ['소금', 'sogeum', 'Salt'],
            ['방법', 'bangbeop', 'Method / way']
          ]
        },
        {
          title: 'Getting ready for guests',
          goal: 'Talk about what you still have to prepare for a party at home.',
          note: 'Planning uses the not-yet form: 준비할 것, things to prepare, 초대할 사람, people to invite, and 만들 음식, food to make. 집들이 is a party for friends after moving into a new home.',
          lines: [
            ['A', '다음 주에 집들이를 해요?', 'daeum jue jipdeurireul haeyo?', 'Are you having a housewarming party next week?'],
            ['B', '네, 그래서 준비할 것이 많아요.', 'ne, geuraeseo junbihal geosi manayo.', 'Yes, so there are a lot of things to prepare.'],
            ['A', '초대할 사람은 몇 명이에요?', 'chodaehal sarameun myeot myeongieyo?', 'How many people are you going to invite?'],
            ['B', '여섯 명이에요. 만들 음식은 벌써 정했어요.', 'yeoseot myeongieyo. mandeul eumsigeun beolsseo jeonghaesseoyo.', 'Six people. I have already decided on the food to make.'],
            ['A', '제가 도와줄 일이 있어요?', 'jega dowajul iri isseoyo?', 'Is there anything for me to help with?'],
            ['B', '그럼 마실 것을 좀 사 오세요. 고마워요!', 'geureom masil geoseul jom sa oseyo. gomawoyo!', 'Then please buy some drinks and bring them. Thank you!']
          ],
          words: [
            ['집들이', 'jipdeuri', 'Housewarming party'],
            ['손님', 'sonnim', 'Guest'],
            ['준비해요', 'junbihaeyo', 'Prepare'],
            ['정해요', 'jeonghaeyo', 'Decide'],
            ['도와줘요', 'dowajwoyo', 'Help (someone)']
          ]
        },
        {
          title: 'How to get to my place',
          goal: 'Give someone step by step directions to your home.',
          note: '가는 법 is "how to get there". Give each step with 으세요: 내리세요, get off, and 나오세요, come out. 돌다 drops its ㄹ and becomes 도세요, please turn.',
          lines: [
            ['A', '토요일 집들이에 갈게요. 톰 씨 집에 가는 법을 알려 주세요.', 'toyoil jipdeurie galgeyo. tom ssi jibe ganeun beobeul allyeo juseyo.', 'I will come to the housewarming on Saturday. Please tell me how to get to your place.'],
            ['B', '먼저 지하철 이 호선을 타고 시청역에서 내리세요.', 'meonjeo jihacheol i hoseoneul tago sicheongyeogeseo naeriseyo.', 'First take subway line two and get off at City Hall station.'],
            ['A', '몇 번 출구로 나가야 해요?', 'myeot beon chulguro nagaya haeyo?', 'Which exit do I have to go out of?'],
            ['B', '삼 번 출구로 나오세요. 그리고 은행이 보일 때까지 직진하세요.', 'sam beon chulguro naoseyo. geurigo eunhaengi boil ttaekkaji jikjinhaseyo.', 'Come out of exit three. Then go straight until you see the bank.'],
            ['A', '은행에서 어느 쪽으로 가요?', 'eunhaengeseo eoneu jjogeuro gayo?', 'Which way do I go from the bank?'],
            ['B', '은행 앞에서 오른쪽으로 도세요. 빨간 문이 있는 집이 우리 집이에요.', 'eunhaeng apeseo oreunjjogeuro doseyo. ppalgan muni inneun jibi uri jibieyo.', 'Turn right in front of the bank. The house with the red door is my house.']
          ],
          words: [
            ['호선', 'hoseon', 'Subway line'],
            ['출구', 'chulgu', 'Exit'],
            ['돌아요', 'dorayo', 'Turn'],
            ['알려 주세요', 'allyeo juseyo', 'Please tell me / let me know'],
            ['빨간', 'ppalgan', 'Red (before a noun)']
          ]
        },
        {
          title: 'Teach me step by step',
          goal: 'Teach someone a simple recipe from start to finish.',
          note: 'A good explanation mixes what to do and what not to do: 섞으세요, mix it, and 세게 하지 마세요, do not make it strong. 익은 팬케이크 is "a pancake that has cooked through". 으면 gives the moment to act: 구멍이 생기면, when holes appear.',
          lines: [
            ['A', '톰 씨, 팬케이크 만드는 법을 가르쳐 주세요.', 'tom ssi, paenkeikeu mandeuneun beobeul gareuchyeo juseyo.', 'Tom, please teach me how to make pancakes.'],
            ['B', '좋아요. 먼저 밀가루하고 달걀, 우유를 잘 섞으세요.', 'joayo. meonjeo milgaruhago dalgyal, uyureul jal seokkeuseyo.', 'Sure. First mix the flour, egg and milk well.'],
            ['A', '다 섞었어요. 이제 프라이팬에 넣어요?', 'da seokkeosseoyo. ije peuraipaene neoeoyo?', 'I have mixed it all. Do I put it in the frying pan now?'],
            ['B', '네, 하지만 불을 너무 세게 하지 마세요. 약한 불이 좋아요.', 'ne, hajiman bureul neomu sege haji maseyo. yakan buri joayo.', 'Yes, but do not make the heat too strong. Low heat is good.'],
            ['A', '언제 뒤집어야 해요?', 'eonje dwijibeoya haeyo?', 'When do I have to flip it?'],
            ['B', '위에 작은 구멍이 생기면 뒤집으세요. 다 익은 팬케이크는 접시에 담으세요.', 'wie jageun gumeongi saenggimyeon dwijibeuseyo. da igeun paenkeikeuneun jeopsie dameuseyo.', 'Flip it when small holes appear on top. Put the fully cooked pancakes on a plate.']
          ],
          words: [
            ['밀가루', 'milgaru', 'Flour'],
            ['우유', 'uyu', 'Milk'],
            ['섞어요', 'seokkeoyo', 'Mix'],
            ['뒤집어요', 'dwijibeoyo', 'Flip / turn over'],
            ['접시', 'jeopsi', 'Plate']
          ]
        }
      ]
    },
    {
      title: 'At the office',
      lessons: [
        {
          title: 'Why are you so busy?',
          goal: 'Explain why you are busy at work.',
          note: 'The stem of a verb or describing word + 기 때문에 means "because": 회의가 많기 때문에 바빠요, I am busy because there are many meetings. For a reason in the past use 았기/었기 때문에: 시작했기 때문에, because we started.',
          lines: [
            ['A', '톰 씨, 요즘 회사 일이 많아요?', 'tom ssi, yojeum hoesa iri manayo?', 'Tom, do you have a lot of work at the office these days?'],
            ['B', '네, 새 프로젝트를 시작했기 때문에 아주 바빠요.', 'ne, sae peurojekteureul sijakaetgi ttaemune aju bappayo.', 'Yes, I am very busy because we started a new project.'],
            ['A', '그래서 어제도 늦게 퇴근했어요?', 'geuraeseo eojedo neutge toegeunhaesseoyo?', 'Is that why you left work late yesterday too?'],
            ['B', '네, 회의가 많았기 때문에 아홉 시에 집에 갔어요.', 'ne, hoeuiga manatgi ttaemune ahop sie jibe gasseoyo.', 'Yes, I went home at nine because there were a lot of meetings.'],
            ['A', '힘들겠어요. 주말에는 쉴 수 있어요?', 'himdeulgesseoyo. jumareneun swil su isseoyo?', 'That must be hard. Can you rest at the weekend?'],
            ['B', '네, 주말에는 일하지 않기 때문에 푹 쉴 거예요.', 'ne, jumareneun ilhaji anki ttaemune puk swil geoyeyo.', 'Yes, I do not work on weekends, so I am going to get a good rest.']
          ],
          words: [
            ['회의', 'hoeui', 'Meeting'],
            ['프로젝트', 'peurojekteu', 'Project'],
            ['동료', 'dongnyo', 'Colleague'],
            ['야근해요', 'yageunhaeyo', 'Work overtime at night'],
            ['푹 쉬세요', 'puk swiseyo', 'Get a good rest']
          ]
        },
        {
          title: 'The meeting is at two, so...',
          goal: 'Give a reason before a suggestion or a request.',
          note: '으니까 also gives a reason, and it is the one to use before a suggestion or a request: 시간이 있으니까 천천히 하세요, there is time, so take it slowly. After a vowel it is just 니까: 시작하니까.',
          lines: [
            ['A', '톰 씨, 회의가 두 시에 시작하니까 지금 준비해요.', 'tom ssi, hoeuiga du sie sijakanikka jigeum junbihaeyo.', 'Tom, the meeting starts at two, so let\'s get ready now.'],
            ['B', '네. 그런데 자료를 아직 다 못 만들었어요.', 'ne. geureonde jaryoreul ajik da mot mandeureosseoyo.', 'OK. But I have not finished making the materials yet.'],
            ['A', '괜찮아요. 시간이 있으니까 천천히 하세요.', 'gwaenchanayo. sigani isseunikka cheoncheonhi haseyo.', 'It is fine. There is time, so take it slowly.'],
            ['B', '고마워요. 이 부분은 어려우니까 좀 도와주세요.', 'gomawoyo. i bubuneun eoryeounikka jom dowajuseyo.', 'Thank you. This part is difficult, so please help me a little.'],
            ['A', '그럼요. 제가 지금 한가하니까 같이 해요.', 'geureomyo. jega jigeum hangahanikka gachi haeyo.', 'Of course. I am free right now, so let\'s do it together.'],
            ['B', '다 했어요. 이제 두 시니까 회의실에 가요.', 'da haesseoyo. ije du sinikka hoeuisire gayo.', 'All done. It is two o\'clock now, so let\'s go to the meeting room.']
          ],
          words: [
            ['자료', 'jaryo', 'Materials / documents'],
            ['회의실', 'hoeuisil', 'Meeting room'],
            ['준비해요', 'junbihaeyo', 'Prepare / get ready'],
            ['천천히', 'cheoncheonhi', 'Slowly'],
            ['한가해요', 'hangahaeyo', 'Be free / not busy']
          ]
        },
        {
          title: 'Can you finish it by Friday?',
          goal: 'Say what you can and cannot get done by a deadline.',
          note: 'Verb stem + 을 수 있어요 means "can" and 을 수 없어요 means "cannot". After a vowel it is ㄹ 수 있어요: 끝낼 수 있어요, I can finish it. 까지 after a day means "by" that day.',
          lines: [
            ['A', '톰 씨, 이 보고서를 금요일까지 끝낼 수 있어요?', 'tom ssi, i bogoseoreul geumyoilkkaji kkeunnael su isseoyo?', 'Tom, can you finish this report by Friday?'],
            ['B', '금요일은 좀 어려워요. 목요일에 출장을 가기 때문에 시간이 없어요.', 'geumyoireun jom eoryeowoyo. mogyoire chuljangeul gagi ttaemune sigani eopseoyo.', 'Friday is a bit difficult. I have no time because I am going on a business trip on Thursday.'],
            ['A', '그러면 다음 주 월요일까지 할 수 있어요?', 'geureomyeon daeum ju woryoilkkaji hal su isseoyo?', 'Then can you do it by Monday next week?'],
            ['B', '네, 월요일까지는 꼭 끝낼 수 있어요.', 'ne, woryoilkkajineun kkok kkeunnael su isseoyo.', 'Yes, I can definitely finish it by Monday.'],
            ['A', '좋아요. 혼자 할 수 없는 일이 있으면 말하세요.', 'joayo. honja hal su eomneun iri isseumyeon malhaseyo.', 'Good. If there is anything you cannot do alone, tell me.'],
            ['B', '고마워요. 다 쓰면 이메일로 보낼게요.', 'gomawoyo. da sseumyeon imeillo bonaelgeyo.', 'Thank you. When I finish writing it, I will send it by email.']
          ],
          words: [
            ['보고서', 'bogoseo', 'Report'],
            ['출장', 'chuljang', 'Business trip'],
            ['끝내요', 'kkeunnaeyo', 'Finish (something)'],
            ['이메일', 'imeil', 'Email'],
            ['까지', 'kkaji', 'Until / by']
          ]
        },
        {
          title: 'I am writing it, but...',
          goal: 'Set the scene before you ask for help or add a "but".',
          note: '는데 gives the background first and then the real point, often a question, a request or a "but". Verbs take 는데 (쓰고 있는데), describing words take 은데 or ㄴ데 (어려운데), and the past is 았는데/었는데 (썼는데).',
          lines: [
            ['A', '톰 씨, 지금 뭐 해요?', 'tom ssi, jigeum mwo haeyo?', 'Tom, what are you doing right now?'],
            ['B', '이메일을 쓰고 있는데 한국어가 너무 어려워요.', 'imeireul sseugo inneunde hangugeoga neomu eoryeowoyo.', 'I am writing an email, but the Korean is too hard.'],
            ['A', '저는 지금 시간이 있는데 좀 도와줄까요?', 'jeoneun jigeum sigani inneunde jom dowajulkkayo?', 'I have time right now. Shall I help you a little?'],
            ['B', '정말요? 여기 썼는데 이 문장이 맞아요?', 'jeongmaryo? yeogi sseonneunde i munjangi majayo?', 'Really? I wrote it here. Is this sentence right?'],
            ['A', '뜻은 맞는데 조금 딱딱해요. 이렇게 쓰세요.', 'tteuseun manneunde jogeum ttakttakaeyo. ireoke sseuseyo.', 'The meaning is right, but it is a little stiff. Write it like this.'],
            ['B', '아, 이제 알겠어요. 한국어 이메일은 어려운데 재미있어요.', 'a, ije algesseoyo. hangugeo imeireun eoryeounde jaemiisseoyo.', 'Ah, now I get it. Korean emails are hard, but they are fun.']
          ],
          words: [
            ['문장', 'munjang', 'Sentence'],
            ['맞아요', 'majayo', 'Be right / correct'],
            ['틀려요', 'teullyeoyo', 'Be wrong'],
            ['딱딱해요', 'ttakttakaeyo', 'Be stiff / hard'],
            ['이렇게', 'ireoke', 'Like this']
          ]
        },
        {
          title: 'Try using this program',
          goal: 'Ask if someone has tried something and tell them to give it a go.',
          note: 'Verb + 아/어 보다 means "try doing". 써 보세요 is "try using it", and 써 봤어요? asks "have you tried using it?". 한번 in front makes it sound like "just give it a go".',
          lines: [
            ['A', '톰 씨, 이 프로그램을 써 봤어요?', 'tom ssi, i peurogeuraemeul sseo bwasseoyo?', 'Tom, have you tried using this program?'],
            ['B', '아니요, 아직 안 써 봤어요. 어려워요?', 'aniyo, ajik an sseo bwasseoyo. eoryeowoyo?', 'No, I have not tried it yet. Is it hard?'],
            ['A', '아니요, 쉬우니까 한번 써 보세요.', 'aniyo, swiunikka hanbeon sseo boseyo.', 'No, it is easy, so give it a try.'],
            ['B', '네. 그런데 파일을 열었는데 저장할 수 없어요.', 'ne. geureonde paireul yeoreonneunde jeojanghal su eopseoyo.', 'OK. But I opened the file and I cannot save it.'],
            ['A', '여기 이 버튼을 눌러 보세요.', 'yeogi i beoteuneul nulleo boseyo.', 'Try pressing this button here.'],
            ['B', '아, 됐어요! 정말 편리하기 때문에 자주 쓸 거예요.', 'a, dwaesseoyo! jeongmal pyeollihagi ttaemune jaju sseul geoyeyo.', 'Oh, it worked! It is really convenient, so I am going to use it often.']
          ],
          words: [
            ['파일', 'pail', 'File'],
            ['저장해요', 'jeojanghaeyo', 'Save'],
            ['버튼', 'beoteun', 'Button'],
            ['눌러요', 'nulleoyo', 'Press'],
            ['편리해요', 'pyeollihaeyo', 'Be convenient']
          ]
        }
      ]
    },
    {
      title: 'Classes and exams',
      lessons: [
        {
          title: 'Why did you choose that subject?',
          goal: 'Say what you studied and why you chose it.',
          note: '기 때문에 answers 왜? (why?) with a clear reason: 좋아했기 때문에 선택했어요, I chose it because I liked it. 못하다 means to be bad at something: 수학을 못해요.',
          lines: [
            ['A', '톰 씨는 대학교에서 뭘 전공했어요?', 'tom ssineun daehakgyoeseo mwol jeongonghaesseoyo?', 'Tom, what did you major in at university?'],
            ['B', '저는 역사를 전공했어요.', 'jeoneun yeoksareul jeongonghaesseoyo.', 'I majored in history.'],
            ['A', '왜 역사를 선택했어요?', 'wae yeoksareul seontaekaesseoyo?', 'Why did you choose history?'],
            ['B', '어릴 때부터 역사책을 좋아했기 때문에 선택했어요.', 'eoril ttaebuteo yeoksachaegeul joahaetgi ttaemune seontaekaesseoyo.', 'I chose it because I have liked history books since I was little.'],
            ['A', '저는 경제를 전공했는데 너무 어려웠어요.', 'jeoneun gyeongjereul jeongonghaenneunde neomu eoryeowosseoyo.', 'I majored in economics, and it was really hard.'],
            ['B', '저는 수학을 못하기 때문에 경제는 공부할 수 없어요.', 'jeoneun suhageul motagi ttaemune gyeongjeneun gongbuhal su eopseoyo.', 'I am bad at maths, so I cannot study economics.']
          ],
          words: [
            ['전공', 'jeongong', 'Major (subject)'],
            ['역사', 'yeoksa', 'History'],
            ['경제', 'gyeongje', 'Economy / economics (as a subject)'],
            ['수학', 'suhak', 'Maths'],
            ['선택해요', 'seontaekaeyo', 'Choose']
          ]
        },
        {
          title: 'The exam is next week, so...',
          goal: 'Suggest how and where to study, with a reason.',
          note: 'Use 으니까 when the reason leads to "let\'s", "shall we" or "please": 시험이 있으니까 같이 공부할까요? 을 수 없으니까 means "since we cannot".',
          lines: [
            ['A', '다음 주에 한국어 시험이 있으니까 같이 공부할까요?', 'daeum jue hangugeo siheomi isseunikka gachi gongbuhalkkayo?', 'We have a Korean exam next week, so shall we study together?'],
            ['B', '좋아요. 도서관은 조용하니까 도서관에서 해요.', 'joayo. doseogwaneun joyonghanikka doseogwaneseo haeyo.', 'Sounds good. The library is quiet, so let\'s do it at the library.'],
            ['A', '그런데 도서관에서는 이야기할 수 없으니까 카페가 어때요?', 'geureonde doseogwaneseoneun iyagihal su eopseunikka kapega eottaeyo?', 'But we cannot talk in the library, so how about a cafe?'],
            ['B', '맞아요. 그럼 학교 앞 카페에서 만나요.', 'majayo. geureom hakgyo ap kapeeseo mannayo.', 'That is true. Then let\'s meet at the cafe in front of the school.'],
            ['A', '단어가 많으니까 단어부터 외워요.', 'daneoga maneunikka daneobuteo oewoyo.', 'There are a lot of words, so let\'s memorize the words first.'],
            ['B', '네. 저는 문법이 약하니까 문법도 좀 가르쳐 주세요.', 'ne. jeoneun munbeobi yakanikka munbeopdo jom gareuchyeo juseyo.', 'OK. I am weak at grammar, so please teach me some grammar too.']
          ],
          words: [
            ['도서관', 'doseogwan', 'Library'],
            ['단어', 'daneo', 'Word / vocabulary'],
            ['문법', 'munbeop', 'Grammar'],
            ['외워요', 'oewoyo', 'Memorize'],
            ['가르쳐요', 'gareuchyeoyo', 'Teach']
          ]
        },
        {
          title: 'What can you do in Korean?',
          goal: 'Say what you can and cannot do in Korean yet.',
          note: '을 수 있는데 joins "I can" to a "but": 읽을 수 있는데 쓸 수 없어요, I can read it but I cannot write it. 아직 with 을 수 없어요 means "cannot yet".',
          lines: [
            ['A', '톰 씨, 이제 한국어 책을 읽을 수 있어요?', 'tom ssi, ije hangugeo chaegeul ilgeul su isseoyo?', 'Tom, can you read Korean books now?'],
            ['B', '쉬운 책은 읽을 수 있는데 신문은 아직 읽을 수 없어요.', 'swiun chaegeun ilgeul su inneunde sinmuneun ajik ilgeul su eopseoyo.', 'I can read easy books, but I cannot read newspapers yet.'],
            ['A', '한국어로 일기도 쓸 수 있어요?', 'hangugeoro ilgido sseul su isseoyo?', 'Can you write a diary in Korean too?'],
            ['B', '네, 매일 쓰기 때문에 실력이 조금씩 늘고 있어요.', 'ne, maeil sseugi ttaemune sillyeogi jogeumssik neulgo isseoyo.', 'Yes, I write every day, so my skills are improving little by little.'],
            ['A', '대단해요! 그럼 한국 뉴스도 알아들을 수 있어요?', 'daedanhaeyo! geureom hanguk nyuseudo aradeureul su isseoyo?', 'That is amazing! Then can you understand the Korean news too?'],
            ['B', '아니요, 너무 빠르니까 아직 알아들을 수 없어요.', 'aniyo, neomu ppareunikka ajik aradeureul su eopseoyo.', 'No, it is too fast, so I cannot understand it yet.']
          ],
          words: [
            ['신문', 'sinmun', 'Newspaper'],
            ['일기', 'ilgi', 'Diary'],
            ['실력', 'sillyeok', 'Skill / ability'],
            ['늘어요', 'neureoyo', 'Improve / increase'],
            ['알아들어요', 'aradeureoyo', 'Understand (what you hear)']
          ]
        },
        {
          title: 'I studied hard, but...',
          goal: 'Talk about how an exam went.',
          note: '았는데/었는데 tells what happened first and then how it turned out: 열심히 공부했는데 어려웠어요, I studied hard, but it was difficult. 시험을 봐요 means to take an exam, and 잘 봤어요 means it went well.',
          lines: [
            ['A', '톰 씨, 어제 시험 잘 봤어요?', 'tom ssi, eoje siheom jal bwasseoyo?', 'Tom, did your exam go well yesterday?'],
            ['B', '아니요. 열심히 공부했는데 문제가 너무 어려웠어요.', 'aniyo. yeolsimhi gongbuhaenneunde munjega neomu eoryeowosseoyo.', 'No. I studied hard, but the questions were too difficult.'],
            ['A', '저도요. 듣기는 괜찮았는데 쓰기 시험을 잘 못 봤어요.', 'jeodoyo. deutgineun gwaenchananneunde sseugi siheomeul jal mot bwasseoyo.', 'Me too. Listening was fine, but I did not do well on the writing test.'],
            ['B', '저는 시간이 모자랐기 때문에 마지막 문제를 못 풀었어요.', 'jeoneun sigani mojaratgi ttaemune majimak munjereul mot pureosseoyo.', 'I could not solve the last question because I ran out of time.'],
            ['A', '결과가 금요일에 나오는데 좀 걱정돼요.', 'gyeolgwaga geumyoire naoneunde jom geokjeongdwaeyo.', 'The results come out on Friday, and I am a little worried.'],
            ['B', '걱정하지 마세요. 다음에는 더 잘 볼 수 있어요.', 'geokjeonghaji maseyo. daeumeneun deo jal bol su isseoyo.', 'Do not worry. We can do better next time.']
          ],
          words: [
            ['문제', 'munje', 'Problem / test question'],
            ['결과', 'gyeolgwa', 'Result'],
            ['열심히', 'yeolsimhi', 'Hard / diligently'],
            ['모자라요', 'mojarayo', 'Not be enough'],
            ['걱정돼요', 'geokjeongdwaeyo', 'Be worried']
          ]
        },
        {
          title: 'Try studying this way',
          goal: 'Give study advice and say what you have already tried.',
          note: '아/어 보세요 is a gentle way to give advice: 읽어 보세요, try reading it. 안 해 봤어요 means "I have not tried it", and 해 볼게요 means "I will give it a try".',
          lines: [
            ['A', '영어 단어를 외우는데 자꾸 잊어버려요. 좋은 방법이 있어요?', 'yeongeo daneoreul oeuneunde jakku ijeobeoryeoyo. joeun bangbeobi isseoyo?', 'I am memorizing English words, but I keep forgetting them. Is there a good method?'],
            ['B', '저는 카드를 만들어서 외워요. 한번 만들어 보세요.', 'jeoneun kadeureul mandeureoseo oewoyo. hanbeon mandeureo boseyo.', 'I make cards and memorize with them. Try making some.'],
            ['A', '카드는 만들어 봤는데 저한테는 안 맞았어요.', 'kadeuneun mandeureo bwanneunde jeohanteneun an majasseoyo.', 'I tried making cards, but they did not suit me.'],
            ['B', '그러면 단어를 소리 내서 읽어 보세요.', 'geureomyeon daneoreul sori naeseo ilgeo boseyo.', 'Then try reading the words out loud.'],
            ['A', '그건 아직 안 해 봤어요. 오늘 밤에 해 볼게요.', 'geugeon ajik an hae bwasseoyo. oneul bame hae bolgeyo.', 'I have not tried that yet. I will try it tonight.'],
            ['B', '매일 십 분만 해도 괜찮으니까 꼭 해 보세요.', 'maeil sip bunman haedo gwaenchaneunikka kkok hae boseyo.', 'Even just ten minutes a day is fine, so make sure you try it.']
          ],
          words: [
            ['방법', 'bangbeop', 'Method / way'],
            ['잊어버려요', 'ijeobeoryeoyo', 'Forget'],
            ['자꾸', 'jakku', 'Again and again'],
            ['소리', 'sori', 'Sound / voice'],
            ['복습해요', 'bokseupaeyo', 'Review (what you studied)']
          ]
        }
      ]
    },
    {
      title: 'Explaining yourself',
      lessons: [
        {
          title: 'Why were you late?',
          goal: 'Apologise for being late and explain what happened.',
          note: 'For a reason in the past, put 았/었 before 기 때문에: 고장 났기 때문에 늦었어요, I was late because it broke down. 쯤 after an amount means "about": 삼십 분쯤.',
          lines: [
            ['A', '톰 씨, 오늘 왜 늦었어요?', 'tom ssi, oneul wae neujeosseoyo?', 'Tom, why were you late today?'],
            ['B', '죄송해요. 지하철이 고장 났기 때문에 늦었어요.', 'joesonghaeyo. jihacheori gojang natgi ttaemune neujeosseoyo.', 'I am sorry. I was late because the subway broke down.'],
            ['A', '아, 그랬어요? 얼마나 기다렸어요?', 'a, geuraesseoyo? eolmana gidaryeosseoyo?', 'Oh, is that what happened? How long did you wait?'],
            ['B', '삼십 분쯤 기다렸어요. 사람이 너무 많았기 때문에 버스도 탈 수 없었어요.', 'samsip bunjjeum gidaryeosseoyo. sarami neomu manatgi ttaemune beoseudo tal su eopseosseoyo.', 'I waited about thirty minutes. I could not take a bus either because there were too many people.'],
            ['A', '고생했어요. 회의는 아직 시작 안 했으니까 괜찮아요.', 'gosaenghaesseoyo. hoeuineun ajik sijak an haesseunikka gwaenchanayo.', 'You had a hard time. The meeting has not started yet, so it is fine.'],
            ['B', '다행이에요. 내일부터는 더 일찍 나올게요.', 'dahaengieyo. naeilbuteoneun deo iljjik naolgeyo.', 'That is a relief. From tomorrow I will leave home earlier.']
          ],
          words: [
            ['고장 났어요', 'gojang nasseoyo', 'It broke down'],
            ['지각해요', 'jigakaeyo', 'Be late (for work or school)'],
            ['길이 막혀요', 'giri makyeoyo', 'The traffic is bad'],
            ['다행이에요', 'dahaengieyo', 'That is a relief'],
            ['쯤', 'jjeum', 'About / around']
          ]
        },
        {
          title: 'You are sick, so go home',
          goal: 'Talk about being unwell at work and what to do about it.',
          note: '으니까 often comes before 으세요 or 지 마세요: 몸이 제일 중요하니까 병원에 가세요, your health matters most, so go to the hospital. With 을 수 있다 it becomes 을 수 있으니까, "since I can".',
          lines: [
            ['A', '톰 씨, 괜찮아요? 어디 아파요?', 'tom ssi, gwaenchanayo? eodi apayo?', 'Tom, are you OK? Are you sick?'],
            ['B', '네, 아침부터 열이 나고 머리가 아파요.', 'ne, achimbuteo yeori nago meoriga apayo.', 'Yes, I have had a fever and a headache since this morning.'],
            ['A', '그러면 일은 제가 할 수 있으니까 일찍 퇴근하세요.', 'geureomyeon ireun jega hal su isseunikka iljjik toegeunhaseyo.', 'Then I can do the work, so go home early.'],
            ['B', '고마워요. 그런데 오후에 손님이 오니까 그때까지 있을게요.', 'gomawoyo. geureonde ohue sonnimi onikka geuttaekkaji isseulgeyo.', 'Thank you. But a client is coming this afternoon, so I will stay until then.'],
            ['A', '아니에요. 몸이 제일 중요하니까 지금 병원에 가세요.', 'anieyo. momi jeil jungyohanikka jigeum byeongwone gaseyo.', 'No. Your health is the most important thing, so go to the hospital now.'],
            ['B', '알겠어요. 내일은 꼭 나올 수 있으니까 걱정하지 마세요.', 'algesseoyo. naeireun kkok naol su isseunikka geokjeonghaji maseyo.', 'All right. I can definitely come in tomorrow, so do not worry.']
          ],
          words: [
            ['열이 나요', 'yeori nayo', 'Have a fever'],
            ['손님', 'sonnim', 'Guest / customer'],
            ['중요해요', 'jungyohaeyo', 'Be important'],
            ['병원', 'byeongwon', 'Hospital'],
            ['휴가', 'hyuga', 'Time off / holiday']
          ]
        },
        {
          title: 'Sorry, I cannot make it',
          goal: 'Turn down an invitation politely and give your reason.',
          note: '갈 수 없어요 means "I cannot go". Saying 죄송해요 first and then the reason with 기 때문에 makes a polite no. 회식 is a meal out with your colleagues.',
          lines: [
            ['A', '톰 씨, 오늘 저녁 회식에 올 수 있어요?', 'tom ssi, oneul jeonyeok hoesige ol su isseoyo?', 'Tom, can you come to the team dinner tonight?'],
            ['B', '죄송해요. 오늘은 갈 수 없어요.', 'joesonghaeyo. oneureun gal su eopseoyo.', 'I am sorry. I cannot go today.'],
            ['A', '왜요? 무슨 일이 있어요?', 'waeyo? museun iri isseoyo?', 'Why? Is something the matter?'],
            ['B', '내일 아침에 발표가 있기 때문에 오늘 밤에 연습해야 해요.', 'naeil achime balpyoga itgi ttaemune oneul bame yeonseupaeya haeyo.', 'I have a presentation tomorrow morning, so I have to practise tonight.'],
            ['A', '아, 그래요? 그럼 다음 회식에는 올 수 있어요?', 'a, geuraeyo? geureom daeum hoesigeneun ol su isseoyo?', 'Oh, I see. Then can you come to the next team dinner?'],
            ['B', '네, 다음에는 발표가 없으니까 꼭 갈게요.', 'ne, daeumeneun balpyoga eopseunikka kkok galgeyo.', 'Yes, I have no presentation next time, so I will definitely go.']
          ],
          words: [
            ['회식', 'hoesik', 'Team dinner (with colleagues)'],
            ['발표', 'balpyo', 'Presentation'],
            ['연습해요', 'yeonseupaeyo', 'Practice'],
            ['참석해요', 'chamseokaeyo', 'Attend'],
            ['무슨 일이 있어요?', 'museun iri isseoyo?', 'Is something the matter?']
          ]
        },
        {
          title: 'I have a favour to ask',
          goal: 'Lead into a request politely and explain a small problem.',
          note: 'Starting with 는데 softens a request: 부탁이 하나 있는데 지금 시간 괜찮아요? I have a favour to ask, is now a good time? 있다 and 없다 always take 는데: 있는데, 없는데.',
          lines: [
            ['A', '톰 씨, 무슨 일이에요?', 'tom ssi, museun irieyo?', 'Tom, what is it?'],
            ['B', '부탁이 하나 있는데 지금 시간 괜찮아요?', 'butagi hana inneunde jigeum sigan gwaenchanayo?', 'I have a favour to ask. Is now a good time?'],
            ['A', '네, 괜찮아요. 말해 보세요.', 'ne, gwaenchanayo. malhae boseyo.', 'Yes, it is fine. Go ahead and tell me.'],
            ['B', '복사를 해야 하는데 복사기가 안 돼요.', 'boksareul haeya haneunde boksagiga an dwaeyo.', 'I have to make copies, but the photocopier is not working.'],
            ['A', '그건 고장 났어요. 삼 층에도 있는데 거기에서 하세요.', 'geugeon gojang nasseoyo. sam cheungedo inneunde geogieseo haseyo.', 'That one is broken. There is one on the third floor too, so do it there.'],
            ['B', '고마워요. 그리고 종이가 없는데 어디에 있어요?', 'gomawoyo. geurigo jongiga eomneunde eodie isseoyo?', 'Thank you. And there is no paper. Where is it?']
          ],
          words: [
            ['부탁', 'butak', 'Favour / request'],
            ['복사기', 'boksagi', 'Photocopier'],
            ['복사해요', 'boksahaeyo', 'Make a copy'],
            ['종이', 'jongi', 'Paper'],
            ['사용해요', 'sayonghaeyo', 'Use']
          ]
        },
        {
          title: 'Have you tried talking to them?',
          goal: 'Give advice to someone who is having a hard time at work.',
          note: '해 봤어요? asks whether someone has tried something, and 해 보세요 suggests they try it. 이야기해 볼게요 means "I will try talking".',
          lines: [
            ['A', '요즘 일이 너무 많아서 힘들어요.', 'yojeum iri neomu manaseo himdeureoyo.', 'I have too much work these days, and it is hard.'],
            ['B', '팀장님한테 이야기해 봤어요?', 'timjangnimhante iyagihae bwasseoyo?', 'Have you tried talking to the team leader?'],
            ['A', '아니요, 아직 안 해 봤어요. 요즘 회사가 바쁘기 때문에 말하기 어려워요.', 'aniyo, ajik an hae bwasseoyo. yojeum hoesaga bappeugi ttaemune malhagi eoryeowoyo.', 'No, I have not tried yet. The company is busy these days, so it is hard to say.'],
            ['B', '혼자 다 할 수 없으니까 꼭 이야기해 보세요.', 'honja da hal su eopseunikka kkok iyagihae boseyo.', 'You cannot do it all alone, so make sure you try talking to them.'],
            ['A', '맞아요. 내일 아침에 이야기해 볼게요.', 'majayo. naeil achime iyagihae bolgeyo.', 'You are right. I will try talking tomorrow morning.'],
            ['B', '잘 생각했어요. 저도 도울 수 있으니까 힘내세요.', 'jal saenggakaesseoyo. jeodo doul su isseunikka himnaeseyo.', 'Good thinking. I can help too, so hang in there.']
          ],
          words: [
            ['팀장님', 'timjangnim', 'Team leader'],
            ['이야기해요', 'iyagihaeyo', 'Talk / tell'],
            ['혼자', 'honja', 'Alone'],
            ['힘내세요', 'himnaeseyo', 'Hang in there / cheer up'],
            ['스트레스', 'seuteureseu', 'Stress']
          ]
        }
      ]
    },
    {
      title: 'Telling your story',
      lessons: [
        {
          title: 'Why did you quit?',
          goal: 'Tell the story of a past job and give your reasons.',
          note: 'When you tell a story, 았기/었기 때문에 links what happened to its cause: 멀었기 때문에 그만뒀어요, I quit because it was far. Two reasons can be joined with 고 before 기 때문에: 가깝고 사람들이 친절하기 때문에.',
          lines: [
            ['A', '톰 씨, 전 회사는 왜 그만뒀어요?', 'tom ssi, jeon hoesaneun wae geumandwosseoyo?', 'Tom, why did you quit your last company?'],
            ['B', '일은 재미있었는데 집에서 너무 멀었기 때문에 그만뒀어요.', 'ireun jaemiisseonneunde jibeseo neomu meoreotgi ttaemune geumandwosseoyo.', 'The work was interesting, but I quit because it was too far from home.'],
            ['A', '얼마나 멀었어요?', 'eolmana meoreosseoyo?', 'How far was it?'],
            ['B', '회사까지 두 시간이 걸렸기 때문에 매일 아침 피곤했어요.', 'hoesakkaji du sigani geollyeotgi ttaemune maeil achim pigonhaesseoyo.', 'It took two hours to get to work, so I was tired every morning.'],
            ['A', '지금 회사는 어때요?', 'jigeum hoesaneun eottaeyo?', 'How is your company now?'],
            ['B', '가깝고 사람들이 친절하기 때문에 아주 만족해요.', 'gakkapgo saramdeuri chinjeolhagi ttaemune aju manjokaeyo.', 'It is close and the people are kind, so I am very satisfied.']
          ],
          words: [
            ['그만둬요', 'geumandwoyo', 'Quit'],
            ['멀어요', 'meoreoyo', 'Be far'],
            ['가까워요', 'gakkawoyo', 'Be close'],
            ['걸려요', 'geollyeoyo', 'Take (time)'],
            ['만족해요', 'manjokaeyo', 'Be satisfied']
          ]
        },
        {
          title: 'What do you think?',
          goal: 'Give your opinion about work and back it up with a reason.',
          note: 'An opinion sounds stronger with a reason: 잘 도와주니까 일하기 편해요, they help a lot, so it is easy to work. To agree, say 저도 그렇게 생각해요, I think so too.',
          lines: [
            ['A', '톰 씨, 한국 회사에서 일하는 것이 어때요?', 'tom ssi, hanguk hoesaeseo ilhaneun geosi eottaeyo?', 'Tom, what is it like working at a Korean company?'],
            ['B', '제 생각에는 좋은 점이 많아요. 동료들이 잘 도와주니까 일하기 편해요.', 'je saenggageneun joeun jeomi manayo. dongnyodeuri jal dowajunikka ilhagi pyeonhaeyo.', 'In my opinion, there are many good points. My colleagues help a lot, so it is easy to work.'],
            ['A', '힘든 점은 없어요?', 'himdeun jeomeun eopseoyo?', 'Is there nothing hard about it?'],
            ['B', '있어요. 회의가 길고 자주 있으니까 좀 힘들어요.', 'isseoyo. hoeuiga gilgo jaju isseunikka jom himdeureoyo.', 'There is. The meetings are long and frequent, so it is a bit hard.'],
            ['A', '저도 그렇게 생각해요. 회의는 짧은 것이 좋으니까 팀장님한테 말해 볼까요?', 'jeodo geureoke saenggakaeyo. hoeuineun jjalbeun geosi joeunikka timjangnimhante malhae bolkkayo?', 'I think so too. Short meetings are good, so shall we try telling the team leader?'],
            ['B', '좋은 생각이에요. 혼자 말하기 어려우니까 같이 가요.', 'joeun saenggagieyo. honja malhagi eoryeounikka gachi gayo.', 'That is a good idea. It is hard to say it alone, so let\'s go together.']
          ],
          words: [
            ['좋은 점', 'joeun jeom', 'Good point'],
            ['나쁜 점', 'nappeun jeom', 'Bad point'],
            ['의견', 'uigyeon', 'Opinion'],
            ['저도 그렇게 생각해요', 'jeodo geureoke saenggakaeyo', 'I think so too'],
            ['좋은 생각이에요', 'joeun saenggagieyo', 'That is a good idea']
          ]
        },
        {
          title: 'A job interview',
          goal: 'Introduce yourself and say what you can do in a job interview.',
          note: '을 수 있고 joins two things you can do: 이메일을 쓸 수 있고 전화도 받을 수 있어요, I can write emails and answer the phone too. 동안 after a length of time means "for": 오 년 동안.',
          lines: [
            ['A', '자기소개를 좀 해 주세요.', 'jagisogaereul jom hae juseyo.', 'Please introduce yourself.'],
            ['B', '저는 톰이에요. 영국에서 왔고 오 년 동안 은행에서 일했어요.', 'jeoneun tomieyo. yeonggugeseo watgo o nyeon dongan eunhaengeseo ilhaesseoyo.', 'I am Tom. I am from the UK and I worked at a bank for five years.'],
            ['A', '한국어로 일할 수 있어요?', 'hangugeoro ilhal su isseoyo?', 'Can you work in Korean?'],
            ['B', '네, 한국어로 이메일을 쓸 수 있고 전화도 받을 수 있어요.', 'ne, hangugeoro imeireul sseul su itgo jeonhwado badeul su isseoyo.', 'Yes, I can write emails in Korean and I can answer the phone too.'],
            ['A', '좋아요. 다음 달부터 일을 시작할 수 있어요?', 'joayo. daeum dalbuteo ireul sijakal su isseoyo?', 'Good. Can you start work from next month?'],
            ['B', '네, 지금 일을 하지 않기 때문에 바로 시작할 수 있어요.', 'ne, jigeum ireul haji anki ttaemune baro sijakal su isseoyo.', 'Yes, I am not working right now, so I can start right away.']
          ],
          words: [
            ['면접', 'myeonjeop', 'Job interview'],
            ['자기소개', 'jagisogae', 'Self-introduction'],
            ['경험', 'gyeongheom', 'Experience'],
            ['이력서', 'iryeokseo', 'Resume'],
            ['바로', 'baro', 'Right away']
          ]
        },
        {
          title: 'So what happened?',
          goal: 'Retell something that happened to you, step by step.',
          note: 'In a story, 았는데/었는데 sets up each step before what came next: 회사에 갔는데 사람이 많았어요, I went to the company, and there were a lot of people. 처음에는 means "at first".',
          lines: [
            ['A', '톰 씨, 어제 면접은 어땠어요?', 'tom ssi, eoje myeonjeobeun eottaesseoyo?', 'Tom, how was the interview yesterday?'],
            ['B', '아침에 회사에 갔는데 사람이 정말 많았어요.', 'achime hoesae ganneunde sarami jeongmal manasseoyo.', 'I went to the company in the morning, and there were really a lot of people.'],
            ['A', '그래서 오래 기다렸어요?', 'geuraeseo orae gidaryeosseoyo?', 'So did you wait a long time?'],
            ['B', '네, 한 시간쯤 기다렸는데 너무 긴장됐어요.', 'ne, han siganjjeum gidaryeonneunde neomu ginjangdwaesseoyo.', 'Yes, I waited about an hour, and I was so nervous.'],
            ['A', '질문은 어려웠어요?', 'jilmuneun eoryeowosseoyo?', 'Were the questions hard?'],
            ['B', '처음에는 어려웠는데 준비를 많이 했기 때문에 잘 대답할 수 있었어요.', 'cheoeumeneun eoryeowonneunde junbireul mani haetgi ttaemune jal daedapal su isseosseoyo.', 'They were hard at first, but I had prepared a lot, so I was able to answer well.']
          ],
          words: [
            ['질문', 'jilmun', 'Question (that someone asks)'],
            ['대답해요', 'daedapaeyo', 'Answer'],
            ['긴장돼요', 'ginjangdwaeyo', 'Be nervous'],
            ['처음', 'cheoeum', 'First / beginning'],
            ['오래', 'orae', 'For a long time']
          ]
        },
        {
          title: 'Have you tried working here?',
          goal: 'Describe an experience, say what you thought of it and recommend it.',
          note: '해 봤어요 tells about something you have tried: 카페에서 일해 봤어요, I have tried working at a cafe. After telling how it went, recommend it with 해 보세요.',
          lines: [
            ['A', '톰 씨, 한국에서 아르바이트를 해 봤어요?', 'tom ssi, hangugeseo areubaiteureul hae bwasseoyo?', 'Tom, have you tried a part-time job in Korea?'],
            ['B', '네, 작년에 카페에서 일해 봤어요.', 'ne, jangnyeone kapeeseo ilhae bwasseoyo.', 'Yes, I tried working at a cafe last year.'],
            ['A', '어땠어요? 힘들었어요?', 'eottaesseoyo? himdeureosseoyo?', 'How was it? Was it hard?'],
            ['B', '처음에는 주문을 알아들을 수 없었기 때문에 힘들었어요.', 'cheoeumeneun jumuneul aradeureul su eopseotgi ttaemune himdeureosseoyo.', 'At first it was hard because I could not understand the orders.'],
            ['A', '그래도 한국어 공부에 도움이 됐어요?', 'geuraedo hangugeo gongbue doumi dwaesseoyo?', 'Even so, did it help your Korean study?'],
            ['B', '네, 한국어가 많이 늘었어요. 재미있으니까 민지 씨도 한번 해 보세요.', 'ne, hangugeoga mani neureosseoyo. jaemiisseunikka minji ssido hanbeon hae boseyo.', 'Yes, my Korean improved a lot. It is fun, so you should give it a try too, Minji.']
          ],
          words: [
            ['아르바이트', 'areubaiteu', 'Part-time job'],
            ['주문', 'jumun', 'Order'],
            ['배워요', 'baewoyo', 'Learn'],
            ['도움이 돼요', 'doumi dwaeyo', 'Be helpful'],
            ['한번 해 보세요', 'hanbeon hae boseyo', 'Give it a try']
          ]
        }
      ]
    },
    {
      title: 'Speaking politely to elders',
      lessons: [
        {
          title: 'Is your grandmother at home?',
          goal: 'Ask politely whether an older person is at home and what they like.',
          note: 'When you talk about someone older or respected, 께서 replaces 이/가 and 계세요 replaces 있어요. Adding 으세요 or 세요 to a verb shows the same respect: 좋아해요 becomes 좋아하세요.',
          lines: [
            ['A', '톰 씨, 이번 토요일에 우리 집에 올래요?', 'tom ssi, ibeon toyoire uri jibe ollaeyo?', 'Tom, do you want to come to my house this Saturday?'],
            ['B', '네, 좋아요. 부모님께서도 집에 계세요?', 'ne, joayo. bumonimkkeseodo jibe gyeseyo?', 'Yes, sounds good. Will your parents be at home too?'],
            ['A', '네, 부모님도 계시고 할머니께서도 계세요.', 'ne, bumonimdo gyesigo halmeonikkeseodo gyeseyo.', 'Yes, my parents will be there, and my grandmother too.'],
            ['B', '할머니께서는 무엇을 좋아하세요?', 'halmeonikkeseoneun mueoseul joahaseyo?', 'What does your grandmother like?'],
            ['A', '할머니께서는 과일을 좋아하세요.', 'halmeonikkeseoneun gwaireul joahaseyo.', 'My grandmother likes fruit.'],
            ['B', '그럼 과일을 사서 갈게요.', 'geureom gwaireul saseo galgeyo.', 'Then I will buy some fruit and bring it.']
          ],
          words: [
            ['할머니', 'halmeoni', 'Grandmother'],
            ['할아버지', 'harabeoji', 'Grandfather'],
            ['어른', 'eoreun', 'Elder / adult'],
            ['계세요', 'gyeseyo', 'Is there / stays (respectful)'],
            ['과일', 'gwail', 'Fruit']
          ]
        },
        {
          title: 'Asking about name, age and home',
          goal: 'Ask about an older person\'s name, age and home with the respectful words.',
          note: '성함 is the respectful word for 이름, 연세 for 나이 and 댁 for 집. Ask with 어떻게 되세요?: 연세가 어떻게 되세요? means "May I ask his age?". 살아요 becomes 사세요.',
          lines: [
            ['A', '이 사진 좀 보세요. 우리 할아버지세요.', 'i sajin jom boseyo. uri harabeojiseyo.', 'Take a look at this photo. This is my grandfather.'],
            ['B', '멋있으세요. 연세가 어떻게 되세요?', 'meosisseuseyo. yeonsega eotteoke doeseyo?', 'He looks great. How old is he?'],
            ['A', '올해 여든이세요. 부산에 사세요.', 'olhae yeodeuniseyo. busane saseyo.', 'He is eighty this year. He lives in Busan.'],
            ['B', '할아버지 댁에 자주 가요?', 'harabeoji daege jaju gayo?', 'Do you often go to your grandfather\'s home?'],
            ['A', '네, 자주 가요. 톰 씨 할아버지 성함은 어떻게 되세요?', 'ne, jaju gayo. tom ssi harabeoji seonghameun eotteoke doeseyo?', 'Yes, I go often. What is your grandfather\'s name, Tom?'],
            ['B', '우리 할아버지 성함은 존이세요.', 'uri harabeoji seonghameun joniseyo.', 'My grandfather\'s name is John.']
          ],
          words: [
            ['성함', 'seongham', 'Name (respectful)'],
            ['연세', 'yeonse', 'Age (respectful)'],
            ['댁', 'daek', 'Home (respectful)'],
            ['나이', 'nai', 'Age'],
            ['여든', 'yeodeun', 'Eighty']
          ]
        },
        {
          title: 'Did you sleep well?',
          goal: 'Greet an elder in the morning and invite them to eat.',
          note: '주무세요 is the respectful word for 자요, and 드세요 for 먹어요 or 마셔요. Use them about elders, never about yourself: 저는 먹어요, 할머니는 드세요.',
          lines: [
            ['A', '톰 씨, 잘 잤어요?', 'tom ssi, jal jasseoyo?', 'Tom, did you sleep well?'],
            ['B', '네, 잘 잤어요. 할머니도 안녕히 주무셨어요?', 'ne, jal jasseoyo. halmeonido annyeonghi jumusyeosseoyo?', 'Yes, I slept well. Did you sleep well too, Grandmother?'],
            ['A', '네, 잘 잤어요. 이제 아침 먹어요.', 'ne, jal jasseoyo. ije achim meogeoyo.', 'Yes, I slept well. Let\'s have breakfast now.'],
            ['B', '와, 이걸 다 할머니께서 만드셨어요?', 'wa, igeol da halmeonikkeseo mandeusyeosseoyo?', 'Wow, did you make all this, Grandmother?'],
            ['A', '네, 아침에 만들었어요. 많이 먹어요.', 'ne, achime mandeureosseoyo. mani meogeoyo.', 'Yes, I made it this morning. Eat plenty.'],
            ['B', '잘 먹겠습니다. 할머니도 많이 드세요.', 'jal meokgetseumnida. halmeonido mani deuseyo.', 'Thank you for the food. Please eat plenty too, Grandmother.']
          ],
          words: [
            ['주무세요', 'jumuseyo', 'Sleep (respectful)'],
            ['드세요', 'deuseyo', 'Eat / drink (respectful)'],
            ['안녕히 주무세요', 'annyeonghi jumuseyo', 'Good night (to an elder)'],
            ['식사', 'siksa', 'Meal'],
            ['아침', 'achim', 'Breakfast / morning']
          ]
        },
        {
          title: 'A present for Grandmother',
          goal: 'Say you are giving something to an elder and hand it over politely.',
          note: '드려요 is the humble word for 줘요 when you give to an elder, and 께 replaces 에게 or 한테: 할머니께 드려요. In Korea you hand things to elders with both hands.',
          lines: [
            ['A', '톰 씨, 그게 뭐예요?', 'tom ssi, geuge mwoyeyo?', 'Tom, what is that?'],
            ['B', '할머니께 드릴 선물이에요.', 'halmeonikke deuril seonmurieyo.', 'It is a present to give to your grandmother.'],
            ['A', '와, 꽃이에요? 할머니께서 꽃을 정말 좋아하세요.', 'wa, kkochieyo? halmeonikkeseo kkocheul jeongmal joahaseyo.', 'Wow, are they flowers? My grandmother really likes flowers.'],
            ['B', '다행이에요. 제가 직접 드려도 돼요?', 'dahaengieyo. jega jikjeop deuryeodo dwaeyo?', 'That is a relief. May I give them to her myself?'],
            ['A', '그럼요. 두 손으로 드리세요.', 'geureomyo. du soneuro deuriseyo.', 'Of course. Give them with both hands.'],
            ['B', '네, 알겠어요. 할머니, 이거 받으세요.', 'ne, algesseoyo. halmeoni, igeo badeuseyo.', 'Okay, I understand. Grandmother, please take this.']
          ],
          words: [
            ['드려요', 'deuryeoyo', 'Give (to an elder)'],
            ['꽃', 'kkot', 'Flower'],
            ['두 손', 'du son', 'Both hands'],
            ['직접', 'jikjeop', 'Myself / in person'],
            ['받아요', 'badayo', 'Receive']
          ]
        },
        {
          title: 'Who is older?',
          goal: 'Compare two people with 보다.',
          note: '보다 after a noun means "than": 어머니보다 세 살 많으세요 means "he is three years older than my mother". 더, more, is often added before the describing word.',
          lines: [
            ['A', '톰 씨 아버지는 연세가 어떻게 되세요?', 'tom ssi abeojineun yeonsega eotteoke doeseyo?', 'How old is your father, Tom?'],
            ['B', '올해 예순다섯이세요. 어머니보다 세 살 많으세요.', 'olhae yesundaseosiseyo. eomeoniboda se sal maneuseyo.', 'He is sixty-five this year. He is three years older than my mother.'],
            ['A', '우리 아버지보다 다섯 살 많으세요.', 'uri abeojiboda daseot sal maneuseyo.', 'He is five years older than my father.'],
            ['B', '민지 씨 아버지는 정말 젊으세요.', 'minji ssi abeojineun jeongmal jeolmeuseyo.', 'Your father is really young, Minji.'],
            ['A', '고마워요. 그런데 아버지보다 할머니께서 더 건강하세요.', 'gomawoyo. geureonde abeojiboda halmeonikkeseo deo geonganghaseyo.', 'Thank you. But my grandmother is healthier than my father.'],
            ['B', '맞아요. 할머니께서 저보다 더 빨리 걸으세요.', 'majayo. halmeonikkeseo jeoboda deo ppalli georeuseyo.', 'That is true. She walks faster than I do.']
          ],
          words: [
            ['젊어요', 'jeolmeoyo', 'Young (of an adult)'],
            ['건강해요', 'geonganghaeyo', 'Healthy'],
            ['빨리', 'ppalli', 'Quickly'],
            ['천천히', 'cheoncheonhi', 'Slowly'],
            ['예순', 'yesun', 'Sixty']
          ]
        }
      ]
    },
    {
      title: 'Seollal, the Lunar New Year',
      lessons: [
        {
          title: 'What is Seollal?',
          goal: 'Ask and explain what families do at Lunar New Year.',
          note: '설날 is Lunar New Year, one of Korea\'s two biggest holidays. Families travel to their hometown and gather at the home of the oldest relatives. 기다리고 계세요 is the respectful form of 기다리고 있어요.',
          lines: [
            ['A', '톰 씨, 다음 주가 설날이에요.', 'tom ssi, daeum juga seollarieyo.', 'Tom, next week is Seollal.'],
            ['B', '설날에는 보통 뭐 해요?', 'seollareneun botong mwo haeyo?', 'What do you usually do on Seollal?'],
            ['A', '고향에 가서 가족을 만나요. 할아버지께서 우리를 기다리고 계세요.', 'gohyange gaseo gajogeul mannayo. harabeojikkeseo urireul gidarigo gyeseyo.', 'We go to our hometown and see our family. My grandfather is waiting for us.'],
            ['B', '할아버지께서는 어디에 사세요?', 'harabeojikkeseoneun eodie saseyo?', 'Where does your grandfather live?'],
            ['A', '부산에 사세요. 설날에는 친척들이 모두 할아버지 댁에 모여요.', 'busane saseyo. seollareneun chincheokdeuri modu harabeoji daege moyeoyo.', 'He lives in Busan. On Seollal all our relatives gather at his home.'],
            ['B', '재미있을 거예요. 잘 다녀오세요.', 'jaemiisseul geoyeyo. jal danyeooseyo.', 'That will be fun. Have a good trip.']
          ],
          words: [
            ['설날', 'seollal', 'Lunar New Year'],
            ['고향', 'gohyang', 'Hometown'],
            ['친척', 'chincheok', 'Relative'],
            ['모여요', 'moyeoyo', 'Gather'],
            ['명절', 'myeongjeol', 'Traditional holiday']
          ]
        },
        {
          title: 'The New Year\'s bow',
          goal: 'Explain the New Year\'s bow and what elders give in return.',
          note: '세배 is the deep New Year\'s bow to elders. They answer with good wishes (말씀 is the respectful word for 말) and 세뱃돈, New Year\'s money. When an elder gives, say 주세요; when you give to an elder, say 드려요.',
          lines: [
            ['A', '설날 아침에는 어른들께 세배를 드려요.', 'seollal achimeneun eoreundeulkke sebaereul deuryeoyo.', 'On Seollal morning we give our elders a New Year\'s bow.'],
            ['B', '세배가 뭐예요?', 'sebaega mwoyeyo?', 'What is sebae?'],
            ['A', '새해에 어른께 드리는 절이에요.', 'saehaee eoreunkke deurineun jeorieyo.', 'It is a deep bow we give to elders at the New Year.'],
            ['B', '세배를 드린 후에는 뭐 해요?', 'sebaereul deurin hueneun mwo haeyo?', 'What do you do after the bow?'],
            ['A', '어른들께서 좋은 말씀을 해 주시고 세뱃돈도 주세요.', 'eoreundeulkkeseo joeun malsseumeul hae jusigo sebaetdondo juseyo.', 'The elders say kind words to us and give us New Year\'s money too.'],
            ['B', '저도 민지 씨 할아버지께 세배를 드리고 싶어요.', 'jeodo minji ssi harabeojikke sebaereul deurigo sipeoyo.', 'I want to give your grandfather a New Year\'s bow too.']
          ],
          words: [
            ['세배', 'sebae', 'New Year\'s bow'],
            ['세뱃돈', 'sebaetdon', 'New Year\'s money'],
            ['말씀', 'malsseum', 'Words (respectful)'],
            ['절', 'jeol', 'Deep bow'],
            ['한복', 'hanbok', 'Hanbok (traditional Korean clothes)']
          ]
        },
        {
          title: 'Rice cake soup',
          goal: 'Talk about the food eaten at Lunar New Year.',
          note: '떡국 is rice cake soup, eaten on Seollal morning. Koreans say a bowl of it makes you one year older, and 한 살 더 먹어요 means to get a year older. 드셨어요 is the past of 드세요.',
          lines: [
            ['A', '톰 씨, 떡국 먹어 봤어요?', 'tom ssi, tteokguk meogeo bwasseoyo?', 'Tom, have you tried tteokguk?'],
            ['B', '아니요, 아직 못 먹어 봤어요. 어떤 음식이에요?', 'aniyo, ajik mot meogeo bwasseoyo. eotteon eumsigieyo?', 'No, I have not tried it yet. What kind of food is it?'],
            ['A', '설날 아침에 먹는 국이에요. 하얀 떡을 넣어서 끓여요.', 'seollal achime meongneun gugieyo. hayan tteogeul neoeoseo kkeuryeoyo.', 'It is a soup we eat on Seollal morning. We put white rice cakes in and boil it.'],
            ['B', '할머니께서 직접 끓이세요?', 'halmeonikkeseo jikjeop kkeuriseyo?', 'Does your grandmother make it herself?'],
            ['A', '네, 할머니께서 끓여 주세요. 떡국을 먹으면 한 살 더 먹어요.', 'ne, halmeonikkeseo kkeuryeo juseyo. tteokgugeul meogeumyeon han sal deo meogeoyo.', 'Yes, my grandmother makes it for us. When you eat tteokguk, you get one year older.'],
            ['B', '그럼 할아버지께서는 몇 그릇 드셨어요?', 'geureom harabeojikkeseoneun myeot geureut deusyeosseoyo?', 'Then how many bowls has your grandfather eaten?']
          ],
          words: [
            ['떡국', 'tteokguk', 'Rice cake soup'],
            ['떡', 'tteok', 'Rice cake'],
            ['국', 'guk', 'Soup'],
            ['그릇', 'geureut', 'Bowl'],
            ['끓여요', 'kkeuryeoyo', 'Boil / cook (soup)']
          ]
        },
        {
          title: 'Happy New Year',
          goal: 'Give New Year greetings to someone you respect on the phone.',
          note: '새해 복 많이 받으세요 is the New Year greeting; it means "receive lots of luck in the new year". 건강하세요 wishes an elder good health. 주셨어요 is the respectful past of 줬어요.',
          lines: [
            ['A', '여보세요?', 'yeoboseyo?', 'Hello?'],
            ['B', '선생님, 저 톰이에요. 새해 복 많이 받으세요.', 'seonsaengnim, jeo tomieyo. saehae bok mani badeuseyo.', 'Teacher, it is Tom. Happy New Year.'],
            ['A', '톰 씨도 새해 복 많이 받으세요. 설날에 뭐 했어요?', 'tom ssido saehae bok mani badeuseyo. seollare mwo haesseoyo?', 'Happy New Year to you too, Tom. What did you do on Seollal?'],
            ['B', '친구 할아버지 댁에 가서 세배를 드렸어요.', 'chingu harabeoji daege gaseo sebaereul deuryeosseoyo.', 'I went to my friend\'s grandfather\'s home and gave him a New Year\'s bow.'],
            ['A', '잘했어요. 할아버지께서 좋은 말씀을 해 주셨어요?', 'jalhaesseoyo. harabeojikkeseo joeun malsseumeul hae jusyeosseoyo?', 'Well done. Did her grandfather say kind words to you?'],
            ['B', '네, 세뱃돈도 주셨어요. 선생님, 올해도 건강하세요.', 'ne, sebaetdondo jusyeosseoyo. seonsaengnim, olhaedo geonganghaseyo.', 'Yes, and he gave me New Year\'s money too. Teacher, please stay healthy this year too.']
          ],
          words: [
            ['새해 복 많이 받으세요', 'saehae bok mani badeuseyo', 'Happy New Year'],
            ['새해', 'saehae', 'New year'],
            ['복', 'bok', 'Good luck / fortune'],
            ['덕담', 'deokdam', 'Good wishes (from an elder)'],
            ['여보세요', 'yeoboseyo', 'Hello (on the phone)']
          ]
        },
        {
          title: 'New Year here and at home',
          goal: 'Compare the Korean New Year with New Year in your own country.',
          note: 'Put 보다 after the thing you compare with: 가족보다 친구를 더 많이 만나요, we see friends more than family. Korea also marks the first of January, but Seollal, counted by the lunar calendar, is the bigger holiday.',
          lines: [
            ['A', '영국에도 설날이 있어요?', 'yeonggugedo seollari isseoyo?', 'Is there a Seollal in the UK too?'],
            ['B', '아니요, 없어요. 영국에서는 일월 일일에 새해를 축하해요.', 'aniyo, eopseoyo. yeonggugeseoneun irwol irire saehaereul chukahaeyo.', 'No, there is not. In the UK we celebrate the New Year on the first of January.'],
            ['A', '그날 가족을 만나요?', 'geunal gajogeul mannayo?', 'Do you see your family that day?'],
            ['B', '보통 가족보다 친구를 더 많이 만나요.', 'botong gajokboda chingureul deo mani mannayo.', 'We usually see friends more than family.'],
            ['A', '한국에서는 설날이 일월 일일보다 더 큰 명절이에요.', 'hangugeseoneun seollari irwol irilboda deo keun myeongjeorieyo.', 'In Korea, Seollal is a bigger holiday than the first of January.'],
            ['B', '맞아요. 그리고 설날 연휴가 영국의 새해 휴일보다 더 길어요.', 'majayo. geurigo seollal yeonhyuga yeonggugui saehae hyuilboda deo gireoyo.', 'Right. And the Seollal holiday is longer than the New Year holiday in the UK.']
          ],
          words: [
            ['축하해요', 'chukahaeyo', 'Celebrate / congratulate'],
            ['그날', 'geunal', 'That day'],
            ['음력', 'eumnyeok', 'Lunar calendar'],
            ['연휴', 'yeonhyu', 'Holiday of several days'],
            ['휴일', 'hyuil', 'Day off / holiday']
          ]
        }
      ]
    },
    {
      title: 'Chuseok and table manners',
      lessons: [
        {
          title: 'What is Chuseok?',
          goal: 'Ask and explain what Chuseok is and what people eat.',
          note: '추석 is the autumn harvest holiday on the fifteenth day of the eighth lunar month, the night of a full moon. 송편 are half-moon shaped rice cakes made for it. 도와드려요 means to help an elder: 도와줘요 with 드려요.',
          lines: [
            ['A', '다음 달에 추석이 있어요.', 'daeum dare chuseogi isseoyo.', 'Chuseok is next month.'],
            ['B', '추석은 어떤 명절이에요?', 'chuseogeun eotteon myeongjeorieyo?', 'What kind of holiday is Chuseok?'],
            ['A', '음력 팔월 십오일이에요. 가족이 모여서 송편을 먹어요.', 'eumnyeok parwol siboirieyo. gajogi moyeoseo songpyeoneul meogeoyo.', 'It is the fifteenth day of the eighth lunar month. Families gather and eat songpyeon.'],
            ['B', '송편은 누가 만들어요?', 'songpyeoneun nuga mandeureoyo?', 'Who makes the songpyeon?'],
            ['A', '할머니께서 만드시고 우리가 도와드려요.', 'halmeonikkeseo mandeusigo uriga dowadeuryeoyo.', 'My grandmother makes it and we help her.'],
            ['B', '저도 송편을 만들어 보고 싶어요.', 'jeodo songpyeoneul mandeureo bogo sipeoyo.', 'I want to try making songpyeon too.']
          ],
          words: [
            ['추석', 'chuseok', 'Chuseok (harvest holiday)'],
            ['송편', 'songpyeon', 'Half-moon rice cake'],
            ['보름달', 'boreumdal', 'Full moon'],
            ['도와드려요', 'dowadeuryeoyo', 'Help (an elder)'],
            ['다음 달', 'daeum dal', 'Next month']
          ]
        },
        {
          title: 'Remembering the ancestors',
          goal: 'Explain the holiday morning ceremony and the visit to the family graves.',
          note: '차례 is the holiday morning ceremony where the family sets out food for its ancestors and bows. 성묘 is visiting the family graves. 조상님, ancestors, takes 께 and 께서 just like a living elder.',
          lines: [
            ['A', '추석 아침에는 차례를 지내요.', 'chuseok achimeneun charyereul jinaeyo.', 'On Chuseok morning we hold charye.'],
            ['B', '차례가 뭐예요?', 'charyega mwoyeyo?', 'What is charye?'],
            ['A', '조상님께 음식을 올리고 절을 해요.', 'josangnimkke eumsigeul olligo jeoreul haeyo.', 'We offer food to our ancestors and bow.'],
            ['B', '차례를 지낸 후에는 뭐 해요?', 'charyereul jinaen hueneun mwo haeyo?', 'What do you do after charye?'],
            ['A', '아버지께서 운전하시고 온 가족이 성묘를 가요.', 'abeojikkeseo unjeonhasigo on gajogi seongmyoreul gayo.', 'My father drives and the whole family goes to visit the graves.'],
            ['B', '온 가족이 같이 가서 조상님께서도 기쁘실 거예요.', 'on gajogi gachi gaseo josangnimkkeseodo gippeusil geoyeyo.', 'Since the whole family goes together, your ancestors will be glad too.']
          ],
          words: [
            ['차례', 'charye', 'Holiday ceremony for ancestors'],
            ['조상', 'josang', 'Ancestor'],
            ['성묘', 'seongmyo', 'Visit to the family graves'],
            ['산소', 'sanso', 'Grave (respectful)'],
            ['온 가족', 'on gajok', 'The whole family']
          ]
        },
        {
          title: 'Wait for the elders',
          goal: 'Follow the main rule of a Korean meal with elders.',
          note: 'At a Korean table the oldest person starts first, and you stay until they finish. 수저를 드세요 means "picks up the spoon and chopsticks" (from 들어요, lift); it looks the same as 드세요, eats.',
          lines: [
            ['A', '톰 씨, 잠깐만요. 아직 먹으면 안 돼요.', 'tom ssi, jamkkanmanyo. ajik meogeumyeon an dwaeyo.', 'Tom, wait a moment. You must not eat yet.'],
            ['B', '아, 죄송해요. 왜요?', 'a, joesonghaeyo. waeyo?', 'Oh, I am sorry. Why?'],
            ['A', '할아버지께서 먼저 수저를 드신 후에 먹어야 해요.', 'harabeojikkeseo meonjeo sujeoreul deusin hue meogeoya haeyo.', 'We have to eat after Grandfather picks up his spoon and chopsticks first.'],
            ['B', '몰랐어요. 그럼 식사 후에는 언제 일어나요?', 'mollasseoyo. geureom siksa hueneun eonje ireonayo?', 'I did not know. Then when do we get up after the meal?'],
            ['A', '어른께서 다 드시고 일어나시면 그때 일어나요.', 'eoreunkkeseo da deusigo ireonasimyeon geuttae ireonayo.', 'When the elder finishes eating and gets up, we get up then.'],
            ['B', '알겠어요. 할아버지, 먼저 드세요.', 'algesseoyo. harabeoji, meonjeo deuseyo.', 'I understand. Grandfather, please eat first.']
          ],
          words: [
            ['수저', 'sujeo', 'Spoon and chopsticks'],
            ['숟가락', 'sutgarak', 'Spoon'],
            ['먼저', 'meonjeo', 'First'],
            ['예절', 'yejeol', 'Manners'],
            ['그때', 'geuttae', 'Then / at that time']
          ]
        },
        {
          title: 'Pouring a drink',
          goal: 'Pour a drink for an elder and receive one politely.',
          note: '따라 드려요 means to pour for an elder (따라요, pour, plus 드려요). Pour and receive with both hands, and turn your head to the side when you drink in front of an elder. 훨씬 means much or far.',
          lines: [
            ['A', '할아버지 잔이 비었어요. 톰 씨가 따라 드리세요.', 'harabeoji jani bieosseoyo. tom ssiga ttara deuriseyo.', 'Grandfather\'s glass is empty. Please pour for him, Tom.'],
            ['B', '네. 어떻게 따라 드려야 해요?', 'ne. eotteoke ttara deuryeoya haeyo?', 'Okay. How should I pour for him?'],
            ['A', '두 손으로 병을 잡고 천천히 따라 드리세요.', 'du soneuro byeongeul japgo cheoncheonhi ttara deuriseyo.', 'Hold the bottle with both hands and pour slowly.'],
            ['B', '할아버지께서 저에게도 술을 주셨어요.', 'harabeojikkeseo jeoegedo sureul jusyeosseoyo.', 'Grandfather has given me a drink too.'],
            ['A', '그럼 두 손으로 받고 고개를 돌려서 마셔요.', 'geureom du soneuro batgo gogaereul dollyeoseo masyeoyo.', 'Then take it with both hands, turn your head away and drink.'],
            ['B', '한국은 영국보다 술자리 예절이 훨씬 많아요.', 'hangugeun yeonggukboda suljari yejeori hwolssin manayo.', 'Korea has far more drinking manners than the UK.']
          ],
          words: [
            ['술', 'sul', 'Alcohol'],
            ['따라요', 'ttarayo', 'Pour'],
            ['고개', 'gogae', 'Head (when you turn or nod it)'],
            ['훨씬', 'hwolssin', 'Much / far (more)'],
            ['비었어요', 'bieosseoyo', 'It is empty']
          ]
        },
        {
          title: 'Holidays here and at home',
          goal: 'Compare a Korean holiday with a holiday in your own country.',
          note: 'To explain a custom from home, start with 영국에서는, in the UK, and compare with 보다: 추석보다 훨씬 작아요, it is much smaller than Chuseok. 추석 같은 명절 means "a holiday like Chuseok".',
          lines: [
            ['A', '영국에도 추석 같은 명절이 있어요?', 'yeonggugedo chuseok gateun myeongjeori isseoyo?', 'Does the UK have a holiday like Chuseok too?'],
            ['B', '비슷한 날은 있지만 추석보다 훨씬 작아요.', 'biseutan nareun itjiman chuseokboda hwolssin jagayo.', 'There is a similar day, but it is much smaller than Chuseok.'],
            ['A', '그럼 영국에서 제일 큰 명절은 뭐예요?', 'geureom yeonggugeseo jeil keun myeongjeoreun mwoyeyo?', 'Then what is the biggest holiday in the UK?'],
            ['B', '크리스마스예요. 그때 가족이 모여서 같이 식사해요.', 'keuriseumaseuyeyo. geuttae gajogi moyeoseo gachi siksahaeyo.', 'It is Christmas. Families gather then and have a meal together.'],
            ['A', '크리스마스에도 부모님께 선물을 드려요?', 'keuriseumaseuedo bumonimkke seonmureul deuryeoyo?', 'Do you give your parents presents at Christmas too?'],
            ['B', '네, 선물은 드려요. 하지만 영국에서는 어른께 절을 안 해요.', 'ne, seonmureun deuryeoyo. hajiman yeonggugeseoneun eoreunkke jeoreul an haeyo.', 'Yes, we give presents. But in the UK we do not bow to our elders.']
          ],
          words: [
            ['크리스마스', 'keuriseumaseu', 'Christmas'],
            ['비슷해요', 'biseutaeyo', 'Similar'],
            ['달라요', 'dallayo', 'Different'],
            ['문화', 'munhwa', 'Culture'],
            ['전통', 'jeontong', 'Tradition']
          ]
        }
      ]
    },
    {
      title: 'Weddings, birthdays and gifts',
      lessons: [
        {
          title: 'A wedding invitation',
          goal: 'Congratulate someone on their wedding and say you will come.',
          note: '축하드려요 is 축하해요 made humbler with 드려요, for someone you respect. A 청첩장 is a wedding invitation. 저보다 부모님께서 더 좋아하세요 means "my parents are more pleased than I am".',
          lines: [
            ['A', '톰 씨, 이거 받으세요. 제 청첩장이에요.', 'tom ssi, igeo badeuseyo. je cheongcheopjangieyo.', 'Tom, please take this. It is my wedding invitation.'],
            ['B', '와, 결혼하세요? 정말 축하드려요!', 'wa, gyeolhonhaseyo? jeongmal chukadeuryeoyo!', 'Wow, are you getting married? Congratulations!'],
            ['A', '고마워요. 다음 달 십일에 결혼식을 해요.', 'gomawoyo. daeum dal sibire gyeolhonsigeul haeyo.', 'Thank you. We are having the wedding on the tenth of next month.'],
            ['B', '꼭 갈게요. 부모님께서도 좋아하세요?', 'kkok galgeyo. bumonimkkeseodo joahaseyo?', 'I will definitely come. Are your parents pleased too?'],
            ['A', '네, 저보다 부모님께서 더 좋아하세요.', 'ne, jeoboda bumonimkkeseo deo joahaseyo.', 'Yes, my parents are more pleased than I am.'],
            ['B', '결혼식에는 무엇을 가지고 가야 해요?', 'gyeolhonsigeneun mueoseul gajigo gaya haeyo?', 'What should I bring to the wedding?']
          ],
          words: [
            ['청첩장', 'cheongcheopjang', 'Wedding invitation'],
            ['결혼식', 'gyeolhonsik', 'Wedding'],
            ['결혼해요', 'gyeolhonhaeyo', 'Get married'],
            ['축하드려요', 'chukadeuryeoyo', 'Congratulations (respectful)'],
            ['기뻐요', 'gippeoyo', 'Glad']
          ]
        },
        {
          title: 'What do I bring to a wedding?',
          goal: 'Explain and follow the custom of giving money at a wedding.',
          note: 'Guests at a Korean wedding give 축의금, money in a white envelope with their name on it, at a desk by the entrance, and get a meal ticket. 봉투 here is an envelope. 분 is the respectful word for 사람, so 계시는 분 is "the person who is there".',
          lines: [
            ['A', '한국 결혼식에는 선물보다 축의금을 가지고 가요.', 'hanguk gyeolhonsigeneun seonmulboda chuguigeumeul gajigo gayo.', 'To a Korean wedding you bring gift money rather than a present.'],
            ['B', '축의금이 뭐예요?', 'chuguigeumi mwoyeyo?', 'What is chuguigeum?'],
            ['A', '결혼을 축하하는 마음으로 드리는 돈이에요. 하얀 봉투에 넣어요.', 'gyeolhoneul chukahaneun maeumeuro deurineun donieyo. hayan bongtue neoeoyo.', 'It is money you give to congratulate the couple. You put it in a white envelope.'],
            ['B', '봉투는 누구에게 드려요?', 'bongtuneun nuguege deuryeoyo?', 'Who do I give the envelope to?'],
            ['A', '결혼식장 입구에 계시는 분께 드리세요. 그러면 식권을 주실 거예요.', 'gyeolhonsikjang ipgue gyesineun bunkke deuriseyo. geureomyeon sikgwoneul jusil geoyeyo.', 'Give it to the person at the entrance of the wedding hall. Then they will give you a meal ticket.'],
            ['B', '알겠어요. 봉투에 제 이름을 쓰고 드릴게요.', 'algesseoyo. bongtue je ireumeul sseugo deurilgeyo.', 'I see. I will write my name on the envelope and hand it over.']
          ],
          words: [
            ['축의금', 'chuguigeum', 'Wedding gift money'],
            ['결혼식장', 'gyeolhonsikjang', 'Wedding hall'],
            ['입구', 'ipgu', 'Entrance'],
            ['식권', 'sikgwon', 'Meal ticket'],
            ['넣어요', 'neoeoyo', 'Put in']
          ]
        },
        {
          title: 'Birthday seaweed soup',
          goal: 'Explain why Koreans eat seaweed soup on their birthday.',
          note: '미역국 is seaweed soup. Mothers eat it after giving birth, so Koreans eat it on their birthday and think of their mother. 감사드려요 is a humble thank you, and 전화를 드려요 is the humble way to say you phone an elder.',
          lines: [
            ['A', '톰 씨, 생일 축하해요! 아침에 미역국 먹었어요?', 'tom ssi, saengil chukahaeyo! achime miyeokguk meogeosseoyo?', 'Happy birthday, Tom! Did you have seaweed soup this morning?'],
            ['B', '아니요. 생일에 왜 미역국을 먹어요?', 'aniyo. saengire wae miyeokgugeul meogeoyo?', 'No. Why do people eat seaweed soup on their birthday?'],
            ['A', '어머니께서 우리를 낳으신 후에 미역국을 드셨기 때문이에요.', 'eomeonikkeseo urireul naeusin hue miyeokgugeul deusyeotgi ttaemunieyo.', 'Because our mothers ate seaweed soup after giving birth to us.'],
            ['B', '아, 그럼 생일은 어머니께 감사드리는 날이에요.', 'a, geureom saengireun eomeonikke gamsadeurineun narieyo.', 'Oh, so a birthday is a day to thank your mother.'],
            ['A', '맞아요. 한국에서는 생일 아침에 어머니께서 미역국을 끓여 주세요.', 'majayo. hangugeseoneun saengil achime eomeonikkeseo miyeokgugeul kkeuryeo juseyo.', 'Right. In Korea, your mother makes seaweed soup for you on your birthday morning.'],
            ['B', '오늘 저녁에 어머니께 전화를 드릴게요.', 'oneul jeonyeoge eomeonikke jeonhwareul deurilgeyo.', 'I will phone my mother this evening.']
          ],
          words: [
            ['미역국', 'miyeokguk', 'Seaweed soup'],
            ['아기', 'agi', 'Baby'],
            ['낳아요', 'naayo', 'Give birth to'],
            ['감사드려요', 'gamsadeuryeoyo', 'Thank you (humble)'],
            ['전화를 드려요', 'jeonhwareul deuryeoyo', 'Phone (an elder)']
          ]
        },
        {
          title: 'A housewarming present',
          goal: 'Choose a traditional present for a housewarming party.',
          note: '집들이 is a housewarming party. The classic presents are 휴지, because a roll unwinds easily and 잘 풀려요 also means things go smoothly, and 세제, because its bubbles stand for growing fortune.',
          lines: [
            ['A', '이번 주말에 같이 선생님 댁 집들이에 가요.', 'ibeon jumare gachi seonsaengnim daek jipdeurie gayo.', 'This weekend we are going to our teacher\'s housewarming party together.'],
            ['B', '집들이에는 어떤 선물을 드려야 해요?', 'jipdeurieneun eotteon seonmureul deuryeoya haeyo?', 'What kind of present should we give at a housewarming party?'],
            ['A', '보통 휴지나 세제를 드려요.', 'botong hyujina sejereul deuryeoyo.', 'People usually give toilet paper or detergent.'],
            ['B', '휴지요? 꽃보다 휴지가 더 좋아요?', 'hyujiyo? kkotboda hyujiga deo joayo?', 'Toilet paper? Is toilet paper better than flowers?'],
            ['A', '네, 휴지는 새집에서 일이 잘 풀리는 것을 뜻해요.', 'ne, hyujineun saejibeseo iri jal pullineun geoseul tteutaeyo.', 'Yes, toilet paper stands for things going smoothly in the new home.'],
            ['B', '재미있어요. 그럼 제가 휴지를 사서 선생님께 드릴게요.', 'jaemiisseoyo. geureom jega hyujireul saseo seonsaengnimkke deurilgeyo.', 'That is interesting. Then I will buy toilet paper and give it to our teacher.']
          ],
          words: [
            ['집들이', 'jipdeuri', 'Housewarming party'],
            ['휴지', 'hyuji', 'Toilet paper / tissue'],
            ['세제', 'seje', 'Detergent'],
            ['이사해요', 'isahaeyo', 'Move house'],
            ['새집', 'saejip', 'New home']
          ]
        },
        {
          title: 'Explaining a custom',
          goal: 'Explain a Korean custom and compare it with your own country.',
          note: 'To explain a custom, say what people do in each place: 한국에서는 ..., 영국에서는 .... 드릴 때 means "when you give to an elder", and 는 것이 놀라웠어요 means "it surprised me that ...".',
          lines: [
            ['A', '톰 씨, 한국 문화 중에서 뭐가 제일 놀라웠어요?', 'tom ssi, hanguk munhwa jungeseo mwoga jeil nollawosseoyo?', 'Tom, what surprised you most about Korean culture?'],
            ['B', '어른께 물건을 드릴 때 두 손으로 드리는 것이 놀라웠어요.', 'eoreunkke mulgeoneul deuril ttae du soneuro deurineun geosi nollawosseoyo.', 'It surprised me that you use both hands when you give something to an elder.'],
            ['A', '영국에서는 어떻게 해요?', 'yeonggugeseoneun eotteoke haeyo?', 'What do you do in the UK?'],
            ['B', '영국에서는 한 손으로 줘도 괜찮아요. 한국이 영국보다 예절이 많아요.', 'yeonggugeseoneun han soneuro jwodo gwaenchanayo. hangugi yeonggukboda yejeori manayo.', 'In the UK it is fine to give with one hand. Korea has more manners than the UK.'],
            ['A', '한국 예절이 많이 어려워요?', 'hanguk yejeori mani eoryeowoyo?', 'Are Korean manners very difficult?'],
            ['B', '처음에는 어려웠어요. 하지만 지금은 어른들께 인사를 잘 드려요.', 'cheoeumeneun eoryeowosseoyo. hajiman jigeumeun eoreundeulkke insareul jal deuryeoyo.', 'They were difficult at first. But now I greet my elders properly.']
          ],
          words: [
            ['놀라워요', 'nollawoyo', 'Surprising'],
            ['물건', 'mulgeon', 'Thing / object'],
            ['한 손', 'han son', 'One hand'],
            ['처음에는', 'cheoeumeneun', 'At first'],
            ['인사를 드려요', 'insareul deuryeoyo', 'Greet (an elder)']
          ]
        }
      ]
    },
    {
      title: 'Around the city',
      lessons: [
        {
          title: 'What can you see from here?',
          goal: 'Say what can be seen and heard from where you are.',
          note: '보여요 means "can be seen" and 들려요 means "can be heard". The thing you see or hear takes 이 or 가: 남산타워가 보여요, Namsan Tower can be seen. They come from 봐요 (see) and 들어요 (hear).',
          lines: [
            ['A', '여기에서 남산타워가 보여요?', 'yeogieseo namsantawoga boyeoyo?', 'Can you see Namsan Tower from here?'],
            ['B', '네, 창문 밖으로 아주 잘 보여요.', 'ne, changmun bakkeuro aju jal boyeoyo.', 'Yes, you can see it very well out of the window.'],
            ['A', '밤에는 불이 켜져서 더 예뻐요.', 'bameneun buri kyeojyeoseo deo yeppeoyo.', 'At night the lights come on, so it is even prettier.'],
            ['B', '그런데 밖에서 무슨 소리가 들려요.', 'geureonde bakkeseo museun soriga deullyeoyo.', 'But I can hear some kind of sound outside.'],
            ['A', '아, 근처 공원에서 공연을 하고 있어요.', 'a, geuncheo gongwoneseo gongyeoneul hago isseoyo.', 'Oh, there is a performance going on in the park nearby.'],
            ['B', '그래요? 음악 소리가 여기까지 들려요.', 'geuraeyo? eumak soriga yeogikkaji deullyeoyo.', 'Really? The music can be heard all the way here.']
          ],
          words: [
            ['창문', 'changmun', 'Window'],
            ['소리', 'sori', 'Sound'],
            ['공연', 'gongyeon', 'Performance'],
            ['불', 'bul', 'Light / fire'],
            ['경치', 'gyeongchi', 'View / scenery']
          ]
        },
        {
          title: 'The palace is closed',
          goal: 'Say that a place is open or closed and ask when it opens.',
          note: '열려요 means "opens / is opened" and 닫혀요 means "closes / is closed", said about the door or the place itself. 닫혀 있어요 means it is closed right now and 열려 있어요 means it is open right now.',
          lines: [
            ['A', '어, 경복궁 문이 닫혀 있어요.', 'eo, gyeongbokgung muni datyeo isseoyo.', 'Oh, the gate of Gyeongbokgung is closed.'],
            ['B', '정말요? 오늘은 쉬는 날이에요?', 'jeongmaryo? oneureun swineun narieyo?', 'Really? Is it closed today?'],
            ['A', '네, 경복궁은 화요일마다 쉬어요.', 'ne, gyeongbokgungeun hwayoilmada swieoyo.', 'Yes, Gyeongbokgung is closed every Tuesday.'],
            ['B', '그럼 내일 아침에는 몇 시에 열려요?', 'geureom naeil achimeneun myeot sie yeollyeoyo?', 'Then what time does it open tomorrow morning?'],
            ['A', '아홉 시에 열려요. 내일 다시 올까요?', 'ahop sie yeollyeoyo. naeil dasi olkkayo?', 'It opens at nine. Shall we come again tomorrow?'],
            ['B', '네, 오늘은 근처 북촌 한옥 마을에 가요.', 'ne, oneureun geuncheo bukchon hanok maeure gayo.', 'Yes, today let\'s go to Bukchon Hanok Village nearby.']
          ],
          words: [
            ['궁', 'gung', 'Palace'],
            ['입구', 'ipgu', 'Entrance'],
            ['출구', 'chulgu', 'Exit'],
            ['쉬는 날', 'swineun nal', 'Day off / closing day'],
            ['매표소', 'maepyoso', 'Ticket office']
          ]
        },
        {
          title: 'It seems crowded',
          goal: 'Say what seems to be true from what you can see.',
          note: 'Action verb + 는 것 같아요 means "it seems" or "I think": 파는 것 같아요, it seems they sell. With describing words use 은 것 같아요 (많은 것 같아요), for something already done use 은 것 같아요 on the verb (온 것 같아요), and for a guess about what will be, 을 것 같아요 (맛있을 것 같아요).',
          lines: [
            ['A', '오늘 명동에 사람이 정말 많은 것 같아요.', 'oneul myeongdonge sarami jeongmal maneun geot gatayo.', 'There seem to be really a lot of people in Myeongdong today.'],
            ['B', '네, 주말이라서 다들 쇼핑하러 온 것 같아요.', 'ne, jumariraseo dadeul syopinghareo on geot gatayo.', 'Yes, it is the weekend, so it seems everyone has come to shop.'],
            ['A', '저 가게 앞에 줄이 길어요. 인기가 많은 것 같아요.', 'jeo gage ape juri gireoyo. ingiga maneun geot gatayo.', 'The line in front of that shop is long. It seems to be popular.'],
            ['B', '뭘 파는 가게예요? 여기에서는 잘 안 보여요.', 'mwol paneun gageyeyo? yeogieseoneun jal an boyeoyo.', 'What does that shop sell? I cannot see well from here.'],
            ['A', '호떡을 파는 것 같아요. 냄새가 좋아요.', 'hotteogeul paneun geot gatayo. naemsaega joayo.', 'It seems they sell hotteok. It smells good.'],
            ['B', '그럼 우리도 줄을 서요. 맛있을 것 같아요.', 'geureom urido jureul seoyo. masisseul geot gatayo.', 'Then let\'s line up too. It looks like it will be tasty.']
          ],
          words: [
            ['줄', 'jul', 'Line / queue'],
            ['인기', 'ingi', 'Popularity'],
            ['냄새', 'naemsae', 'Smell'],
            ['복잡해요', 'bokjapaeyo', 'It is crowded / complicated'],
            ['거리', 'geori', 'Street']
          ]
        },
        {
          title: 'How did you come to live here?',
          goal: 'Explain how you ended up living somewhere.',
          note: 'Verb stem + 게 됐어요 means "came to" or "ended up". Use it for things that happened because of the situation rather than your own plan: 살게 됐어요, I came to live. 알게 됐어요 means "I got to know".',
          lines: [
            ['A', '톰 씨는 어떻게 서울에 살게 됐어요?', 'tom ssineun eotteoke seoure salge dwaesseoyo?', 'Tom, how did you come to live in Seoul?'],
            ['B', '회사 일 때문에 작년에 오게 됐어요.', 'hoesa il ttaemune jangnyeone oge dwaesseoyo.', 'I ended up coming last year because of work.'],
            ['A', '이 동네는 어떻게 알게 됐어요?', 'i dongneneun eotteoke alge dwaesseoyo?', 'How did you get to know this neighbourhood?'],
            ['B', '친구가 소개해 줘서 알게 됐어요. 조용해서 좋아요.', 'chinguga sogaehae jwoseo alge dwaesseoyo. joyonghaeseo joayo.', 'I got to know it because a friend told me about it. I like it because it is quiet.'],
            ['A', '창문으로 한강도 보여요?', 'changmuneuro hangangdo boyeoyo?', 'Can you see the Han River from the window too?'],
            ['B', '네, 조금 보여요. 그래서 이 집을 좋아하게 됐어요.', 'ne, jogeum boyeoyo. geuraeseo i jibeul joahage dwaesseoyo.', 'Yes, a little. That is why I came to like this home.']
          ],
          words: [
            ['동네', 'dongne', 'Neighbourhood'],
            ['이사해요', 'isahaeyo', 'Move house'],
            ['소개해요', 'sogaehaeyo', 'Introduce'],
            ['강', 'gang', 'River'],
            ['다리', 'dari', 'Bridge']
          ]
        },
        {
          title: 'They say it is famous',
          goal: 'Pass on what you have heard about a place.',
          note: 'To pass on what you heard, add 다고 해요 to a describing word: 유명하다고 해요, they say it is famous. With an action verb use 는다고 해요 after a consonant (먹는다고 해요) or ㄴ다고 해요 after a vowel (간다고 해요). With a noun use 이라고: 시장이라고 들었어요, I heard it is a market.',
          lines: [
            ['A', '광장시장에 가 봤어요?', 'gwangjangsijange ga bwasseoyo?', 'Have you been to Gwangjang Market?'],
            ['B', '아니요, 아직요. 서울에서 아주 오래된 시장이라고 들었어요.', 'aniyo, ajigyo. seoureseo aju oraedoen sijangirago deureosseoyo.', 'No, not yet. I heard it is a very old market in Seoul.'],
            ['A', '맞아요. 빈대떡이 특히 유명하다고 해요.', 'majayo. bindaetteogi teuki yumyeonghadago haeyo.', 'That\'s right. They say the bindaetteok is especially famous.'],
            ['B', '외국 사람들도 많이 간다고 해요.', 'oeguk saramdeuldo mani gandago haeyo.', 'They say lots of foreigners go too.'],
            ['A', '네, 저녁에는 사람이 많아서 자리가 없는 것 같아요.', 'ne, jeonyeogeneun sarami manaseo jariga eomneun geot gatayo.', 'Yes, in the evening there are so many people that there seem to be no seats.'],
            ['B', '그럼 이번 주말 낮에 가 볼게요.', 'geureom ibeon jumal naje ga bolgeyo.', 'Then I will try going during the day this weekend.']
          ],
          words: [
            ['시장', 'sijang', 'Market'],
            ['유명해요', 'yumyeonghaeyo', 'Famous'],
            ['오래됐어요', 'oraedwaesseoyo', 'It is old'],
            ['전통', 'jeontong', 'Tradition'],
            ['외국인', 'oegugin', 'Foreigner']
          ]
        }
      ]
    },
    {
      title: 'Travelling in Korea',
      lessons: [
        {
          title: 'What is it called?',
          goal: 'Say what a place is called and pass on facts about it.',
          note: 'Noun + 이라고 해요 (after a consonant) or 라고 해요 (after a vowel) means "it is called" or "they say it is": 해운대라고 해요, it is called Haeundae. 도시라고 해요, they say it is a city.',
          lines: [
            ['A', '부산에서 제일 유명한 바닷가가 어디예요?', 'busaneseo jeil yumyeonghan badatgaga eodiyeyo?', 'Which is the most famous beach in Busan?'],
            ['B', '해운대라고 해요. 여름에 사람이 정말 많다고 들었어요.', 'haeundaerago haeyo. yeoreume sarami jeongmal mantago deureosseoyo.', 'It is called Haeundae. I heard there are really a lot of people in summer.'],
            ['A', '맞아요. 부산은 한국에서 두 번째로 큰 도시라고 해요.', 'majayo. busaneun hangugeseo du beonjjaero keun dosirago haeyo.', 'That\'s right. They say Busan is the second biggest city in Korea.'],
            ['B', '서울에서 기차로 얼마나 걸려요?', 'seoureseo gicharo eolmana geollyeoyo?', 'How long does it take by train from Seoul?'],
            ['A', '고속 열차를 타면 두 시간 반쯤 걸린다고 해요.', 'gosok yeolchareul tamyeon du sigan banjjeum geollindago haeyo.', 'They say it takes about two and a half hours if you take the high-speed train.'],
            ['B', '생각보다 가까운 것 같아요. 다음 달에 가 보고 싶어요.', 'saenggakboda gakkaun geot gatayo. daeum dare ga bogo sipeoyo.', 'It seems closer than I thought. I want to go next month.']
          ],
          words: [
            ['바닷가', 'badatga', 'Beach / seaside'],
            ['도시', 'dosi', 'City'],
            ['기차', 'gicha', 'Train'],
            ['고속 열차', 'gosok yeolcha', 'High-speed train'],
            ['두 번째', 'du beonjjae', 'Second']
          ]
        },
        {
          title: 'Stuck in traffic',
          goal: 'Explain that you are late because of traffic or no taxis.',
          note: '막혀요 means "is blocked": 길이 막혀요 is how you say the traffic is bad. 잡혀요 means "is caught": 택시가 안 잡혀요 means you cannot get a taxi.',
          lines: [
            ['A', '톰 씨, 지금 어디예요? 기차 시간이 다 됐어요.', 'tom ssi, jigeum eodiyeyo? gicha sigani da dwaesseoyo.', 'Tom, where are you now? It is almost time for the train.'],
            ['B', '미안해요. 택시가 안 잡혀서 늦었어요.', 'mianhaeyo. taeksiga an japyeoseo neujeosseoyo.', 'Sorry. I could not get a taxi, so I am late.'],
            ['A', '지금은 택시를 탔어요?', 'jigeumeun taeksireul tasseoyo?', 'Are you in a taxi now?'],
            ['B', '네, 그런데 길이 많이 막혀요. 차가 하나도 안 움직여요.', 'ne, geureonde giri mani makyeoyo. chaga hanado an umjigyeoyo.', 'Yes, but the traffic is very bad. The cars are not moving at all.'],
            ['A', '그럼 내려서 지하철을 타는 게 빠를 것 같아요.', 'geureom naeryeoseo jihacheoreul taneun ge ppareul geot gatayo.', 'Then I think it would be faster to get out and take the subway.'],
            ['B', '알겠어요. 저기 지하철역이 보여요. 금방 갈게요.', 'algesseoyo. jeogi jihacheollyeogi boyeoyo. geumbang galgeyo.', 'Okay. I can see a subway station over there. I will be there soon.']
          ],
          words: [
            ['길이 막혀요', 'giri makyeoyo', 'The traffic is bad'],
            ['움직여요', 'umjigyeoyo', 'Move'],
            ['금방', 'geumbang', 'Soon / right away'],
            ['출발해요', 'chulbalhaeyo', 'Depart'],
            ['도착해요', 'dochakaeyo', 'Arrive']
          ]
        },
        {
          title: 'A change of plans',
          goal: 'Say that your travel plans have changed.',
          note: '게 됐어요 is also used when plans change because of the situation: 못 가게 됐어요, it turned out that I cannot go. 다음 달에 가게 됐어요 means it has been settled that you go next month.',
          lines: [
            ['A', '제주도 여행 준비는 다 했어요?', 'jejudo yeohaeng junbineun da haesseoyo?', 'Have you finished getting ready for your Jeju trip?'],
            ['B', '아니요, 일이 생겨서 이번 주에 못 가게 됐어요.', 'aniyo, iri saenggyeoseo ibeon jue mot gage dwaesseoyo.', 'No, something came up, so it turned out that I cannot go this week.'],
            ['A', '아쉬워요. 그럼 언제 가요?', 'aswiwoyo. geureom eonje gayo?', 'That is a shame. Then when are you going?'],
            ['B', '다음 달 첫째 주에 가게 됐어요. 비행기표도 바꿨어요.', 'daeum dal cheotjjae jue gage dwaesseoyo. bihaenggipyodo bakkwosseoyo.', 'It is now settled for the first week of next month. I changed my plane ticket too.'],
            ['A', '잘됐어요. 그때는 날씨가 더 좋을 것 같아요.', 'jaldwaesseoyo. geuttaeneun nalssiga deo joeul geot gatayo.', 'That worked out well. I think the weather will be better then.'],
            ['B', '네, 제주도는 한국에서 제일 큰 섬이라고 해서 기대돼요.', 'ne, jejudoneun hangugeseo jeil keun seomirago haeseo gidaedwaeyo.', 'Yes, they say Jeju is the biggest island in Korea, so I am looking forward to it.']
          ],
          words: [
            ['섬', 'seom', 'Island'],
            ['비행기표', 'bihaenggipyo', 'Plane ticket'],
            ['공항', 'gonghang', 'Airport'],
            ['준비해요', 'junbihaeyo', 'Prepare'],
            ['기대돼요', 'gidaedwaeyo', 'I am looking forward to it']
          ]
        },
        {
          title: 'She asked where I was from',
          goal: 'Report a question someone asked you and what you answered.',
          note: 'To report a question, use 냐고 물어봤어요: 어디에서 왔냐고 물어봤어요, she asked where I came from. To report an answer, use 다고 했어요: 영국에서 왔다고 했어요, I said I came from the UK. 뭐라고 했어요? means "what did you say?".',
          lines: [
            ['A', '경주 여행은 어땠어요?', 'gyeongju yeohaengeun eottaesseoyo?', 'How was your trip to Gyeongju?'],
            ['B', '정말 좋았어요. 경주는 옛날에 신라의 수도였다고 해요.', 'jeongmal joasseoyo. gyeongjuneun yennare sillaui sudoyeotdago haeyo.', 'It was really good. They say Gyeongju was the capital of Silla long ago.'],
            ['A', '맞아요. 불국사에도 가 봤어요?', 'majayo. bulguksaedo ga bwasseoyo?', 'That\'s right. Did you go to Bulguksa too?'],
            ['B', '네, 거기에서 어떤 할머니가 어디에서 왔냐고 물어보셨어요.', 'ne, geogieseo eotteon halmeoniga eodieseo wannyago mureobosyeosseoyo.', 'Yes, an old lady there asked me where I was from.'],
            ['A', '그래서 뭐라고 했어요?', 'geuraeseo mworago haesseoyo?', 'So what did you say?'],
            ['B', '영국에서 왔다고 했어요. 한국말을 잘한다고 하셨어요.', 'yeonggugeseo watdago haesseoyo. hangungmareul jalhandago hasyeosseoyo.', 'I said I came from the UK. She said I speak Korean well.']
          ],
          words: [
            ['수도', 'sudo', 'Capital city'],
            ['절', 'jeol', 'Buddhist temple'],
            ['옛날', 'yennal', 'Long ago / the old days'],
            ['역사', 'yeoksa', 'History'],
            ['물어봐요', 'mureobwayo', 'Ask']
          ]
        },
        {
          title: 'My friend suggested a trip',
          goal: 'Pass on a suggestion someone made.',
          note: 'Verb stem + 자고 했어요 passes on a suggestion, "said let\'s": 같이 가자고 했어요, she suggested going together. 만나자고 했어요 means "said let\'s meet".',
          lines: [
            ['A', '제 친구가 주말에 같이 전주에 가자고 했어요. 톰 씨도 갈래요?', 'je chinguga jumare gachi jeonjue gajago haesseoyo. tom ssido gallaeyo?', 'My friend suggested going to Jeonju together at the weekend. Do you want to come too, Tom?'],
            ['B', '좋아요. 전주는 비빔밥이 유명하다고 들었어요.', 'joayo. jeonjuneun bibimbabi yumyeonghadago deureosseoyo.', 'Sounds good. I heard Jeonju is famous for bibimbap.'],
            ['A', '네, 한옥 마을도 있어서 구경할 게 많아요.', 'ne, hanok maeuldo isseoseo gugyeonghal ge manayo.', 'Yes, there is a hanok village too, so there is a lot to see.'],
            ['B', '친구가 몇 시에 만나자고 했어요?', 'chinguga myeot sie mannajago haesseoyo?', 'What time did your friend say we should meet?'],
            ['A', '아침 여덟 시에 서울역에서 만나자고 했어요.', 'achim yeodeol sie seoullyeogeseo mannajago haesseoyo.', 'My friend said let\'s meet at Seoul Station at eight in the morning.'],
            ['B', '알겠어요. 늦지 않게 일찍 일어날게요.', 'algesseoyo. neutji anke iljjik ireonalgeyo.', 'Okay. I will get up early so that I am not late.']
          ],
          words: [
            ['한옥', 'hanok', 'Traditional Korean house'],
            ['구경해요', 'gugyeonghaeyo', 'Look around / sightsee'],
            ['역', 'yeok', 'Station'],
            ['당일치기', 'dangilchigi', 'Day trip'],
            ['관광객', 'gwangwanggaek', 'Tourist']
          ]
        }
      ]
    },
    {
      title: 'The news and the weather',
      lessons: [
        {
          title: 'Did you see the news?',
          goal: 'Pass on news about what happened and what is expected.',
          note: 'For news about the past use 았다고 해요 or 었다고 해요: 눈이 왔다고 해요, they say it snowed. For what is expected use 을 거라고 해요: 눈이 올 거라고 해요, they say it will snow.',
          lines: [
            ['A', '오늘 아침 뉴스 봤어요?', 'oneul achim nyuseu bwasseoyo?', 'Did you see the news this morning?'],
            ['B', '아니요, 못 봤어요. 무슨 일 있어요?', 'aniyo, mot bwasseoyo. museun il isseoyo?', 'No, I did not get to. Is something going on?'],
            ['A', '어젯밤에 강원도에 눈이 많이 왔다고 해요.', 'eojetbame gangwondoe nuni mani watdago haeyo.', 'They say it snowed a lot in Gangwon Province last night.'],
            ['B', '정말요? 서울에도 눈이 온다고 해요?', 'jeongmaryo? seouredo nuni ondago haeyo?', 'Really? Do they say it is going to snow in Seoul too?'],
            ['A', '네, 내일부터 서울에도 눈이 올 거라고 해요.', 'ne, naeilbuteo seouredo nuni ol georago haeyo.', 'Yes, they say it will snow in Seoul too from tomorrow.'],
            ['B', '그럼 내일은 지하철을 타야 할 것 같아요.', 'geureom naeireun jihacheoreul taya hal geot gatayo.', 'Then I think I should take the subway tomorrow.']
          ],
          words: [
            ['뉴스', 'nyuseu', 'News'],
            ['신문', 'sinmun', 'Newspaper'],
            ['기사', 'gisa', 'Article'],
            ['소식', 'sosik', 'News (about someone or something)'],
            ['일기 예보', 'ilgi yebo', 'Weather forecast']
          ]
        },
        {
          title: 'The thief was caught',
          goal: 'Talk about a local incident and what happened to the people and things in it.',
          note: '잡혔어요 means "was caught". The person who did it takes 에게: 경찰에게 잡혔어요, was caught by the police. 잠겨 있었어요 means "was locked" and 열려 있었어요 means "was open".',
          lines: [
            ['A', '지난주에 우리 동네 가게에 도둑이 들었어요.', 'jinanjue uri dongne gagee dodugi deureosseoyo.', 'Last week a thief broke into a shop in our neighbourhood.'],
            ['B', '정말요? 그 도둑은 잡혔어요?', 'jeongmaryo? geu dodugeun japyeosseoyo?', 'Really? Was the thief caught?'],
            ['A', '네, 어제 경찰에게 잡혔다고 해요.', 'ne, eoje gyeongcharege japyeotdago haeyo.', 'Yes, they say he was caught by the police yesterday.'],
            ['B', '다행이에요. 가게 문은 잠겨 있었어요?', 'dahaengieyo. gage muneun jamgyeo isseosseoyo?', 'That is a relief. Was the shop door locked?'],
            ['A', '문은 잠겨 있었는데 창문이 열려 있었다고 해요.', 'muneun jamgyeo isseonneunde changmuni yeollyeo isseotdago haeyo.', 'The door was locked, but they say a window was open.'],
            ['B', '저도 나갈 때 창문을 꼭 닫아야 할 것 같아요.', 'jeodo nagal ttae changmuneul kkok dadaya hal geot gatayo.', 'I think I should make sure to close my windows when I go out too.']
          ],
          words: [
            ['도둑', 'doduk', 'Thief'],
            ['경찰', 'gyeongchal', 'Police'],
            ['다행이에요', 'dahaengieyo', 'That is a relief'],
            ['잠가요', 'jamgayo', 'Lock'],
            ['사고', 'sago', 'Accident']
          ]
        },
        {
          title: 'A festival is being held',
          goal: 'Talk about an event that is being held and whether tickets are left.',
          note: '열려요 also means that an event "is held": 영화제가 열려요, a film festival is held. 팔려요 means "is sold": 표가 다 팔렸어요 means the tickets are sold out.',
          lines: [
            ['A', '가을마다 부산에서 큰 영화제가 열려요.', 'gaeulmada busaneseo keun yeonghwajega yeollyeoyo.', 'A big film festival is held in Busan every autumn.'],
            ['B', '아, 들어 봤어요. 유명한 배우들도 많이 온다고 해요.', 'a, deureo bwasseoyo. yumyeonghan baeudeuldo mani ondago haeyo.', 'Oh, I have heard of it. They say lots of famous actors come too.'],
            ['A', '네, 그런데 표가 금방 다 팔리는 것 같아요.', 'ne, geureonde pyoga geumbang da pallineun geot gatayo.', 'Yes, but the tickets seem to sell out quickly.'],
            ['B', '표는 인터넷으로 사요?', 'pyoneun inteoneseuro sayo?', 'Do you buy the tickets online?'],
            ['A', '네, 인터넷으로 사는데 몇 분 만에 다 팔린다고 해요.', 'ne, inteoneseuro saneunde myeot bun mane da pallindago haeyo.', 'Yes, you buy them online, but they say they sell out within a few minutes.'],
            ['B', '그럼 표를 사기 어려울 것 같아요. 그래도 한번 해 볼게요.', 'geureom pyoreul sagi eoryeoul geot gatayo. geuraedo hanbeon hae bolgeyo.', 'Then it seems it will be hard to get tickets. I will give it a try anyway.']
          ],
          words: [
            ['축제', 'chukje', 'Festival'],
            ['배우', 'baeu', 'Actor'],
            ['표', 'pyo', 'Ticket'],
            ['다 팔렸어요', 'da pallyeosseoyo', 'It is sold out'],
            ['행사', 'haengsa', 'Event']
          ]
        },
        {
          title: 'A typhoon is coming',
          goal: 'Pass on a warning or an instruction you were given.',
          note: 'To pass on an instruction, use 으라고 했어요 after a consonant or 라고 했어요 after a vowel: 닫으라고 했어요, they told us to close it. 일하라고 했어요, they told us to work. For "told us not to", use 지 말라고 했어요.',
          lines: [
            ['A', '뉴스에서 내일 태풍이 온다고 해요.', 'nyuseueseo naeil taepungi ondago haeyo.', 'The news says a typhoon is coming tomorrow.'],
            ['B', '저도 들었어요. 바람이 아주 세게 불 거라고 해요.', 'jeodo deureosseoyo. barami aju sege bul georago haeyo.', 'I heard that too. They say the wind will blow very hard.'],
            ['A', '그래서 바닷가에 가지 말라고 했어요.', 'geuraeseo badatgae gaji mallago haesseoyo.', 'So they told people not to go to the seaside.'],
            ['B', '회사에서도 내일은 집에서 일하라고 했어요.', 'hoesaeseodo naeireun jibeseo ilharago haesseoyo.', 'My company also told us to work from home tomorrow.'],
            ['A', '잘됐어요. 창문도 꼭 닫으라고 했어요.', 'jaldwaesseoyo. changmundo kkok dadeurago haesseoyo.', 'That is good. They also told us to make sure to close the windows.'],
            ['B', '네, 내일은 밖에 안 나가는 게 좋을 것 같아요.', 'ne, naeireun bakke an naganeun ge joeul geot gatayo.', 'Yes, I think it would be best not to go out tomorrow.']
          ],
          words: [
            ['태풍', 'taepung', 'Typhoon'],
            ['바람이 불어요', 'barami bureoyo', 'The wind blows'],
            ['조심해요', 'josimhaeyo', 'Be careful'],
            ['위험해요', 'wiheomhaeyo', 'Dangerous'],
            ['피해', 'pihae', 'Damage']
          ]
        },
        {
          title: 'Can you follow the news?',
          goal: 'Say how well you can follow Korean news and report something you heard.',
          note: '게 됐어요 also describes a change in yourself over time: 이해하게 됐어요, I have come to understand. 잘 안 들려요 is how you say you cannot catch what someone is saying.',
          lines: [
            ['A', '톰 씨는 요즘 한국 뉴스를 자주 보는 것 같아요.', 'tom ssineun yojeum hanguk nyuseureul jaju boneun geot gatayo.', 'Tom, you seem to watch Korean news often these days.'],
            ['B', '네, 한국어 공부 때문에 매일 보게 됐어요.', 'ne, hangugeo gongbu ttaemune maeil boge dwaesseoyo.', 'Yes, I ended up watching it every day because of my Korean studies.'],
            ['A', '아나운서 말이 잘 들려요?', 'anaunseo mari jal deullyeoyo?', 'Can you catch what the newsreader says?'],
            ['B', '아직 말이 빨라서 잘 안 들려요. 하지만 날씨 뉴스는 이해하게 됐어요.', 'ajik mari ppallaseo jal an deullyeoyo. hajiman nalssi nyuseuneun ihaehage dwaesseoyo.', 'It is still too fast for me to catch well. But I have come to understand the weather news.'],
            ['A', '대단해요. 오늘은 무슨 뉴스가 있었어요?', 'daedanhaeyo. oneureun museun nyuseuga isseosseoyo?', 'That is impressive. What news was there today?'],
            ['B', '주말에 한강에서 불꽃 축제가 열린다고 했어요.', 'jumare hangangeseo bulkkot chukjega yeollindago haesseoyo.', 'They said a fireworks festival is being held at the Han River at the weekend.']
          ],
          words: [
            ['아나운서', 'anaunseo', 'Newsreader / announcer'],
            ['내용', 'naeyong', 'Content'],
            ['요금', 'yogeum', 'Fare / fee'],
            ['올라요', 'ollayo', 'Rise / go up (prices)'],
            ['불꽃놀이', 'bulkkonnori', 'Fireworks']
          ]
        }
      ]
    },
    {
      title: 'Describing a place',
      lessons: [
        {
          title: 'What is your neighbourhood like?',
          goal: 'Describe where a place is and what you can see there.',
          note: 'Start a description with where the place is and what you can see: 한강 근처에 있는 동네예요, it is a neighbourhood near the Han River. 강이 보여요, you can see the river. 곳인 것 같아요 means "it seems like a place".',
          lines: [
            ['A', '톰 씨가 사는 동네는 어떤 곳이에요?', 'tom ssiga saneun dongneneun eotteon gosieyo?', 'What kind of place is the neighbourhood you live in, Tom?'],
            ['B', '한강 근처에 있는 조용한 동네예요.', 'hangang geuncheoe inneun joyonghan dongneyeyo.', 'It is a quiet neighbourhood near the Han River.'],
            ['A', '집에서 뭐가 보여요?', 'jibeseo mwoga boyeoyo?', 'What can you see from home?'],
            ['B', '창문으로 강하고 다리가 보여요. 밤에는 더 예뻐요.', 'changmuneuro ganghago dariga boyeoyo. bameneun deo yeppeoyo.', 'From the window I can see the river and a bridge. It is prettier at night.'],
            ['A', '살기 좋은 곳인 것 같아요.', 'salgi joeun gosin geot gatayo.', 'It seems like a good place to live.'],
            ['B', '네, 공원도 가깝고 가게도 많아서 살기 편해요.', 'ne, gongwondo gakkapgo gagedo manaseo salgi pyeonhaeyo.', 'Yes, the park is close and there are lots of shops, so it is an easy place to live.']
          ],
          words: [
            ['곳', 'got', 'Place'],
            ['가까워요', 'gakkawoyo', 'Close / near'],
            ['멀어요', 'meoreoyo', 'Far'],
            ['편해요', 'pyeonhaeyo', 'Convenient / comfortable'],
            ['시끄러워요', 'sikkeureowoyo', 'Noisy']
          ]
        },
        {
          title: 'A place I came to love',
          goal: 'Say which place you like best and how you came to like it.',
          note: '좋아하게 됐어요 means "I came to like it". Use 게 됐어요 in a description to say how your feelings about a place changed. 산이라고 해서 means "because they say it is a mountain".',
          lines: [
            ['A', '한국에서 제일 좋아하는 곳이 어디예요?', 'hangugeseo jeil joahaneun gosi eodiyeyo?', 'Where is your favourite place in Korea?'],
            ['B', '제주도예요. 작년에 처음 가 보고 좋아하게 됐어요.', 'jejudoyeyo. jangnyeone cheoeum ga bogo joahage dwaesseoyo.', 'Jeju. I went for the first time last year and came to love it.'],
            ['A', '제주도는 뭐가 그렇게 좋았어요?', 'jejudoneun mwoga geureoke joasseoyo?', 'What did you like so much about Jeju?'],
            ['B', '길을 걸으면 바다가 보이고 공기도 맑아요.', 'gireul georeumyeon badaga boigo gonggido malgayo.', 'When you walk along the road you can see the sea, and the air is clean too.'],
            ['A', '한라산에도 올라가 봤어요?', 'hallasanedo ollaga bwasseoyo?', 'Did you climb Hallasan too?'],
            ['B', '아니요, 한국에서 제일 높은 산이라고 해서 다음에 꼭 가 볼 거예요.', 'aniyo, hangugeseo jeil nopeun sanirago haeseo daeume kkok ga bol geoyeyo.', 'No, they say it is the highest mountain in South Korea, so I will definitely go next time.']
          ],
          words: [
            ['공기', 'gonggi', 'Air'],
            ['높아요', 'nopayo', 'High / tall'],
            ['올라가요', 'ollagayo', 'Go up / climb'],
            ['자연', 'jayeon', 'Nature'],
            ['아름다워요', 'areumdawoyo', 'Beautiful']
          ]
        },
        {
          title: 'Explaining a famous place',
          goal: 'Explain a famous place using facts you have heard.',
          note: 'In a description, 다고 해요 lets you add facts you have heard: 조선 시대에 지었다고 해요, they say it was built in the Joseon period. 들어갈 수 있다고 해요 means "they say you can go in".',
          lines: [
            ['A', '경복궁은 어떤 곳이에요? 설명해 줄 수 있어요?', 'gyeongbokgungeun eotteon gosieyo? seolmyeonghae jul su isseoyo?', 'What kind of place is Gyeongbokgung? Can you explain?'],
            ['B', '서울 시내에 있는 큰 궁이에요. 조선 시대에 지었다고 해요.', 'seoul sinaee inneun keun gungieyo. joseon sidaee jieotdago haeyo.', 'It is a big palace in the centre of Seoul. They say it was built in the Joseon period.'],
            ['A', '맞아요. 거기에 가면 뭘 할 수 있어요?', 'majayo. geogie gamyeon mwol hal su isseoyo?', 'That\'s right. What can you do if you go there?'],
            ['B', '한복을 입으면 무료로 들어갈 수 있다고 해요. 그래서 한복을 입은 사람이 많아요.', 'hanbogeul ibeumyeon muryoro deureogal su itdago haeyo. geuraeseo hanbogeul ibeun sarami manayo.', 'They say you can get in free if you wear hanbok. So there are lots of people wearing hanbok.'],
            ['A', '궁 뒤로 산도 보여서 사진이 잘 나와요.', 'gung dwiro sando boyeoseo sajini jal nawayo.', 'You can see a mountain behind the palace too, so photos come out well.'],
            ['B', '네, 친구들이 가을에 가면 제일 예쁘다고 했어요.', 'ne, chingudeuri gaeure gamyeon jeil yeppeudago haesseoyo.', 'Yes, my friends said it is prettiest if you go in autumn.']
          ],
          words: [
            ['한복', 'hanbok', 'Traditional Korean clothes'],
            ['무료', 'muryo', 'Free of charge'],
            ['입장료', 'ipjangnyo', 'Admission fee'],
            ['설명해요', 'seolmyeonghaeyo', 'Explain'],
            ['시대', 'sidae', 'Period / era']
          ]
        },
        {
          title: 'What is the atmosphere like?',
          goal: 'Describe the feel of a place and give your impression of it.',
          note: 'Finish a description with your own impression. Noun + 인 것 같아요 means "I think it is": 재미있는 곳인 것 같아요, I think it is a fun place. 마음에 들어요 means "I like it".',
          lines: [
            ['A', '홍대는 어떤 분위기예요?', 'hongdaeneun eotteon bunwigiyeyo?', 'What is the atmosphere like in Hongdae?'],
            ['B', '젊은 사람이 많고 항상 음악이 들려요.', 'jeolmeun sarami manko hangsang eumagi deullyeoyo.', 'There are lots of young people, and you can always hear music.'],
            ['A', '길에서 노래하는 사람도 많아요?', 'gireseo noraehaneun saramdo manayo?', 'Are there a lot of people singing in the street too?'],
            ['B', '네, 밤에도 가게들이 열려 있어서 시간이 빨리 가는 것 같아요.', 'ne, bamedo gagedeuri yeollyeo isseoseo sigani ppalli ganeun geot gatayo.', 'Yes, the shops are open at night too, so time seems to go quickly.'],
            ['A', '톰 씨는 홍대가 마음에 드는 것 같아요.', 'tom ssineun hongdaega maeume deuneun geot gatayo.', 'You seem to like Hongdae, Tom.'],
            ['B', '네, 좀 시끄럽지만 서울에서 제일 재미있는 곳인 것 같아요.', 'ne, jom sikkeureopjiman seoureseo jeil jaemiinneun gosin geot gatayo.', 'Yes, it is a bit noisy, but I think it is the most fun place in Seoul.']
          ],
          words: [
            ['분위기', 'bunwigi', 'Atmosphere'],
            ['젊어요', 'jeolmeoyo', 'Young'],
            ['항상', 'hangsang', 'Always'],
            ['마음에 들어요', 'maeume deureoyo', 'I like it'],
            ['활기차요', 'hwalgichayo', 'Lively']
          ]
        },
        {
          title: 'One minute about a place',
          goal: 'Give a short description of a place you like from start to finish.',
          note: 'A good description says four things: where it is (에 있는 산이에요), how you came to go there (가게 됐어요), what you can see (서울이 다 보여요) and what you think (제일 좋은 것 같아요). 아름답다고 하는데 means "they say it is beautiful, but".',
          lines: [
            ['A', '톰 씨, 좋아하는 곳을 하나 소개해 주세요.', 'tom ssi, joahaneun goseul hana sogaehae juseyo.', 'Tom, please tell us about a place you like.'],
            ['B', '저는 남산을 소개할게요. 남산은 서울 한가운데에 있는 산이에요.', 'jeoneun namsaneul sogaehalgeyo. namsaneun seoul hangaundee inneun sanieyo.', 'I will tell you about Namsan. Namsan is a mountain right in the middle of Seoul.'],
            ['A', '거기에 어떻게 가게 됐어요?', 'geogie eotteoke gage dwaesseoyo?', 'How did you come to go there?'],
            ['B', '친구가 같이 가자고 해서 가게 됐어요. 위에서 서울이 다 보여요.', 'chinguga gachi gajago haeseo gage dwaesseoyo. wieseo seouri da boyeoyo.', 'I ended up going because a friend suggested going together. From the top you can see all of Seoul.'],
            ['A', '언제 가면 제일 좋아요?', 'eonje gamyeon jeil joayo?', 'When is the best time to go?'],
            ['B', '야경이 아름답다고 하는데 저는 해가 질 때가 제일 좋은 것 같아요.', 'yagyeongi areumdapdago haneunde jeoneun haega jil ttaega jeil joeun geot gatayo.', 'They say the night view is beautiful, but I think sunset is the best time.']
          ],
          words: [
            ['야경', 'yagyeong', 'Night view'],
            ['해가 져요', 'haega jyeoyo', 'The sun sets'],
            ['해가 떠요', 'haega tteoyo', 'The sun rises'],
            ['꼭대기', 'kkokdaegi', 'Top / summit'],
            ['추천해요', 'chucheonhaeyo', 'Recommend']
          ]
        }
      ]
    },
    {
      title: 'King Sejong and Hangul',
      lessons: [
        {
          title: 'Reading a museum sign',
          goal: 'Recognise the plain written style that ends in 다 and read a short sign aloud.',
          note: 'Books, signs and articles end sentences in 다 instead of 요: 만들었어요 becomes 만들었다 and 왕이에요 becomes 왕이다. You read and write this style, but you do not speak it to people.',
          lines: [
            ['A', '톰 씨, 이 안내문을 읽을 수 있어요?', 'tom ssi, i annaemuneul ilgeul su isseoyo?', 'Tom, can you read this sign?'],
            ['B', '네, 읽어 볼게요. 세종대왕은 조선의 네 번째 왕이다.', 'ne, ilgeo bolgeyo. sejongdaewangeun joseonui ne beonjjae wangida.', 'Yes, I will try reading it. King Sejong is the fourth king of Joseon.'],
            ['A', '잘 읽었어요. 다음 문장도 읽어 보세요.', 'jal ilgeosseoyo. daeum munjangdo ilgeo boseyo.', 'You read it well. Try reading the next sentence too.'],
            ['B', '세종대왕은 한글을 만들었다. 그런데 왜 문장이 요로 안 끝나요?', 'sejongdaewangeun hangeureul mandeureotda. geureonde wae munjangi yoro an kkeunnayo?', 'King Sejong made Hangul. But why does the sentence not end in 요?'],
            ['A', '책이나 안내문에서는 보통 이렇게 다로 끝나요.', 'chaegina annaemuneseoneun botong ireoke daro kkeunnayo.', 'In books and on signs, sentences usually end in 다 like this.'],
            ['B', '아, 글을 쓸 때 쓰는 말이네요.', 'a, geureul sseul ttae sseuneun marineyo.', 'Ah, so it is the language used when writing.']
          ],
          words: [
            ['안내문', 'annaemun', 'Information sign, notice'],
            ['문장', 'munjang', 'Sentence'],
            ['왕', 'wang', 'King'],
            ['박물관', 'bangmulgwan', 'Museum'],
            ['끝나요', 'kkeunnayo', 'To end']
          ]
        },
        {
          title: 'What did the guide say?',
          goal: 'Recognise the formal 습니다 style used by guides, newsreaders and presenters.',
          note: 'When speaking to many people, Koreans use 습니다 after a consonant and ㅂ니다 after a vowel instead of 요: 였어요 becomes 였습니다 and 써요 becomes 씁니다. It is polite like 요, but more formal.',
          lines: [
            ['A', '가이드가 방금 뭐라고 했어요? 잘 못 들었어요.', 'gaideuga banggeum mworago haesseoyo? jal mot deureosseoyo.', 'What did the guide just say? I could not hear it well.'],
            ['B', '이렇게 말했어요. 한글은 처음에 스물여덟 글자였습니다.', 'ireoke malhaesseoyo. hangeureun cheoeume seumuryeodeol geuljayeotseumnida.', 'She said this. Hangul had twenty-eight letters at first.'],
            ['A', '맞아요. 지금은 스물네 글자만 써요.', 'majayo. jigeumeun seumulle geuljaman sseoyo.', 'That is right. Now we use only twenty-four letters.'],
            ['B', '그런데 가이드는 왜 습니다로 말해요?', 'geureonde gaideuneun wae seumnidaro malhaeyo?', 'But why does the guide speak with 습니다?'],
            ['A', '많은 사람 앞에서 말할 때나 뉴스에서는 습니다를 써요.', 'maneun saram apeseo malhal ttaena nyuseueseoneun seumnidareul sseoyo.', 'We use 습니다 when speaking in front of many people or on the news.'],
            ['B', '아, 그래서 회사에서 발표할 때도 습니다를 쓰네요.', 'a, geuraeseo hoesaeseo balpyohal ttaedo seumnidareul sseuneyo.', 'Ah, so that is why people use 습니다 when presenting at work too.']
          ],
          words: [
            ['가이드', 'gaideu', 'Guide'],
            ['글자', 'geulja', 'Letter, character'],
            ['뉴스', 'nyuseu', 'News'],
            ['발표', 'balpyo', 'Presentation'],
            ['처음', 'cheoeum', 'The beginning, first time']
          ]
        },
        {
          title: 'Easy to learn and easy to write',
          goal: 'Understand 으며 in written sentences and say the same thing in speech with 고.',
          note: 'In writing, 으며 often replaces 고 to mean "and". Use 으며 after a consonant (적으며) and 며 after a vowel (하며). 쉽다 is irregular and becomes 쉬우며.',
          lines: [
            ['A', '이 책에 한글 이야기가 나와요. 여기를 읽어 보세요.', 'i chaege hangeul iyagiga nawayo. yeogireul ilgeo boseyo.', 'This book talks about Hangul. Try reading this part.'],
            ['B', '한글은 배우기 쉬우며 쓰기도 편하다. 쉬우며가 뭐예요?', 'hangeureun baeugi swiumyeo sseugido pyeonhada. swiumyeoga mwoyeyo?', 'Hangul is easy to learn and also convenient to write. What is 쉬우며?'],
            ['A', '쉽고와 뜻이 같아요. 글에서는 고 대신에 으며를 많이 써요.', 'swipgowa tteusi gatayo. geureseoneun go daesine eumyeoreul mani sseoyo.', 'It means the same as 쉽고. In writing, 으며 is used a lot instead of 고.'],
            ['B', '아, 그래서 말할 때는 으며를 거의 안 쓰네요.', 'a, geuraeseo malhal ttaeneun eumyeoreul geoui an sseuneyo.', 'Ah, so that is why 으며 is hardly used when speaking.'],
            ['A', '네. 다음 문장도 보세요. 한글은 글자 수가 적으며 모양도 간단하다.', 'ne. daeum munjangdo boseyo. hangeureun geulja suga jeogeumyeo moyangdo gandanhada.', 'Yes. Look at the next sentence too. Hangul has few letters and its shapes are simple too.'],
            ['B', '말로 하면 한글은 글자 수가 적고 모양도 간단해요. 맞아요?', 'mallo hamyeon hangeureun geulja suga jeokgo moyangdo gandanhaeyo. majayo?', 'In speech, that is 한글은 글자 수가 적고 모양도 간단해요. Is that right?']
          ],
          words: [
            ['자음', 'jaeum', 'Consonant'],
            ['모음', 'moeum', 'Vowel'],
            ['모양', 'moyang', 'Shape'],
            ['간단해요', 'gandanhaeyo', 'To be simple'],
            ['소리', 'sori', 'Sound']
          ]
        },
        {
          title: 'Who made Hangul?',
          goal: 'Understand 에 의해 in a written sentence and turn it into a natural spoken sentence.',
          note: 'Written Korean uses 에 의해 for "by" with a passive verb: 세종대왕에 의해 만들어졌다 means "was made by King Sejong". In speech it is more natural to say who did it: 세종대왕이 만들었어요.',
          lines: [
            ['A', '톰 씨, 한글을 만든 사람이 누구예요?', 'tom ssi, hangeureul mandeun sarami nuguyeyo?', 'Tom, who is the person who made Hangul?'],
            ['B', '세종대왕이에요. 이 책에도 나와요. 한글은 세종대왕에 의해 만들어졌다.', 'sejongdaewangieyo. i chaegedo nawayo. hangeureun sejongdaewange uihae mandeureojyeotda.', 'It is King Sejong. It is in this book too. Hangul was made by King Sejong.'],
            ['A', '맞아요. 에 의해는 글에서 많이 쓰는 말이에요. 말할 때는 잘 안 써요.', 'majayo. e uihaeneun geureseo mani sseuneun marieyo. malhal ttaeneun jal an sseoyo.', 'That is right. 에 의해 is used a lot in writing. It is not used much when speaking.'],
            ['B', '그럼 말할 때는 세종대왕이 한글을 만들었어요, 이렇게 말해요?', 'geureom malhal ttaeneun sejongdaewangi hangeureul mandeureosseoyo, ireoke malhaeyo?', 'So when speaking, do I say 세종대왕이 한글을 만들었어요?'],
            ['A', '네, 그게 더 자연스러워요. 이 문장도 바꿔 보세요. 이 책은 유명한 학자에 의해 쓰였다.', 'ne, geuge deo jayeonseureowoyo. i munjangdo bakkwo boseyo. i chaegeun yumyeonghan hakjae uihae sseuyeotda.', 'Yes, that is more natural. Try changing this sentence too. This book was written by a famous scholar.'],
            ['B', '유명한 학자가 이 책을 썼어요.', 'yumyeonghan hakjaga i chaegeul sseosseoyo.', 'A famous scholar wrote this book.']
          ],
          words: [
            ['학자', 'hakja', 'Scholar'],
            ['자연스러워요', 'jayeonseureowoyo', 'To be natural'],
            ['유명해요', 'yumyeonghaeyo', 'To be famous'],
            ['바꿔요', 'bakkwoyo', 'To change something'],
            ['역사', 'yeoksa', 'History']
          ]
        },
        {
          title: 'Why did he make it?',
          goal: 'Explain why something was done using 기 위해서.',
          note: 'Add 기 위해 or 기 위해서 to a verb stem to say "in order to": 돕기 위해서 means "in order to help". After a noun use 을 위해 or 를 위해 for "for": 백성을 위해 means "for the people".',
          lines: [
            ['A', '세종대왕이 왜 한글을 만들었어요? 이제 설명할 수 있어요?', 'sejongdaewangi wae hangeureul mandeureosseoyo? ije seolmyeonghal su isseoyo?', 'Why did King Sejong make Hangul? Can you explain it now?'],
            ['B', '네. 옛날에는 한자만 썼기 때문에 백성들은 글을 읽을 수 없었어요.', 'ne. yennareneun hanjaman sseotgi ttaemune baekseongdeureun geureul ilgeul su eopseosseoyo.', 'Yes. In the old days only Chinese characters were used, so the common people could not read.'],
            ['A', '맞아요. 그래서 세종대왕이 어떻게 했어요?', 'majayo. geuraeseo sejongdaewangi eotteoke haesseoyo?', 'That is right. So what did King Sejong do?'],
            ['B', '백성들을 돕기 위해서 쉬운 글자를 만들었어요.', 'baekseongdeureul dopgi wihaeseo swiun geuljareul mandeureosseoyo.', 'He made easy letters in order to help the people.'],
            ['A', '아주 잘했어요. 책에는 이렇게 쓰여 있어요. 세종대왕은 백성을 위해 한글을 만들었다.', 'aju jalhaesseoyo. chaegeneun ireoke sseuyeo isseoyo. sejongdaewangeun baekseongeul wihae hangeureul mandeureotda.', 'Very well done. The book says this. King Sejong made Hangul for the people.'],
            ['B', '저도 한국 친구들과 이야기하기 위해서 한국어를 배우고 있어요.', 'jeodo hanguk chingudeulgwa iyagihagi wihaeseo hangugeoreul baeugo isseoyo.', 'I am also learning Korean in order to talk with my Korean friends.']
          ],
          words: [
            ['백성', 'baekseong', 'The common people (old word)'],
            ['한자', 'hanja', 'Chinese characters'],
            ['옛날', 'yennal', 'The old days, long ago'],
            ['설명해요', 'seolmyeonghaeyo', 'To explain'],
            ['도와요', 'dowayo', 'To help']
          ]
        }
      ]
    },
    {
      title: 'Admiral Yi Sun-sin and Joseon',
      lessons: [
        {
          title: 'The statue in the square',
          goal: 'Read plain 다 style sentences about a person and say them again in spoken style.',
          note: 'To turn the written 다 style into speech, change the ending back to 요: 장군이다 becomes 장군이에요 and 지켰다 becomes 지켰어요.',
          lines: [
            ['A', '저기 광화문 광장에 있는 동상이 보여요?', 'jeogi gwanghwamun gwangjange inneun dongsangi boyeoyo?', 'Can you see the statue in Gwanghwamun Square over there?'],
            ['B', '네, 보여요. 누구의 동상이에요?', 'ne, boyeoyo. nuguui dongsangieyo?', 'Yes, I can see it. Whose statue is it?'],
            ['A', '이순신 장군이에요. 이 여행 책에 설명이 있어요. 읽어 보세요.', 'isunsin janggunieyo. i yeohaeng chaege seolmyeongi isseoyo. ilgeo boseyo.', 'It is Admiral Yi Sun-sin. There is an explanation in this travel book. Try reading it.'],
            ['B', '이순신은 조선의 장군이다. 바다에서 나라를 지켰다.', 'isunsineun joseonui janggunida. badaeseo narareul jikyeotda.', 'Yi Sun-sin is a general of Joseon. He protected the country at sea.'],
            ['A', '잘 읽었어요. 말로 하면 어떻게 돼요?', 'jal ilgeosseoyo. mallo hamyeon eotteoke dwaeyo?', 'You read it well. How would it be in speech?'],
            ['B', '이순신은 조선의 장군이에요. 바다에서 나라를 지켰어요.', 'isunsineun joseonui janggunieyo. badaeseo narareul jikyeosseoyo.', 'Yi Sun-sin is a general of Joseon. He protected the country at sea.']
          ],
          words: [
            ['동상', 'dongsang', 'Statue'],
            ['장군', 'janggun', 'General, admiral'],
            ['광장', 'gwangjang', 'Square, plaza'],
            ['지켜요', 'jikyeoyo', 'To protect, to keep'],
            ['전쟁', 'jeonjaeng', 'War']
          ]
        },
        {
          title: 'A history documentary',
          goal: 'Follow 습니다 style narration and repeat what was said.',
          note: 'Documentaries are narrated in the 습니다 style. Past tense is 았습니다 or 었습니다: 만들었어요 becomes 만들었습니다 and 이겼어요 becomes 이겼습니다.',
          lines: [
            ['A', '어제 이순신 장군 다큐멘터리를 봤어요?', 'eoje isunsin janggun dakyumenteorireul bwasseoyo?', 'Did you watch the documentary about Admiral Yi Sun-sin yesterday?'],
            ['B', '네. 이 말이 기억나요. 이순신 장군은 전쟁 전에 거북선을 만들었습니다.', 'ne. i mari gieongnayo. isunsin jangguneun jeonjaeng jeone geobukseoneul mandeureotseumnida.', 'Yes. I remember this line. Admiral Yi Sun-sin built the turtle ship before the war.'],
            ['A', '와, 잘 기억하네요. 다큐멘터리에서는 보통 습니다로 말해요.', 'wa, jal gieokaneyo. dakyumenteorieseoneun botong seumnidaro malhaeyo.', 'Wow, you remember well. Documentaries usually speak in 습니다.'],
            ['B', '이 말도 나왔어요. 이순신 장군은 모든 전투에서 이겼습니다.', 'i maldo nawasseoyo. isunsin jangguneun modeun jeontueseo igyeotseumnida.', 'This line came up too. Admiral Yi Sun-sin won every battle.'],
            ['A', '맞아요. 그래서 한국 사람들이 지금도 이순신 장군을 존경해요.', 'majayo. geuraeseo hanguk saramdeuri jigeumdo isunsin jangguneul jongyeonghaeyo.', 'That is right. That is why Koreans still respect Admiral Yi Sun-sin now.'],
            ['B', '저도 다큐멘터리를 보고 존경하게 됐어요.', 'jeodo dakyumenteorireul bogo jongyeonghage dwaesseoyo.', 'I came to respect him too after watching the documentary.']
          ],
          words: [
            ['다큐멘터리', 'dakyumenteori', 'Documentary'],
            ['거북선', 'geobukseon', 'Turtle ship'],
            ['전투', 'jeontu', 'Battle'],
            ['이겨요', 'igyeoyo', 'To win'],
            ['존경해요', 'jongyeonghaeyo', 'To respect']
          ]
        },
        {
          title: 'Five hundred years of Joseon',
          goal: 'Read history sentences that join two facts with 으며.',
          note: 'After a past tense stem, 으며 becomes 았으며 or 었으며: 세웠으며 means "founded, and". After 이다 it is 이며, and in the past 였으며 or 이었으며.',
          lines: [
            ['A', '톰 씨, 지금 뭘 읽고 있어요?', 'tom ssi, jigeum mwol ikgo isseoyo?', 'Tom, what are you reading now?'],
            ['B', '조선 역사 책이에요. 들어 보세요. 조선은 이성계가 세웠으며 오백 년 넘게 이어졌다.', 'joseon yeoksa chaegieyo. deureo boseyo. joseoneun iseonggyega sewosseumyeo obaek nyeon neomge ieojyeotda.', 'It is a book on Joseon history. Listen. Yi Seong-gye founded Joseon, and it lasted for over five hundred years.'],
            ['A', '어려운 문장을 잘 읽네요. 세웠으며는 세웠고와 같아요.', 'eoryeoun munjangeul jal ingneyo. sewosseumyeoneun sewotgowa gatayo.', 'You read a difficult sentence well. 세웠으며 is the same as 세웠고.'],
            ['B', '네, 지난번에 배웠어요. 조선의 수도는 어디였어요?', 'ne, jinanbeone baewosseoyo. joseonui sudoneun eodiyeosseoyo?', 'Yes, I learned that last time. Where was the capital of Joseon?'],
            ['A', '한양이었어요. 지금의 서울이에요.', 'hanyangieosseoyo. jigeumui seourieyo.', 'It was Hanyang. It is today\'s Seoul.'],
            ['B', '아, 그래서 서울에 궁궐이 많네요. 책에도 나와요. 한양은 조선의 수도였으며 지금의 서울이다.', 'a, geuraeseo seoure gunggwori manneyo. chaegedo nawayo. hanyangeun joseonui sudoyeosseumyeo jigeumui seourida.', 'Ah, so that is why there are many palaces in Seoul. The book says so too. Hanyang was the capital of Joseon and is today\'s Seoul.']
          ],
          words: [
            ['수도', 'sudo', 'Capital city'],
            ['궁궐', 'gunggwol', 'Palace'],
            ['세워요', 'sewoyo', 'To found, to set up'],
            ['이어져요', 'ieojyeoyo', 'To continue, to last'],
            ['오백 년', 'obaek nyeon', 'Five hundred years']
          ]
        },
        {
          title: 'At Gyeongbokgung Palace',
          goal: 'Read a palace sign that uses 에 의해 and talk about what happened to the building.',
          note: '에 의해 goes with passive verbs such as 지어졌다 (was built). 왕에 의해 지어졌다 means "was built by the king". In speech you can simply say 다시 지어졌어요 (it was built again) without saying who did it.',
          lines: [
            ['A', '여기가 경복궁이에요. 안내문에 뭐라고 쓰여 있어요?', 'yeogiga gyeongbokgungieyo. annaemune mworago sseuyeo isseoyo?', 'This is Gyeongbokgung Palace. What does the sign say?'],
            ['B', '읽어 볼게요. 경복궁은 조선의 첫 번째 왕에 의해 지어졌다.', 'ilgeo bolgeyo. gyeongbokgungeun joseonui cheot beonjjae wange uihae jieojyeotda.', 'I will try reading it. Gyeongbokgung was built by the first king of Joseon.'],
            ['A', '첫 번째 왕은 이성계예요. 그런데 경복궁은 임진왜란 때 불에 탔어요.', 'cheot beonjjae wangeun iseonggyeyeyo. geureonde gyeongbokgungeun imjinwaeran ttae bure tasseoyo.', 'The first king is Yi Seong-gye. But Gyeongbokgung burned down during the Imjin War.'],
            ['B', '정말요? 그럼 지금 건물은 언제 지어졌어요?', 'jeongmaryo? geureom jigeum geonmureun eonje jieojyeosseoyo?', 'Really? Then when were the buildings here now built?'],
            ['A', '이백 년도 더 지난 후에 다시 지어졌어요. 지금도 계속 고치고 있어요.', 'ibaek nyeondo deo jinan hue dasi jieojyeosseoyo. jigeumdo gyesok gochigo isseoyo.', 'It was built again more than two hundred years later. They are still repairing it now.'],
            ['B', '궁궐이 그렇게 오랫동안 없었어요? 역사를 알고 보니까 더 재미있어요.', 'gunggwori geureoke oraetdongan eopseosseoyo? yeoksareul algo bonikka deo jaemiisseoyo.', 'The palace was gone for that long? It is more interesting to look at now that I know the history.']
          ],
          words: [
            ['건물', 'geonmul', 'Building'],
            ['지어요', 'jieoyo', 'To build'],
            ['불에 타요', 'bure tayo', 'To burn down'],
            ['고쳐요', 'gochyeoyo', 'To repair, to fix'],
            ['임진왜란', 'imjinwaeran', 'The Imjin War (1592 to 1598)']
          ]
        },
        {
          title: 'Telling the story of Yi Sun-sin',
          goal: 'Summarise a historical event and say why someone acted using 기 위해서.',
          note: 'A short summary answers three questions: what happened, why, and how it ended. Use 기 위해서 for the reason: 나라를 지키기 위해서 싸웠어요 means "he fought in order to protect the country". Here 배 means "ship".',
          lines: [
            ['A', '이순신 장군 이야기를 짧게 말해 볼 수 있어요?', 'isunsin janggun iyagireul jjalge malhae bol su isseoyo?', 'Can you try telling the story of Admiral Yi Sun-sin briefly?'],
            ['B', '네. 임진왜란 때 일본이 조선에 쳐들어왔어요.', 'ne. imjinwaeran ttae ilboni joseone chyeodeureowasseoyo.', 'Yes. During the Imjin War, Japan invaded Joseon.'],
            ['A', '맞아요. 그래서 이순신 장군은 뭘 했어요?', 'majayo. geuraeseo isunsin jangguneun mwol haesseoyo?', 'That is right. So what did Admiral Yi Sun-sin do?'],
            ['B', '나라를 지키기 위해서 바다에서 싸웠어요. 배가 적었지만 이겼어요.', 'narareul jikigi wihaeseo badaeseo ssawosseoyo. baega jeogeotjiman igyeosseoyo.', 'He fought at sea in order to protect the country. He had few ships, but he won.'],
            ['A', '네. 명량에서는 열세 척의 배로 백 척이 넘는 배와 싸워서 이겼어요.', 'ne. myeongnyangeseoneun yeolse cheogui baero baek cheogi neomneun baewa ssawoseo igyeosseoyo.', 'Yes. At Myeongnyang he fought more than a hundred ships with thirteen ships and won.'],
            ['B', '정말 대단해요. 장군은 마지막 전투에서 돌아가셨다고 들었어요.', 'jeongmal daedanhaeyo. jangguneun majimak jeontueseo doragasyeotdago deureosseoyo.', 'That is truly amazing. I heard that the admiral died in his last battle.']
          ],
          words: [
            ['싸워요', 'ssawoyo', 'To fight'],
            ['적', 'jeok', 'Enemy'],
            ['대단해요', 'daedanhaeyo', 'To be amazing, impressive'],
            ['마지막', 'majimak', 'Last, final'],
            ['쳐들어와요', 'chyeodeureowayo', 'To invade']
          ]
        }
      ]
    },
    {
      title: 'How Seoul changed',
      lessons: [
        {
          title: 'A newspaper article about Seoul',
          goal: 'Read present tense sentences in the plain 다 style.',
          note: 'In the 다 style, action verbs in the present take ㄴ다 after a vowel and 는다 after a consonant: 가다 becomes 간다, 먹다 becomes 먹는다, and 살다 becomes 산다. Describing words keep the dictionary form: 편리하다.',
          lines: [
            ['A', '오늘 신문에 서울 기사가 있어요. 첫 문장을 읽어 보세요.', 'oneul sinmune seoul gisaga isseoyo. cheot munjangeul ilgeo boseyo.', 'There is an article about Seoul in today\'s newspaper. Try reading the first sentence.'],
            ['B', '서울은 세계에서 가장 바쁜 도시 중 하나이다.', 'seoureun segyeeseo gajang bappeun dosi jung hanaida.', 'Seoul is one of the busiest cities in the world.'],
            ['A', '잘했어요. 다음 문장도 읽어 보세요.', 'jalhaesseoyo. daeum munjangdo ilgeo boseyo.', 'Well done. Try reading the next sentences too.'],
            ['B', '서울에는 구백만 명이 넘는 사람이 산다. 지하철이 아주 편리하다.', 'seoureneun gubaengman myeongi neomneun sarami sanda. jihacheori aju pyeollihada.', 'More than nine million people live in Seoul. The subway is very convenient.'],
            ['A', '맞아요. 그런데 산다가 무슨 뜻이에요? 알아요?', 'majayo. geureonde sandaga museun tteusieyo? arayo?', 'That is right. By the way, what does 산다 mean? Do you know?'],
            ['B', '네, 살아요와 같은 말이에요. 가다는 간다, 먹다는 먹는다가 되네요.', 'ne, sarayowa gateun marieyo. gadaneun ganda, meokdaneun meongneundaga doeneyo.', 'Yes, it is the same as 살아요. So 가다 becomes 간다 and 먹다 becomes 먹는다.']
          ],
          words: [
            ['신문', 'sinmun', 'Newspaper'],
            ['기사', 'gisa', 'Article'],
            ['도시', 'dosi', 'City'],
            ['편리해요', 'pyeollihaeyo', 'To be convenient'],
            ['세계', 'segye', 'World']
          ]
        },
        {
          title: 'A video about old Seoul',
          goal: 'Follow a 습니다 style video about the past and ask what happened next.',
          note: '없었어요 becomes 없었습니다 and 발전했어요 becomes 발전했습니다 in the formal style. To ask what happened next, say 그 후에 어떻게 됐어요?',
          lines: [
            ['A', '이 영상은 옛날 서울 이야기예요. 같이 들어 봐요.', 'i yeongsangeun yennal seoul iyagiyeyo. gachi deureo bwayo.', 'This video is about Seoul in the old days. Let\'s listen together.'],
            ['B', '전쟁이 끝난 후에 서울에는 높은 건물이 거의 없었습니다. 이렇게 말했어요?', 'jeonjaengi kkeunnan hue seoureneun nopeun geonmuri geoui eopseotseumnida. ireoke malhaesseoyo?', 'After the war ended, there were almost no tall buildings in Seoul. Is that what it said?'],
            ['A', '네, 잘 들었어요. 한국 전쟁 때 서울의 많은 건물이 무너졌어요.', 'ne, jal deureosseoyo. hanguk jeonjaeng ttae seourui maneun geonmuri muneojyeosseoyo.', 'Yes, you heard it well. Many buildings in Seoul collapsed during the Korean War.'],
            ['B', '그런데 지금은 정말 달라요. 그 후에 어떻게 됐어요?', 'geureonde jigeumeun jeongmal dallayo. geu hue eotteoke dwaesseoyo?', 'But it is really different now. What happened after that?'],
            ['A', '영상에서 이렇게 말해요. 사람들은 열심히 일했고 서울은 빠르게 발전했습니다.', 'yeongsangeseo ireoke malhaeyo. saramdeureun yeolsimhi ilhaetgo seoureun ppareuge baljeonhaetseumnida.', 'The video says this. People worked hard, and Seoul developed quickly.'],
            ['B', '짧은 시간에 이렇게 발전한 게 놀라워요.', 'jjalbeun sigane ireoke baljeonhan ge nollawoyo.', 'It is surprising that it developed like this in a short time.']
          ],
          words: [
            ['영상', 'yeongsang', 'Video'],
            ['무너져요', 'muneojyeoyo', 'To collapse'],
            ['발전해요', 'baljeonhaeyo', 'To develop'],
            ['놀라워요', 'nollawoyo', 'To be surprising'],
            ['빠르게', 'ppareuge', 'Quickly']
          ]
        },
        {
          title: 'Writing about Seoul',
          goal: 'Join two facts in your own written sentence with 으며.',
          note: 'When you write, change 고 to 으며 to sound like a book: 있고 becomes 있으며. After a vowel it is just 며: 흐르고 becomes 흐르며.',
          lines: [
            ['A', '톰 씨, 한국어 수업 숙제예요? 뭘 쓰고 있어요?', 'tom ssi, hangugeo sueop sukjeyeyo? mwol sseugo isseoyo?', 'Tom, is that homework for your Korean class? What are you writing?'],
            ['B', '서울을 소개하는 글이에요. 서울에는 오래된 궁궐이 있고 높은 빌딩도 많다. 어때요?', 'seoureul sogaehaneun geurieyo. seoureneun oraedoen gunggwori itgo nopeun bildingdo manta. eottaeyo?', 'It is a piece introducing Seoul. Seoul has old palaces and many tall buildings too. How is it?'],
            ['A', '좋아요. 글이니까 있고를 있으며로 바꿔 보세요.', 'joayo. geurinikka itgoreul isseumyeoro bakkwo boseyo.', 'It is good. Since it is writing, try changing 있고 to 있으며.'],
            ['B', '서울에는 오래된 궁궐이 있으며 높은 빌딩도 많다. 이렇게요?', 'seoureneun oraedoen gunggwori isseumyeo nopeun bildingdo manta. ireokeyo?', 'Seoul has old palaces and many tall buildings too. Like this?'],
            ['A', '네, 훨씬 글 같아요. 한 문장 더 써 볼까요?', 'ne, hwolssin geul gatayo. han munjang deo sseo bolkkayo?', 'Yes, it sounds much more like writing. Shall we write one more sentence?'],
            ['B', '한강은 서울 가운데를 흐르며 많은 시민이 찾는 곳이다.', 'hangangeun seoul gaundereul heureumyeo maneun simini channeun gosida.', 'The Han River flows through the middle of Seoul and is a place many citizens visit.']
          ],
          words: [
            ['소개해요', 'sogaehaeyo', 'To introduce'],
            ['빌딩', 'bilding', 'Tall building'],
            ['시민', 'simin', 'Citizen'],
            ['훨씬', 'hwolssin', 'Much more, by far'],
            ['흘러요', 'heulleoyo', 'To flow']
          ]
        },
        {
          title: 'The stream under the road',
          goal: 'Read a sign with 에 의해 and say in speech who did what.',
          note: '에 의해 can follow an organisation as well as a person: 서울시에 의해 means "by the city of Seoul". In speech, make it the subject instead: 서울시가 다시 만들었어요.',
          lines: [
            ['A', '여기가 청계천이에요. 옛날에는 이 위에 큰 도로가 있었어요.', 'yeogiga cheonggyecheonieyo. yennareneun i wie keun doroga isseosseoyo.', 'This is Cheonggyecheon Stream. In the past there was a big road on top of it.'],
            ['B', '정말요? 그럼 물이 안 보였어요?', 'jeongmaryo? geureom muri an boyeosseoyo?', 'Really? So you could not see the water?'],
            ['A', '네. 여기 안내문을 보세요. 청계천은 서울시에 의해 다시 만들어졌다.', 'ne. yeogi annaemuneul boseyo. cheonggyecheoneun seoulsie uihae dasi mandeureojyeotda.', 'That is right. Look at the sign here. Cheonggyecheon was made again by the city of Seoul.'],
            ['B', '서울시가 도로를 없애고 청계천을 다시 만들었어요?', 'seoulsiga dororeul eopsaego cheonggyecheoneul dasi mandeureosseoyo?', 'So the city of Seoul removed the road and made Cheonggyecheon again?'],
            ['A', '맞아요. 지금은 많은 사람들이 산책하러 와요.', 'majayo. jigeumeun maneun saramdeuri sanchaekareo wayo.', 'That is right. Now many people come here for a walk.'],
            ['B', '도시 가운데에 이런 곳이 있어서 좋네요. 저도 자주 오게 될 것 같아요.', 'dosi gaundee ireon gosi isseoseo jonneyo. jeodo jaju oge doel geot gatayo.', 'It is nice that there is a place like this in the middle of the city. I think I will end up coming often too.']
          ],
          words: [
            ['도로', 'doro', 'Road'],
            ['없애요', 'eopsaeyo', 'To remove, to get rid of'],
            ['가운데', 'gaunde', 'Middle, centre'],
            ['서울시', 'seoulsi', 'The city of Seoul'],
            ['자주', 'jaju', 'Often']
          ]
        },
        {
          title: 'Summing up the story of Seoul',
          goal: 'Summarise how a city changed and why, using 기 위해서.',
          note: '정리해 볼까요? means "shall we sum it up?". Give the reason for an action with 기 위해서: 올림픽을 준비하기 위해서 means "in order to prepare for the Olympics".',
          lines: [
            ['A', '오늘 배운 서울의 역사를 정리해 볼까요? 전쟁 후에 서울은 어땠어요?', 'oneul baeun seourui yeoksareul jeongnihae bolkkayo? jeonjaeng hue seoureun eottaesseoyo?', 'Shall we sum up the history of Seoul we learned today? What was Seoul like after the war?'],
            ['B', '건물이 많이 무너져서 사람들이 살기 힘들었어요.', 'geonmuri mani muneojyeoseo saramdeuri salgi himdeureosseoyo.', 'Many buildings had collapsed, so it was hard for people to live.'],
            ['A', '맞아요. 그래서 사람들이 어떻게 했어요?', 'majayo. geuraeseo saramdeuri eotteoke haesseoyo?', 'That is right. So what did people do?'],
            ['B', '더 잘 살기 위해서 열심히 일했어요. 그래서 도시가 빠르게 발전했어요.', 'deo jal salgi wihaeseo yeolsimhi ilhaesseoyo. geuraeseo dosiga ppareuge baljeonhaesseoyo.', 'They worked hard in order to live better. So the city developed quickly.'],
            ['A', '네. 그리고 천구백팔십팔 년에는 서울에서 올림픽이 열렸어요.', 'ne. geurigo cheongubaekpalsippal nyeoneneun seoureseo ollimpigi yeollyeosseoyo.', 'Yes. And in 1988 the Olympics were held in Seoul.'],
            ['B', '올림픽을 준비하기 위해서 지하철과 도로도 많이 만들었다고 들었어요.', 'ollimpigeul junbihagi wihaeseo jihacheolgwa dorodo mani mandeureotdago deureosseoyo.', 'I heard that they also built a lot of subway lines and roads in order to prepare for the Olympics.']
          ],
          words: [
            ['정리해요', 'jeongnihaeyo', 'To sum up, to organise'],
            ['올림픽', 'ollimpik', 'The Olympics'],
            ['열려요', 'yeollyeoyo', 'To be held, to open'],
            ['준비해요', 'junbihaeyo', 'To prepare'],
            ['힘들어요', 'himdeureoyo', 'To be hard, to be tough']
          ]
        }
      ]
    },
    {
      title: 'School and work in Korea today',
      lessons: [
        {
          title: 'How Korean schools work',
          goal: 'Read a plain 다 style text about school and compare it with your own country.',
          note: '다니다 (to attend) becomes 다닌다 and 가다 becomes 간다 in the written present. When you pass on what you heard, the same form goes before 고 들었어요: 간다고 들었어요 means "I heard that they go".',
          lines: [
            ['A', '톰 씨, 이 글은 한국 학교 이야기예요. 읽어 보세요.', 'tom ssi, i geureun hanguk hakgyo iyagiyeyo. ilgeo boseyo.', 'Tom, this text is about Korean schools. Try reading it.'],
            ['B', '한국 학생들은 초등학교를 육 년 동안 다닌다. 그 후에 중학교와 고등학교를 삼 년씩 다닌다.', 'hanguk haksaengdeureun chodeunghakgyoreul yuk nyeon dongan daninda. geu hue junghakgyowa godeunghakgyoreul sam nyeonssik daninda.', 'Korean students attend elementary school for six years. After that they attend middle school and high school for three years each.'],
            ['A', '잘 읽었어요. 톰 씨 나라도 비슷해요?', 'jal ilgeosseoyo. tom ssi narado biseutaeyo?', 'You read it well. Is it similar in your country?'],
            ['B', '조금 달라요. 그런데 한국 학생들은 학원에도 많이 간다고 들었어요.', 'jogeum dallayo. geureonde hanguk haksaengdeureun hagwonedo mani gandago deureosseoyo.', 'It is a little different. But I heard that Korean students also go to private academies a lot.'],
            ['A', '맞아요. 이 글에도 나와요. 많은 학생이 수업이 끝난 후에 학원에 간다.', 'majayo. i geuredo nawayo. maneun haksaengi sueobi kkeunnan hue hagwone ganda.', 'That is right. This text says so too. Many students go to an academy after class ends.'],
            ['B', '밤늦게까지 공부해요? 학생들이 정말 피곤할 것 같아요.', 'bamneutgekkaji gongbuhaeyo? haksaengdeuri jeongmal pigonhal geot gatayo.', 'They study until late at night? I think the students must be really tired.']
          ],
          words: [
            ['초등학교', 'chodeunghakgyo', 'Elementary school'],
            ['중학교', 'junghakgyo', 'Middle school'],
            ['고등학교', 'godeunghakgyo', 'High school'],
            ['학원', 'hagwon', 'Private academy, cram school'],
            ['비슷해요', 'biseutaeyo', 'To be similar']
          ]
        },
        {
          title: 'Exam day on the news',
          goal: 'Follow a 습니다 style news sentence and ask why something happened.',
          note: 'Newsreaders always use the 습니다 style: 늦췄어요 becomes 늦췄습니다. 수능 is the university entrance exam that students take in November.',
          lines: [
            ['A', '오늘은 수능 날이에요. 뉴스를 같이 볼까요?', 'oneureun suneung narieyo. nyuseureul gachi bolkkayo?', 'Today is the day of the university entrance exam. Shall we watch the news together?'],
            ['B', '네. 아나운서가 뭐라고 해요? 너무 빨라요.', 'ne. anaunseoga mworago haeyo? neomu ppallayo.', 'Yes. What is the newsreader saying? It is too fast.'],
            ['A', '이렇게 말했어요. 오늘 많은 회사가 출근 시간을 한 시간 늦췄습니다.', 'ireoke malhaesseoyo. oneul maneun hoesaga chulgeun siganeul han sigan neutchwotseumnida.', 'She said this. Today many companies moved their starting time back by one hour.'],
            ['B', '시험 때문에 출근 시간을 바꿔요? 왜요?', 'siheom ttaemune chulgeun siganeul bakkwoyo? waeyo?', 'They change the starting time because of an exam? Why?'],
            ['A', '길이 막히면 학생들이 시험에 늦을 수 있으니까요.', 'giri makimyeon haksaengdeuri siheome neujeul su isseunikkayo.', 'Because the students could be late for the exam if the roads are jammed.'],
            ['B', '한국에서는 이 시험이 정말 중요하네요. 영어 듣기 시험 때는 비행기도 안 뜬다고 들었어요.', 'hangugeseoneun i siheomi jeongmal jungyohaneyo. yeongeo deutgi siheom ttaeneun bihaenggido an tteundago deureosseoyo.', 'This exam really is important in Korea. I heard that planes do not even take off during the English listening test.']
          ],
          words: [
            ['수능', 'suneung', 'The Korean university entrance exam'],
            ['아나운서', 'anaunseo', 'Newsreader, announcer'],
            ['늦춰요', 'neutchwoyo', 'To delay, to move back'],
            ['길이 막혀요', 'giri makyeoyo', 'The roads are jammed'],
            ['중요해요', 'jungyohaeyo', 'To be important']
          ]
        },
        {
          title: 'Company life',
          goal: 'Read sentences about work culture joined with 으며 and give your own opinion.',
          note: '하다 verbs take 며 directly: 출근하며 means "go to work, and" and 생각하며 means "think, and". In your spoken reply use 고 or 지만 instead.',
          lines: [
            ['A', '한국 회사 생활에 대한 글을 찾았어요. 같이 읽어 봐요.', 'hanguk hoesa saenghware daehan geureul chajasseoyo. gachi ilgeo bwayo.', 'I found a text about company life in Korea. Let\'s read it together.'],
            ['B', '좋아요. 한국 직장인은 아침 일찍 출근하며 밤늦게 퇴근하는 날도 많다.', 'joayo. hanguk jikjangineun achim iljjik chulgeunhamyeo bamneutge toegeunhaneun naldo manta.', 'Sure. Korean office workers go to work early in the morning, and there are also many days when they leave work late at night.'],
            ['A', '야근 이야기네요. 요즘은 많이 달라졌어요.', 'yageun iyagineyo. yojeumeun mani dallajyeosseoyo.', 'That is about working overtime. It has changed a lot these days.'],
            ['B', '어떻게 달라졌어요?', 'eotteoke dallajyeosseoyo?', 'How has it changed?'],
            ['A', '다음 문장에 나와요. 요즘 젊은 직장인은 일도 중요하게 생각하며 자기 시간도 중요하게 생각한다.', 'daeum munjange nawayo. yojeum jeolmeun jikjangineun ildo jungyohage saenggakamyeo jagi sigando jungyohage saenggakanda.', 'It is in the next sentence. Young office workers these days think work is important and think their own time is important too.'],
            ['B', '저도 그래요. 일도 좋지만 쉬는 시간도 필요해요.', 'jeodo geuraeyo. ildo jochiman swineun sigando piryohaeyo.', 'I am the same. Work is good, but time to rest is necessary too.']
          ],
          words: [
            ['직장인', 'jikjangin', 'Office worker, working person'],
            ['야근', 'yageun', 'Working overtime at night'],
            ['생활', 'saenghwal', 'Life, daily living'],
            ['젊어요', 'jeolmeoyo', 'To be young'],
            ['필요해요', 'piryohaeyo', 'To be needed, to be necessary']
          ]
        },
        {
          title: 'Working hours and the law',
          goal: 'Understand 법에 의해 and talk about a rule everyone must follow.',
          note: '법에 의해 means "by law". 정해져 있다 means "is set" or "is fixed", so 법에 의해 정해져 있다 means "it is set by law". This phrase is also heard in careful speech.',
          lines: [
            ['A', '톰 씨 회사는 야근이 많아요?', 'tom ssi hoesaneun yageuni manayo?', 'Tom, is there a lot of overtime at your company?'],
            ['B', '가끔 있어요. 그런데 한국에는 일하는 시간에 대한 법이 있다고 들었어요.', 'gakkeum isseoyo. geureonde hangugeneun ilhaneun sigane daehan beobi itdago deureosseoyo.', 'Sometimes. But I heard that Korea has a law about working hours.'],
            ['A', '네. 이 기사에 나와요. 일하는 시간은 법에 의해 정해져 있다.', 'ne. i gisae nawayo. ilhaneun siganeun beobe uihae jeonghaejyeo itda.', 'Yes. It is in this article. Working hours are set by law.'],
            ['B', '일주일에 몇 시간까지 일할 수 있어요?', 'iljuire myeot sigankkaji ilhal su isseoyo?', 'Up to how many hours a week can people work?'],
            ['A', '오십이 시간까지예요. 그것보다 더 일하면 안 돼요.', 'osibi sigankkajiyeyo. geugeotboda deo ilhamyeon an dwaeyo.', 'Up to fifty-two hours. People must not work more than that.'],
            ['B', '법에 의해 정해져 있으니까 회사도 지켜야 하네요.', 'beobe uihae jeonghaejyeo isseunikka hoesado jikyeoya haneyo.', 'Since it is set by law, companies have to keep to it too.']
          ],
          words: [
            ['법', 'beop', 'Law'],
            ['정해요', 'jeonghaeyo', 'To set, to decide'],
            ['일주일', 'iljuil', 'One week'],
            ['규칙', 'gyuchik', 'Rule'],
            ['휴가', 'hyuga', 'Holiday, time off work']
          ]
        },
        {
          title: 'Summing up what happened and why',
          goal: 'Summarise what you learned about Korean society, give reasons, and write one sentence in written style.',
          note: '기 위해서 gives the purpose and 기 때문이에요 gives the cause: 법이 바뀌었기 때문이에요 means "it is because the law changed". Use both to explain why something happened.',
          lines: [
            ['A', '이번 달에 배운 것을 정리해 봐요. 한국 학생들은 왜 그렇게 열심히 공부해요?', 'ibeon dare baeun geoseul jeongnihae bwayo. hanguk haksaengdeureun wae geureoke yeolsimhi gongbuhaeyo?', 'Let\'s sum up what we learned this month. Why do Korean students study so hard?'],
            ['B', '좋은 대학교에 들어가기 위해서 열심히 공부해요.', 'joeun daehakgyoe deureogagi wihaeseo yeolsimhi gongbuhaeyo.', 'They study hard in order to get into a good university.'],
            ['A', '맞아요. 그럼 직장인들이 일하는 시간은 왜 줄었어요?', 'majayo. geureom jikjangindeuri ilhaneun siganeun wae jureosseoyo?', 'That is right. Then why did office workers\' working hours go down?'],
            ['B', '사람들의 건강과 생활을 지키기 위해서 법이 바뀌었기 때문이에요.', 'saramdeurui geonganggwa saenghwareul jikigi wihaeseo beobi bakkwieotgi ttaemunieyo.', 'It is because the law changed in order to protect people\'s health and daily lives.'],
            ['A', '아주 잘 설명했어요. 이제 글로 한 문장 써 볼 수 있어요?', 'aju jal seolmyeonghaesseoyo. ije geullo han munjang sseo bol su isseoyo?', 'You explained it very well. Can you now try writing one sentence in written style?'],
            ['B', '네. 한국은 짧은 시간에 발전했으며 지금도 계속 변하고 있다.', 'ne. hangugeun jjalbeun sigane baljeonhaesseumyeo jigeumdo gyesok byeonhago itda.', 'Yes. Korea developed in a short time and is still changing now.']
          ],
          words: [
            ['대학교', 'daehakgyo', 'University'],
            ['줄어요', 'jureoyo', 'To decrease, to go down'],
            ['건강', 'geongang', 'Health'],
            ['변해요', 'byeonhaeyo', 'To change (by itself)'],
            ['계속', 'gyesok', 'Continuously, still']
          ]
        }
      ]
    },
    {
      title: 'Telling your own story',
      lessons: [
        {
          title: 'Introducing yourself again',
          goal: 'Give a fuller self-introduction than you could in month 1.',
          note: 'This reviews 은/는 and 고 있어요 from the first months, 으니까 for a reason and 지만 for but. 저는 톰이라고 합니다 is a polite set phrase for giving your name.',
          lines: [
            ['A', '톰 씨, 자기소개를 좀 해 주시겠어요?', 'tom ssi, jagisogaereul jom hae jusigesseoyo?', 'Tom, would you introduce yourself, please?'],
            ['B', '네. 저는 호주에서 온 톰이라고 합니다. 서울에서 회사에 다니고 있어요.', 'ne. jeoneun hojueseo on tomirago hamnida. seoureseo hoesae danigo isseoyo.', 'Sure. My name is Tom and I am from Australia. I work at a company in Seoul.'],
            ['A', '한국에는 언제 오셨어요?', 'hangugeneun eonje osyeosseoyo?', 'When did you come to Korea?'],
            ['B', '작년 봄에 왔으니까 벌써 일 년 반이 지났어요.', 'jangnyeon bome wasseunikka beolsseo il nyeon bani jinasseoyo.', 'I came last spring, so a year and a half has already passed.'],
            ['A', '한국 생활은 어때요? 힘들지 않아요?', 'hanguk saenghwareun eottaeyo? himdeulji anayo?', 'How is life in Korea? Is it not hard?'],
            ['B', '처음에는 힘들었지만 지금은 익숙해져서 괜찮아요.', 'cheoeumeneun himdeureotjiman jigeumeun iksukaejyeoseo gwaenchanayo.', 'It was hard at first, but now I have got used to it, so it is fine.']
          ],
          words: [
            ['자기소개', 'jagisogae', 'Self-introduction'],
            ['회사에 다녀요', 'hoesae danyeoyo', 'Work at a company'],
            ['생활', 'saenghwal', 'Daily life'],
            ['익숙해요', 'iksukaeyo', 'Be used to it'],
            ['처음에는', 'cheoeumeneun', 'At first']
          ]
        },
        {
          title: 'Where did you grow up?',
          goal: 'Talk about your hometown and your childhood.',
          note: 'This reviews the past tense, 을 때 for when (어렸을 때, when I was little), describing words before a noun (작은 도시, 축구하는 것) and 기 때문에 for because.',
          lines: [
            ['A', '톰 씨는 어디에서 자랐어요?', 'tom ssineun eodieseo jarasseoyo?', 'Where did you grow up, Tom?'],
            ['B', '바다가 가까운 작은 도시에서 자랐어요.', 'badaga gakkaun jageun dosieseo jarasseoyo.', 'I grew up in a small city near the sea.'],
            ['A', '어렸을 때는 어떤 아이였어요?', 'eoryeosseul ttaeneun eotteon aiyeosseoyo?', 'What kind of child were you when you were little?'],
            ['B', '조용한 아이였는데 친구들과 축구하는 것을 좋아했어요.', 'joyonghan aiyeonneunde chingudeulgwa chukguhaneun geoseul joahaesseoyo.', 'I was a quiet child, but I liked playing football with my friends.'],
            ['A', '지금도 고향에 자주 가세요?', 'jigeumdo gohyange jaju gaseyo?', 'Do you still go to your hometown often?'],
            ['B', '아니요, 멀기 때문에 일 년에 한 번만 갈 수 있어요.', 'aniyo, meolgi ttaemune il nyeone han beonman gal su isseoyo.', 'No, because it is far, I can only go once a year.']
          ],
          words: [
            ['고향', 'gohyang', 'Hometown'],
            ['자랐어요', 'jarasseoyo', 'Grew up'],
            ['어렸을 때', 'eoryeosseul ttae', 'When I was little'],
            ['도시', 'dosi', 'City'],
            ['축구', 'chukgu', 'Football']
          ]
        },
        {
          title: 'Why Korean?',
          goal: 'Explain how you came to learn Korean and how far you have got.',
          note: 'This reviews 게 되다 for how something came about (배우게 됐어요), 아서/어서 for a reason, 기 위해 for a purpose and 을 수 있다 for can.',
          lines: [
            ['A', '한국어를 왜 배우게 됐어요?', 'hangugeoreul wae baeuge dwaesseoyo?', 'Why did you come to learn Korean?'],
            ['B', '한국 영화를 좋아해서 한국어에 관심이 생겼어요.', 'hanguk yeonghwareul joahaeseo hangugeoe gwansimi saenggyeosseoyo.', 'I liked Korean films, so I became interested in Korean.'],
            ['A', '그렇군요. 혼자 공부하기 어렵지 않았어요?', 'geureokunyo. honja gongbuhagi eoryeopji anasseoyo?', 'I see. Was it not hard to study alone?'],
            ['B', '어려웠지만 자막 없이 영화를 보기 위해 매일 공부했어요.', 'eoryeowotjiman jamak eopsi yeonghwareul bogi wihae maeil gongbuhaesseoyo.', 'It was hard, but I studied every day in order to watch films without subtitles.'],
            ['A', '정말 대단하시네요. 이제 자막 없이 볼 수 있어요?', 'jeongmal daedanhasineyo. ije jamak eopsi bol su isseoyo?', 'That is really impressive. Can you watch without subtitles now?'],
            ['B', '아직 다 이해하지는 못하지만 반쯤은 알아들을 수 있어요.', 'ajik da ihaehajineun motajiman banjjeumeun aradeureul su isseoyo.', 'I cannot understand everything yet, but I can catch about half.']
          ],
          words: [
            ['관심이 생겼어요', 'gwansimi saenggyeosseoyo', 'Became interested'],
            ['자막', 'jamak', 'Subtitles'],
            ['혼자', 'honja', 'Alone'],
            ['알아들어요', 'aradeureoyo', 'Understand what you hear'],
            ['대단해요', 'daedanhaeyo', 'Be impressive']
          ]
        },
        {
          title: 'My work and my days',
          goal: 'Describe your working day from morning to night.',
          note: 'This reviews 기 전에 for before, 은 후에 for after, 고 for and, 으러 가다 for going to do something and 아야/어야 하다 for have to.',
          lines: [
            ['A', '요즘 하루를 어떻게 보내세요?', 'yojeum harureul eotteoke bonaeseyo?', 'How do you spend your days lately?'],
            ['B', '아침에는 출근하기 전에 한국어 단어를 외우고 저녁에는 운동하러 가요.', 'achimeneun chulgeunhagi jeone hangugeo daneoreul oeugo jeonyeogeneun undonghareo gayo.', 'In the morning I memorize Korean words before going to work, and in the evening I go to exercise.'],
            ['A', '바쁘시네요. 일은 몇 시에 끝나요?', 'bappeusineyo. ireun myeot sie kkeunnayo?', 'You are busy. What time does work finish?'],
            ['B', '보통 여섯 시에 끝나는데 가끔 야근을 해야 해요.', 'botong yeoseot sie kkeunnaneunde gakkeum yageuneul haeya haeyo.', 'It usually finishes at six, but sometimes I have to work late.'],
            ['A', '퇴근한 후에는 피곤하지 않아요?', 'toegeunhan hueneun pigonhaji anayo?', 'Are you not tired after you leave work?'],
            ['B', '피곤하지만 운동을 하면 기분이 좋아져요.', 'pigonhajiman undongeul hamyeon gibuni joajyeoyo.', 'I am tired, but when I exercise I feel better.']
          ],
          words: [
            ['단어', 'daneo', 'Word'],
            ['외워요', 'oewoyo', 'Memorize'],
            ['야근', 'yageun', 'Working late'],
            ['끝나요', 'kkeunnayo', 'Finish'],
            ['하루를 보내요', 'harureul bonaeyo', 'Spend the day']
          ]
        },
        {
          title: 'The people in my life',
          goal: 'Talk about your parents respectfully and say what they tell you.',
          note: 'This reviews respectful speech for older people: 께서, 계세요, 사시고 and 드리다 (연락드려요, 안내해 드릴 거예요). It also reviews 다고 for passing on what someone says and 으면 for if.',
          lines: [
            ['A', '부모님은 호주에 계세요?', 'bumonimeun hojue gyeseyo?', 'Are your parents in Australia?'],
            ['B', '네, 부모님께서는 시드니에 사시고 누나는 영국에서 일해요.', 'ne, bumonimkkeseoneun sideunie sasigo nunaneun yeonggugeseo ilhaeyo.', 'Yes, my parents live in Sydney and my older sister works in the UK.'],
            ['A', '부모님께 자주 연락드려요?', 'bumonimkke jaju yeollakdeuryeoyo?', 'Do you contact your parents often?'],
            ['B', '네, 주말마다 영상 통화를 해요. 어머니께서 제가 보고 싶다고 자주 말씀하세요.', 'ne, jumalmada yeongsang tonghwareul haeyo. eomeonikkeseo jega bogo sipdago jaju malsseumhaseyo.', 'Yes, we have a video call every weekend. My mother often says she misses me.'],
            ['A', '부모님께서 한국에 오신 적이 있어요?', 'bumonimkkeseo hanguge osin jeogi isseoyo?', 'Have your parents ever come to Korea?'],
            ['B', '아직 없어요. 내년에 오시면 제가 서울을 안내해 드릴 거예요.', 'ajik eopseoyo. naenyeone osimyeon jega seoureul annaehae deuril geoyeyo.', 'Not yet. If they come next year, I will show them around Seoul.']
          ],
          words: [
            ['누나', 'nuna', 'Older sister (of a man)'],
            ['영상 통화', 'yeongsang tonghwa', 'Video call'],
            ['주말마다', 'jumalmada', 'Every weekend'],
            ['말씀하세요', 'malsseumhaseyo', 'Say (respectful)'],
            ['안내해요', 'annaehaeyo', 'Show around']
          ]
        }
      ]
    },
    {
      title: 'A day out',
      lessons: [
        {
          title: 'Planning the day',
          goal: 'Plan a day out with a friend from start to finish.',
          note: 'This reviews 을까요 for shall we, 을게요 for I will, 으면 for if, 으니까 for a reason, and 은 후에 with 으러 가요 for what you will go and do afterwards.',
          lines: [
            ['A', '이번 토요일에 날씨가 좋으면 같이 북촌에 갈까요?', 'ibeon toyoire nalssiga joeumyeon gachi bukchone galkkayo?', 'If the weather is good this Saturday, shall we go to Bukchon together?'],
            ['B', '좋아요. 저는 한옥 마을에 한 번도 못 가 봤어요.', 'joayo. jeoneun hanok maeure han beondo mot ga bwasseoyo.', 'Sounds good. I have never been to the hanok village.'],
            ['A', '그럼 몇 시에 만날까요? 오후에는 사람이 많으니까 일찍 가는 게 좋아요.', 'geureom myeot sie mannalkkayo? ohueneun sarami maneunikka iljjik ganeun ge joayo.', 'Then what time shall we meet? It is crowded in the afternoon, so it is better to go early.'],
            ['B', '열 시에 안국역 앞에서 만나요. 제가 식당을 찾아볼게요.', 'yeol sie angugyeok apeseo mannayo. jega sikdangeul chajabolgeyo.', 'Let us meet at ten in front of Anguk Station. I will look for a restaurant.'],
            ['A', '고마워요. 구경한 후에 전통차도 마시러 가요.', 'gomawoyo. gugyeonghan hue jeontongchado masireo gayo.', 'Thanks. After looking around, let us go and drink traditional tea too.'],
            ['B', '네, 기대돼요. 토요일에 봐요!', 'ne, gidaedwaeyo. toyoire bwayo!', 'Yes, I am looking forward to it. See you on Saturday!']
          ],
          words: [
            ['한옥', 'hanok', 'Traditional Korean house'],
            ['마을', 'maeul', 'Village'],
            ['구경해요', 'gugyeonghaeyo', 'Look around'],
            ['전통차', 'jeontongcha', 'Traditional tea'],
            ['기대돼요', 'gidaedwaeyo', 'I am looking forward to it']
          ]
        },
        {
          title: 'Finding the way',
          goal: 'Ask a stranger for directions and follow the answer.',
          note: 'This reviews 는 법 for how to (가는 법, how to get there), polite instructions with 으세요 (도세요), 을 수 있다, 아야/어야 하다 and 아도/어도 되다 (안 타셔도 돼요, you do not need to take it).',
          lines: [
            ['A', '어디 찾으세요? 도와드릴까요?', 'eodi chajeuseyo? dowadeurilkkayo?', 'Are you looking for somewhere? Shall I help you?'],
            ['B', '네, 감사합니다. 한옥 마을에 가는 법을 좀 알려 주세요.', 'ne, gamsahamnida. hanok maeure ganeun beobeul jom allyeo juseyo.', 'Yes, thank you. Please tell me how to get to the hanok village.'],
            ['A', '이 길로 쭉 가서 은행 앞에서 오른쪽으로 도세요.', 'i gillo jjuk gaseo eunhaeng apeseo oreunjjogeuro doseyo.', 'Go straight along this road and turn right in front of the bank.'],
            ['B', '여기에서 걸어서 갈 수 있어요? 버스를 타야 해요?', 'yeogieseo georeoseo gal su isseoyo? beoseureul taya haeyo?', 'Can I walk from here? Do I have to take a bus?'],
            ['A', '걸어서 십 분쯤 걸리니까 버스는 안 타셔도 돼요.', 'georeoseo sip bunjjeum geollinikka beoseuneun an tasyeodo dwaeyo.', 'It takes about ten minutes on foot, so you do not need to take a bus.'],
            ['B', '잘 알겠습니다. 친절하게 알려 주셔서 감사합니다.', 'jal algetseumnida. chinjeolhage allyeo jusyeoseo gamsahamnida.', 'I understand. Thank you for telling me so kindly.']
          ],
          words: [
            ['길', 'gil', 'Road / way'],
            ['은행', 'eunhaeng', 'Bank'],
            ['쭉', 'jjuk', 'Straight on'],
            ['도세요', 'doseyo', 'Please turn'],
            ['걸려요', 'geollyeoyo', 'Take (time)']
          ]
        },
        {
          title: 'Ordering for two',
          goal: 'Choose and order a meal together and say what you think of it.',
          note: 'This reviews 을래요 for do you want to, 아/어 보다 for trying something (안 먹어 봤는데), 는데 for giving background, 을까요 and 을게요, and 보다 for comparing (생각보다, than I expected).',
          lines: [
            ['A', '뭐 먹을래요? 이 집은 칼국수가 유명해요.', 'mwo meogeullaeyo? i jibeun kalguksuga yumyeonghaeyo.', 'What do you want to eat? This place is famous for kalguksu.'],
            ['B', '저는 칼국수를 안 먹어 봤는데 맵지 않아요?', 'jeoneun kalguksureul an meogeo bwanneunde maepji anayo?', 'I have never tried kalguksu. Is it not spicy?'],
            ['A', '전혀 안 매워요. 만두도 맛있으니까 같이 시킬까요?', 'jeonhyeo an maewoyo. mandudo masisseunikka gachi sikilkkayo?', 'Not at all. The dumplings are good too, so shall we order them as well?'],
            ['B', '좋아요. 그럼 칼국수 두 그릇하고 만두 하나 시킬게요.', 'joayo. geureom kalguksu du geureutago mandu hana sikilgeyo.', 'Sounds good. Then I will order two bowls of kalguksu and one plate of dumplings.'],
            ['A', '맛이 어때요? 입에 맞아요?', 'masi eottaeyo? ibe majayo?', 'How does it taste? Is it to your taste?'],
            ['B', '네, 국물이 시원하고 생각보다 훨씬 맛있어요.', 'ne, gungmuri siwonhago saenggakboda hwolssin masisseoyo.', 'Yes, the broth is refreshing and it is much tastier than I expected.']
          ],
          words: [
            ['칼국수', 'kalguksu', 'Knife-cut noodle soup'],
            ['만두', 'mandu', 'Dumplings'],
            ['그릇', 'geureut', 'Bowl'],
            ['국물', 'gungmul', 'Broth'],
            ['시켜요', 'sikyeoyo', 'Order (food)']
          ]
        },
        {
          title: 'Buying a gift',
          goal: 'Shop for a present, compare items and ask about paying.',
          note: 'This reviews describing words before a noun (드릴 선물, 인기 있는 물건), 드리다 for giving to someone older, 보다 for comparing, 는 것 같아요 for it seems and 아도/어도 되다 for may I.',
          lines: [
            ['A', '어서 오세요. 찾으시는 물건이 있으세요?', 'eoseo oseyo. chajeusineun mulgeoni isseuseyo?', 'Welcome. Is there something you are looking for?'],
            ['B', '어머니께 드릴 선물을 찾고 있는데 추천해 주시겠어요?', 'eomeonikke deuril seonmureul chatgo inneunde chucheonhae jusigesseoyo?', 'I am looking for a gift to give my mother. Could you recommend something?'],
            ['A', '이 찻잔은 어떠세요? 요즘 가장 인기 있는 물건이에요.', 'i chatjaneun eotteoseyo? yojeum gajang ingi inneun mulgeonieyo.', 'How about this teacup? It is the most popular item these days.'],
            ['B', '예쁘네요. 그런데 저것보다 조금 비싼 것 같아요.', 'yeppeuneyo. geureonde jeogeotboda jogeum bissan geot gatayo.', 'It is pretty. But it seems a little more expensive than that one.'],
            ['A', '두 개를 사시면 십 퍼센트 깎아 드릴 수 있어요.', 'du gaereul sasimyeon sip peosenteu kkakka deuril su isseoyo.', 'If you buy two, I can give you ten percent off.'],
            ['B', '그럼 두 개 주세요. 카드로 계산해도 되죠?', 'geureom du gae juseyo. kadeuro gyesanhaedo doejyo?', 'Then two, please. I can pay by card, right?']
          ],
          words: [
            ['물건', 'mulgeon', 'Item / thing'],
            ['추천해요', 'chucheonhaeyo', 'Recommend'],
            ['찻잔', 'chatjan', 'Teacup'],
            ['인기 있어요', 'ingi isseoyo', 'Be popular'],
            ['깎아 주세요', 'kkakka juseyo', 'Please give me a discount']
          ]
        },
        {
          title: 'When something goes wrong',
          goal: 'Explain a problem, accept help and say you are relieved.',
          note: 'This reviews 는 것 같아요 for I think (두고 온 것 같아요), 지 마세요 for do not, 아/어 볼게요 for I will try, 으면 안 돼요 for must not and 다고 해요 for they say. 안 보여요, it cannot be seen, is a passive form.',
          lines: [
            ['A', '톰 씨, 왜 그래요? 무슨 일 있어요?', 'tom ssi, wae geuraeyo? museun il isseoyo?', 'Tom, what is wrong? Is something the matter?'],
            ['B', '지갑이 안 보여요. 아까 식당에 두고 온 것 같아요.', 'jigabi an boyeoyo. akka sikdange dugo on geot gatayo.', 'I cannot see my wallet. I think I left it at the restaurant earlier.'],
            ['A', '걱정하지 마세요. 제가 식당에 전화해 볼게요.', 'geokjeonghaji maseyo. jega sikdange jeonhwahae bolgeyo.', 'Do not worry. I will try calling the restaurant.'],
            ['B', '고마워요. 지갑에 신분증이 들어 있어서 잃어버리면 안 돼요.', 'gomawoyo. jigabe sinbunjeungi deureo isseoseo ireobeorimyeon an dwaeyo.', 'Thanks. My ID card is in the wallet, so I must not lose it.'],
            ['A', '식당에 있다고 해요. 직원이 잘 보관하고 있어요.', 'sikdange itdago haeyo. jigwoni jal bogwanhago isseoyo.', 'They say it is at the restaurant. The staff are keeping it safe.'],
            ['B', '정말 다행이에요. 지금 바로 찾으러 갈게요.', 'jeongmal dahaengieyo. jigeum baro chajeureo galgeyo.', 'That is such a relief. I will go and get it right now.']
          ],
          words: [
            ['지갑', 'jigap', 'Wallet'],
            ['신분증', 'sinbunjeung', 'ID card'],
            ['잃어버렸어요', 'ireobeoryeosseoyo', 'Lost (something)'],
            ['직원', 'jigwon', 'Staff member'],
            ['다행이에요', 'dahaengieyo', 'That is a relief']
          ]
        }
      ]
    },
    {
      title: 'Friends, feelings and advice',
      lessons: [
        {
          title: 'Dropping the formalities',
          goal: 'Agree to switch to casual speech with a friend of the same age.',
          note: 'This reviews casual speech from month 5: 자 for let us (말 놓자), 응 for yes, 야 after a name, and 지 for of course (좋지). Only switch when both people agree, as the two friends do here.',
          lines: [
            ['A', '톰, 우리 동갑이니까 이제 말 놓자.', 'tom, uri donggabinikka ije mal nocha.', 'Tom, we are the same age, so let us speak casually from now on.'],
            ['B', '응, 좋아. 그런데 아직 반말이 좀 어색해.', 'eung, joa. geureonde ajik banmari jom eosaekae.', 'Yeah, okay. But casual speech still feels a bit awkward.'],
            ['A', '괜찮아. 자꾸 쓰면 금방 익숙해질 거야.', 'gwaenchana. jakku sseumyeon geumbang iksukaejil geoya.', 'It is fine. If you keep using it, you will get used to it soon.'],
            ['B', '알았어. 그럼 민지야, 오늘 저녁에 뭐 해?', 'arasseo. geureom minjiya, oneul jeonyeoge mwo hae?', 'Got it. So, Minji, what are you doing this evening?'],
            ['A', '별일 없어. 같이 밥 먹으러 가자.', 'byeoril eopseo. gachi bap meogeureo gaja.', 'Nothing much. Let us go and eat together.'],
            ['B', '좋지. 내가 맛있는 집을 알아.', 'jochi. naega masinneun jibeul ara.', 'Sure. I know a good place.']
          ],
          words: [
            ['동갑', 'donggap', 'The same age'],
            ['말 놓아요', 'mal noayo', 'Speak casually'],
            ['반말', 'banmal', 'Casual speech'],
            ['어색해요', 'eosaekaeyo', 'Feel awkward'],
            ['금방', 'geumbang', 'Soon / quickly']
          ]
        },
        {
          title: 'You seem down',
          goal: 'Tell a friend why you are upset and comfort a friend in casual speech.',
          note: 'This reviews casual speech with 는 것 같아 for you seem, 아서/어서 for a reason, 는데 for but, 지 마 for do not and 으니까 (네 말을 들으니까, now that I hear you say that).',
          lines: [
            ['A', '톰, 오늘 기분이 안 좋은 것 같아. 무슨 일 있어?', 'tom, oneul gibuni an joeun geot gata. museun il isseo?', 'Tom, you seem down today. Is something wrong?'],
            ['B', '응, 회의에서 실수해서 좀 속상해.', 'eung, hoeuieseo silsuhaeseo jom soksanghae.', 'Yeah, I made a mistake in a meeting, so I am a bit upset.'],
            ['A', '누구나 실수할 수 있어. 너무 걱정하지 마.', 'nuguna silsuhal su isseo. neomu geokjeonghaji ma.', 'Anyone can make a mistake. Do not worry too much.'],
            ['B', '열심히 준비했는데 긴장해서 말이 잘 안 나왔어.', 'yeolsimhi junbihaenneunde ginjanghaeseo mari jal an nawasseo.', 'I prepared hard, but I got nervous and the words did not come out well.'],
            ['A', '그래도 끝까지 잘했어. 다음에는 더 잘할 거야.', 'geuraedo kkeutkkaji jalhaesseo. daeumeneun deo jalhal geoya.', 'Still, you did well to the end. You will do better next time.'],
            ['B', '고마워. 네 말을 들으니까 마음이 편해졌어.', 'gomawo. ne mareul deureunikka maeumi pyeonhaejyeosseo.', 'Thanks. Hearing you say that, I feel at ease.']
          ],
          words: [
            ['속상해요', 'soksanghaeyo', 'Be upset'],
            ['실수', 'silsu', 'Mistake'],
            ['긴장해요', 'ginjanghaeyo', 'Be nervous'],
            ['회의', 'hoeui', 'Meeting'],
            ['마음이 편해요', 'maeumi pyeonhaeyo', 'Feel at ease']
          ]
        },
        {
          title: 'Asking a teacher for advice',
          goal: 'Ask an older person for advice politely and thank them for it.',
          note: 'With a teacher you go back to polite and respectful speech. This reviews 아/어 보세요 for try doing, 지 마세요 for do not, 으면 for when, and describing a noun with 는 (실수를 많이 하는 사람).',
          lines: [
            ['A', '톰 씨, 요즘 고민이 있는 것 같아요.', 'tom ssi, yojeum gomini inneun geot gatayo.', 'Tom, you seem to have something on your mind lately.'],
            ['B', '네, 선생님. 한국어 실력이 늘지 않아서 걱정이에요.', 'ne, seonsaengnim. hangugeo sillyeogi neulji anaseo geokjeongieyo.', 'Yes, teacher. I am worried because my Korean is not improving.'],
            ['A', '한국 친구와 매일 조금씩 이야기해 보세요. 틀려도 괜찮아요.', 'hanguk chinguwa maeil jogeumssik iyagihae boseyo. teullyeodo gwaenchanayo.', 'Try talking a little with a Korean friend every day. It is okay to get things wrong.'],
            ['B', '실수하면 창피해서 말을 잘 못 하겠어요.', 'silsuhamyeon changpihaeseo mareul jal mot hagesseoyo.', 'When I make a mistake I feel embarrassed, so I cannot really speak.'],
            ['A', '창피해하지 마세요. 실수를 많이 하는 사람이 더 빨리 배워요.', 'changpihaehaji maseyo. silsureul mani haneun sarami deo ppalli baewoyo.', 'Do not be embarrassed. People who make a lot of mistakes learn faster.'],
            ['B', '좋은 말씀 감사합니다. 오늘부터 그렇게 해 보겠습니다.', 'joeun malsseum gamsahamnida. oneulbuteo geureoke hae bogetseumnida.', 'Thank you for the good advice. I will try doing that from today.']
          ],
          words: [
            ['고민', 'gomin', 'Worry / concern'],
            ['실력', 'sillyeok', 'Skill / ability'],
            ['늘어요', 'neureoyo', 'Improve'],
            ['창피해요', 'changpihaeyo', 'Be embarrassed'],
            ['조금씩', 'jogeumssik', 'Little by little']
          ]
        },
        {
          title: 'Giving advice to a friend',
          goal: 'Give a tired friend friendly advice in casual speech.',
          note: 'This reviews casual forms of the month 6 patterns: 으면 안 돼 for you should not, 아야/어야 해 for you have to, plus 지 말고 for do not do this but that, 아/어 봐 for try it and 보다 for comparing.',
          lines: [
            ['A', '나 요즘 잠을 잘 못 자서 너무 피곤해.', 'na yojeum jameul jal mot jaseo neomu pigonhae.', 'I cannot sleep well these days, so I am really tired.'],
            ['B', '왜? 혹시 밤에 커피를 많이 마셔?', 'wae? hoksi bame keopireul mani masyeo?', 'Why? Do you drink a lot of coffee at night, by any chance?'],
            ['A', '응, 일이 많아서 밤늦게까지 커피를 마시고 일해.', 'eung, iri manaseo bamneutgekkaji keopireul masigo ilhae.', 'Yeah, I have a lot of work, so I drink coffee and work until late at night.'],
            ['B', '그러면 안 돼. 저녁에는 커피를 마시지 말고 따뜻한 우유를 마셔 봐.', 'geureomyeon an dwae. jeonyeogeneun keopireul masiji malgo ttatteutan uyureul masyeo bwa.', 'You should not do that. Do not drink coffee in the evening; try drinking warm milk instead.'],
            ['A', '알았어. 그리고 스트레스도 많이 받는 것 같아.', 'arasseo. geurigo seuteureseudo mani banneun geot gata.', 'Okay. And I think I am getting stressed a lot too.'],
            ['B', '주말에는 푹 쉬어야 해. 일보다 건강이 더 중요해.', 'jumareneun puk swieoya hae. ilboda geongangi deo jungyohae.', 'You have to rest properly at the weekend. Health is more important than work.']
          ],
          words: [
            ['잠', 'jam', 'Sleep'],
            ['밤늦게', 'bamneutge', 'Late at night'],
            ['스트레스를 받아요', 'seuteureseureul badayo', 'Get stressed'],
            ['우유', 'uyu', 'Milk'],
            ['건강', 'geongang', 'Health']
          ]
        },
        {
          title: 'Polite or casual?',
          goal: 'Stay polite and respectful with a friend\'s mother even when she speaks casually to you.',
          note: 'An older person may use casual speech to you (들었어, 앉아, 먹고 가), but you answer in polite, respectful speech. This reviews 께 드리는 for giving to an elder and 도와드릴까요 for offering help.',
          lines: [
            ['A', '네가 톰이지? 민지한테 이야기 많이 들었어.', 'nega tomiji? minjihante iyagi mani deureosseo.', 'You are Tom, right? I have heard a lot about you from Minji.'],
            ['B', '안녕하세요, 어머님. 처음 뵙겠습니다. 톰이라고 합니다.', 'annyeonghaseyo, eomeonim. cheoeum boepgetseumnida. tomirago hamnida.', 'Hello, ma\'am. It is a pleasure to meet you. My name is Tom.'],
            ['A', '한국말을 참 잘하네. 편하게 앉아.', 'hangungmareul cham jalhane. pyeonhage anja.', 'You speak Korean really well. Sit down and make yourself comfortable.'],
            ['B', '감사합니다. 이건 어머님께 드리는 작은 선물이에요.', 'gamsahamnida. igeon eomeonimkke deurineun jageun seonmurieyo.', 'Thank you. This is a small gift for you.'],
            ['A', '뭘 이런 걸 다 사 왔어. 고마워. 저녁 먹고 가.', 'mwol ireon geol da sa wasseo. gomawo. jeonyeok meokgo ga.', 'Oh, you did not need to bring anything. Thank you. Stay for dinner.'],
            ['B', '네, 감사합니다. 제가 좀 도와드릴까요?', 'ne, gamsahamnida. jega jom dowadeurilkkayo?', 'Yes, thank you. Shall I help you with anything?']
          ],
          words: [
            ['처음 뵙겠습니다', 'cheoeum boepgetseumnida', 'It is a pleasure to meet you (very polite)'],
            ['어머님', 'eomeonim', 'Mother (respectful, also for a friend\'s mother)'],
            ['존댓말', 'jondaenmal', 'Polite speech'],
            ['어른', 'eoreun', 'Adult / elder'],
            ['한국말', 'hangungmal', 'Korean (the spoken language)']
          ]
        }
      ]
    },
    {
      title: 'Looking back and ahead',
      lessons: [
        {
          title: 'What surprised you about Korea?',
          goal: 'Talk about cultural differences you noticed and how you adapted.',
          note: 'This reviews 을 때 for when (처음 왔을 때, 들어갈 때), 는 것 for turning an action into a thing (나오는 것), 아야/어야 하는데, and 는 것 같아요 for it seems.',
          lines: [
            ['A', '한국에 처음 왔을 때 뭐가 제일 놀라웠어요?', 'hanguge cheoeum wasseul ttae mwoga jeil nollawosseoyo?', 'What surprised you most when you first came to Korea?'],
            ['B', '식당에서 반찬이 무료로 나오는 것이 정말 놀라웠어요.', 'sikdangeseo banchani muryoro naoneun geosi jeongmal nollawosseoyo.', 'I was really surprised that side dishes come free at restaurants.'],
            ['A', '맞아요. 불편한 점은 없었어요?', 'majayo. bulpyeonhan jeomeun eopseosseoyo?', 'That is right. Was there anything inconvenient?'],
            ['B', '집에 들어갈 때 신발을 벗어야 하는데 자꾸 잊어버렸어요.', 'jibe deureogal ttae sinbareul beoseoya haneunde jakku ijeobeoryeosseoyo.', 'You have to take off your shoes when you go into a home, but I kept forgetting.'],
            ['A', '지금은 한국 문화에 많이 익숙해지신 것 같아요.', 'jigeumeun hanguk munhwae mani iksukaejisin geot gatayo.', 'You seem to have got quite used to Korean culture now.'],
            ['B', '네, 이제는 호주에 가면 신발을 신고 들어가는 게 더 이상해요.', 'ne, ijeneun hojue gamyeon sinbareul singo deureoganeun ge deo isanghaeyo.', 'Yes, now when I go to Australia, going inside with shoes on feels stranger.']
          ],
          words: [
            ['반찬', 'banchan', 'Side dishes'],
            ['무료', 'muryo', 'Free of charge'],
            ['신발을 벗어요', 'sinbareul beoseoyo', 'Take off shoes'],
            ['문화', 'munhwa', 'Culture'],
            ['이상해요', 'isanghaeyo', 'Be strange']
          ]
        },
        {
          title: 'What I learned this year',
          goal: 'Look back on a year of study and say what has changed.',
          note: 'This reviews 는데 for contrast, 을 수 있게 됐어요 for I have become able to, 지 않고 for without doing, and 다고 생각해요 for I think that.',
          lines: [
            ['A', '일 년 동안 한국어를 공부했는데 뭐가 가장 달라졌어요?', 'il nyeon dongan hangugeoreul gongbuhaenneunde mwoga gajang dallajyeosseoyo?', 'You have studied Korean for a year. What has changed the most?'],
            ['B', '전에는 한글도 못 읽었는데 이제는 메뉴를 읽고 주문할 수 있게 됐어요.', 'jeoneneun hangeuldo mot ilgeonneunde ijeneun menyureul ikgo jumunhal su itge dwaesseoyo.', 'Before, I could not even read Hangul, but now I can read a menu and order.'],
            ['A', '가장 어려운 것은 뭐였어요?', 'gajang eoryeoun geoseun mwoyeosseoyo?', 'What was the hardest thing?'],
            ['B', '존댓말이 가장 어려웠어요. 지금도 어른들 앞에서는 조금 긴장돼요.', 'jondaenmari gajang eoryeowosseoyo. jigeumdo eoreundeul apeseoneun jogeum ginjangdwaeyo.', 'Polite speech was the hardest. Even now I get a little nervous in front of elders.'],
            ['A', '그래도 포기하지 않고 계속 공부하셨네요.', 'geuraedo pogihaji anko gyesok gongbuhasyeonneyo.', 'Still, you kept studying without giving up.'],
            ['B', '네, 매일 조금씩 하면 누구나 할 수 있다고 생각해요.', 'ne, maeil jogeumssik hamyeon nuguna hal su itdago saenggakaeyo.', 'Yes, I think anyone can do it if they do a little every day.']
          ],
          words: [
            ['달라졌어요', 'dallajyeosseoyo', 'Changed'],
            ['포기해요', 'pogihaeyo', 'Give up'],
            ['계속', 'gyesok', 'Continuously'],
            ['일 년 동안', 'il nyeon dongan', 'For one year'],
            ['누구나', 'nuguna', 'Anyone']
          ]
        },
        {
          title: 'My goals',
          goal: 'Say what you plan to do next and how you will get there.',
          note: 'This reviews 을 거예요 for plans, 고 싶어요 for wishes, 기 위해 for in order to, 으면 for if, describing a noun (모르는 단어) and 아/어 보고 싶어요 for I want to try.',
          lines: [
            ['A', '앞으로의 목표가 뭐예요?', 'apeuroui mokpyoga mwoyeyo?', 'What are your goals for the future?'],
            ['B', '내년에 한국어 능력 시험을 볼 거예요. 삼 급에 합격하고 싶어요.', 'naenyeone hangugeo neungnyeok siheomeul bol geoyeyo. sam geube hapgyeokago sipeoyo.', 'I am going to take the Korean proficiency test next year. I want to pass level three.'],
            ['A', '그 목표를 이루기 위해 어떻게 준비할 거예요?', 'geu mokpyoreul irugi wihae eotteoke junbihal geoyeyo?', 'How will you prepare in order to achieve that goal?'],
            ['B', '매일 뉴스 기사를 하나씩 읽고 모르는 단어를 정리할 거예요.', 'maeil nyuseu gisareul hanassik ikgo moreuneun daneoreul jeongnihal geoyeyo.', 'I will read one news article every day and make a list of the words I do not know.'],
            ['A', '좋은 계획이네요. 시험에 합격하면 뭐 하고 싶어요?', 'joeun gyehoegineyo. siheome hapgyeokamyeon mwo hago sipeoyo?', 'That is a good plan. What do you want to do if you pass the test?'],
            ['B', '한국 회사에서 한국어로 발표를 해 보고 싶어요.', 'hanguk hoesaeseo hangugeoro balpyoreul hae bogo sipeoyo.', 'I want to try giving a presentation in Korean at a Korean company.']
          ],
          words: [
            ['목표', 'mokpyo', 'Goal'],
            ['합격해요', 'hapgyeokaeyo', 'Pass (an exam)'],
            ['이뤄요', 'irwoyo', 'Achieve'],
            ['계획', 'gyehoek', 'Plan'],
            ['기사', 'gisa', 'Article']
          ]
        },
        {
          title: 'Preparing the talk',
          goal: 'Plan the order of your three minute talk about yourself.',
          note: 'Your final project is a three minute talk about yourself. Order it with 먼저, 그다음에 and 마지막으로. This reviews 아야/어야 하다, 게 된 이유 for the reason something came about, 지 말고 and 아/어 볼게요.',
          lines: [
            ['A', '다음 주에 삼 분 동안 자기 이야기를 발표해야 하죠? 준비는 잘돼 가요?', 'daeum jue sam bun dongan jagi iyagireul balpyohaeya hajyo? junbineun jaldwae gayo?', 'You have to give a three minute talk about yourself next week, right? Is the preparation going well?'],
            ['B', '네, 먼저 제 소개를 하고 그다음에 한국에 오게 된 이유를 말할 거예요.', 'ne, meonjeo je sogaereul hago geudaeume hanguge oge doen iyureul malhal geoyeyo.', 'Yes, first I will introduce myself, and after that I will say why I came to Korea.'],
            ['A', '좋아요. 마지막에는 무슨 이야기를 할 거예요?', 'joayo. majimageneun museun iyagireul hal geoyeyo?', 'Good. What will you talk about at the end?'],
            ['B', '마지막으로 제 꿈과 앞으로의 계획을 이야기할 거예요.', 'majimageuro je kkumgwa apeuroui gyehoegeul iyagihal geoyeyo.', 'Finally, I will talk about my dream and my plans for the future.'],
            ['A', '너무 빨리 말하지 말고 천천히 또박또박 말해 보세요.', 'neomu ppalli malhaji malgo cheoncheonhi ttobakttobak malhae boseyo.', 'Do not speak too fast; try speaking slowly and clearly.'],
            ['B', '네, 거울 앞에서 여러 번 연습해 볼게요.', 'ne, geoul apeseo yeoreo beon yeonseupae bolgeyo.', 'Okay, I will try practicing several times in front of the mirror.']
          ],
          words: [
            ['발표', 'balpyo', 'Presentation'],
            ['먼저', 'meonjeo', 'First'],
            ['그다음에', 'geudaeume', 'After that'],
            ['마지막으로', 'majimageuro', 'Finally'],
            ['연습해요', 'yeonseupaeyo', 'Practice']
          ]
        },
        {
          title: 'The three minute talk',
          goal: 'Open, develop and close a short formal talk about yourself.',
          note: 'A talk to an audience uses the formal endings 입니다 and 습니다 instead of 요. This reviews describing a noun (공부를 시작한 톰), 게 된 것 for what came about, 으면 for if and 아/어 주셔서 감사합니다 for thanking.',
          lines: [
            ['A', '톰 씨, 준비되셨으면 시작해 주세요.', 'tom ssi, junbidoesyeosseumyeon sijakae juseyo.', 'Tom, if you are ready, please begin.'],
            ['B', '안녕하세요. 저는 일 년 전에 한국어 공부를 시작한 톰입니다.', 'annyeonghaseyo. jeoneun il nyeon jeone hangugeo gongbureul sijakan tomimnida.', 'Hello. I am Tom, and I started studying Korean a year ago.'],
            ['A', '한국어를 배워서 가장 좋은 점은 무엇입니까?', 'hangugeoreul baewoseo gajang joeun jeomeun mueosimnikka?', 'What is the best thing about having learned Korean?'],
            ['B', '한국 친구들을 사귀고 한국 문화를 더 깊이 이해하게 된 것입니다.', 'hanguk chingudeureul sagwigo hanguk munhwareul deo gipi ihaehage doen geosimnida.', 'It is that I made Korean friends and came to understand Korean culture more deeply.'],
            ['A', '마지막으로 하고 싶은 말이 있으면 해 주세요.', 'majimageuro hago sipeun mari isseumyeon hae juseyo.', 'Finally, if there is anything you would like to say, please go ahead.'],
            ['B', '앞으로도 꾸준히 공부하겠습니다. 끝까지 들어 주셔서 감사합니다.', 'apeurodo kkujunhi gongbuhagetseumnida. kkeutkkaji deureo jusyeoseo gamsahamnida.', 'I will keep studying steadily. Thank you for listening to the end.']
          ],
          words: [
            ['시작해요', 'sijakaeyo', 'Begin'],
            ['사귀어요', 'sagwieoyo', 'Make friends with'],
            ['꾸준히', 'kkujunhi', 'Steadily'],
            ['꿈', 'kkum', 'Dream'],
            ['들어 주셔서 감사합니다', 'deureo jusyeoseo gamsahamnida', 'Thank you for listening']
          ]
        }
      ]
    }
  ],
  library: [
    {
      title: 'Level 1: First sentences',
      when: 'Months 1 and 2',
      read: 'Very short texts in the polite 요 style, built from words the course has already taught.',
      speak: 'Shadow every sentence, answer simple questions, then say the same things about yourself.',
      texts: [
        {
          id: 'r1',
          title: 'My day',
          ko: '나의 하루',
          kind: 'Self introduction',
          note: 'Every sentence ends in the polite 요 style you use in the course. 하지만 means "but" and starts a new sentence.',
          lines: [
            ['', '저는 톰이에요.', 'I am Tom.'],
            ['', '영국 사람이에요.', 'I am British.'],
            ['', '지금 서울에 살아요.', 'I live in Seoul now.'],
            ['', '아침에 커피를 마셔요.', 'In the morning I drink coffee.'],
            ['', '그리고 회사에 가요.', 'And then I go to the office.'],
            ['', '저녁에 한국어를 공부해요.', 'In the evening I study Korean.'],
            ['', '한국어는 어려워요.', 'Korean is difficult.'],
            ['', '하지만 재미있어요.', 'But it is fun.']
          ],
          words: [
            ['살아요', 'sarayo', 'Live'],
            ['아침', 'achim', 'Morning'],
            ['회사', 'hoesa', 'Company / office'],
            ['저녁', 'jeonyeok', 'Evening'],
            ['공부해요', 'gongbuhaeyo', 'Study'],
            ['어려워요', 'eoryeowoyo', 'Is difficult'],
            ['하지만', 'hajiman', 'But'],
            ['재미있어요', 'jaemiisseoyo', 'Is fun / interesting']
          ],
          quiz: [
            ['Where does Tom live now?', ['Seoul', 'London', 'Busan', 'Tokyo'], 0],
            ['What does he do in the morning?', ['Studies Korean', 'Drinks coffee', 'Meets friends', 'Sleeps late'], 1],
            ['What does he think of Korean?', ['Easy and boring', 'Easy and fun', 'Difficult but fun', 'Difficult and boring'], 2]
          ],
          ask: [
            ['톰은 어느 나라 사람이에요?', '영국 사람이에요.', 'Which country is Tom from?'],
            ['톰은 지금 어디에 살아요?', '서울에 살아요.', 'Where does Tom live now?'],
            ['톰은 저녁에 뭐 해요?', '한국어를 공부해요.', 'What does Tom do in the evening?']
          ],
          talk: 'Describe your own day in four or five sentences: who you are, where you live, what you do in the morning and in the evening.',
          starters: [['저는 ...', 'I am ...'], ['아침에 ...', 'In the morning ...'], ['저녁에 ...', 'In the evening ...']]
        },
        {
          id: 'r2',
          title: 'My family',
          ko: '우리 가족',
          kind: 'Self introduction',
          note: 'Koreans say 우리 가족, "our family", where English says "my family". 누나 is what a man calls his older sister; a woman says 언니.',
          lines: [
            ['', '우리 가족은 네 명이에요.', 'There are four people in my family.'],
            ['', '아버지, 어머니, 누나, 그리고 저예요.', 'My father, my mother, my older sister and me.'],
            ['', '아버지는 회사원이에요.', 'My father is an office worker.'],
            ['', '어머니는 선생님이에요.', 'My mother is a teacher.'],
            ['', '누나는 대학생이에요.', 'My older sister is a university student.'],
            ['', '우리 집에 고양이도 있어요.', 'There is also a cat in our house.'],
            ['', '고양이 이름은 나비예요.', 'The cat\'s name is Nabi.'],
            ['', '저는 우리 가족을 사랑해요.', 'I love my family.']
          ],
          words: [
            ['가족', 'gajok', 'Family'],
            ['아버지', 'abeoji', 'Father'],
            ['어머니', 'eomeoni', 'Mother'],
            ['누나', 'nuna', 'Older sister (said by a man)'],
            ['회사원', 'hoesawon', 'Office worker'],
            ['대학생', 'daehaksaeng', 'University student'],
            ['고양이', 'goyangi', 'Cat'],
            ['사랑해요', 'saranghaeyo', 'Love']
          ],
          quiz: [
            ['How many people are in the family?', ['Three', 'Four', 'Five', 'Six'], 1],
            ['What does the mother do?', ['Office worker', 'Doctor', 'Teacher', 'Student'], 2],
            ['What is Nabi?', ['The sister', 'A dog', 'The father', 'A cat'], 3]
          ],
          ask: [
            ['가족이 몇 명이에요?', '네 명이에요.', 'How many people are in the family?'],
            ['어머니는 무슨 일을 해요?', '선생님이에요.', 'What work does the mother do?'],
            ['고양이 이름이 뭐예요?', '나비예요.', 'What is the cat\'s name?']
          ],
          talk: 'Introduce your own family: how many people, who they are and what each one does.',
          starters: [['우리 가족은 ... 명이에요.', 'There are ... people in my family.'], ['... 은/는 ... 이에요/예요.', '... is a ...']]
        }
      ]
    },
    {
      title: 'Level 2: Children\'s stories',
      when: 'Months 3 and 4',
      read: 'Well known fables and folktales retold in simple past tense, the way they are told to children.',
      speak: 'Shadow the story, answer questions about it, then retell it in your own words.',
      texts: [
        {
          id: 'r3',
          title: 'The hare and the tortoise',
          ko: '토끼와 거북이',
          kind: 'Fable',
          note: 'Stories for children use the past tense 았어요/었어요. Inside the quotation marks the animals speak casually to each other, without 요. 옛날에 is how stories begin, like "once upon a time".',
          lines: [
            ['', '옛날에 토끼와 거북이가 살았어요.', 'Once upon a time there lived a hare and a tortoise.'],
            ['', '토끼는 아주 빨랐어요.', 'The hare was very fast.'],
            ['', '거북이는 아주 느렸어요.', 'The tortoise was very slow.'],
            ['', '어느 날 토끼가 말했어요. "거북아, 너는 정말 느려!"', 'One day the hare said, "Tortoise, you are really slow!"'],
            ['', '거북이가 대답했어요. "그럼 저 산 위까지 달리기 시합을 하자."', 'The tortoise answered, "Then let us race to the top of that mountain."'],
            ['', '시합이 시작됐어요.', 'The race began.'],
            ['', '토끼는 빨리 달렸어요.', 'The hare ran fast.'],
            ['', '거북이는 천천히 걸었어요.', 'The tortoise walked slowly.'],
            ['', '토끼는 생각했어요. "거북이는 아직 멀리 있어. 조금 자야지."', 'The hare thought, "The tortoise is still far away. I will sleep a little."'],
            ['', '토끼는 나무 아래에서 잠을 잤어요.', 'The hare slept under a tree.'],
            ['', '하지만 거북이는 쉬지 않고 계속 걸었어요.', 'But the tortoise kept walking without resting.'],
            ['', '토끼가 일어났을 때 거북이는 벌써 산 위에 있었어요.', 'When the hare woke up, the tortoise was already at the top of the mountain.'],
            ['', '거북이가 시합에서 이겼어요.', 'The tortoise won the race.']
          ],
          words: [
            ['옛날에', 'yennare', 'Long ago / once upon a time'],
            ['토끼', 'tokki', 'Rabbit / hare'],
            ['거북이', 'geobugi', 'Turtle / tortoise'],
            ['빨랐어요', 'ppallasseoyo', 'Was fast'],
            ['느렸어요', 'neuryeosseoyo', 'Was slow'],
            ['시합', 'sihap', 'Contest / match'],
            ['달렸어요', 'dallyeosseoyo', 'Ran'],
            ['천천히', 'cheoncheonhi', 'Slowly'],
            ['계속', 'gyesok', 'Continuously'],
            ['이겼어요', 'igyeosseoyo', 'Won']
          ],
          quiz: [
            ['Who suggested the race?', ['The tortoise', 'The hare', 'A tree', 'Nobody'], 0],
            ['What did the hare do during the race?', ['Ate lunch', 'Got lost', 'Slept under a tree', 'Helped the tortoise'], 2],
            ['Why did the tortoise win?', ['It ran fast', 'It kept walking without resting', 'It took a shortcut', 'The hare gave up'], 1]
          ],
          ask: [
            ['누가 빨랐어요?', '토끼가 빨랐어요.', 'Who was fast?'],
            ['토끼는 어디에서 잤어요?', '나무 아래에서 잤어요.', 'Where did the hare sleep?'],
            ['누가 시합에서 이겼어요?', '거북이가 이겼어요.', 'Who won the race?']
          ],
          talk: 'Retell the story in five or six sentences without looking. Use 그래서 (so) and 하지만 (but) to join the events.',
          starters: [['옛날에 ...', 'Once upon a time ...'], ['어느 날 ...', 'One day ...'], ['하지만 ...', 'But ...']]
        },
        {
          id: 'r4',
          title: 'The golden axe and the silver axe',
          ko: '금도끼 은도끼',
          kind: 'Korean folktale',
          note: 'The mountain spirit speaks down to the woodcutter with the blunt plain style question ending 냐, and the woodcutter answers politely with 요. 구나 shows the speaker has just realised something.',
          lines: [
            ['', '옛날에 착한 나무꾼이 살았어요.', 'Once upon a time there lived a kind woodcutter.'],
            ['', '어느 날 나무꾼은 산에서 나무를 하고 있었어요.', 'One day the woodcutter was cutting wood on the mountain.'],
            ['', '그런데 도끼가 연못에 빠졌어요.', 'But then his axe fell into a pond.'],
            ['', '나무꾼은 슬퍼서 울었어요.', 'The woodcutter was sad and cried.'],
            ['', '그때 연못에서 산신령이 나왔어요.', 'Just then a mountain spirit came out of the pond.'],
            ['', '산신령은 금도끼를 보여 주었어요. "이 도끼가 네 도끼냐?"', 'The mountain spirit showed him a golden axe. "Is this axe your axe?"'],
            ['', '나무꾼이 대답했어요. "아니요, 제 도끼가 아니에요."', 'The woodcutter answered, "No, that is not my axe."'],
            ['', '산신령은 은도끼를 보여 주었어요. "그럼 이 도끼가 네 도끼냐?"', 'The mountain spirit showed him a silver axe. "Then is this axe your axe?"'],
            ['', '"아니요, 제 도끼는 쇠도끼예요."', '"No, my axe is an iron axe."'],
            ['', '산신령이 웃으면서 말했어요. "너는 정말 정직하구나."', 'The mountain spirit smiled and said, "You really are honest."'],
            ['', '산신령은 나무꾼에게 도끼 세 개를 모두 주었어요.', 'The mountain spirit gave the woodcutter all three axes.']
          ],
          words: [
            ['나무꾼', 'namukkun', 'Woodcutter'],
            ['도끼', 'dokki', 'Axe'],
            ['연못', 'yeonmot', 'Pond'],
            ['빠졌어요', 'ppajyeosseoyo', 'Fell in'],
            ['산신령', 'sansillyeong', 'Mountain spirit'],
            ['금', 'geum', 'Gold'],
            ['은', 'eun', 'Silver'],
            ['쇠', 'soe', 'Iron'],
            ['정직해요', 'jeongjikaeyo', 'Is honest'],
            ['모두', 'modu', 'All']
          ],
          quiz: [
            ['Where did the axe fall?', ['Into a river', 'Into a pond', 'Down a well', 'Off a cliff'], 1],
            ['What kind of axe did the woodcutter really own?', ['Golden', 'Silver', 'Wooden', 'Iron'], 3],
            ['What did the spirit do at the end?', ['Gave him all three axes', 'Kept every axe', 'Gave him only the iron axe', 'Sent him away'], 0]
          ],
          ask: [
            ['도끼가 어디에 빠졌어요?', '연못에 빠졌어요.', 'Where did the axe fall?'],
            ['나무꾼의 도끼는 무슨 도끼예요?', '쇠도끼예요.', 'What kind of axe is the woodcutter\'s?'],
            ['산신령은 도끼를 몇 개 주었어요?', '세 개를 주었어요.', 'How many axes did the spirit give?']
          ],
          talk: 'Retell the story. Then say in one sentence what the story teaches.',
          starters: [['옛날에 착한 나무꾼이 ...', 'Once upon a time a kind woodcutter ...'], ['그때 ...', 'Just then ...'], ['나무꾼은 정직했어요. 그래서 ...', 'The woodcutter was honest. So ...']]
        },
        {
          id: 'r13',
          title: 'The enormous turnip',
          ko: '커다란 순무',
          kind: 'Folktale',
          note: 'A Russian folktale that Korean children know from picture books. The same sentence pattern comes round again and again with one new word each time, which is how stories for small children are built. 가 marks who does the calling and 를 marks who is called. 영차 is what people shout when they pull together.',
          lines: [
            ['', '옛날에 할아버지가 순무 씨를 심었어요.', 'Once upon a time a grandfather planted a turnip seed.'],
            ['', '순무는 아주 커졌어요.', 'The turnip grew very big.'],
            ['', '할아버지가 순무를 잡아당겼어요.', 'The grandfather pulled the turnip.'],
            ['', '하지만 순무는 안 뽑혔어요.', 'But the turnip did not come out.'],
            ['', '할아버지가 할머니를 불렀어요.', 'The grandfather called the grandmother.'],
            ['', '둘이 같이 잡아당겼어요.', 'The two of them pulled together.'],
            ['', '그래도 순무는 안 뽑혔어요.', 'Even so, the turnip did not come out.'],
            ['', '할머니가 손녀를 불렀어요.', 'The grandmother called the granddaughter.'],
            ['', '손녀가 강아지를 불렀어요.', 'The granddaughter called the puppy.'],
            ['', '강아지가 고양이를 불렀어요.', 'The puppy called the cat.'],
            ['', '고양이가 쥐를 불렀어요.', 'The cat called the mouse.'],
            ['', '모두 같이 잡아당겼어요. "영차, 영차!"', 'They all pulled together. "Heave-ho, heave-ho!"'],
            ['', '드디어 순무가 쑥 뽑혔어요.', 'At last the turnip popped out.'],
            ['', '모두 순무를 맛있게 먹었어요.', 'They all enjoyed eating the turnip.']
          ],
          words: [
            ['할아버지', 'harabeoji', 'Grandfather'],
            ['할머니', 'halmeoni', 'Grandmother'],
            ['순무', 'sunmu', 'Turnip'],
            ['씨', 'ssi', 'Seed'],
            ['심었어요', 'simeosseoyo', 'Planted'],
            ['잡아당겼어요', 'jabadanggyeosseoyo', 'Pulled'],
            ['뽑혔어요', 'ppopyeosseoyo', 'Came out / was pulled out'],
            ['불렀어요', 'bulleosseoyo', 'Called'],
            ['손녀', 'sonnyeo', 'Granddaughter'],
            ['강아지', 'gangaji', 'Puppy'],
            ['쥐', 'jwi', 'Mouse'],
            ['모두', 'modu', 'Everyone / all'],
            ['같이', 'gachi', 'Together'],
            ['드디어', 'deudieo', 'At last']
          ],
          quiz: [
            ['Who planted the turnip?', ['The grandfather', 'The grandmother', 'The granddaughter', 'The mouse'], 0],
            ['Who did the cat call?', ['The puppy', 'The grandmother', 'The mouse', 'Nobody'], 2],
            ['What happened at the end?', ['The turnip stayed in the ground', 'They all pulled it out and ate it', 'The mouse ate it alone', 'They sold it'], 1]
          ],
          ask: [
            ['누가 순무 씨를 심었어요?', '할아버지가 심었어요.', 'Who planted the turnip seed?'],
            ['할머니는 누구를 불렀어요?', '손녀를 불렀어요.', 'Who did the grandmother call?'],
            ['고양이는 누구를 불렀어요?', '쥐를 불렀어요.', 'Who did the cat call?']
          ],
          talk: 'Retell the story from memory. The pattern repeats, so keep going down the line: who called whom, until the turnip comes out.',
          starters: [['옛날에 할아버지가 ...', 'Once upon a time a grandfather ...'], ['... 가 ... 를 불렀어요.', '... called ...'], ['드디어 ...', 'At last ...']]
        },
        {
          id: 'r14',
          title: 'The ant and the grasshopper',
          ko: '개미와 베짱이',
          kind: 'Fable',
          note: 'One of Aesop\'s fables. The insects speak casually to each other inside the quotation marks, without 요. 야 after a name is how you call to a friend or a child: 개미야 is "hey, Ant". 놀자 means "let us play".',
          lines: [
            ['', '여름이었어요.', 'It was summer.'],
            ['', '날씨가 아주 더웠어요.', 'The weather was very hot.'],
            ['', '개미는 매일 열심히 일했어요.', 'The ant worked hard every day.'],
            ['', '베짱이는 매일 노래만 불렀어요.', 'The grasshopper only sang songs every day.'],
            ['', '베짱이가 말했어요. "개미야, 같이 놀자!"', 'The grasshopper said, "Ant, let us play together!"'],
            ['', '개미가 대답했어요. "안 돼. 겨울 음식을 모아야 해."', 'The ant answered, "No. I have to gather food for the winter."'],
            ['', '베짱이는 웃었어요.', 'The grasshopper laughed.'],
            ['', '겨울이 왔어요.', 'Winter came.'],
            ['', '눈이 많이 왔어요.', 'It snowed a lot.'],
            ['', '개미의 집에는 음식이 많았어요.', 'There was plenty of food in the ant\'s house.'],
            ['', '하지만 베짱이는 음식이 없었어요.', 'But the grasshopper had no food.'],
            ['', '베짱이는 춥고 배가 고팠어요.', 'The grasshopper was cold and hungry.'],
            ['', '베짱이가 개미의 집에 갔어요.', 'The grasshopper went to the ant\'s house.'],
            ['', '개미는 베짱이에게 음식을 주었어요.', 'The ant gave the grasshopper some food.'],
            ['', '베짱이가 말했어요. "고마워. 이제 나도 열심히 일할게."', 'The grasshopper said, "Thank you. From now on I will work hard too."']
          ],
          words: [
            ['개미', 'gaemi', 'Ant'],
            ['베짱이', 'bejjangi', 'Grasshopper'],
            ['여름', 'yeoreum', 'Summer'],
            ['겨울', 'gyeoul', 'Winter'],
            ['매일', 'maeil', 'Every day'],
            ['열심히', 'yeolsimhi', 'Hard / diligently'],
            ['일했어요', 'ilhaesseoyo', 'Worked'],
            ['노래', 'norae', 'Song'],
            ['놀자', 'nolja', 'Let us play'],
            ['모아야 해', 'moaya hae', 'Have to gather'],
            ['웃었어요', 'useosseoyo', 'Laughed'],
            ['눈', 'nun', 'Snow'],
            ['배가 고팠어요', 'baega gopasseoyo', 'Was hungry'],
            ['주었어요', 'jueosseoyo', 'Gave']
          ],
          quiz: [
            ['What did the grasshopper do all summer?', ['Worked hard', 'Sang songs', 'Slept', 'Gathered food'], 1],
            ['Why did the ant refuse to play?', ['It was too hot', 'It did not like the grasshopper', 'It was tired', 'It had to gather food for the winter'], 3],
            ['What did the ant do in the winter?', ['Gave the grasshopper food', 'Sent the grasshopper away', 'Sang songs', 'Moved house'], 0]
          ],
          ask: [
            ['개미는 여름에 뭐 했어요?', '열심히 일했어요.', 'What did the ant do in the summer?'],
            ['베짱이는 여름에 뭐 했어요?', '노래만 불렀어요.', 'What did the grasshopper do in the summer?'],
            ['겨울에 누가 배가 고팠어요?', '베짱이가 배가 고팠어요.', 'Who was hungry in the winter?']
          ],
          talk: 'Retell the story in two halves: what each one did in the summer, then what happened in the winter. Then say which one you are more like.',
          starters: [['여름에 개미는 ...', 'In the summer the ant ...'], ['하지만 베짱이는 ...', 'But the grasshopper ...'], ['겨울이 왔어요. 그래서 ...', 'Winter came. So ...']]
        },
        {
          id: 'r15',
          title: 'The boy who cried wolf',
          ko: '양치기 소년',
          kind: 'Fable',
          note: 'One of Aesop\'s fables. The Korean title means "the shepherd boy". 늑대다! is the plain way to shout "A wolf!", and 도와주세요 is the polite "please help me" that you would really use. 아무도 always goes with a negative verb: 아무도 오지 않았어요, "nobody came".',
          lines: [
            ['', '옛날에 양치기 소년이 살았어요.', 'Once upon a time there lived a shepherd boy.'],
            ['', '소년은 매일 산에서 양을 돌봤어요.', 'Every day the boy looked after the sheep on the mountain.'],
            ['', '소년은 너무 심심했어요.', 'The boy was very bored.'],
            ['', '그래서 크게 소리쳤어요. "늑대다! 늑대가 왔어요!"', 'So he shouted loudly, "A wolf! A wolf has come!"'],
            ['', '마을 사람들이 빨리 달려왔어요.', 'The villagers came running quickly.'],
            ['', '하지만 늑대는 없었어요.', 'But there was no wolf.'],
            ['', '소년은 재미있어서 웃었어요.', 'The boy found it funny and laughed.'],
            ['', '다음 날 소년은 또 거짓말을 했어요.', 'The next day the boy told the lie again.'],
            ['', '마을 사람들은 화가 났어요.', 'The villagers got angry.'],
            ['', '어느 날 진짜 늑대가 왔어요.', 'One day a real wolf came.'],
            ['', '소년은 소리쳤어요. "늑대다! 도와주세요!"', 'The boy shouted, "A wolf! Please help me!"'],
            ['', '하지만 아무도 오지 않았어요.', 'But nobody came.'],
            ['', '늑대가 양을 모두 잡아먹었어요.', 'The wolf ate up all the sheep.'],
            ['', '소년은 울었어요.', 'The boy cried.']
          ],
          words: [
            ['양치기', 'yangchigi', 'Shepherd'],
            ['소년', 'sonyeon', 'Boy'],
            ['양', 'yang', 'Sheep'],
            ['돌봤어요', 'dolbwasseoyo', 'Looked after'],
            ['심심했어요', 'simsimhaesseoyo', 'Was bored'],
            ['소리쳤어요', 'sorichyeosseoyo', 'Shouted'],
            ['늑대', 'neukdae', 'Wolf'],
            ['마을', 'maeul', 'Village'],
            ['거짓말', 'geojinmal', 'Lie'],
            ['화가 났어요', 'hwaga nasseoyo', 'Got angry'],
            ['진짜', 'jinjja', 'Real'],
            ['도와주세요', 'dowajuseyo', 'Please help me'],
            ['아무도', 'amudo', 'Nobody'],
            ['울었어요', 'ureosseoyo', 'Cried']
          ],
          quiz: [
            ['Why did the boy shout "wolf" the first time?', ['He saw a wolf', 'He was bored', 'He was hungry', 'The villagers asked him to'], 1],
            ['How did the villagers feel after the second lie?', ['Happy', 'Sleepy', 'Angry', 'Afraid'], 2],
            ['What happened when the real wolf came?', ['Nobody came to help', 'The villagers chased it away', 'The boy caught it', 'The sheep ran home'], 0]
          ],
          ask: [
            ['소년은 매일 어디에서 양을 돌봤어요?', '산에서 돌봤어요.', 'Where did the boy look after the sheep every day?'],
            ['소년은 왜 거짓말을 했어요?', '심심해서 거짓말을 했어요.', 'Why did the boy lie?'],
            ['진짜 늑대가 왔을 때 누가 왔어요?', '아무도 오지 않았어요.', 'Who came when the real wolf came?']
          ],
          talk: 'Retell the story without looking, then say in one sentence what it teaches.',
          starters: [['옛날에 양치기 소년이 ...', 'Once upon a time a shepherd boy ...'], ['소년은 심심했어요. 그래서 ...', 'The boy was bored. So ...'], ['어느 날 진짜 늑대가 ...', 'One day a real wolf ...']]
        },
        {
          id: 'r16',
          title: 'The good brothers',
          ko: '의좋은 형제',
          kind: 'Korean folktale',
          note: 'A Korean folktale about two brothers who each think the other needs more. In the full tale they carry sheaves of rice from the harvest; this version simply says 쌀, rice. 형 is what a man calls his older brother, and 동생 is a younger brother or sister. 아서/어서 gives a reason: 가족이 많아서, "because he has a big family".',
          lines: [
            ['', '옛날에 사이좋은 형과 동생이 살았어요.', 'Once upon a time there lived an older brother and a younger brother who got on well.'],
            ['', '두 사람은 같이 농사를 지었어요.', 'The two of them farmed together.'],
            ['', '가을에 쌀을 똑같이 나눴어요.', 'In the autumn they divided the rice equally.'],
            ['', '밤에 형이 생각했어요. "동생은 결혼해서 쌀이 더 필요해."', 'At night the older brother thought, "My brother has got married, so he needs more rice."'],
            ['', '형은 쌀을 동생 집에 몰래 가져다 놓았어요.', 'The older brother secretly carried rice to his younger brother\'s house and left it there.'],
            ['', '동생도 생각했어요. "형은 가족이 많아서 쌀이 더 필요해."', 'The younger brother thought too, "My brother has a big family, so he needs more rice."'],
            ['', '동생도 쌀을 형 집에 몰래 가져다 놓았어요.', 'The younger brother also secretly carried rice to his older brother\'s house and left it there.'],
            ['', '아침에 두 사람은 깜짝 놀랐어요.', 'In the morning the two of them were astonished.'],
            ['', '쌀이 그대로 있었어요.', 'The rice was just as it had been.'],
            ['', '다음 날 밤에도 두 사람은 쌀을 옮겼어요.', 'The next night too, the two of them moved rice.'],
            ['', '그날 밤 두 사람은 길에서 만났어요.', 'That night the two of them met on the road.'],
            ['', '두 사람은 모든 것을 알았어요.', 'The two of them understood everything.'],
            ['', '형과 동생은 서로 안고 울었어요.', 'The brothers hugged each other and cried.']
          ],
          words: [
            ['형', 'hyeong', 'Older brother (said by a man)'],
            ['동생', 'dongsaeng', 'Younger brother or sister'],
            ['사이좋은', 'saijoeun', 'On good terms / close'],
            ['농사를 지었어요', 'nongsareul jieosseoyo', 'Farmed'],
            ['가을', 'gaeul', 'Autumn'],
            ['쌀', 'ssal', 'Rice (uncooked)'],
            ['똑같이', 'ttokgachi', 'Equally'],
            ['나눴어요', 'nanwosseoyo', 'Divided / shared'],
            ['결혼해서', 'gyeolhonhaeseo', 'Because he got married'],
            ['필요해', 'piryohae', 'Need'],
            ['몰래', 'mollae', 'Secretly'],
            ['깜짝 놀랐어요', 'kkamjjak nollasseoyo', 'Was astonished'],
            ['그대로', 'geudaero', 'As it was'],
            ['옮겼어요', 'omgyeosseoyo', 'Moved / carried across'],
            ['서로', 'seoro', 'Each other']
          ],
          quiz: [
            ['How did the brothers divide the rice?', ['The older one took more', 'The younger one took more', 'Equally', 'They sold it'], 2],
            ['Why did the older brother think the younger one needed more?', ['He had got married', 'He was ill', 'He had lost his rice', 'He had a big family'], 0],
            ['Why was the rice the same in the morning?', ['Nobody had moved any', 'A thief brought it back', 'It rained', 'Each brother had secretly given the other the same amount'], 3]
          ],
          ask: [
            ['두 사람은 쌀을 어떻게 나눴어요?', '똑같이 나눴어요.', 'How did the two divide the rice?'],
            ['형은 쌀을 어디에 가져다 놓았어요?', '동생 집에 가져다 놓았어요.', 'Where did the older brother take the rice?'],
            ['두 사람은 어디에서 만났어요?', '길에서 만났어요.', 'Where did the two meet?']
          ],
          talk: 'Retell the story, giving each brother\'s reason with 아서/어서. Then say who you would secretly carry rice to.',
          starters: [['옛날에 형과 동생이 ...', 'Once upon a time an older and a younger brother ...'], ['형은 생각했어요. ...', 'The older brother thought ...'], ['그날 밤 ...', 'That night ...']]
        }
      ]
    },
    {
      title: 'Level 3: Comic scenes and diaries',
      when: 'Months 5 and 6',
      read: 'Original comic style scenes in casual speech between friends, and a diary in the plain written style.',
      speak: 'Act out both roles, then talk about your own day or a similar situation.',
      texts: [
        {
          id: 'r5',
          title: 'Overslept',
          ko: '늦잠',
          kind: 'Comic scene',
          note: 'Close friends drop 요 and speak casually. This is called 반말. 어디야 is the casual form of 어디예요, and 보자 means "let us watch". Only use 반말 with close friends your own age or younger.',
          lines: [
            ['준호', '민지야, 어디야?', 'Minji, where are you?'],
            ['민지', '미안! 지금 일어났어.', 'Sorry! I just got up.'],
            ['준호', '뭐? 영화가 십 분 후에 시작해!', 'What? The film starts in ten minutes!'],
            ['민지', '진짜 미안해. 알람을 못 들었어.', 'I am really sorry. I did not hear the alarm.'],
            ['준호', '괜찮아. 다음 영화는 몇 시야?', 'It is okay. What time is the next showing?'],
            ['민지', '잠깐만... 세 시 반에 있어.', 'Hang on... there is one at half past three.'],
            ['준호', '그럼 그거 보자. 대신 팝콘은 네가 사.', 'Then let us watch that one. But you are buying the popcorn.'],
            ['민지', '알았어. 콜라도 살게!', 'Okay. I will buy the cola too!'],
            ['준호', '좋아. 빨리 와.', 'Good. Hurry up and come.'],
            ['민지', '응, 금방 갈게!', 'Yeah, I will be right there!']
          ],
          words: [
            ['늦잠', 'neutjam', 'Oversleeping'],
            ['일어났어', 'ireonasseo', 'Got up (casual)'],
            ['영화', 'yeonghwa', 'Film'],
            ['알람', 'allam', 'Alarm'],
            ['잠깐만', 'jamkkanman', 'Just a moment'],
            ['대신', 'daesin', 'Instead / in return'],
            ['팝콘', 'papkon', 'Popcorn'],
            ['빨리', 'ppalli', 'Quickly'],
            ['금방', 'geumbang', 'Soon / right away']
          ],
          quiz: [
            ['Why is Minji late?', ['She missed the bus', 'She did not hear her alarm', 'She forgot the day', 'She was working'], 1],
            ['When is the next showing?', ['Ten past three', 'Three o\'clock', 'Half past three', 'Four o\'clock'], 2],
            ['Who buys the popcorn?', ['Junho', 'Nobody', 'They split it', 'Minji'], 3]
          ],
          ask: [
            ['민지는 왜 늦었어요?', '알람을 못 들었어요.', 'Why was Minji late?'],
            ['다음 영화는 몇 시에 있어요?', '세 시 반에 있어요.', 'What time is the next film?'],
            ['누가 팝콘을 사요?', '민지가 사요.', 'Who buys the popcorn?']
          ],
          talk: 'Act out a call where you are the one running late. Apologise, give a reason and suggest a new time.',
          starters: [['미안! ...', 'Sorry! ...'], ['... 못 들었어.', 'I did not hear ...'], ['그럼 ... 보자.', 'Then let us watch ...']]
        },
        {
          id: 'r6',
          title: 'Diary: a rainy day',
          ko: '일기: 비 오는 날',
          kind: 'Diary',
          note: 'Diaries, books and news use the plain style, which ends in 다 instead of 요: 왔어요 becomes 왔다. Nobody is being addressed, so there is no politeness ending. You will read this style from here on, but you still speak with 요.',
          lines: [
            ['', '오늘은 하루 종일 비가 왔다.', 'Today it rained all day.'],
            ['', '우산이 없어서 편의점에서 하나 샀다.', 'I had no umbrella, so I bought one at a convenience store.'],
            ['', '회사에서 일이 많아서 조금 피곤했다.', 'There was a lot of work at the office, so I was a little tired.'],
            ['', '퇴근 후에 친구를 만나서 같이 저녁을 먹었다.', 'After work I met a friend and we had dinner together.'],
            ['', '우리는 김치찌개를 먹었는데 정말 맛있었다.', 'We had kimchi stew and it was really delicious.'],
            ['', '집에 와서 한국어 숙제를 했다.', 'I came home and did my Korean homework.'],
            ['', '내일은 날씨가 좋으면 좋겠다.', 'I hope the weather is good tomorrow.']
          ],
          words: [
            ['일기', 'ilgi', 'Diary'],
            ['하루 종일', 'haru jongil', 'All day long'],
            ['우산', 'usan', 'Umbrella'],
            ['편의점', 'pyeonuijeom', 'Convenience store'],
            ['피곤했다', 'pigonhaetda', 'Was tired'],
            ['퇴근', 'toegeun', 'Leaving work'],
            ['숙제', 'sukje', 'Homework'],
            ['날씨', 'nalssi', 'Weather'],
            ['맛있었다', 'masisseotda', 'Was delicious']
          ],
          quiz: [
            ['Where did the writer buy an umbrella?', ['At a convenience store', 'At the office', 'At a market', 'At a restaurant'], 0],
            ['Why was the writer tired?', ['The rain', 'A lot of work', 'Homework', 'A long walk'], 1],
            ['What did they eat for dinner?', ['Ramyeon', 'Bibimbap', 'Kimchi stew', 'Fried chicken'], 2]
          ],
          ask: [
            ['오늘 날씨가 어땠어요?', '하루 종일 비가 왔어요.', 'How was the weather today?'],
            ['우산을 어디에서 샀어요?', '편의점에서 샀어요.', 'Where did they buy the umbrella?'],
            ['저녁에 뭘 먹었어요?', '김치찌개를 먹었어요.', 'What did they eat in the evening?']
          ],
          talk: 'Tell someone about your own day yesterday, out loud, in the polite 요 style. Join sentences with 아서/어서 (so, and then).',
          starters: [['어제는 ...', 'Yesterday ...'], ['... 아서/어서 피곤했어요.', '... so I was tired.'], ['저녁에 ...', 'In the evening ...']]
        }
      ]
    },
    {
      title: 'Level 4: Everyday texts and longer tales',
      when: 'Months 7 and 8',
      read: 'Instructions of the kind you meet in daily life, and a longer folktale with connected sentences.',
      speak: 'Explain how to do something step by step, and retell a longer story with reasons.',
      texts: [
        {
          id: 'r7',
          title: 'How to cook ramyeon',
          ko: '라면 끓이는 법',
          kind: 'Instructions',
          note: 'Instructions use the plain present: 끓이다 becomes 끓인다 and 넣다 becomes 넣는다. 으면/면 means "if" or "when". Ramyeon packets usually print the seasoning as 스프, though the dictionary spelling is 수프.',
          lines: [
            ['', '라면은 한국 사람들이 자주 먹는 음식이다.', 'Ramyeon is a food that Korean people often eat.'],
            ['', '끓이는 방법도 아주 쉽다.', 'The way to cook it is also very easy.'],
            ['', '먼저 냄비에 물을 넣고 끓인다.', 'First put water in a pot and boil it.'],
            ['', '물이 끓으면 면과 수프를 넣는다.', 'When the water boils, put in the noodles and the seasoning.'],
            ['', '사 분 정도 더 끓인다.', 'Boil it for about four more minutes.'],
            ['', '마지막에 계란이나 파를 넣으면 더 맛있다.', 'If you add an egg or spring onion at the end, it tastes even better.'],
            ['', '김치와 같이 먹으면 최고다.', 'Eaten with kimchi, it is the best.']
          ],
          words: [
            ['라면', 'ramyeon', 'Instant noodles'],
            ['끓이다', 'kkeurida', 'To boil / to cook by boiling'],
            ['방법', 'bangbeop', 'Method / way'],
            ['냄비', 'naembi', 'Pot'],
            ['물', 'mul', 'Water'],
            ['면', 'myeon', 'Noodles'],
            ['수프', 'supeu', 'Soup / seasoning powder'],
            ['계란', 'gyeran', 'Egg'],
            ['파', 'pa', 'Spring onion'],
            ['최고', 'choego', 'The best']
          ],
          quiz: [
            ['What goes into the pot first?', ['Noodles', 'Water', 'Egg', 'Kimchi'], 1],
            ['How much longer do you boil after adding the noodles?', ['About two minutes', 'About ten minutes', 'About four minutes', 'About one minute'], 2],
            ['What makes it tastier at the end?', ['Egg or spring onion', 'Sugar', 'Milk', 'More water'], 0]
          ],
          ask: [
            ['먼저 무엇을 해요?', '냄비에 물을 넣고 끓여요.', 'What do you do first?'],
            ['면을 넣고 몇 분 더 끓여요?', '사 분 정도 더 끓여요.', 'How many more minutes do you boil after adding the noodles?'],
            ['마지막에 무엇을 넣으면 더 맛있어요?', '계란이나 파를 넣으면 더 맛있어요.', 'What makes it tastier if you add it at the end?']
          ],
          talk: 'Explain aloud, step by step, how to make something you can cook. Use 먼저 (first), 그다음에 (after that) and 마지막에 (finally).',
          starters: [['먼저 ...', 'First ...'], ['그다음에 ...', 'After that ...'], ['마지막에 ...', 'Finally ...']]
        },
        {
          id: 'r8',
          title: 'Heungbu and Nolbu',
          ko: '흥부와 놀부',
          kind: 'Korean folktale',
          note: '지만 joins two facts with "but": 부자였지만 means "was rich, but". 았더니/었더니 means "when someone did that, this is what happened as a result". 아/어 주다 means doing something for someone.',
          lines: [
            ['', '옛날 어느 마을에 형제가 살았어요.', 'Long ago, two brothers lived in a village.'],
            ['', '형 놀부는 부자였지만 욕심이 많았어요.', 'The older brother, Nolbu, was rich but very greedy.'],
            ['', '동생 흥부는 가난했지만 마음이 착했어요.', 'The younger brother, Heungbu, was poor but kind hearted.'],
            ['', '어느 봄날, 흥부는 다리를 다친 제비를 발견했어요.', 'One spring day, Heungbu found a swallow with an injured leg.'],
            ['', '흥부는 제비의 다리를 정성껏 고쳐 주었어요.', 'Heungbu carefully mended the swallow\'s leg.'],
            ['', '다음 해 봄에 제비가 돌아와서 박씨 하나를 주었어요.', 'The next spring the swallow came back and gave him a gourd seed.'],
            ['', '흥부가 박씨를 심었더니 큰 박이 열렸어요.', 'Heungbu planted the seed, and big gourds grew.'],
            ['', '박을 잘랐더니 그 안에서 금과 쌀이 쏟아져 나왔어요.', 'When he cut a gourd open, gold and rice came pouring out.'],
            ['', '흥부는 부자가 되었어요.', 'Heungbu became rich.'],
            ['', '이 이야기를 들은 놀부는 일부러 제비의 다리를 부러뜨렸어요.', 'Nolbu heard this story and broke a swallow\'s leg on purpose.'],
            ['', '그리고 다시 고쳐 주었어요.', 'Then he mended it again.'],
            ['', '하지만 놀부의 박에서는 도깨비가 나와서 놀부를 혼내 주었어요.', 'But out of Nolbu\'s gourd came goblins, who punished him.']
          ],
          words: [
            ['형제', 'hyeongje', 'Brothers'],
            ['부자', 'buja', 'Rich person'],
            ['욕심', 'yoksim', 'Greed'],
            ['가난했어요', 'gananhaesseoyo', 'Was poor'],
            ['착했어요', 'chakaesseoyo', 'Was kind'],
            ['제비', 'jebi', 'Swallow (bird)'],
            ['다리', 'dari', 'Leg'],
            ['박씨', 'bakssi', 'Gourd seed'],
            ['심었어요', 'simeosseoyo', 'Planted'],
            ['도깨비', 'dokkaebi', 'Goblin']
          ],
          quiz: [
            ['Which brother was kind?', ['Nolbu', 'Heungbu', 'Both', 'Neither'], 1],
            ['What did the swallow bring Heungbu?', ['Gold', 'Rice', 'A gourd seed', 'A letter'], 2],
            ['What came out of Nolbu\'s gourd?', ['Goblins', 'Gold', 'Swallows', 'Nothing'], 0]
          ],
          ask: [
            ['흥부는 어떤 사람이었어요?', '가난했지만 마음이 착했어요.', 'What kind of person was Heungbu?'],
            ['제비는 흥부에게 무엇을 주었어요?', '박씨를 주었어요.', 'What did the swallow give Heungbu?'],
            ['놀부의 박에서 무엇이 나왔어요?', '도깨비가 나왔어요.', 'What came out of Nolbu\'s gourd?']
          ],
          talk: 'Retell the story, then give your opinion: why was Nolbu punished? Use 왜냐하면 (because).',
          starters: [['옛날에 형제가 ...', 'Long ago two brothers ...'], ['흥부는 ... 지만 ...', 'Heungbu was ... but ...'], ['왜냐하면 ...', 'Because ...']]
        }
      ]
    },
    {
      title: 'Level 5: Culture notes',
      when: 'Months 9 and 10',
      read: 'Short factual texts about Korean life in the plain written style used by books and websites.',
      speak: 'Explain a custom or a place, and compare it with your own country.',
      texts: [
        {
          id: 'r9',
          title: 'Chuseok',
          ko: '추석',
          kind: 'Culture note',
          note: 'Factual writing ends nouns with 이다 and verbs with ㄴ다/는다: 만난다, 지낸다. 이며 is a written form of "and". 으면서/면서 means "while doing".',
          lines: [
            ['', '추석은 한국의 큰 명절이다.', 'Chuseok is a major Korean holiday.'],
            ['', '음력 팔월 십오 일이며 보통 구월이나 시월에 있다.', 'It is the 15th day of the 8th lunar month and usually falls in September or October.'],
            ['', '추석에는 많은 사람들이 고향에 가서 가족을 만난다.', 'At Chuseok many people go to their home towns and see their families.'],
            ['', '그래서 고속도로가 아주 많이 막힌다.', 'So the motorways get very congested.'],
            ['', '아침에는 조상에게 감사하는 차례를 지낸다.', 'In the morning they hold charye, a rite of thanks to their ancestors.'],
            ['', '추석의 대표적인 음식은 송편이다.', 'The typical food of Chuseok is songpyeon.'],
            ['', '송편은 쌀가루로 만든 반달 모양의 떡이다.', 'Songpyeon is a half moon shaped rice cake made from rice flour.'],
            ['', '밤에는 보름달을 보면서 소원을 빈다.', 'At night people make a wish while looking at the full moon.']
          ],
          words: [
            ['추석', 'chuseok', 'Chuseok, the harvest festival'],
            ['명절', 'myeongjeol', 'Traditional holiday'],
            ['음력', 'eumnyeok', 'Lunar calendar'],
            ['고향', 'gohyang', 'Home town'],
            ['고속도로', 'gosokdoro', 'Motorway'],
            ['조상', 'josang', 'Ancestor'],
            ['차례', 'charye', 'Ancestral rite held on holidays'],
            ['송편', 'songpyeon', 'Half moon rice cake'],
            ['떡', 'tteok', 'Rice cake'],
            ['보름달', 'boreumdal', 'Full moon'],
            ['소원', 'sowon', 'Wish']
          ],
          quiz: [
            ['When is Chuseok?', ['1 January', 'The 15th day of the 8th lunar month', 'The first day of spring', '9 October'], 1],
            ['Why are the motorways congested?', ['Roadworks', 'A parade', 'People travel to their home towns', 'Bad weather'], 2],
            ['What is songpyeon?', ['A half moon shaped rice cake', 'A soup', 'A dance', 'A lantern'], 0]
          ],
          ask: [
            ['추석은 언제예요?', '음력 팔월 십오 일이에요.', 'When is Chuseok?'],
            ['추석에 사람들은 어디에 가요?', '고향에 가요.', 'Where do people go at Chuseok?'],
            ['추석에 무슨 음식을 먹어요?', '송편을 먹어요.', 'What food do people eat at Chuseok?']
          ],
          talk: 'Describe a holiday from your own country for one minute: when it is, what people do and what they eat.',
          starters: [['우리 나라에는 ... 이라는/라는 명절이 있어요.', 'In my country there is a holiday called ...'], ['그날 사람들은 ...', 'On that day people ...'], ['... 을/를 먹어요.', 'They eat ...']]
        },
        {
          id: 'r10',
          title: 'Seoul',
          ko: '서울',
          kind: 'Culture note',
          note: '고 있다 is an ongoing state, as in 살고 있다, "are living". 을/ㄹ 수 있다 means "can". 같은 after a noun means "such as".',
          lines: [
            ['', '서울은 대한민국의 수도이다.', 'Seoul is the capital of the Republic of Korea.'],
            ['', '서울에는 구백만 명이 넘는 사람들이 살고 있다.', 'More than nine million people live in Seoul.'],
            ['', '도시 가운데로 한강이 흐른다.', 'The Han River flows through the middle of the city.'],
            ['', '서울은 육백 년 넘게 한국의 수도였다.', 'Seoul has been Korea\'s capital for more than six hundred years.'],
            ['', '그래서 경복궁 같은 오래된 궁궐이 남아 있다.', 'So old palaces such as Gyeongbokgung remain.'],
            ['', '오래된 궁궐 옆에 높은 빌딩이 서 있는 모습을 볼 수 있다.', 'You can see tall buildings standing beside old palaces.'],
            ['', '지하철이 잘되어 있어서 어디든지 쉽게 갈 수 있다.', 'The subway is well developed, so you can easily get anywhere.'],
            ['', '서울은 전통과 현대가 함께 있는 도시이다.', 'Seoul is a city where tradition and the modern exist side by side.']
          ],
          words: [
            ['수도', 'sudo', 'Capital city'],
            ['도시', 'dosi', 'City'],
            ['한강', 'hangang', 'The Han River'],
            ['궁궐', 'gunggwol', 'Palace'],
            ['경복궁', 'gyeongbokgung', 'Gyeongbokgung Palace'],
            ['빌딩', 'bilding', 'Tall building'],
            ['지하철', 'jihacheol', 'Subway'],
            ['전통', 'jeontong', 'Tradition'],
            ['현대', 'hyeondae', 'Modern times']
          ],
          quiz: [
            ['How many people live in Seoul?', ['Under one million', 'About three million', 'More than nine million', 'More than fifty million'], 2],
            ['What flows through the city?', ['The Han River', 'The Nakdong River', 'The sea', 'A canal'], 0],
            ['Why is it easy to get around?', ['It is a small city', 'The subway is well developed', 'Taxis are free', 'Everyone cycles'], 1]
          ],
          ask: [
            ['한국의 수도는 어디예요?', '서울이에요.', 'Where is the capital of Korea?'],
            ['서울 가운데로 무슨 강이 흘러요?', '한강이 흘러요.', 'Which river flows through the middle of Seoul?'],
            ['서울에서는 왜 어디든지 쉽게 갈 수 있어요?', '지하철이 잘되어 있어서요.', 'Why can you easily get anywhere in Seoul?']
          ],
          talk: 'Describe your own town or city for one minute: how big it is, what is there, and how people get around.',
          starters: [['제 고향은 ... 이에요/예요.', 'My home town is ...'], ['... 에는 ... 이/가 있어요.', 'In ... there is ...'], ['... 을/를 볼 수 있어요.', 'You can see ...']]
        }
      ]
    },
    {
      title: 'Level 6: History notes',
      when: 'Months 11 and 12',
      read: 'Short history texts with dates, causes and results, close to what a Korean school textbook says.',
      speak: 'Summarise what happened and why it matters, in your own words.',
      texts: [
        {
          id: 'r11',
          title: 'King Sejong and Hangul',
          ko: '세종대왕과 한글',
          kind: 'History note',
          note: 'Years are read as one long Sino-Korean number followed by 년. 지 못했다 means "could not". 기 어렵다 means "hard to do". 누구나 means "anyone at all".',
          lines: [
            ['', '세종대왕은 조선의 네 번째 왕이다.', 'King Sejong the Great was the fourth king of Joseon.'],
            ['', '옛날 한국 사람들은 글을 쓸 때 중국의 한자를 사용했다.', 'In the past, Koreans used Chinese characters when they wrote.'],
            ['', '하지만 한자는 배우기 어려워서 백성들은 대부분 글을 읽지 못했다.', 'But Chinese characters were hard to learn, so most ordinary people could not read.'],
            ['', '세종대왕은 이것을 안타깝게 생각했다.', 'King Sejong felt sorry about this.'],
            ['', '그래서 누구나 쉽게 배울 수 있는 새로운 글자를 만들었다.', 'So he made a new script that anyone could learn easily.'],
            ['', '천사백사십삼 년에 훈민정음을 만들었고, 천사백사십육 년에 세상에 알렸다.', 'He created Hunminjeongeum in 1443 and announced it to the world in 1446.'],
            ['', '훈민정음은 백성을 가르치는 바른 소리라는 뜻이다.', 'Hunminjeongeum means "the correct sounds for teaching the people".'],
            ['', '이 글자가 바로 오늘날의 한글이다.', 'This script is what we call Hangul today.'],
            ['', '한국에서는 매년 시월 구 일을 한글날로 기념한다.', 'In Korea, 9 October is celebrated every year as Hangul Day.']
          ],
          words: [
            ['세종대왕', 'sejongdaewang', 'King Sejong the Great'],
            ['조선', 'joseon', 'Joseon, the Korean kingdom of 1392 to 1897'],
            ['왕', 'wang', 'King'],
            ['한자', 'hanja', 'Chinese characters'],
            ['백성', 'baekseong', 'The common people'],
            ['글자', 'geulja', 'Letter / script'],
            ['누구나', 'nuguna', 'Anyone'],
            ['훈민정음', 'hunminjeongeum', 'The original name of Hangul'],
            ['한글날', 'hangeullal', 'Hangul Day'],
            ['기념하다', 'ginyeomhada', 'To commemorate']
          ],
          quiz: [
            ['What did Koreans write with before Hangul?', ['Chinese characters', 'The Latin alphabet', 'Japanese kana', 'Nothing at all'], 0],
            ['Why did King Sejong make a new script?', ['To trade with China', 'Ordinary people could not read', 'To write poetry', 'The old script was banned'], 1],
            ['When is Hangul Day?', ['15 August', '1 March', '3 October', '9 October'], 3]
          ],
          ask: [
            ['누가 한글을 만들었어요?', '세종대왕이 만들었어요.', 'Who made Hangul?'],
            ['왜 새로운 글자를 만들었어요?', '한자가 어려워서 백성들이 글을 읽지 못했기 때문이에요.', 'Why did he make a new script?'],
            ['한글날은 언제예요?', '시월 구 일이에요.', 'When is Hangul Day?']
          ],
          talk: 'Summarise in one minute who made Hangul, when, and why. Then say what you found easy or hard about learning it.',
          starters: [['한글은 ... 이/가 만들었어요.', 'Hangul was made by ...'], ['왜냐하면 ...', 'Because ...'], ['저는 한글이 ... 다고 생각해요.', 'I think Hangul is ...']]
        },
        {
          id: 'r12',
          title: 'Admiral Yi Sun-sin',
          ko: '이순신 장군',
          kind: 'History note',
          note: '이라고/라고 부르다 means "to call something a name". 이라는/라는 before a noun means "called". 세상을 떠나다, literally "to leave the world", is a respectful way to say someone died.',
          lines: [
            ['', '이순신은 조선 시대의 유명한 장군이다.', 'Yi Sun-sin is a famous commander of the Joseon period.'],
            ['', '천오백구십이 년에 일본이 조선을 침략했다.', 'In 1592 Japan invaded Joseon.'],
            ['', '이 전쟁을 임진왜란이라고 부른다.', 'This war is called the Imjin War.'],
            ['', '이순신 장군은 바다에서 일본 수군과 싸웠다.', 'Admiral Yi fought the Japanese navy at sea.'],
            ['', '그는 거북선이라는 특별한 배를 사용했다.', 'He used a special ship called the turtle ship.'],
            ['', '명량 해전에서는 열세 척의 배로 백 척이 넘는 일본 배를 물리쳤다.', 'At the Battle of Myeongnyang he defeated more than a hundred Japanese ships with thirteen.'],
            ['', '그는 천오백구십팔 년 마지막 전투인 노량 해전에서 세상을 떠났다.', 'He died in 1598 at the Battle of Noryang, the last battle of the war.'],
            ['', '지금도 한국 사람들은 이순신 장군을 깊이 존경한다.', 'Even now Koreans deeply respect Admiral Yi.'],
            ['', '서울 광화문 광장에는 그의 동상이 서 있다.', 'His statue stands in Gwanghwamun Square in Seoul.']
          ],
          words: [
            ['장군', 'janggun', 'General / admiral'],
            ['침략', 'chimnyak', 'Invasion'],
            ['전쟁', 'jeonjaeng', 'War'],
            ['임진왜란', 'imjinwaeran', 'The Imjin War, 1592 to 1598'],
            ['바다', 'bada', 'Sea'],
            ['수군', 'sugun', 'Navy (historical)'],
            ['거북선', 'geobukseon', 'Turtle ship'],
            ['해전', 'haejeon', 'Sea battle'],
            ['존경하다', 'jongyeonghada', 'To respect'],
            ['동상', 'dongsang', 'Statue']
          ],
          quiz: [
            ['When did the Imjin War begin?', ['1443', '1592', '1598', '1910'], 1],
            ['How many ships did Admiral Yi have at Myeongnyang?', ['Thirteen', 'Thirty', 'One hundred', 'Three hundred'], 0],
            ['Where does his statue stand?', ['Busan harbour', 'Jeju Island', 'Gwanghwamun Square', 'Gyeongju'], 2]
          ],
          ask: [
            ['임진왜란은 언제 시작됐어요?', '천오백구십이 년에 시작됐어요.', 'When did the Imjin War start?'],
            ['이순신 장군은 어디에서 싸웠어요?', '바다에서 싸웠어요.', 'Where did Admiral Yi fight?'],
            ['이순신 장군의 동상은 어디에 있어요?', '서울 광화문 광장에 있어요.', 'Where is Admiral Yi\'s statue?']
          ],
          talk: 'Talk for one minute about a person from history you respect: who they were, what they did and why you respect them.',
          starters: [['제가 존경하는 사람은 ... 이에요/예요.', 'The person I respect is ...'], ['그 사람은 ...', 'That person ...'], ['그래서 저는 ...', 'That is why I ...']]
        }
      ]
    }
  ]
};
