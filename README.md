# Чё надо? — мессенджер

Учебный проект мессенджера: вёрстка основных экранов, списка чатов и переписки с моковыми данными

## Демо

Приложение развёрнуто на Netlify: https://reliable-salamander-7864bd.netlify.app

## Стек

- TypeScript
- Vite
- Handlebars
- Sass (SCSS)
- БЭМ
- ESLint + typescript-eslint
- Stylelint

## Архитектура

- **View** — базовый класс `Block` (`src/core/Block.ts`) с жизненным циклом, реактивным `setProps`, вложенными компонентами и `refs`. Страницы и переиспользуемые компоненты наследуются от `Block`.
- **Model** — `MessengerModel` (`src/models/messenger.ts`) для данных пользователя, чатов и сообщений, а также модуль валидации (`src/models/validation.ts`).
- **Controller** — `AppController` (`src/controllers/AppController.ts`) с клиентским роутингом и контроллеры страниц: авторизация, регистрация, мессенджер, настройки.
- Валидация форм выполняется на `blur` и `submit`, при успешной отправке данные формы выводятся в `console.log`, перезагрузка страницы предотвращается.

## Требования

- Node.js >= 22 (версия зафиксирована в `.nvmrc`)
- npm

## Запуск

```bash
git clone https://github.com/nokrolikno/middle.messenger.praktikum.yandex.git
cd middle.messenger.praktikum.yandex
npm install
```

Если используете nvm:

```bash
nvm use
```

Запуск в режиме разработки:

```bash
npm run dev
```

Приложение будет доступно по адресу [http://127.0.0.1:3000](http://127.0.0.1:3000).

Production-сборка и запуск:

```bash
npm run start
```

Команда `npm run start` собирает проект и запускает production-сервер на Node.js (`server/index.js`) на порте `3000`. Сервер раздаёт файлы из `dist`, поддерживает SPA-маршруты, кеширование статических ассетов и корректные MIME-типы.

### Скрипты

| Команда | Что делает |
| --- | --- |
| `npm run start` | Собирает проект и запускает production-сервер на порте 3000 |
| `npm run dev` | Запускает dev-сервер Vite на порте 3000 |
| `npm run build` | Собирает production-версию в `dist` |
| `npm run serve` | Запускает production-сервер из уже собранного `dist` |
| `npm run lint` | Запускает проверку типов `tsc --noEmit`, ESLint и Stylelint |
| `npm run lint:ts` | Проверка типов TypeScript |
| `npm run lint:eslint` | Проверка TypeScript/JS через ESLint |
| `npm run lint:stylelint` | Проверка SCSS через Stylelint |

## Маршруты

| Путь | Экран |
| --- | --- |
| `/` | Лендинг |
| `/login` | Авторизация |
| `/registration` | Регистрация |
| `/messenger` | Список чатов и переписка |
| `/settings` | Настройки профиля |
| `/not_found` | Страница 404 |
| `/internal_error` | Страница 500 |

Редактирование профиля также доступно прямо из мессенджера: по клику на профиль в левом верхнем углу окно чата заменяется формой редактирования.

## Merge Request

[MR первого спринта](https://github.com/nokrolikno/middle.messenger.praktikum.yandex/pull/2)

## Прототипы экранов

Актуальные скриншоты интерфейса в desktop-разрешении (1440px).

### Лендинг

![Лендинг](docs/screenshots/landing.jpg)

### Авторизация

![Страница авторизации](docs/screenshots/login.jpg)

### Регистрация

![Страница регистрации](docs/screenshots/registration.jpg)

### Мессенджер

![Список чатов и переписка](docs/screenshots/messenger.jpg)

### Редактирование профиля из мессенджера

![Редактирование профиля из мессенджера](docs/screenshots/messenger-profile.jpg)

### Настройки профиля

![Страница настроек профиля](docs/screenshots/settings.jpg)

### Страница 404

![Страница 404](docs/screenshots/not-found.jpg)

### Страница 500

![Страница 500](docs/screenshots/internal-error.jpg)

## Структура проекта

```text
server/
  index.js      — production-сервер, раздающий собранный dist
src/
  core/         — базовый класс Block и регистрация компонентов
  components/   — переиспользуемые компоненты (Button, Input, Textarea, Form, Message и др.)
  blocks/       — компоненты и SCSS-стили блоков (чат, сайдбар, композер, профиль и т.д.)
  controllers/  — контроллеры страниц и клиентский роутинг
  models/       — модели данных и бизнес-логика (мессенджер, валидация)
  pages/        — страницы-наследники Block и их стили
  mocks/        — моковые данные
  types/        — общие типы (формы)
  main.ts       — точка входа приложения
```

## Примечания

- Все данные пользователей, чатов и сообщений моковые.
- Формы валидируются на клиенте и выводят собранные данные в `console.log`; запросы на сервер пока не отправляются.
- Отправленное сообщение добавляется в ленту переписки на клиенте.
- Проект свёрстан с использованием семантических HTML-тегов и адаптивных стилей.

