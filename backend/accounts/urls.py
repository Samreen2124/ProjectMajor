from django.urls import path

from .views import (
    RegisterAPIView,
    CustomLoginAPIView,
    CustomTokenRefreshAPIView,
    LogoutAPIView,
    ProfileAPIView,
    AdminUserListAPIView,
    AdminUserDetailAPIView,
)


urlpatterns = [
    # Authentication APIs
    path('register/', RegisterAPIView.as_view(), name='register'),
    path('login/', CustomLoginAPIView.as_view(), name='login'),
    path('token/refresh/', CustomTokenRefreshAPIView.as_view(), name='token_refresh'),
    path('logout/', LogoutAPIView.as_view(), name='logout'),

    # User Profile API
    path('profile/', ProfileAPIView.as_view(), name='profile'),

    # Admin User Management APIs
    path('admin/users/', AdminUserListAPIView.as_view(), name='admin_user_list'),
    path('admin/users/<int:pk>/', AdminUserDetailAPIView.as_view(), name='admin_user_detail'),
]