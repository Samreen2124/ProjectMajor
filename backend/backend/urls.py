from django.contrib import admin
from django.urls import path, include


urlpatterns = [

    # Django Admin
    path('admin/', admin.site.urls),

    # Authentication APIs
    path('api/auth/', include('accounts.urls')),

]