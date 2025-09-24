# Splindra Backend

Quick start on Windows (PowerShell):

1) Create venv

```
py -m venv .venv
.\.venv\Scripts\python -m ensurepip --default-pip
```

2) Install requirements

```
.\.venv\Scripts\python -m pip install -r backend/requirements.txt
```

3) Configure env (copy `.env.example` to `.env` in `backend/`)

- For MySQL, set `MYSQL_*` vars; otherwise SQLite is used automatically.

4) Migrate and run

```
.\.venv\Scripts\python backend/manage.py migrate
.\.venv\Scripts\python backend/manage.py createsuperuser
.\.venv\Scripts\python backend/manage.py runserver 0.0.0.0:8000
```

API paths:
- `GET /api/goals/` list goals
- `POST /api/goals/` create goal (auth)
- `POST /api/goals/{id}/contribute/` body: `{ amount, note }`
- `GET /api/goals/{id}/suggestions/` AI-styled tips

Timezone: Asia/Kolkata, amounts displayed in INR on frontend.

