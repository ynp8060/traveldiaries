# Travel Diaries — Django API + React frontend

Your original single Django project (`hello`) has been split into two apps
that run side by side:

```
backend/    Django project — now an API only (DRF), plus /admin/
frontend/   React app (Vite) — renders everything the templates used to
```

Nothing about the site's content or look changed: same nav, same hero
image, same six destination cards (same text/typos included), same
contact form, same empty About/Services pages. The `templates/` folder is
left in `backend/` for reference but is no longer used — React renders
the UI now.

## 1. Run the backend (Django)

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Django runs on **http://127.0.0.1:8000**. Admin is unchanged at
`/admin/`. The API lives under `/api/`:

| Endpoint            | Method | Purpose                              |
|----------------------|--------|---------------------------------------|
| `/api/home/`         | GET    | hero image + destination cards        |
| `/api/about/`        | GET    | (empty, same as the old about page)   |
| `/api/services/`     | GET    | (empty, same as the old services page)|
| `/api/contact/`      | GET    | contact page banner image             |
| `/api/contact/`      | POST   | submit the contact form               |

## 2. Run the frontend (React)

```bash
cd frontend
npm install
npm run dev
```

React runs on **http://localhost:5173** and talks to Django via the
`VITE_API_BASE_URL` value in `frontend/.env` (defaults to
`http://127.0.0.1:8000/api`).

Run both `backend` and `frontend` at the same time (two terminals) to use
the app — visit **http://localhost:5173**.

## What changed under the hood

- **`djangorestframework`** and **`django-cors-headers`** were added to
  `INSTALLED_APPS` in `backend/hello/settings.py`, with
  `CORS_ALLOWED_ORIGINS` opened up for `localhost:5173`.
- `backend/hello/urls.py` now mounts `home.urls` at `/api/` instead of `/`.
- `backend/home/views.py` was rewritten from template-rendering views to
  DRF `@api_view` functions returning JSON.
- `backend/hello/serializers.py` (previously empty) now has a
  `ContactSerializer` for the existing `contact` model — the model itself
  (`backend/home/models.py`) is untouched.
- The destination cards, which were hard-coded HTML in `index.html`, are
  now a small Python list served from `/api/home/` — same six
  destinations, same wording.
- The carousel intentionally keeps the original bug/quirk: only one
  slide renders and there are no prev/next arrows, because those were
  commented out in the source `index.html`. The three indicator dots
  are still there, unclickable-to-anywhere-useful, just like before.
- The nav's "Services" dropdown items still point to `#` (decorative),
  exactly as in `base.html` — the `/services` page exists but was never
  actually linked to from the nav in the original either.

## Notes / things you may want to fix later (not changed, since you asked to keep the project as-is)

- `home/models.py` has a model class named `contact` (lowercase) — this
  works but isn't Django's naming convention (`Contact` is conventional).
- `contact.date` is set server-side on save; it's not exposed for editing
  in the form, matching original behavior.
