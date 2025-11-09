# accounts/models.py

from django.contrib.auth.models import User
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

ROLES_CHOICES = [('admin', "Admin"),
                 ('user', "User"),
                 ]

class UserProfile(models.Model):
    user = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name="profile")
    name = models.CharField(max_length=100, default="None")
    phone = models.CharField(max_length=20, blank=True, null=True)
    address = models.TextField(blank=True, unique=False, null=True)
    email = models.EmailField(max_length=100, blank=True, null=True)
    role = models.CharField(
        max_length=100, choices=ROLES_CHOICES, default="")
    birth_date = models.DateField(null=True, blank=True)
    image = models.ImageField(upload_to="users", null=True, blank=True)

    def __str__(self):
        return self.user.username



