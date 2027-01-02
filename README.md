# НейроСвязь — Brain человека и Искусственный интеллект

Статический сайт-энциклопедия на HTML, CSS и JavaScript: 27 разделов о Brain человека
и искусственном интеллекте, клиентский поиск, тёмная тема, адаптивная вёрстка,
интерактивная демонстрация нейросети на canvas.

## Структура

```
├── index.html              # главная: hero, поиск и каталог разделов
├── search.html             # страница поиска по энциклопедии
├── search-index.js         # поисковый индекс (генерируется автоматически)
├── brain.html              # 01 — Brain человека
├── neurons.html            # 27 — Нейроны Brain
├── learning.html           # 02 — Как Brain учится
├── language.html           # 14 — Язык и Brain
├── vision.html             # 15 — Зрение и восприятие
├── memory.html             # 19 — Память
├── emotions.html           # 20 — Эмоции
├── sleep.html              # 24 — Сон и сны
├── ai.html                 # 03 — Искусственный интеллект
├── how-ai.html             # 04 — Как работают современные ИИ
├── creativity.html         # 16 — ИИ и творчество
├── music.html              # 26 — ИИ и музыка
├── games.html              # 25 — Игровой ИИ
├── science.html            # 18 — ИИ в науке
├── ai-medicine.html        # 21 — ИИ в медицине
├── compare.html            # 05 — Нейрон против нейросети
├── facts.html              # 06 — Удивительные факты
├── ai-life.html            # 07 — ИИ вокруг нас
├── brain-encyclopedia.html # 08 — Энциклопедия разума
├── encyclopedia.html       # 09 — Энциклопедия ИИ
├── neurotech.html          # 10 — Нейроинтерфейсы
├── robots.html             # 22 — Роботы
├── intelligence.html       # 23 — Что такое интеллект
├── timeline.html           # 11 — Хронология
├── ai-industry.html        # 12 — Кто создаёт ИИ
├── ai-infrastructure.html  # 13 — Инфраструктура ИИ
├── safety.html             # 17 — Безопасность и этика ИИ
├── sitemap.xml             # карта сайта для поисковых систем
├── css/style.css           # стили (тёмная тема, адаптив)
├── js/
│   ├── site.js             # шапка, подвал, меню, хлебные крошки, TOC, «Читайте также»
│   ├── main.js             # анимации, счётчики, canvas-интерактив
│   └── search.js           # клиентский поиск на странице search.html
├── tools/build-search.ps1  # генератор search-index.js
├── img/                    # иллюстрации (Wikimedia Commons)
│   ├── ai/                 # портреты и схемы для разделов об ИИ
│   ├── ai-life/            # смартфон, навигация, умные колонки, камера
│   ├── brain/              # иллюстрации для раздела «Brain человека»
│   ├── compare/            # нейрон vs перцептрон, схемы сетей
│   ├── encyclopedia/       # Тьюринг, Дартмут, ELIZA, трансформер, AlphaGo
│   ├── facts/              # GFP, ПЭТ, диффузия, галлюцинации
│   ├── neurons/            # нейроны, миелин, синапсы, Кахаль
│   ├── infra/              # фото для раздела «Инфраструктура ИИ»
│   ├── language/           # речевые зоны, афазии, портреты
│   ├── vision/             # глаз, зрительный путь, иллюзии
│   ├── creativity/         # диффузия, GAN, примеры ИИ-искусства
│   ├── safety/             # саммиты, AI Act, дипфейки, состязательные примеры
│   ├── science/            # белки, AlphaFold, Нобелевская премия 2024
│   ├── learning/           # гиппокамп
│   ├── memory/             # зоны Brain, модели памяти, LTP
│   ├── emotions/           # миндалина, лимбическая система, дофамин
│   ├── medicine/           # МРТ, трактография, рентген, хирургический робот
│   ├── robots/             # ASIMO, Valkyrie, промышленные роботы
│   ├── intelligence/       # Тьюринг, Бине, Хокинг, животные
│   ├── sleep/              # сон, циклы сна, ЭЭГ
│   ├── games/              # Deep Blue, Каспаров, шахматные движки
│   ├── music/              # спектрограммы, ИИ-аудио, пианино
│   └── timeline/           # Deep Blue
└── README.md
```

## Поиск по сайту

Индекс поиска лежит в `search-index.js` и собирается из HTML-страниц разделов.
После правки текста на любой странице (например, `brain.html`) пересоберите индекс:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File tools/build-search.ps1
```

Скрипт читает заголовки `h1.section-title` и `h2.subheading[id]` на 27 страницах-разделах,
собирает текстовые блоки с якорями и записывает `search-index.js`. Поиск работает
полностью в браузере, без сервера.

## Как посмотреть локально

Откройте `index.html` в браузере двойным кликом — для статического сайта
сервер не нужен.

## Публикация на GitHub Pages

1. Создайте репозиторий на github.com (например, `brain-and-ai`), **без** README.

2. В терминале в папке проекта:

```bash
git init
git add .
git commit -m "Первый коммит: сайт Brain и ИИ"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/brain-and-ai.git
git push -u origin main
```

3. На GitHub откройте **Settings → Pages** в репозитории.

4. В разделе **Source** выберите ветку `main`, папку `/ (root)` → **Save**.

5. Через 1–2 минуты сайт будет доступен по адресу:

```
https://ВАШ_ЛОГИН.github.io/brain-and-ai/
```

## Как обновлять сайт

После любой правки файлов:

```bash
git add .
git commit -m "Описание изменения"
git push
```

Через минуту изменения появятся на сайте.