from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('client', 'Client'),
        ('prestataire', 'Prestataire'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='client')
    phone = models.CharField(max_length=20, blank=True)
    bio = models.TextField(blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    latitude = models.FloatField(blank=True, null=True)
    longitude = models.FloatField(blank=True, null=True)
    ville = models.CharField(max_length=100, blank=True, default='Djibouti')
    document = models.FileField(upload_to='documents/', blank=True, null=True)
    est_verifie = models.BooleanField(default=False)
    statut_verification = models.CharField(
        max_length=20,
        choices=(
            ('en_attente', 'En attente'),
            ('approuve', 'Approuvé'),
            ('refuse', 'Refusé'),
        ),
        default='en_attente'
    )
    is_admin_sc = models.BooleanField(default=False)

    def __str__(self):
        return self.email  