# Alfaleads Network

## Общая структура репозитория

```text
alfaleads-network/
├── client/      # Next.js фронтенд
│   ├── public/  # статические файлы (иконки, шрифты, media и т.д.)
│   ├── src/
│   │   ├── app/             # маршруты (app-router)
│   │   ├── components/      # общие и layout-компоненты
│   │   ├── features/        # feature-модули (формы, аналитика и др.)
│   │   ├── hooks/           # кастомные React-хуки
│   │   ├── constants/       # константы / данные для UI
│   │   ├── lib/             # функции работы с API Strapi
│   │   ├── store/           # MobX-сторы
│   │   ├── styles/          # SCSS-стили (BEM + modules)
│   │   └── types/           # типы TypeScript
│   └── ...
├── server/      # Strapi бэкенд
│   └── ...
└── README.md
```

## Быстрый старт

Минимальные требования: Node.js >= 18, npm >= 9.

1. Склонируйте репозиторий и установите зависимости:

```bash
git clone git@github.com:alfaleads/alfaleads-network.git
cd alfaleds-network
npm install # устанавливаются root-зависимости для husky и lint-staged
```

2. Запуск фронтенда (Next.js):

```bash
cd client
npm install
# при необходимости скопируйте файл окружения
cp .env.example .env.local
npm run dev
```

По умолчанию приложение будет доступно на http://localhost:3000.

3. Запуск бэкенда (Strapi):

```bash
cd server
npm install
npm run dev
```

Strapi поднимется на http://localhost:1337 (админ-панель http://localhost:1337/admin).

## Основные скрипты клиента

Все команды выполняются из директории `client`.

| Скрипт          | Описание                                                  |
| --------------- | --------------------------------------------------------- |
| `npm run dev`   | Запуск dev-сервера c hot-reload                           |
| `npm run build` | Production-сборка                                         |
| `npm start`     | Запуск production-сборки (предварительно `npm run build`) |
| `npm run lint`  | ESLint + Stylelint                                        |

## Переменные окружения клиента

| Переменная            | Описание                            |
| --------------------- | ----------------------------------- |
| `NEXT_PUBLIC_API_URL` | Базовый URL Strapi API              |
| `NEXT_PUBLIC_GTM_ID`  | ID Google Tag Manager (опционально) |

Все переменные перечислены в `client/.env.example`.

## Архитектура фронтенда

Код организован по feature-first принципу. Структура `client/src`:

- `app` – маршрутизация и серверные компоненты / layout.
- `components` – переиспользуемые UI-и layout-компоненты.
- `features` – крупные блоки с собственной логикой (формы регистрации, аналитика и т.д.).
- `hooks` – кастомные хуки.
- `lib` – работа с внешними API (fetch\*).
- `store` – глобальное состояние на MobX.
- `styles` – SCSS-модули и глобальные переменные.
- `constants` – статические данные / enum-ы.
- `types` – декларации TS для сущностей, приходящих из Strapi.
