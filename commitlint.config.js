export default { extends: ['@commitlint/config-conventional'] }

/*
    Правила оформления коммитов 
	Conventional Commits: https://www.conventionalcommits.org
    <type>[optional scope]: <description>
	[optional body]
	[optional footer(s)]

    Типы (type):
	- build: Изменения, влияющие на систему сборки (Vite, TypeScript config) или внешние зависимости.
	- chore: «Хозяйственные» задачи: настройка Husky, ESLint, Prettier, обновление .gitignore.
	- ci: Настройка Continuous Integration (GitHub Actions, GitLab CI).
	- docs: Только правки в документации (README.md, JSDoc).
	- feat: Добавление новой функциональности (новый компонент, страница, API-запрос).
	- fix: Исправление бага в коде.
	- perf: Изменения для улучшения производительности.
	- refactor: рефатокр кода, не исправляет баг и не добавляет фичу.
	- revert: Отмена предыдущего коммита.
	- style: Правки, не влияющие на логику кода (пробелы, форматирование, пропущенные точки с запятой, то что делает Prettier).
	- test: Добавление или изменение тестов (Vitest, Jest).
  */

//	Примеры:

//	chore: add commitlint rules description

//	feat(lang): add Polish language

/*
	fix: prevent racing of requests

	Introduce a request id and a reference to latest request. Dismiss
	incoming responses other than from latest request.
*/
