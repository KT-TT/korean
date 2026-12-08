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
