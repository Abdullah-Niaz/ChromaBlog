# ChromaBlog - Full-Stack Modern Blog

A stunning, professional, and fully dynamic modern blog built with a **Django REST Framework** backend and a **React + Tailwind CSS** frontend.

## Features
- **Modern UI/UX**: Glassmorphic components, fluid animations, and responsive layouts powered by Tailwind CSS.
- **Authentication**: Secure JWT-based login and signup systems.
- **Dynamic Content**: Create, browse, and filter blog posts by categories dynamically.
- **Immersive Reading**: Dedicated, ultra-readable post views with huge edge-to-edge cover images.

## Setup Instructions

### 1. Backend Setup (Django)
Navigate to the root directory and organize your Python environment:
```bash
# Create and activate virtual environment
python -m venv env

# On Windows:
.\env\Scripts\activate

# Install backend dependencies
pip install django djangorestframework django-cors-headers djangorestframework-simplejwt

# Apply database migrations
python manage.py migrate

# (Optional) Seed the database with beautifully formatted mock posts and accounts
python mock_data.py

# Start the Django development server (runs on port 8000)
python manage.py runserver
```

### 2. Frontend Setup (React)
Open a new terminal and navigate to the `frontend` directory:
```bash
cd frontend

# Install frontend dependencies
npm install

# Start the Vite development server
npm run dev
```

### 3. Usage
Once both servers are running concurrently in the background:
- Open your browser to `http://localhost:5173`.
- View dynamic posts or browse categories.
- Create a new account or log in (if you ran `mock_data.py`, you can use `admin` / `admin` for the superuser).
- To create a new post, securely authenticate and click the **Write** button in the top navigation bar.
