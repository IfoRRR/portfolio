# Портфолио — Зайцев Артем

Сайт-портфолио backend/frontend-разработчика на **Vue 3 + Go** с REST API, автоматической загрузкой проектов с GitHub и аналитикой кликов.

## Избранные проекты

| Проект | Что показывает |
|---|---|
| [WEB-socket](https://github.com/IfoRRR/WEB-socket) | Полный WebSocket-чат: Go, Vue, комнаты и SQLite |
| [URL-SHORTENER](https://github.com/IfoRRR/URL-SHORTENER) | Fullstack Go + Vue, короткие ссылки и аналитика |
| [vk-quiz](https://github.com/IfoRRR/vk-quiz) | WebSocket-квиз с комнатами, таймером и табло |
| [vk-kanban](https://github.com/IfoRRR/vk-kanban) | Командная Kanban-доска с ролями и realtime-обновлениями |
| [meeting-room-mvp](https://github.com/IfoRRR/meeting-room-mvp) | MVP бронирования переговорных комнат |

## Структура

```text
portfolio/
├── backend/          ← Go REST API
│   ├── main.go
│   ├── config.json   ← данные профиля и контакты
│   └── assets/resume.pdf
└── frontend/         ← Vue 3 + Vite
    └── src/
```

## Быстрый старт

### Backend

```bash
cd backend
go run .
```

### Frontend в development

```bash
cd frontend
npm install
npm run dev
```

Сайт: `http://localhost:5173`  
API: `http://localhost:8080`

### Production

```bash
cd frontend
npm install
npm run build
cd ../backend
go run .
```

Go отдаёт REST API и собранный Vue frontend.

### Render

Деплой настроен через [`render.yaml`](render.yaml) и
[`Dockerfile.render`](Dockerfile.render). Vue frontend и Go API собираются в
один бесплатный web-сервис, поэтому сайт и `/api` доступны на одном домене.
Blueprint также создаёт отдельные бесплатные сервисы для чата, квиза, Kanban и
сокращателя ссылок. Переговорные не развёртываются: для них нужна PostgreSQL.

1. Убедитесь, что `render.yaml` и `Dockerfile.render` отправлены в GitHub в
   выбранную для деплоя ветку.
2. Откройте [Render Dashboard](https://dashboard.render.com/) и выберите
   **New + → Blueprint**.
3. Подключите GitHub, выберите репозиторий `IfoRRR/portfolio` и нужную ветку.
   `render.yaml` находится в корне репозитория, поэтому **Root Directory**
   оставьте пустым. Разрешите Render доступ к репозиториям
   `WEB-socket`, `URL-SHORTENER`, `vk-quiz` и `vk-kanban`, если появится запрос.
4. Render прочитает Blueprint и покажет сайт и демо-сервисы. Оставьте для
   веб-сервисов тариф **Free** и выберите **Apply**.
5. Дождитесь, пока сервисы закончат сборку и получат статус **Live** в
   **Events**. Демо-ссылки на портфолио ведут на отдельные сервисы Render.
6. Проверьте API портфолио по адресу
   `https://<имя-сервиса>.onrender.com/api/health`. Успешный ответ:
   `{"ok":true}`.

При последующих push в выбранную ветку Render будет автоматически запускать
новый деплой.

**Ограничения:** бесплатный web-сервис засыпает после 15 минут без запросов;
первый запрос после этого может ждать около минуты. Файловая система
бесплатных сервисов временная: аналитика, данные квиза/доски и SQLite
сокращателя могут сбрасываться при простое, перезапуске или новом деплое.

## Тестовое: кабинет покупателя

Демо доступно по прямой ссылке:

https://portfolio-gpt5.onrender.com/buyer-cabinet/

Это отдельный Vue-экран в том же приложении. Он использует учебную заявку из
`frontend/src/buyerOrder.json` и PDF из `frontend/public/materials/`. Данные
загружаются как статический модуль; сервер и оплата не реализованы.

### Локальный запуск

```bash
cd frontend
npm ci
npm run dev
```

Откройте `http://localhost:5173/buyer-cabinet/`. Для production-сборки:

```bash
npm run build
```

### Статусы и ограничения

Цепочка обработки заявки отделена от оплаты: заявка получена → подбор позиций →
предложение → отгрузка. В селекторе «Демонстрационное состояние» можно пройти
несколько состояний интерфейса. Это только локальная симуляция: она не сохраняет
изменения и не подтверждает оплату. Оплата показана отдельным статусом.

Из 10 строк подобраны 9; позиция без предложения не имеет цены, не включена в
счёт и сумму 131 786 ₽. Сумма рассчитывается из строк в копейках. Все реквизиты
и приложенный счёт учебные, документ не предназначен для оплаты. Проверяйте PDF
только как пример скачивания.

### Публикация

Экран обслуживается существующим Render web-сервисом вместе с портфолио.
Повторяемая публикация из корня репозитория:

1. Отправьте изменения в ветку `main` репозитория GitHub.
2. Render автоматически соберёт и опубликует приложение по настройкам
   [`render.yaml`](render.yaml) и [`Dockerfile.render`](Dockerfile.render).
3. Проверьте `/buyer-cabinet/` на опубликованном домене и скачивание PDF.

Бэкенд для задания не добавлялся. AI использовался как помощник при реализации;
учебные данные и итоговая сумма сверены с исходным JSON.

### Docker production

Для единого входа через nginx нужны соседние каталоги `portfolio`,
`websocket`, `url-shortener`, `vk-quiz`, `vk-kanban` и `meeting-room-mvp`:

```bash
cd portfolio/deploy
docker compose build
docker compose up -d
```

Сайт будет доступен через `http://IP:8081/`, переговорная — через
`http://IP:8081/meeting/`. Наружу публикуется только nginx; порты приложений и
PostgreSQL остаются внутри Docker-сети. Конфигурация деплоя находится в
[`deploy/`](deploy/).

## REST API

| Метод | URL | Описание |
|---|---|---|
| `GET` | `/api/about` | профиль, описание и контакты |
| `GET` | `/api/projects` | список проектов с GitHub |
| `GET` | `/api/skills` | навыки |
| `GET` | `/api/contact` | контакты |
| `GET` | `/api/analytics` | статистика просмотров и кликов |
| `POST` | `/api/analytics/click` | запись клика |
| `GET` | `/api/resume` | скачивание резюме |

## Аналитика

Клики по проектам, контактам и скачивания резюме сохраняются локально в backend. Секреты и `.env` не должны попадать в публичный репозиторий.

## Направление

Основной фокус портфолио: **Go backend, PostgreSQL, Redis, Docker, gRPC, WebSocket и Vue**.
