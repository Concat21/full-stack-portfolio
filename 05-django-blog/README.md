# The Daily Note — Django Blog

A full-stack blog application built using Python and Django as part of my Full Stack Developer learning journey.

## Project Overview

The Daily Journal allows authors to create, publish, view, edit and delete blog articles through a Django-powered application.

## Features

- Blog homepage displaying published articles
- Individual article detail pages
- Django Admin dashboard for managing posts
- Create, Read, Update and Delete (CRUD) operations
- User authentication for author actions
- Article titles, excerpts and content
- Article publication status (Draft or Published)
- Pagination for blog articles
- Responsive styling

## Technologies Used

- Python
- Django
- HTML5
- CSS3
- SQLite
- Git and GitHub

## Project Structure

```text
05-django-blog/
├── blog/
├── config/
├── static/
├── templates/
├── manage.py
└── requirements.txt
```

## How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/Concat21/full-stack-portfolio.git
```

2. Open the Django project:

```bash
cd full-stack-portfolio/05-django-blog
```

3. Create and activate a virtual environment:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

4. Install dependencies:

```bash
pip install -r requirements.txt
```

5. Apply database migrations:

```bash
python manage.py migrate
```

6. Create an administrator account:

```bash
python manage.py createsuperuser
```

7. Start the development server:

```bash
python manage.py runserver
```

8. Open the application:

http://127.0.0.1:8000/

## Learning Outcomes

Through this project, I practised:

- Django project structure and MVT architecture
- Models, views, templates and URL routing
- Database migrations
- Django Admin
- User authentication
- CRUD functionality
- Git and GitHub version control

## Author

Full Stack Developer Learner

GitHub: https://github.com/Concat21