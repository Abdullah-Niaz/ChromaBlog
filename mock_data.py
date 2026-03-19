import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from api.models import Category, Post
from django.contrib.auth.models import User

Category.objects.all().delete()
Post.objects.all().delete()
# Don't delete all users, it might fail or delete system accounts if this were prod, but fine for dev db drop.
# Since we drop db.sqlite3, it will be empty anyway.

author1 = User.objects.create_superuser('admin', 'admin@example.com', 'admin')
author2 = User.objects.create_user('author2', 'author2@example.com', 'password123')

tech = Category.objects.create(name='Technology')
design = Category.objects.create(name='Design')
lifestyle = Category.objects.create(name='Lifestyle')

Post.objects.create(
    title='The Future of Frontend Frameworks',
    excerpt='Will React stay the king, or are new challengers taking over?',
    content='<p>Frontend development is evolving fast. With the rise of AI tools, developers are finding new ways to build fast, beautiful websites. React remains a powerhouse, especially deeply integrated with Next.js and Tailwind.</p>',
    cover_image_url='https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    author=author1,
    category=tech,
    read_time=4
)

Post.objects.create(
    title='Mastering CSS Glassmorphism',
    excerpt='A comprehensive guide to building beautiful translucent UI components.',
    content='<p>Glassmorphism isn’t just a trend; it’s a design staple that adds depth to modern web applications. By using backdrop filters and subtle borders, developers can create stunning interfaces.</p>',
    cover_image_url='https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    author=author2,
    category=design,
    read_time=6
)

Post.objects.create(
    title='Finding Balance as a Developer',
    excerpt='Why stepping away from the keyboard is the best thing you can do for your code.',
    content='<p>Burnout is real. Staring at screens all day takes a toll on creativity and problem-solving skills.</p>',
    cover_image_url='https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    author=author1,
    category=lifestyle,
    read_time=3
)

print("Successfully seeded database with Users, Categories, and Posts!")
