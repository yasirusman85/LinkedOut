from django.urls import path
from .views import SignupView, LoginView, FeedView, PostCreateView

urlpatterns = [
    # Auth routes (both with and without /auth/ prefix)
    path('signup/',         SignupView.as_view(),     name='signup'),
    path('login/',          LoginView.as_view(),      name='login'),
    path('auth/signup/',    SignupView.as_view(),     name='auth-signup'),
    path('auth/login/',     LoginView.as_view(),      name='auth-login'),

    # Posts routes
    path('feed/',           FeedView.as_view(),       name='feed'),
    path('posts/',          FeedView.as_view(),       name='posts'),
    path('posts/create/',   PostCreateView.as_view(), name='posts-create'),
]
