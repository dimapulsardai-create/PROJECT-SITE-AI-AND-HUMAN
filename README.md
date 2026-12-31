# НейроСвязь — Brain человека и Искусственный интеллект

Статический сайт на HTML, CSS и JavaScript. Тёмная тема, адаптивная вёрстка,
интерактивная демонстрация нейросети на canvas.

## Структура

```
├── index.html      # разметка сайта
├── css/style.css   # стили (тёмная тема, адаптив)
├── js/main.js      # анимации, меню, интерактив
├── img/            # иллюстрации (Wikimedia Commons)
└── README.md
```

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