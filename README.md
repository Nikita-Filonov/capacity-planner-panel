# Capacity Planner panel

[![CI](https://github.com/Nikita-Filonov/capacity-planner-panel/actions/workflows/workflow-test.yml/badge.svg)](https://github.com/Nikita-Filonov/capacity-planner-panel/actions/workflows/workflow-test.yml)
[![codecov](https://codecov.io/gh/Nikita-Filonov/capacity-planner-panel/branch/main/graph/badge.svg)](https://codecov.io/gh/Nikita-Filonov/capacity-planner-panel)
[![Docker pulls](https://img.shields.io/docker/pulls/nikitafilonov/capacity-planner-panel)](https://hub.docker.com/r/nikitafilonov/capacity-planner-panel)

If you have any questions, you can ask [@Nikita Filonov](https://t.me/sound_right)

## Table of content

- [🚀 Quick Start](#-quick-start)
- [Project setup](#project-setup)
- [Home](#home)
- [Projects](#projects)
    - [Projects list](#projects-list)
    - [Project details](#project-details)
    - [Project settings](#project-settings)
- [Sprints](#sprints)
    - [Sprints list](#sprints-list)
    - [Sprint details and capacity](#sprint-details-and-capacity)
    - [Sprint tasks](#sprint-tasks)
- [Users](#users)
    - [Users list](#users-list)
    - [User vacations](#user-vacations)
- [Roles](#roles)
    - [Roles list](#roles-list)
    - [Tracker rules](#tracker-rules)

## 🚀 Quick Start

Run **Capacity Planner** locally in just a couple of commands.

### 1. Create [.env.capacity-planner](./examples/.env.capacity-planner) in the project root

```dotenv
# API
APP_URL=http://localhost:13100
POSTGRES.PORT=5432
POSTGRES.HOST=postgres
POSTGRES.DATABASE=capacity_planner_db
POSTGRES.USERNAME=capacity_planner_user
POSTGRES.PASSWORD=capacity_planner_password

# Jira integration
# JIRA.EMAIL=you@example.com
# JIRA.API_URL=https://example.atlassian.net/
# JIRA.API_TOKEN=your-token
# JIRA.API_VERSION=3

# Panel
SERVER_URL=http://localhost:13000
API_VERSION=/api/v1
DURATION_FORMAT=m[m]s[s]
API_DATE_FORMAT=YYYY-MM-DD
API_TIME_FORMAT=HH:mm:ss
PICKER_DATE_FORMAT=dd.MM.yyyy
PICKER_TIME_FORMAT=HH:mm
```

### 2. Create [docker-compose.yaml](./examples/docker-compose.yaml)

```yaml
version: "3.9"

services:
  api:
    image: nikitafilonov/capacity-planner-api:latest
    ports: [ "13000:13000" ]
    env_file: [ .env.capacity-planner ]
    depends_on:
      migrator:
        condition: service_completed_successfully
    container_name: api

  panel:
    image: nikitafilonov/capacity-planner-panel:latest
    ports: [ "13100:13100" ]
    env_file: [ .env.capacity-planner ]
    container_name: panel

  migrator:
    image: nikitafilonov/capacity-planner-api:latest
    command: alembic upgrade head
    env_file: [ .env.capacity-planner ]
    depends_on:
      postgres:
        condition: service_healthy
    container_name: migrator

  postgres:
    image: postgres:16-alpine
    volumes: [ postgres_data:/var/lib/postgresql/data ]
    environment:
      POSTGRES_DB: capacity_planner_db
      POSTGRES_USER: capacity_planner_user
      POSTGRES_PASSWORD: capacity_planner_password
    healthcheck:
      test: [ "CMD-SHELL", "pg_isready -U $${POSTGRES_USER} -d $${POSTGRES_DB}" ]
      retries: 5
      timeout: 3s
      interval: 5s
    container_name: postgres

volumes:
  postgres_data:
```

### 3. Run the project

```shell
docker compose up -d
```

### 4. Open in your browser

- [API documentation](http://localhost:13000/docs)
- [Capacity Planner panel](http://localhost:13100)

## Project setup

Use Node.js 24.15.0 and npm. Copy `.env.example` to `.env` to configure Vite.
The production server reads `SERVER_URL`, `API_VERSION` and the format
variables at runtime through `/config`.

```shell
cp .env.example .env
npm ci
npm run dev
```

Run `npm run format:check`, `npm run lint`, `npm run typecheck` and
`npm run test:coverage` for local checks. For browser tests, install Chromium
with `npx playwright install chromium`, then run `npm run test:e2e` for the
full suite or `npm run test:e2e:smoke` for the CI smoke test.

## Home

The screenshots use sample projects, people and tasks.

![Home](examples/home.png "Home")

## Projects

### Projects list

![Projects list](examples/projects/list.png "Projects list")

### Project details

![Project details](examples/projects/details.png "Project details")

### Project settings

![Project settings](examples/projects/settings.png "Project settings")

## Sprints

### Sprints list

![Sprints list](examples/sprints/list.png "Sprints list")

### Sprint details and capacity

![Sprint details and capacity](examples/sprints/details.png "Sprint details and capacity")

### Sprint tasks

![Sprint tasks](examples/sprints/tasks.png "Sprint tasks")

## Users

### Users list

![Users list](examples/users/list.png "Users list")

### User vacations

![User vacations](examples/users/vacations.png "User vacations")

## Roles

### Roles list

![Roles list](examples/roles/list.png "Roles list")

### Tracker rules

![Tracker rules](examples/roles/tracker_rules.png "Tracker rules")
![Tracker rule details](examples/roles/tracker_rule_details.png "Tracker rule details")
