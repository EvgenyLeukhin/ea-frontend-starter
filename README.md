# EA Frontend Starter

![Frontend Starter](./docs/banner.png)

Готовая сборка для frontend-проектов на **Vite**, **React**, **Redux**, **TypeScript** и **SCSS**. Берите шаблон, подключайте API и сразу собирайте продукт — архитектура разделов, тема, роутинг, UI-компоненты и инструменты качества уже настроены.

## ✨ Возможности и что уже настроено

- ⚡️ **Быстрый старт на Vite 8** — dev-сервер и production-сборка, проверка типов в режиме разработки (`vite-plugin-checker`) и при `yarn build`
- ⚛️ **React 19 и TypeScript** — строгий режим `strict`, современный JSX, импорты из `src/` без относительных префиксов
- 🗃️ **Redux Toolkit и redux-persist** — предсказуемое состояние; в `localStorage` сохраняется только слайс `app` (сессия и тема). Данные страниц при перезагрузке запрашиваются заново
- 🧭 **React Router 7** — маршруты, боковое меню и шаблонные страницы: логин, главная, `second`, `third` и 404
- 🎨 **Светлая и тёмная темы MUI 9** — переключатель в шапке, по умолчанию берётся системная тема
- 💅 **SCSS-модули** — общие переменные, миксины и шрифты; подключение через `@use 'styles/vars' as *`
- 🔌 **Axios-клиент** — базовый URL API, подстановка токена и обработка ответов 401/403
- 🧱 **Готовые UI-компоненты** — `MainLayout`, `NavigationMenu`, `PageHeader`, `Loader`, `AlertSnackbar`, `ConfirmationModal`, `TabsMui`
- 🧩 **Понятная архитектура раздела** — `api/services` → `store/slices` → `store/effects` → `containers`. Новый раздел копируется с `home`, `second` или `third`
- 🖼️ **SVG как React-компоненты** — через `vite-plugin-svgr`
- ✅ **ESLint, Prettier и EditorConfig** — линтинг и форматирование из коробки

## 🛠 Стек технологий

### Основные зависимости

| Пакет | Версия | Назначение |
| --- | --- | --- |
| `react` / `react-dom` | ^19.3.1 | Интерфейс |
| `react-router-dom` | ^7.18.5 | Маршрутизация |
| `@reduxjs/toolkit` | ^2.14.0 | Состояние приложения |
| `react-redux` | ^9.3.1 | Связка React и Redux |
| `redux-persist` | ^6.0.0 | Сохранение слайса `app` |
| `@mui/material` | ^9.5.0 | UI-kit и тема |
| `@mui/icons-material` | ^9.5.0 | Иконки |
| `@mui/lab` | 9.0.0-beta.10 | Расширенные компоненты MUI (`TabsMui`) |
| `@mui/x-date-pickers` | ^9.17.0 | Поля и валидация дат |
| `@emotion/react` / `@emotion/styled` | ^11.14.0 / ^11.14.1 | Стилизация MUI |
| `axios` | ^1.21.0 | HTTP-клиент |
| `dayjs` | ^1.11.23 | Работа с датами |
| `classnames` | ^2.5.1 | Сбор CSS-классов |
| `recharts` | 2.15.4 | Графики |
| `react-virtualized` | 9.22.6 | Виртуализированные списки |

### Инструменты разработки

| Пакет | Версия | Назначение |
| --- | --- | --- |
| `vite` | ^8.3.6 | Сборка и dev-сервер |
| `sass` | ^1.108.1 | Компиляция SCSS |
| `typescript` | ^7.0.2 | Типизация |
| `@vitejs/plugin-react` | ^6.3.0 | Плагин React для Vite |
| `vite-plugin-checker` | ^1.0.0 | Оверлей ошибок TypeScript в dev |
| `vite-plugin-svgr` | ^5.2.0 | Импорт SVG как компонентов |
| `eslint` | 8.57.1 | Линтинг |
| `@typescript-eslint/parser` | ^8.72.2 | Парсер ESLint для TypeScript |
| `prettier` | ^3.9.10 | Форматирование |

