from django.urls import path
from .views import PostListCreateView, PostDetailView, CategoryListView, RegisterView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('posts/', PostListCreateView.as_view(), name='post-list'),
    path('posts/<slug:slug>/', PostDetailView.as_view(), name='post-detail'),
    path('categories/', CategoryListView.as_view(), name='category-list'),
]
