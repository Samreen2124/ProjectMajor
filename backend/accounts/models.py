from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    # Available roles in the business automation platform
    class Role(models.TextChoices):
        ADMIN = 'ADMIN', 'Admin'
        HR = 'HR', 'Human Resources'
        FINANCE = 'FINANCE', 'Finance'
        IT = 'IT', 'Information Technology'
        EMPLOYEE = 'EMPLOYEE', 'Employee'

    # Every new user will have the EMPLOYEE role by default
    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.EMPLOYEE
    )

    def __str__(self):
        return f"{self.username} ({self.role})"