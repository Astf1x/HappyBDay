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
    eyebrow: 'Для самой замечательной и обворожительной девушки',
    title: ['Happy', 'Birthday'],
    subtitle: 'С Днём Рождения!',
    cta: 'Открыть открытку',
  },

  letterTitle: 'С днём рождения!',

  wishes: [
    {
      text: 'Настяша, с днём рождения! Пусть в этом году будет больше лёгкости, вкусняшек, приятных путешествий и людей, рядом с которыми не нужно быть кем-то другим.',
      doodle: 'plane',
      bg: 'var(--wish-blush)',
    },
    {
      text: 'Желаю тебе смелости хотеть и достигать большего и не соглашаться на меньшее. И чтобы всё задуманное получалось — даже если не с первого раза, ты достойна лучшего всегда и во всем.',
      doodle: 'sparkle',
      bg: 'var(--wish-lavender)',
    },
    {
      text: 'Желаю, чтобы каждый твой день был таким же классным, как ты сама. Хотя это почти невозможно. Пусть каждый день находится хотя бы одна причина улыбнуться твоей прелестнейшей улыбкой. И пусть рядом всегда будут те, кто тобой дорожит и ценит тебя (Номер знаешь - наберешь).',
      doodle: 'flower',
      bg: 'var(--wish-blue)',
    },
  ],

  letter: {
    greeting: 'Привет, Дорогуша!',
    paragraphs: [
      'В этот день хочется сказать тебе что-то важное — не громко, но честно. Благодаря случайному стечению обстоятельств в прошлом, за это непродолжительное время ты стала одним из самых близких мне людей. Ты делаешь мою жизнь теплее, светлее и намного счастливее. ',
      'С тобой даже самые обычные дни становятся особенными, а всё хорошее — ещё лучше. С тобой можно молчать, смеяться до слёз и говорить обо всём подряд, не выбирая слова. Спасибо, что ты рядом. За твой смех, за твои глаза, за то, как ты умеешь радоваться мелочам, поддерживать в трудные моменты и делать счастливым меня каждый день. Я хочу, чтобы этот год принёс тебе много поводов улыбаться, исполнения самых заветных желаний и ощущения, что тебя очень-очень любят.',
      'Пусть у тебя будет всё, о чём ты мечтаешь. А я постараюсь, чтобы рядом с тобой всегда было место чуду, комфорту, уюту и любви.',
      'С днём рождения, Стяша. Спасибо, что ты есть в моей жизни. Я тебя очень люблю и дорожу тобой!',
    ],
    signature: 'Твой дружелюбный Ванни',
    ps: 'P.S. Листай дальше — там твои воспоминания за 19 год жизни.',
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
    title: 'Еще раз с днём рождения, Настяша!',
    message:
      'Ты — человек, рядом с которым тепло, спокойно и очень живо. Спасибо, что ты есть.',
    heartLabel: 'Ты очень дорога мне',
    burst: 'И это никуда не денется.',
    signature: 'Сделано с вложением частички души',
  },

  photos,
}
