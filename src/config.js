import profilePhoto from './assets/photos/profile.jpg'

const BIRTHDAY = '2026-12-11'
const birthdayFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

function formatBirthday(iso) {
  return birthdayFormatter.format(new Date(iso)).replace(/\sг\.$/, '')
}

// Все фото из папки подхватываются автоматически.
// Называй новые файлы по порядку: 01.jpg, 02.jpg, 03.jpg...
// profile.jpg остаётся отдельным фото для титульного экрана.
const photoModules = import.meta.glob(
  './assets/photos/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' },
)

// Подписи к фото — по имени файла. Пример:
// const photoCaptions = { '01.jpg': 'Наш первый день вместе' }
const photoCaptions = {}

const photos = Object.entries(photoModules)
  .filter(([path]) => !/profile\.(jpe?g|png|webp|avif)$/i.test(path))
  .sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }),
  )
  .map(([path, src]) => {
    const file = path.split('/').pop()
    return {
      src,
      file,
      caption: photoCaptions[file] ?? '',
    }
  })

export const config = {
  name: 'Настяша',
  birthday: BIRTHDAY,
  birthdayLabel: formatBirthday(BIRTHDAY),
  profilePhoto,

  hero: {
    eyebrow: 'Для самой любимой',
    title: ['Happy', 'Birthday'],
    subtitle: 'С Днём Рождения! 🎉',
    cta: 'Открыть открытку',
  },

  letterTitle: 'С днём рождения!',

  wishes: [
    {
      text: 'Поздравляю, любимая! Желаю тебе счастья, вкусняшек, обнимашек и меня рядом в неограниченном количестве!',
      emoji: '🌸',
      bg: 'var(--wish-blush)',
    },
    {
      text: 'Настяша, с днём рождения! Пусть у тебя будет всё, что хочется, и даже чуть больше — для настроения и капризов.',
      emoji: '✨',
      bg: 'var(--wish-lavender)',
    },
    {
      text: 'С праздником тебя! Желаю, чтобы каждый твой день был таким же классным, как ты сама. Хотя это почти невозможно.',
      emoji: '🎈',
      bg: 'var(--wish-blue)',
    },
  ],

  letter: {
    greeting: 'Настяша, любимая!',
    paragraphs: [
      'С днём рождения! В этот день мне хочется сказать тебе самое главное: ты делаешь мою жизнь теплее, светлее и намного счастливее. С тобой даже самые обычные дни становятся особенными, а всё хорошее — ещё лучше.',
      'Спасибо, что ты рядом. За твой смех, за твои глаза, за то, как ты умеешь радоваться мелочам и делать счастливым меня. Я хочу, чтобы этот год принёс тебе много поводов улыбаться, исполнения самых заветных желаний и ощущения, что тебя очень-очень любят.',
      'Пусть у тебя будет всё, о чём ты мечтаешь. А я постараюсь, чтобы рядом с тобой всегда было место чуду, уюту и любви.',
      'С днём рождения, моя хорошая. Я тебя очень люблю.',
    ],
    signature: 'С любовью',
    ps: 'P.S. Листай дальше — там наши самые тёплые моменты.',
  },

  cake: {
    candles: 19,
  },

  music: {
    title: 'Ocean Eyes',
    artist: 'Billie Eilish',
    // Положи файл в public/music/ocean-eyes.mp3
    src: `${import.meta.env.BASE_URL}music/ocean-eyes.mp3`,
  },

  final: {
    title: 'С днём рождения, Настяша!',
    message: 'Ты — моё самое любимое чудо. Спасибо, что ты есть.',
    heartLabel: 'Я тебя очень люблю',
  },

  photos,
}
