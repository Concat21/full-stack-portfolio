# The Daily Note — Django Blog
A learning-focused Django CRUD blog with user authentication and author ownership checks.

## Included
- Post model with title, unique slug, excerpt, content, author, status and timestamps
- Create, read, update and delete workflows
- Only logged-in users can create posts; authors can edit/delete only their own posts
- Published posts appear publicly; drafts appear only in the author's dashboard
- Django built-in login/logout views and admin integration
- Pagination for public posts

## Run locally
Python 3.10+ recommended.

```bash
python -m venv .venv
# macOS/Linux:
source .venv/bin/activate
# Windows:
# .venv\\Scripts\\activate

pip install -r requirements.txt
python manage.py makemigrations blog
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
Open http://127.0.0.1:8000. Log in at `/accounts/login/`; admin is at `/admin/`.

## Important security notes
This is a local learning starter, not production-hardened. Before deployment:
- Set `DEBUG = False`, use a strong environment-based `SECRET_KEY`, and configure `ALLOWED_HOSTS`.
- Configure HTTPS, secure cookies, database backups and production static-file serving.
- Use PostgreSQL or another managed production database rather than committing SQLite data.
- Add registration, email verification, rich-text sanitisation and tests if needed.
- Never commit real credentials or a database containing personal data.
