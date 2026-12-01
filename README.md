# Happy Birthday — Настяша

Персональная открытка-поздравление на React + Vite + Framer Motion.

## Локальный запуск

```bash
npm install
npm run dev
```

Откроется `http://localhost:5173/`.

Сборка и предпросмотр:

```bash
npm run build
npm run preview
```

## Фото

Все фото из `src/assets/photos/` подхватываются автоматически. Просто
добавляй файлы по порядку:

```
src/assets/photos/01.jpg
src/assets/photos/02.jpg
...
src/assets/photos/profile.jpg
```

`profile.jpg` — отдельное фото для титульного экрана, в галерею оно не
попадает. Подписи можно добавить в `photoCaptions` в `src/config.js` по
имени файла.

## Музыка

Положи трек в:

```
public/music/ocean-eyes.mp3
```

Название и исполнитель меняются в `config.music`. Плеер запускается после
первого клика (ограничение браузеров на автоплей), его можно свернуть в
круглую кнопку.

## Контент

Имя, дата, пожелания, письмо, количество свечей и финальный экран — в
`src/config.js`.

## GitHub Pages

1. Репозиторий должен быть публичным (для бесплатного GitHub Pages) или
   у аккаунта должен быть GitHub Pro.
2. В Settings → Pages → Build and deployment выбери **GitHub Actions**.
3. Запушь изменения в `main` — workflow соберёт и опубликует сайт.

Сайт будет доступен по адресу:

```
https://astf1x.github.io/HappyBDay/
```

`vite.config.js` использует `base: '/HappyBDay/'` для production-сборки,
поэтому путь должен совпадать с именем репозитория. В dev-режиме база — `/`.

## Важно

- Не добавляй в публичный репозиторий чужие фото и музыку без разрешения:
  GitHub Pages раздаёт все файлы сайта публично.
- В `index.html` стоит `noindex`, чтобы страница не попадала в поисковики.
