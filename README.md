# Classroom Management (Backend)

REST API for managing classrooms and students. Built with NestJS 11, TypeORM and MySQL.

## Requirements

- **Node.js 22** (pinned in [.nvmrc](.nvmrc))
- npm (bundled with Node)
- MySQL 8 (or use the bundled Docker Compose setup)

### Set up Node with nvm

```bash
nvm install   # installs the version from .nvmrc
nvm use
node -v       # should print v22.x
```

## Installation

```bash
git clone <repo-url>
cd class_room_management_be
npm ci --legacy-peer-deps   # the Dockerfile uses the same flag
```

## Environment

```bash
cp .env.example .env
```

| Variable | Description | Example |
| --- | --- | --- |
| `API_VERSION` | URI version prefix (routes are served under `/v{API_VERSION}`) | `1` |
| `PORT` | HTTP port | `3000` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USERNAME` | MySQL user | `user` |
| `DB_PASSWORD` | MySQL password | `password` |
| `DB_NAME` | Database name | `classroom` |

> TypeORM runs with `synchronize: false`, so the database schema must already exist. The repo has no migrations; create the tables before starting the API.

## Running

```bash
npm run start:dev    # watch mode
npm run start        # single run
npm run build && npm run start:prod   # production (node dist/main)
```

The API listens on http://localhost:3000. CORS is enabled and request bodies are validated (`whitelist` + `transform`).

## Docker Compose (API + MySQL)

```bash
docker compose up --build
```

- API: http://localhost:3000 (`PORT` overrides the host port)
- MySQL: host port `3307` (`DB_EXPOSE_PORT` overrides it); data is kept in the `mysql_data` volume
- `DB_USERNAME`, `DB_PASSWORD` and `DB_NAME` are read from `.env`; `DB_ROOT_PASSWORD` defaults to `rootpassword`

## API Endpoints

Base path: `/v1` (from `API_VERSION`). Master-data routes are listed without a version in code, so they use the default version.

| Method | Path | Description |
| --- | --- | --- |
| POST | `/classroom` | Create a classroom |
| GET | `/classroom` | List classrooms (paginated, searchable) |
| GET | `/classroom/:id` | Get a classroom |
| PATCH | `/classroom/:id` | Update a classroom |
| DELETE | `/classroom/:id` | Delete a classroom |
| GET | `/classroom/:classroomId/student` | Students in a classroom |
| GET | `/classroom/:classroomId/available-students` | Students that can still be added |
| POST | `/classroom/:classroomId/add-student` | Add students to a classroom |
| POST | `/classroom/:classroomId/remove-student` | Remove students from a classroom |
| POST | `/student` | Create a student |
| GET | `/student` | List students (paginated) |
| GET | `/student/:id` | Get a student |
| PATCH | `/student/:id` | Update a student |
| DELETE | `/student/:id` | Delete a student |
| GET | `/master-data/teachers` | Teacher options |
| GET | `/master-data/students` | Student options |
| GET | `/master-data/grade-levels` | Grade levels |
| GET | `/master-data/genders` | Genders |
| GET | `/master-data/prefixes` | Name prefixes |

## Testing and Linting

```bash
npm test           # unit tests
npm run test:e2e   # e2e tests
npm run test:cov   # coverage
npm run lint
```

## Project Structure

```
src/
├── classroom/    # classroom module (controller, service, DTOs, entities, mapper)
├── student/      # student module
├── master-data/  # lookup data endpoints
├── entity/       # shared entities (grade level, gender, prefix)
├── common/       # shared DTOs
├── config/       # database config
└── utils/        # helpers (academic year, SQL)
```
