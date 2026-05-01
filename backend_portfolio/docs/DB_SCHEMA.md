# Схема базы данных (backend_portfolio)

Стек: **MySQL** + **Sequelize**. Таблицы создаются и изменяются через **версионированные миграции** в каталоге `migrations/` (не через автоматический `sync` в продакшене).

## Запуск миграций

Из каталога `backend_portfolio` при настроенном `.env` (переменные `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`):

```bash
npm run db:migrate
```

Откат последней миграции:

```bash
npm run db:migrate:undo
```

## Таблицы

### `Users`

Учётные записи для JWT-авторизации (админ панели).

| Колонка     | Тип            | Ограничения        | Описание                          |
|------------|----------------|-------------------|-----------------------------------|
| `id`       | INT            | PK, AUTO_INCREMENT | Идентификатор                    |
| `username` | VARCHAR(255)   | NOT NULL, UNIQUE  | Логин                             |
| `password` | VARCHAR(255)   | NOT NULL          | Хэш пароля (bcrypt в приложении) |
| `createdAt`| DATETIME       | NOT NULL          | Sequelize                         |
| `updatedAt`| DATETIME       | NOT NULL          | Sequelize                         |

Связей с `Projects` в модели нет: проекты портфолио не привязаны к пользователю на уровне БД.

### `Projects`

Карточки работ портфолио. Локализуемые поля хранятся как **JSON**-объекты с ключами `ru`, `uz`, `en`.

| Колонка      | Тип   | Ограничения | Описание |
|-------------|-------|-------------|----------|
| `id`        | INT   | PK, AI      | Идентификатор |
| `name`      | JSON  | NOT NULL    | Название по языкам |
| `description` | JSON | NULL     | Описание по языкам |
| `type`      | JSON  | NULL        | Тип/категория по языкам |
| `img`       | JSON  | NOT NULL    | `{ "title_img": string, "images": string[] }` — имена файлов в `uploads/` |
| `createdAt` | DATETIME | NOT NULL | Sequelize |
| `updatedAt` | DATETIME | NOT NULL | Sequelize |

**Пример значения `name`:** `{ "ru": "...", "uz": "...", "en": "..." }`.

## Диаграмма (ERD)

```mermaid
erDiagram
  Users {
    int id PK
    string username UK
    string password
    datetime createdAt
    datetime updatedAt
  }
  Projects {
    int id PK
    json name
    json description
    json type
    json img
    datetime createdAt
    datetime updatedAt
  }
```

Две независимые сущности; внешних ключей между ними нет.