### Требования к окружению

- **Node.js** `>= 22.22.0` (в `.nvmrc` указано `v22`)
- **Yarn** `>= 1.0.0`
- **npm** `>= 10.0.0`

## 🚀 Быстрый старт

```bash
# Переключитесь на Node из .nvmrc (v22)
nvm use

# Создайте локальный .env и укажите адрес API
cp .env.example .env

# Установите зависимости и запустите dev-сервер
yarn install
yarn dev
```

Приложение откроется на [http://localhost:3000](http://localhost:3000). Порт фиксирован в `vite.config.mts`.

Проверка типов и production-сборка:

```bash
yarn build
yarn preview
```

## 📜 Скрипты

| Скрипт | Команда | Описание |
| --- | --- | --- |
| `yarn dev` | `vite` | Dev-сервер на порту 3000 |
| `yarn start` | `vite` | То же, что `yarn dev` |
| `yarn build` | `tsc --noEmit && vite build` | Проверка типов и production-сборка в `dist/` |
| `yarn preview` | `vite preview` | Локальный просмотр собранного приложения |
| `yarn typecheck` | `tsc --noEmit` | Проверка типов без сборки |
| `yarn lint` | `eslint` по `.js,.jsx,.ts,.tsx,.mjs,.cjs,.mts` | Проверка кода линтером |
| `yarn lint:fix` | `eslint … --fix` | Линтинг с автоисправлением |
| `yarn prettier:check` | `prettier . --check` | Проверка форматирования |
| `yarn prettier:fix` | `prettier . --write` | Форматирование всего проекта |
| `yarn format` | `prettier --write src/**/*.{ts,js,jsx,tsx,scss}` | Форматирование файлов в `src/` |

## 📁 Структура проекта

```text
src/
├── api/                 # HTTP-клиент и сервисы API
│   ├── httpClient.ts
│   └── services/
├── assets/              # Шрифты, иконки и изображения
├── components/          # Общие UI-компоненты и иконки
│   ├── icons/
│   └── ui/
├── config.ts            # Конфигурация из переменных окружения
├── containers/          # Страницы приложения
│   ├── home/
│   ├── login/
│   ├── not-found/
│   ├── second/
│   ├── third/
│   └── routes.tsx
├── contexts/            # Провайдеры Redux, MUI-темы и Router
│   ├── mui-theme/
│   ├── redux/
│   └── router/
├── index.tsx            # Точка входа
├── store/               # Слайсы и эффекты Redux
│   ├── effects/
│   └── slices/
├── styles/              # Глобальные стили, переменные и миксины
├── types/               # Общие TypeScript-типы
└── utils/               # Вспомогательные функции и хуки
```

Новый раздел удобно собирать по одной цепочке:

`api/services` → `store/slices` → `store/effects` → `containers`

| Маршрут | Контейнер | Slice | Effect | Types | Service |
| --- | --- | --- | --- | --- | --- |
| `/` | `containers/home/Home.tsx` | `homeSlice` | `homeEffect` | `types/home.ts` | `homeService` |
| `/second` | `containers/second/Second.tsx` | `secondSlice` | `secondEffect` | `types/second.ts` | `secondService` |
| `/third` | `containers/third/third.tsx` | `thirdSlice` | `thirdEffect` | `types/third.ts` | `thirdService` |

Поток данных: **действие в компоненте** → **effect** → **API-сервис** → **slice** → обновление интерфейса.

## ⚙️ Переменные окружения

Скопируйте `.env.example` в `.env` и задайте значения. В клиент попадают переменные с префиксами `VITE_`, `REACT_APP_`, `BACKEND_` и `API_TOKEN_`.

| Переменная | Описание |
| --- | --- |
| `BACKEND_HOST` | Базовый адрес API **без слеша в конце**. Клиент ходит на `${BACKEND_HOST}/api/v1` |
