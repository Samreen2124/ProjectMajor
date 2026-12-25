from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    # Display these fields in the users list
    list_display = (
        'username',
        'email',
        'first_name',
        'last_name',
        'role',
        'is_staff',
        'is_active',
    )

    # Allow searching users by these fields
    search_fields = ('username', 'email')

    # Add role field to the existing user details page
    fieldsets = UserAdmin.fieldsets + (
        ('Additional Information', {
            'fields': ('role',)
        }),
    )

    # Add role field to the user creation page
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Additional Information', {
            'fields': ('role',)
        }),
    )