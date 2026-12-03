# EA Frontend Starter

Внутренний фронтенд. Индексация закрыта. Код в `src/`.

React, TypeScript, Vite, Redux Toolkit, MUI, SCSS, Axios (`src/api/httpClient.ts`). Yarn, Node из `.nvmrc` (`nvm use`). `yarn dev` — порт 3000, `yarn build`, `yarn lint`. `scripts/eslint-typescript.cjs` не удалять: ESLint берёт через него API TypeScript 6.

Раздел: `src/api/services`, `src/containers/<раздел>`, `src/store/slices`, `src/store/effects`, `src/types`. Новый раздел делать по подобию `home`, `second` или `third`. `src/components` и `src/utils` — только общее.

Импорт из `src` без префикса: `import httpClient from 'api/httpClient'`. Логин — отдельный Axios в `src/api/services/appService.ts`, не через `httpClient`. SCSS-переменные: `@use 'styles/vars' as *`. Тексты интерфейса по-русски. Тема MUI — тёмная (`palette.mode: 'dark'`).

Скил из `.cursor/skills` брать, если он подходит задаче. Коммит — скил `.cursor/skills/commit`, только по просьбе. Контекст — скил `.cursor/skills/context`, только по просьбе сохранить контекст или по `/context`.

Команды `.cursor/commands` запускать только по `/`: `update-packages`, `force-update-packages`, `fix-styles`, `update-browser-list`, `clear-context`, `rebase-and-push`, `commit-and-push`.
